import "server-only";
import { prisma } from "./db";

/**
 * Course entitlement enforcement — the security core of Phase 1.
 * A student who paid for Mathematics must NOT access paid English lessons.
 * Every paid-content check goes through these server-side functions.
 */
export type CourseEntitlement = {
  courseId: string;
  slug: string;
  name: string;
  status: "ACTIVE" | "EXPIRED" | "REVOKED" | "NONE";
  accessExpiresAt: Date | null;
  daysRemaining: number | null;
};

export async function hasActiveEntitlement(userId: string, courseSlug: string): Promise<boolean> {
  const enr = await prisma.enrolment.findFirst({
    where: {
      userId,
      status: "ACTIVE",
      course: { slug: courseSlug, isActive: true },
    },
  });
  if (!enr) return false;
  return enr.accessExpiresAt > new Date();
}

export async function getEntitlements(userId: string): Promise<CourseEntitlement[]> {
  const enrolments = await prisma.enrolment.findMany({
    where: { userId },
    include: { course: true },
    orderBy: { grantedAt: "desc" },
  });
  const now = new Date();
  return enrolments.map((e) => {
    const expired = e.accessExpiresAt <= now;
    const status = e.status === "ACTIVE" && expired ? "EXPIRED" : (e.status as CourseEntitlement["status"]);
    if (status !== e.status && expired) {
      // lazily flag expiry so admin reporting stays accurate
      void prisma.enrolment.update({ where: { id: e.id }, data: { status: "EXPIRED" } }).catch(() => {});
    }
    const days = Math.max(0, Math.ceil((e.accessExpiresAt.getTime() - now.getTime()) / 86_400_000));
    return {
      courseId: e.course.id,
      slug: e.course.slug,
      name: e.course.name,
      status,
      accessExpiresAt: e.accessExpiresAt,
      daysRemaining: status === "ACTIVE" ? days : null,
    };
  });
}

/**
 * Grant or extend course access. `combined` also implies both single courses.
 * This is the ONLY path that activates paid access, called after payment
 * approval or explicit admin grant — never automatically from a screenshot.
 */
export async function grantEntitlement(userId: string, courseSlug: string, months: number, source: string): Promise<void> {
  const now = new Date();
  const slugs = courseSlug === "combined" ? ["combined", "mathematics", "english"] : [courseSlug];
  for (const slug of slugs) {
    const course = await prisma.course.findUnique({ where: { slug } });
    if (!course || !course.isActive) continue;
    const existing = await prisma.enrolment.findUnique({
      where: { userId_courseId: { userId, courseId: course.id } },
    });
    if (existing) {
      const base = existing.accessExpiresAt > now ? existing.accessExpiresAt : now;
      const next = new Date(base);
      next.setMonth(next.getMonth() + months);
      await prisma.enrolment.update({
        where: { id: existing.id },
        data: { status: "ACTIVE", accessExpiresAt: next, source },
      });
    } else {
      const expires = new Date(now);
      expires.setMonth(expires.getMonth() + months);
      await prisma.enrolment.create({
        data: { userId, courseId: course.id, status: "ACTIVE", source, accessExpiresAt: expires },
      });
    }
  }
}

export async function revokeEntitlement(userId: string, courseSlug: string): Promise<void> {
  const course = await prisma.course.findUnique({ where: { slug: courseSlug } });
  if (!course) return;
  await prisma.enrolment.updateMany({
    where: { userId, courseId: course.id },
    data: { status: "REVOKED" },
  });
}
