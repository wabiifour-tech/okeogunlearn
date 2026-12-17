import "server-only";
import { randomBytes } from "crypto";
import { prisma } from "./db";
import { getSetting } from "./settings";
import { audit } from "./audit";

/**
 * Phase 4 — Certificates.
 * Completion is computed from REAL lesson progress (LessonProgress rows over
 * published lessons of the course). Payment alone never qualifies a student.
 * Certificates are auto-issued the moment the threshold is met (default 80%).
 */

export type CourseProgress = {
  courseId: string;
  slug: string;
  name: string;
  total: number;
  done: number;
  pct: number;
  required: number;
  certificateId: string | null; // set once issued
};

/** Real lesson completion: published lessons completed / total published lessons. */
export async function getCourseProgress(userId: string, courseId: string, required: number): Promise<CourseProgress | null> {
  const course = await prisma.course.findUnique({
    where: { id: courseId },
    select: { id: true, slug: true, name: true, isActive: true },
  });
  if (!course || !course.isActive) return null;

  const [total, done] = await Promise.all([
    prisma.lesson.count({ where: { courseId, isPublished: true } }),
    prisma.lessonProgress.count({
      where: {
        userId,
        lesson: { courseId, isPublished: true },
      },
    }),
  ]);

  const pct = total > 0 ? Math.round((done / total) * 1000) / 10 : 0;
  return {
    courseId: course.id,
    slug: course.slug,
    name: course.name,
    total,
    done,
    pct,
    required,
    certificateId: null,
  };
}

function makeVerifyCode(): string {
  // 12 unambiguous uppercase characters, e.g. "N7QX-4K2M-9ZTA"
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no I, O, 0, 1
  const bytes = randomBytes(12);
  const raw = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
  return `${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}`;
}

/**
 * Auto-issue a certificate if the student meets the completion threshold for
 * the course. Idempotent — returns the existing certificate if already issued.
 * Safe to call on every lesson-completion toggle and page load.
 */
export async function ensureCertificate(userId: string, courseId: string): Promise<{ issued: boolean; certificateId: string | null }> {
  const existing = await prisma.certificate.findFirst({ where: { userId, courseId } });
  if (existing) return { issued: false, certificateId: existing.id };

  const required = Number(await getSetting("certificate_completion_pct")) || 80;
  const progress = await getCourseProgress(userId, courseId, required);
  if (!progress || progress.total === 0 || progress.pct < required) {
    return { issued: false, certificateId: null };
  }

  const user = await prisma.user.findUnique({ where: { id: userId }, select: { email: true, firstName: true } });
  if (!user) return { issued: false, certificateId: null };

  // serial = OGL-CERT-#### from the running count (unique-constraint retry)
  for (let attempt = 0; attempt < 5; attempt++) {
    const count = await prisma.certificate.count();
    const serial = `OGL-CERT-${String(count + 1).padStart(4, "0")}`;
    try {
      const cert = await prisma.certificate.create({
        data: {
          serial,
          userId,
          courseId,
          completionPct: progress.pct,
          verifyCode: makeVerifyCode(),
        },
      });
      await prisma.notification.create({
        data: {
          userId,
          title: "Certificate earned",
          body: `Congratulations! You completed ${progress.name} and your certificate is ready to download.`,
          link: "/dashboard/certificates",
        },
      });
      await audit({
        actorId: userId,
        actorEmail: user.email,
        action: "CERTIFICATE_ISSUED",
        entity: "Certificate",
        entityId: cert.id,
        details: `course=${progress.slug} serial=${serial} pct=${progress.pct}`,
      });
      return { issued: true, certificateId: cert.id };
    } catch (e: unknown) {
      // unique-serial race → retry with the next number
      const msg = e instanceof Error ? e.message : String(e);
      if (!msg.includes("Unique")) throw e;
    }
  }
  return { issued: false, certificateId: null };
}

/** Progress for every ACTIVE entitlement of the student, auto-issuing certificates. */
export async function getStudentCertificateOverview(userId: string): Promise<{
  required: number;
  progress: Array<CourseProgress & { issued: boolean; serial: string | null; verifyCode: string | null }>;
  issuedCertificates: Array<{ id: string; serial: string; verifyCode: string; issuedAt: Date; completionPct: number; courseName: string }>;
}> {
  const required = Number(await getSetting("certificate_completion_pct")) || 80;

  const enrolments = await prisma.enrolment.findMany({
    where: { userId, status: "ACTIVE", accessExpiresAt: { gt: new Date() } },
    include: { course: { select: { id: true, slug: true, name: true } } },
    orderBy: { grantedAt: "desc" },
  });

  const progress: Array<CourseProgress & { issued: boolean; serial: string | null; verifyCode: string | null }> = [];
  for (const e of enrolments) {
    const p = await getCourseProgress(userId, e.courseId, required);
    if (!p) continue;
    const existing = await prisma.certificate.findFirst({
      where: { userId, courseId: e.courseId },
      select: { id: true, serial: true, verifyCode: true, completionPct: true },
    });
    if (existing) {
      // keep the certificate's completion score in step with later progress
      // (only ever bumps up — a certificate is never downgraded)
      let pctNow = p.pct;
      if (p.total > 0 && pctNow > existing.completionPct) {
        await prisma.certificate.update({ where: { id: existing.id }, data: { completionPct: pctNow } }).catch(() => {});
      } else {
        pctNow = existing.completionPct;
      }
      progress.push({ ...p, pct: pctNow, certificateId: existing.id, issued: true, serial: existing.serial, verifyCode: existing.verifyCode });
    } else if (p.pct >= required && p.total > 0) {
      const { certificateId } = await ensureCertificate(userId, e.courseId);
      if (certificateId) {
        const fresh = await prisma.certificate.findUnique({ where: { id: certificateId }, select: { serial: true, verifyCode: true } });
        progress.push({ ...p, certificateId, issued: true, serial: fresh?.serial ?? null, verifyCode: fresh?.verifyCode ?? null });
      } else {
        progress.push({ ...p, issued: false, serial: null, verifyCode: null });
      }
    } else {
      progress.push({ ...p, issued: false, serial: null, verifyCode: null });
    }
  }

  const issuedCertificates = await prisma.certificate.findMany({
    where: { userId },
    include: { course: { select: { name: true } } },
    orderBy: { issuedAt: "desc" },
  });

  return {
    required,
    progress,
    issuedCertificates: issuedCertificates.map((c) => ({
      id: c.id,
      serial: c.serial,
      verifyCode: c.verifyCode,
      issuedAt: c.issuedAt,
      completionPct: c.completionPct,
      courseName: c.course.name,
    })),
  };
}
