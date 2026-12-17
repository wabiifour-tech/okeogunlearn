"use server";

import { z } from "zod";
import { prisma } from "@/lib/db";
import { getSession, hashPassword, verifyPassword } from "@/lib/auth";
import { audit } from "@/lib/audit";
import { ensureCertificate } from "@/lib/certificates";
import { checkAndAwardBadges, recordStreakActivity } from "@/lib/gamification";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export type StudentState = { error?: string; success?: string } | null;

export async function updateProfileAction(_prev: StudentState, formData: FormData): Promise<StudentState> {
  const session = await getSession();
  if (!session) return { error: "Not logged in." };

  const schema = z.object({
    firstName: z.string().trim().min(2).max(60),
    lastName: z.string().trim().min(2).max(60),
    phone: z.string().trim().min(10).max(20),
    whatsapp: z.string().trim().min(10).max(20),
    state: z.string().trim().min(2).max(40),
    school: z.string().trim().min(2).max(120),
    currentClass: z.enum(["SS1", "SS2", "SS3", "GRADUATE"]),
    examType: z.enum(["WAEC", "NECO", "JAMB"]),
    examYear: z.string().trim().min(4).max(4),
  });
  const parsed = schema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  await prisma.user.update({ where: { id: session.id }, data: parsed.data });
  await audit({ actorId: session.id, actorEmail: session.email, action: "PROFILE_UPDATE", entity: "User", entityId: session.id });
  revalidatePath("/dashboard/settings");
  revalidatePath("/dashboard");
  return { success: "Profile updated." };
}

export async function changePasswordAction(_prev: StudentState, formData: FormData): Promise<StudentState> {
  const session = await getSession();
  if (!session) return { error: "Not logged in." };

  const current = String(formData.get("currentPassword") ?? "");
  const next = String(formData.get("newPassword") ?? "");
  const confirm = String(formData.get("confirmPassword") ?? "");
  if (next.length < 8) return { error: "New password must be at least 8 characters." };
  if (next !== confirm) return { error: "New passwords do not match." };

  const user = await prisma.user.findUnique({ where: { id: session.id } });
  if (!user || !(await verifyPassword(current, user.passwordHash))) {
    return { error: "Current password is incorrect." };
  }
  await prisma.user.update({ where: { id: session.id }, data: { passwordHash: await hashPassword(next) } });
  await audit({ actorId: session.id, actorEmail: session.email, action: "PASSWORD_CHANGE", entity: "User", entityId: session.id });
  return { success: "Password changed successfully." };
}

export async function markNotificationsReadAction(): Promise<void> {
  const session = await getSession();
  if (!session) return;
  await prisma.notification.updateMany({ where: { userId: session.id, isRead: false }, data: { isRead: true } });
  revalidatePath("/dashboard/notifications");
  revalidatePath("/dashboard");
}

export async function addCourseAction(_prev: StudentState, formData: FormData): Promise<StudentState> {
  const session = await getSession();
  if (!session) return { error: "Not logged in." };

  const slug = String(formData.get("courseSlug") ?? "");
  const course = await prisma.course.findUnique({ where: { slug } });
  if (!course || !course.isActive) return { error: "Course not available." };

  const user = await prisma.user.findUnique({ where: { id: session.id } });
  if (!user) return { error: "Account not found." };

  const reference = `OGL-PAY-${user.id.slice(-6).toUpperCase()}${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  await prisma.payment.create({
    data: {
      reference,
      userId: user.id,
      courseId: course.id,
      amount: course.price,
      status: "PENDING",
      payerName: `${user.firstName} ${user.lastName}`,
    },
  });
  await audit({ actorId: user.id, actorEmail: user.email, action: "PAYMENT_INITIATED", entity: "Payment", details: `course=${slug} amount=${course.price} ref=${reference}` });
  revalidatePath("/dashboard/payments");
  redirect("/dashboard/payments?new=" + reference);
}

export async function bookmarkQuestionAction(questionId: string): Promise<{ ok: boolean }> {
  const session = await getSession();
  if (!session) return { ok: false };
  const existing = await prisma.bookmark.findUnique({
    where: { userId_questionId: { userId: session.id, questionId } },
  });
  if (existing) {
    await prisma.bookmark.delete({ where: { id: existing.id } });
    return { ok: true };
  }
  const q = await prisma.question.findUnique({ where: { id: questionId } });
  if (!q) return { ok: false };
  await prisma.bookmark.create({ data: { userId: session.id, questionId } });
  return { ok: true };
}

// ─────────────────────────── Phase 2: LMS ───────────────────────────

export async function toggleLessonCompleteAction(lessonId: string): Promise<{ ok: boolean; completed: boolean }> {
  const session = await getSession();
  if (!session) return { ok: false, completed: false };

  const lesson = await prisma.lesson.findUnique({ where: { id: lessonId } });
  if (!lesson || !lesson.isPublished) return { ok: false, completed: false };

  // Server-side entitlement enforcement — progress can only be written for
  // courses the student actually has active access to.
  const entitled = await prisma.enrolment.findFirst({
    where: {
      userId: session.id,
      courseId: lesson.courseId,
      status: "ACTIVE",
      accessExpiresAt: { gt: new Date() },
    },
  });
  if (!entitled) return { ok: false, completed: false };

  const existing = await prisma.lessonProgress.findUnique({
    where: { userId_lessonId: { userId: session.id, lessonId } },
  });
  if (existing) {
    await prisma.lessonProgress.delete({ where: { id: existing.id } });
    return { ok: true, completed: false };
  }
  await prisma.lessonProgress.create({ data: { userId: session.id, lessonId } });
  // Phase 4: auto-issue the certificate the moment the threshold is met
  try {
    const { issued, certificateId } = await ensureCertificate(session.id, lesson.courseId);
    if (issued && certificateId) {
      revalidatePath("/dashboard/certificates");
      revalidatePath("/dashboard");
    }
  } catch {
    // certificate issuance must never break progress tracking
  }
  // Phase 5: streak + badges (best-effort, after the certificate so the
  // CERT_1 badge can be awarded in the same call)
  try {
    await recordStreakActivity(session.id);
    await checkAndAwardBadges(session.id);
  } catch {
    // gamification must never break progress tracking
  }
  return { ok: true, completed: true };
}

export async function submitAssignmentAction(_prev: StudentState, formData: FormData): Promise<StudentState> {
  const session = await getSession();
  if (!session) return { error: "Not logged in." };

  const assignmentId = String(formData.get("assignmentId") ?? "");
  const content = String(formData.get("content") ?? "").trim();
  const linkUrl = String(formData.get("linkUrl") ?? "").trim();

  if (content.length < 2) return { error: "Your answer is too short." };
  if (content.length > 20000) return { error: "Your answer is too long (max 20,000 characters)." };
  if (linkUrl && !/^https?:\/\/.+/.test(linkUrl)) return { error: "The document link must be a valid http(s) URL." };

  const assignment = await prisma.assignment.findUnique({
    where: { id: assignmentId },
    include: { course: { select: { id: true, slug: true, name: true } } },
  });
  if (!assignment || !assignment.isPublished) return { error: "Assignment not found." };

  const entitled = await prisma.enrolment.findFirst({
    where: {
      userId: session.id,
      courseId: assignment.courseId,
      status: "ACTIVE",
      accessExpiresAt: { gt: new Date() },
    },
  });
  if (!entitled) return { error: "You need active access to this course to submit." };

  const existing = await prisma.assignmentSubmission.findUnique({
    where: { assignmentId_userId: { assignmentId, userId: session.id } },
  });
  if (existing && existing.status === "GRADED") return { error: "This submission has already been graded and cannot be changed." };

  const late = assignment.dueAt ? new Date() > assignment.dueAt : false;
  await prisma.assignmentSubmission.upsert({
    where: { assignmentId_userId: { assignmentId, userId: session.id } },
    create: { assignmentId, userId: session.id, content, linkUrl: linkUrl || null },
    update: { content, linkUrl: linkUrl || null, submittedAt: new Date() },
  });
  await audit({
    actorId: session.id,
    actorEmail: session.email,
    action: existing ? "ASSIGNMENT_RESUBMIT" : "ASSIGNMENT_SUBMIT",
    entity: "AssignmentSubmission",
    details: `assignment=${assignment.title}${late ? " (late)" : ""}`,
  });
  revalidatePath(`/dashboard/courses/${assignment.course.slug}/assignments`);
  return { success: existing ? "Submission updated." : "Submitted successfully. Your instructor will grade it soon." };
}
