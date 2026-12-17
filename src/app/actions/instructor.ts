"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireRole, ADMIN_ROLES, STAFF_ROLES } from "@/lib/auth";
import { audit } from "@/lib/audit";
import { canManageCourse } from "@/lib/content";

export type InstructorState = { error?: string; success?: string } | null;

function fail(error: string): InstructorState {
  return { error };
}

async function staff() {
  return requireRole(STAFF_ROLES);
}

async function manageOrFail(courseId: string) {
  const session = await staff();
  if (!session) return { session: null, error: fail("Not authorised.") };
  const ok = await canManageCourse(session, courseId);
  if (!ok) return { session: null, error: fail("You are not assigned to this course.") };
  return { session, error: null };
}

function revalidateCourse(courseId: string) {
  void courseId;
  revalidatePath("/instructor");
  revalidatePath("/instructor/courses");
  revalidatePath("/instructor/live-classes");
  revalidatePath("/instructor/assignments");
  revalidatePath("/dashboard/live-classes");
  revalidatePath("/dashboard");
}

// ─────────────────────────── Modules ───────────────────────────

const moduleSchema = z.object({
  courseId: z.string().min(1),
  moduleId: z.string().optional(),
  title: z.string().trim().min(2).max(120),
  description: z.string().trim().max(500).optional().or(z.literal("")),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export async function upsertModuleAction(_prev: InstructorState, formData: FormData): Promise<InstructorState> {
  const parsed = moduleSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) return fail(parsed.error.issues[0].message);
  const { courseId, moduleId, title, description, sortOrder } = parsed.data;

  const { session, error } = await manageOrFail(courseId);
  if (!session) return error;

  if (moduleId) {
    const existing = await prisma.lessonModule.findUnique({ where: { id: moduleId } });
    if (!existing || existing.courseId !== courseId) return fail("Module not found.");
    await prisma.lessonModule.update({ where: { id: moduleId }, data: { title, description: description || null, sortOrder } });
    await audit({ actorId: session.id, actorEmail: session.email, action: "MODULE_UPDATE", entity: "LessonModule", entityId: moduleId, details: title });
  } else {
    const dup = await prisma.lessonModule.findUnique({ where: { courseId_title: { courseId, title } } });
    if (dup) return fail("A module with this title already exists in the course.");
    await prisma.lessonModule.create({ data: { courseId, title, description: description || null, sortOrder } });
    await audit({ actorId: session.id, actorEmail: session.email, action: "MODULE_CREATE", entity: "LessonModule", details: `course=${courseId} title=${title}` });
  }
  revalidateCourse(courseId);
  return { success: moduleId ? "Module updated." : "Module created." };
}

export async function deleteModuleAction(_prev: InstructorState, formData: FormData): Promise<InstructorState> {
  const courseId = String(formData.get("courseId") ?? "");
  const moduleId = String(formData.get("moduleId") ?? "");
  const { session, error } = await manageOrFail(courseId);
  if (!session) return error;
  const existing = await prisma.lessonModule.findUnique({ where: { id: moduleId } });
  if (!existing || existing.courseId !== courseId) return fail("Module not found.");
  await prisma.lessonModule.delete({ where: { id: moduleId } }); // cascades lessons + progress
  await audit({ actorId: session.id, actorEmail: session.email, action: "MODULE_DELETE", entity: "LessonModule", entityId: moduleId, details: existing.title });
  revalidateCourse(courseId);
  return { success: "Module and its lessons deleted." };
}

// ─────────────────────────── Lessons ───────────────────────────

const lessonSchema = z.object({
  courseId: z.string().min(1),
  moduleId: z.string().min(1),
  lessonId: z.string().optional(),
  title: z.string().trim().min(2).max(160),
  summary: z.string().trim().max(300).optional().or(z.literal("")),
  videoUrl: z.string().trim().max(500).optional().or(z.literal("")),
  notes: z.string().max(20000).optional().or(z.literal("")),
  durationMin: z.coerce.number().int().min(0).max(600).optional(),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
  isPublished: z.string().optional(),
});

export async function upsertLessonAction(_prev: InstructorState, formData: FormData): Promise<InstructorState> {
  const parsed = lessonSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) return fail(parsed.error.issues[0].message);
  const d = parsed.data;
  const { session, error } = await manageOrFail(d.courseId);
  if (!session) return error;

  const mod = await prisma.lessonModule.findUnique({ where: { id: d.moduleId } });
  if (!mod || mod.courseId !== d.courseId) return fail("Module not found.");

  const data = {
    moduleId: d.moduleId,
    title: d.title,
    summary: d.summary || null,
    videoUrl: d.videoUrl || null,
    notes: d.notes || null,
    durationMin: d.durationMin && d.durationMin > 0 ? d.durationMin : null,
    sortOrder: d.sortOrder,
    isPublished: d.isPublished === "true" || d.isPublished === "on",
  };

  if (d.lessonId) {
    const existing = await prisma.lesson.findUnique({ where: { id: d.lessonId } });
    if (!existing || existing.courseId !== d.courseId) return fail("Lesson not found.");
    await prisma.lesson.update({ where: { id: d.lessonId }, data });
    await audit({ actorId: session.id, actorEmail: session.email, action: "LESSON_UPDATE", entity: "Lesson", entityId: d.lessonId, details: `published=${data.isPublished} title=${d.title}` });
  } else {
    await prisma.lesson.create({ data: { ...data, courseId: d.courseId, createdById: session.id } });
    await audit({ actorId: session.id, actorEmail: session.email, action: "LESSON_CREATE", entity: "Lesson", details: `course=${d.courseId} title=${d.title}` });
  }
  revalidateCourse(d.courseId);
  revalidatePath("/dashboard");
  return { success: d.lessonId ? "Lesson updated." : "Lesson created (draft)." };
}

export async function toggleLessonPublishAction(_prev: InstructorState, formData: FormData): Promise<InstructorState> {
  const courseId = String(formData.get("courseId") ?? "");
  const lessonId = String(formData.get("lessonId") ?? "");
  const { session, error } = await manageOrFail(courseId);
  if (!session) return error;
  const lesson = await prisma.lesson.findUnique({ where: { id: lessonId } });
  if (!lesson || lesson.courseId !== courseId) return fail("Lesson not found.");
  await prisma.lesson.update({ where: { id: lessonId }, data: { isPublished: !lesson.isPublished } });
  await audit({ actorId: session.id, actorEmail: session.email, action: lesson.isPublished ? "LESSON_UNPUBLISH" : "LESSON_PUBLISH", entity: "Lesson", entityId: lessonId, details: lesson.title });
  revalidateCourse(courseId);
  return { success: lesson.isPublished ? "Lesson unpublished." : "Lesson published — students can see it now." };
}

export async function deleteLessonAction(_prev: InstructorState, formData: FormData): Promise<InstructorState> {
  const courseId = String(formData.get("courseId") ?? "");
  const lessonId = String(formData.get("lessonId") ?? "");
  const { session, error } = await manageOrFail(courseId);
  if (!session) return error;
  const lesson = await prisma.lesson.findUnique({ where: { id: lessonId } });
  if (!lesson || lesson.courseId !== courseId) return fail("Lesson not found.");
  await prisma.lesson.delete({ where: { id: lessonId } });
  await audit({ actorId: session.id, actorEmail: session.email, action: "LESSON_DELETE", entity: "Lesson", entityId: lessonId, details: lesson.title });
  revalidateCourse(courseId);
  return { success: "Lesson deleted." };
}

// ─────────────────────────── Materials ───────────────────────────

const materialSchema = z.object({
  courseId: z.string().min(1),
  lessonId: z.string().optional().or(z.literal("")),
  title: z.string().trim().min(2).max(160),
  url: z.string().trim().url().max(600),
  kind: z.enum(["PDF", "DOC", "SLIDES", "LINK", "VIDEO"]).default("PDF"),
});

export async function upsertMaterialAction(_prev: InstructorState, formData: FormData): Promise<InstructorState> {
  const raw = Object.fromEntries(formData.entries());
  const parsed = materialSchema.safeParse(raw);
  if (!parsed.success) return fail(parsed.error.issues[0].message);
  const d = parsed.data;
  const { session, error } = await manageOrFail(d.courseId);
  if (!session) return error;

  let lessonId: string | null = null;
  if (d.lessonId) {
    const lesson = await prisma.lesson.findUnique({ where: { id: d.lessonId } });
    if (!lesson || lesson.courseId !== d.courseId) return fail("Lesson not found for this material.");
    lessonId = lesson.id;
  }
  await prisma.material.create({
    data: { courseId: d.courseId, lessonId, title: d.title, url: d.url, kind: d.kind, createdById: session.id },
  });
  await audit({ actorId: session.id, actorEmail: session.email, action: "MATERIAL_CREATE", entity: "Material", details: `course=${d.courseId} title=${d.title}` });
  revalidateCourse(d.courseId);
  return { success: "Material added." };
}

export async function deleteMaterialAction(_prev: InstructorState, formData: FormData): Promise<InstructorState> {
  const courseId = String(formData.get("courseId") ?? "");
  const materialId = String(formData.get("materialId") ?? "");
  const { session, error } = await manageOrFail(courseId);
  if (!session) return error;
  const m = await prisma.material.findUnique({ where: { id: materialId } });
  if (!m || m.courseId !== courseId) return fail("Material not found.");
  await prisma.material.delete({ where: { id: materialId } });
  await audit({ actorId: session.id, actorEmail: session.email, action: "MATERIAL_DELETE", entity: "Material", entityId: materialId, details: m.title });
  revalidateCourse(courseId);
  return { success: "Material removed." };
}

// ─────────────────────────── Assignments ───────────────────────────

const assignmentSchema = z.object({
  courseId: z.string().min(1),
  assignmentId: z.string().optional(),
  title: z.string().trim().min(2).max(160),
  instructions: z.string().trim().min(5).max(5000),
  dueAt: z.string().optional().or(z.literal("")), // datetime-local string
  maxScore: z.coerce.number().int().min(1).max(1000).default(100),
  isPublished: z.string().optional(),
});

export async function upsertAssignmentAction(_prev: InstructorState, formData: FormData): Promise<InstructorState> {
  const parsed = assignmentSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) return fail(parsed.error.issues[0].message);
  const d = parsed.data;
  const { session, error } = await manageOrFail(d.courseId);
  if (!session) return error;

  const dueAt = d.dueAt ? new Date(d.dueAt) : null;
  if (dueAt && Number.isNaN(dueAt.getTime())) return fail("Invalid due date.");
  const data = {
    title: d.title,
    instructions: d.instructions,
    dueAt,
    maxScore: d.maxScore,
    isPublished: d.isPublished === "true" || d.isPublished === "on",
  };

  if (d.assignmentId) {
    const existing = await prisma.assignment.findUnique({ where: { id: d.assignmentId } });
    if (!existing || existing.courseId !== d.courseId) return fail("Assignment not found.");
    await prisma.assignment.update({ where: { id: d.assignmentId }, data });
    await audit({ actorId: session.id, actorEmail: session.email, action: "ASSIGNMENT_UPDATE", entity: "Assignment", entityId: d.assignmentId, details: d.title });
    revalidateCourse(d.courseId);
    return { success: "Assignment updated." };
  }

  const created = await prisma.assignment.create({ data: { ...data, courseId: d.courseId, createdById: session.id } });

  // Notify every student with active access to this course.
  const enrolments = await prisma.enrolment.findMany({
    where: { courseId: d.courseId, status: "ACTIVE", accessExpiresAt: { gt: new Date() } },
    select: { userId: true },
  });
  if (enrolments.length) {
    const course = await prisma.course.findUnique({ where: { id: d.courseId } });
    await prisma.notification.createMany({
      data: enrolments.map((e) => ({
        userId: e.userId,
        title: "New assignment",
        body: `“${d.title}” has been posted for ${course?.name ?? "your course"}${dueAt ? ` — due ${dueAt.toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" })}` : ""}.`,
        link: `/dashboard/courses/${course?.slug ?? ""}/assignments`,
      })),
    });
  }
  await audit({ actorId: session.id, actorEmail: session.email, action: "ASSIGNMENT_CREATE", entity: "Assignment", entityId: created.id, details: d.title });
  revalidateCourse(d.courseId);
  revalidatePath("/dashboard");
  return { success: "Assignment posted and students notified." };
}

export async function deleteAssignmentAction(_prev: InstructorState, formData: FormData): Promise<InstructorState> {
  const courseId = String(formData.get("courseId") ?? "");
  const assignmentId = String(formData.get("assignmentId") ?? "");
  const { session, error } = await manageOrFail(courseId);
  if (!session) return error;
  const a = await prisma.assignment.findUnique({ where: { id: assignmentId } });
  if (!a || a.courseId !== courseId) return fail("Assignment not found.");
  await prisma.assignment.delete({ where: { id: assignmentId } });
  await audit({ actorId: session.id, actorEmail: session.email, action: "ASSIGNMENT_DELETE", entity: "Assignment", entityId: assignmentId, details: a.title });
  revalidateCourse(courseId);
  return { success: "Assignment deleted." };
}

const gradeSchema = z.object({
  submissionId: z.string().min(1),
  score: z.coerce.number().int().min(0).max(1000),
  feedback: z.string().trim().max(3000).optional().or(z.literal("")),
});

export async function gradeSubmissionAction(_prev: InstructorState, formData: FormData): Promise<InstructorState> {
  const parsed = gradeSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) return fail(parsed.error.issues[0].message);
  const { submissionId, score, feedback } = parsed.data;

  const session = await staff();
  if (!session) return fail("Not authorised.");

  const submission = await prisma.assignmentSubmission.findUnique({
    where: { id: submissionId },
    include: { assignment: { include: { course: true } } },
  });
  if (!submission) return fail("Submission not found.");
  const ok = await canManageCourse(session, submission.assignment.courseId);
  if (!ok) return fail("You are not assigned to this course.");
  if (score > submission.assignment.maxScore) return fail(`Score cannot exceed ${submission.assignment.maxScore}.`);

  await prisma.assignmentSubmission.update({
    where: { id: submissionId },
    data: { score, feedback: feedback || null, status: "GRADED", gradedById: session.id, gradedAt: new Date() },
  });
  await prisma.notification.create({
    data: {
      userId: submission.userId,
      title: "Assignment graded",
      body: `“${submission.assignment.title}” — score ${score}/${submission.assignment.maxScore}.${feedback ? ` Feedback: ${feedback}` : ""}`,
      link: `/dashboard/courses/${submission.assignment.course.slug}/assignments`,
    },
  });
  await audit({ actorId: session.id, actorEmail: session.email, action: "ASSIGNMENT_GRADE", entity: "AssignmentSubmission", entityId: submissionId, details: `score=${score}/${submission.assignment.maxScore}` });
  revalidateCourse(submission.assignment.courseId);
  revalidatePath("/instructor/assignments");
  return { success: "Graded and student notified." };
}

// ─────────────────────────── Live classes ───────────────────────────

const liveClassSchema = z.object({
  courseId: z.string().min(1),
  title: z.string().trim().min(2).max(160),
  description: z.string().trim().max(1000).optional().or(z.literal("")),
  scheduledFor: z.string().min(5),
  joinUrl: z.string().trim().url().max(600).optional().or(z.literal("")),
});

export async function scheduleLiveClassAction(_prev: InstructorState, formData: FormData): Promise<InstructorState> {
  const parsed = liveClassSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) return fail(parsed.error.issues[0].message);
  const d = parsed.data;
  const { session, error } = await manageOrFail(d.courseId);
  if (!session) return error;

  const when = new Date(d.scheduledFor);
  if (Number.isNaN(when.getTime())) return fail("Invalid date/time.");

  const created = await prisma.liveClass.create({
    data: {
      courseId: d.courseId,
      instructorId: session.id,
      title: d.title,
      description: d.description || null,
      scheduledFor: when,
      joinUrl: d.joinUrl || null,
      status: "SCHEDULED",
    },
  });

  const enrolments = await prisma.enrolment.findMany({
    where: { courseId: d.courseId, status: "ACTIVE", accessExpiresAt: { gt: new Date() } },
    select: { userId: true },
  });
  if (enrolments.length) {
    const course = await prisma.course.findUnique({ where: { id: d.courseId } });
    await prisma.notification.createMany({
      data: enrolments.map((e) => ({
        userId: e.userId,
        title: "Live class scheduled",
        body: `${course?.name ?? "Your course"}: “${d.title}” on ${when.toLocaleString("en-NG", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}.`,
        link: "/dashboard/live-classes",
      })),
    });
  }
  await audit({ actorId: session.id, actorEmail: session.email, action: "LIVE_CLASS_SCHEDULE", entity: "LiveClass", entityId: created.id, details: d.title });
  revalidateCourse(d.courseId);
  return { success: "Live class scheduled and enrolled students notified." };
}

const liveStatusSchema = z.object({
  courseId: z.string().min(1),
  liveClassId: z.string().min(1),
  status: z.enum(["SCHEDULED", "LIVE", "COMPLETED", "CANCELLED"]),
  joinUrl: z.string().trim().url().max(600).optional().or(z.literal("")),
});

export async function updateLiveClassAction(_prev: InstructorState, formData: FormData): Promise<InstructorState> {
  const parsed = liveStatusSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) return fail(parsed.error.issues[0].message);
  const { courseId, liveClassId, status, joinUrl } = parsed.data;
  const { session, error } = await manageOrFail(courseId);
  if (!session) return error;

  const existing = await prisma.liveClass.findUnique({ where: { id: liveClassId } });
  if (!existing || existing.courseId !== courseId) return fail("Live class not found.");

  await prisma.liveClass.update({
    where: { id: liveClassId },
    data: { status, joinUrl: joinUrl || existing.joinUrl },
  });

  if (status === "LIVE" && existing.status !== "LIVE") {
    const enrolments = await prisma.enrolment.findMany({
      where: { courseId, status: "ACTIVE", accessExpiresAt: { gt: new Date() } },
      select: { userId: true },
    });
    if (enrolments.length) {
      await prisma.notification.createMany({
        data: enrolments.map((e) => ({
          userId: e.userId,
          title: "Class is LIVE now",
          body: `“${existing.title}” has started — join from your Live Classes page.`,
          link: "/dashboard/live-classes",
        })),
      });
    }
  }
  await audit({ actorId: session.id, actorEmail: session.email, action: "LIVE_CLASS_UPDATE", entity: "LiveClass", entityId: liveClassId, details: `status=${status}` });
  revalidateCourse(courseId);
  return { success: "Live class updated." };
}

export async function deleteLiveClassAction(_prev: InstructorState, formData: FormData): Promise<InstructorState> {
  const courseId = String(formData.get("courseId") ?? "");
  const liveClassId = String(formData.get("liveClassId") ?? "");
  const { session, error } = await manageOrFail(courseId);
  if (!session) return error;
  const existing = await prisma.liveClass.findUnique({ where: { id: liveClassId } });
  if (!existing || existing.courseId !== courseId) return fail("Live class not found.");
  await prisma.liveClass.delete({ where: { id: liveClassId } });
  await audit({ actorId: session.id, actorEmail: session.email, action: "LIVE_CLASS_DELETE", entity: "LiveClass", entityId: liveClassId, details: existing.title });
  revalidateCourse(courseId);
  return { success: "Live class removed." };
}

// ─────────────────────────── Instructor assignments (admins only) ───────────────────────────

export async function assignInstructorAction(_prev: InstructorState, formData: FormData): Promise<InstructorState> {
  const session = await requireRole(ADMIN_ROLES);
  if (!session) return fail("Only Super Admin / Admin can assign instructors.");

  const userId = String(formData.get("userId") ?? "");
  const courseId = String(formData.get("courseId") ?? "");
  if (!userId || !courseId) return fail("Missing user or course.");

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return fail("User not found.");
  if (user.role !== "INSTRUCTOR") return fail("This user must have the INSTRUCTOR role first (promote them from the student profile).");

  const dup = await prisma.instructorAssignment.findUnique({ where: { userId_courseId: { userId, courseId } } });
  if (dup) return fail("Already assigned to this course.");

  await prisma.instructorAssignment.create({ data: { userId, courseId } });
  await prisma.notification.create({
    data: { userId, title: "Course assignment", body: "You have been assigned to a course in OKE OGUN LEARN. Open your instructor area to manage its content.", link: "/instructor" },
  });
  await audit({ actorId: session.id, actorEmail: session.email, action: "INSTRUCTOR_ASSIGN", entity: "InstructorAssignment", details: `user=${user.email} course=${courseId}` });
  revalidateCourse(courseId);
  revalidatePath("/admin/students");
  return { success: "Instructor assigned." };
}

export async function removeInstructorAction(_prev: InstructorState, formData: FormData): Promise<InstructorState> {
  const session = await requireRole(ADMIN_ROLES);
  if (!session) return fail("Only Super Admin / Admin can remove instructors.");
  const userId = String(formData.get("userId") ?? "");
  const courseId = String(formData.get("courseId") ?? "");
  await prisma.instructorAssignment.deleteMany({ where: { userId, courseId } });
  await audit({ actorId: session.id, actorEmail: session.email, action: "INSTRUCTOR_UNASSIGN", entity: "InstructorAssignment", details: `user=${userId} course=${courseId}` });
  revalidateCourse(courseId);
  revalidatePath("/admin/students");
  return { success: "Instructor removed from course." };
}

export async function setUserRoleAction(_prev: InstructorState, formData: FormData): Promise<InstructorState> {
  const session = await requireRole(["SUPER_ADMIN"]);
  if (!session) return fail("Only the Super Admin can change staff roles.");

  const userId = String(formData.get("userId") ?? "");
  const role = String(formData.get("role") ?? "");
  const allowed = ["STUDENT", "INSTRUCTOR", "ADMIN", "SUPER_ADMIN"];
  if (!allowed.includes(role)) return fail("Invalid role.");

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return fail("User not found.");
  if (user.id === session.id && role !== "SUPER_ADMIN") return fail("You cannot demote yourself.");
  if (user.role === "SUPER_ADMIN" && role !== "SUPER_ADMIN") {
    const otherSuperAdmins = await prisma.user.count({ where: { role: "SUPER_ADMIN", id: { not: userId } } });
    if (otherSuperAdmins === 0) return fail("There must always be at least one Super Admin.");
  }

  await prisma.user.update({ where: { id: userId }, data: { role: role as never } });
  await audit({ actorId: session.id, actorEmail: session.email, action: "ROLE_CHANGE", entity: "User", entityId: userId, details: `${user.email}: ${user.role} → ${role}` });
  revalidatePath("/admin/students");
  revalidatePath(`/admin/students/${userId}`);
  return { success: `Role updated to ${role}.` };
}

// ─────────────────────────── AI Classroom management (Phase 2) ───────────────────────────

async function manageableLesson(lessonId: string) {
  const lesson = await prisma.lesson.findUnique({ where: { id: lessonId }, include: { course: { select: { id: true, slug: true } } } });
  if (!lesson) return null;
  const session = await staff();
  if (!session) return null;
  const ok = await canManageCourse(session, lesson.course.id);
  if (!ok) return null;
  return { session, lesson };
}

/** Pre-generate (or regenerate) the teaching script from the verified notes. */
export async function regenerateAiScriptAction(_prev: InstructorState, formData: FormData): Promise<InstructorState> {
  const lessonId = String(formData.get("lessonId") ?? "");
  const found = await manageableLesson(lessonId);
  if (!found) return fail("Not authorised.");
  const { session, lesson } = found;

  if (!lesson.notes || lesson.notes.trim().length < 40) {
    return fail("Add lesson notes first — the AI Classroom is generated from your verified notes.");
  }

  const { buildTeachingScript } = await import("@/lib/ai/script-builder");
  const existing = await import("@/lib/ai/script-builder").then((m) => m.parseScript(lesson.narrationScript));
  const checks = (existing?.scenes ?? []).filter((s) => s.kind === "check" && s.check).map((s) => s.check!);
  const subject = lesson.course.slug === "mathematics" ? "mathematics" : lesson.course.slug === "english" ? "english" : "general";
  const script = buildTeachingScript({
    title: lesson.title,
    summary: lesson.summary,
    notes: lesson.notes,
    subject,
    checks,
  });
  await prisma.lesson.update({
    where: { id: lessonId },
    data: { narrationScript: JSON.stringify(script), scriptStatus: "READY" },
  });
  await audit({ actorId: session.id, actorEmail: session.email, action: "AI_SCRIPT_GENERATE", entity: "Lesson", entityId: lessonId, details: `${script.scenes.length} scenes from verified notes` });
  revalidatePath(`/instructor/courses/${lesson.course.slug}`);
  return { success: `Teaching script generated (${script.scenes.length} scenes). Review it, then enable the AI Classroom.` };
}

export async function toggleAiClassroomAction(_prev: InstructorState, formData: FormData): Promise<InstructorState> {
  const lessonId = String(formData.get("lessonId") ?? "");
  const found = await manageableLesson(lessonId);
  if (!found) return fail("Not authorised.");
  const { session, lesson } = found;

  if (!lesson.aiClassroomEnabled && lesson.scriptStatus !== "READY") {
    return fail("Generate the teaching script first.");
  }
  await prisma.lesson.update({ where: { id: lessonId }, data: { aiClassroomEnabled: !lesson.aiClassroomEnabled } });
  await audit({ actorId: session.id, actorEmail: session.email, action: lesson.aiClassroomEnabled ? "AI_CLASSROOM_DISABLE" : "AI_CLASSROOM_ENABLE", entity: "Lesson", entityId: lessonId, details: lesson.title });
  revalidatePath(`/instructor/courses/${lesson.course.slug}`);
  revalidatePath(`/dashboard/courses/${lesson.course.slug}/lessons/${lessonId}`);
  return { success: lesson.aiClassroomEnabled ? "AI Classroom hidden from students." : "AI Classroom published for this lesson." };
}

export async function saveAiSettingsAction(_prev: InstructorState, formData: FormData): Promise<InstructorState> {
  const lessonId = String(formData.get("lessonId") ?? "");
  const found = await manageableLesson(lessonId);
  if (!found) return fail("Not authorised.");
  const { session, lesson } = found;

  const tutorNotes = String(formData.get("tutorNotes") ?? "").trim().slice(0, 2000);
  const keywordsRaw = String(formData.get("keywords") ?? "").trim().slice(0, 400);
  const audioUrl = String(formData.get("narrationAudioUrl") ?? "").trim().slice(0, 600);
  if (audioUrl && !/^https:\/\//.test(audioUrl)) return fail("Narration audio must be an https URL.");

  const keywords = keywordsRaw
    ? keywordsRaw.split(",").map((k) => k.trim()).filter(Boolean).slice(0, 10)
    : null;

  await prisma.lesson.update({
    where: { id: lessonId },
    data: { tutorNotes: tutorNotes || null, keywords: keywords ? JSON.stringify(keywords) : null, narrationAudioUrl: audioUrl || null },
  });
  await audit({ actorId: session.id, actorEmail: session.email, action: "AI_SETTINGS_SAVE", entity: "Lesson", entityId: lessonId, details: lesson.title });
  revalidatePath(`/instructor/courses/${lesson.course.slug}`);
  return { success: "AI Classroom settings saved." };
}

const checkSchema = z.object({
  lessonId: z.string().min(1),
  question: z.string().trim().min(5).max(400),
  optionA: z.string().trim().min(1).max(200),
  optionB: z.string().trim().min(1).max(200),
  optionC: z.string().trim().min(1).max(200),
  optionD: z.string().trim().min(1).max(200),
  correct: z.enum(["A", "B", "C", "D"]),
  explanation: z.string().trim().min(3).max(600),
});

export async function addAiCheckAction(_prev: InstructorState, formData: FormData): Promise<InstructorState> {
  const parsed = checkSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) return fail(parsed.error.issues[0].message);
  const d = parsed.data;
  const found = await manageableLesson(d.lessonId);
  if (!found) return fail("Not authorised.");
  const { session, lesson } = found;

  const { buildTeachingScript, parseScript } = await import("@/lib/ai/script-builder");
  const existing = parseScript(lesson.narrationScript);
  const checks = (existing?.scenes ?? []).filter((s) => s.kind === "check" && s.check).map((s) => s.check!);
  if (checks.length >= 5) return fail("A lesson can hold up to 5 checks — remove one first.");

  const correctIndex = { A: 0, B: 1, C: 2, D: 3 }[d.correct];
  checks.push({ question: d.question, options: [d.optionA, d.optionB, d.optionC, d.optionD], correctIndex, explanation: d.explanation });

  const subject = lesson.course.slug === "mathematics" ? "mathematics" : lesson.course.slug === "english" ? "english" : "general";
  const script = buildTeachingScript({ title: lesson.title, summary: lesson.summary, notes: lesson.notes ?? "", subject, checks });
  await prisma.lesson.update({
    where: { id: d.lessonId },
    data: { narrationScript: JSON.stringify(script), scriptStatus: lesson.notes && lesson.notes.trim().length >= 40 ? "READY" : "NONE" },
  });
  await audit({ actorId: session.id, actorEmail: session.email, action: "AI_CHECK_ADD", entity: "Lesson", entityId: d.lessonId, details: lesson.title });
  revalidatePath(`/instructor/courses/${lesson.course.slug}`);
  return { success: "Comprehension check added and script rebuilt." };
}

export async function removeAiCheckAction(_prev: InstructorState, formData: FormData): Promise<InstructorState> {
  const lessonId = String(formData.get("lessonId") ?? "");
  const index = Number(formData.get("index") ?? "-1");
  const found = await manageableLesson(lessonId);
  if (!found) return fail("Not authorised.");
  const { session, lesson } = found;

  const { buildTeachingScript, parseScript } = await import("@/lib/ai/script-builder");
  const existing = parseScript(lesson.narrationScript);
  const checks = (existing?.scenes ?? []).filter((s) => s.kind === "check" && s.check).map((s) => s.check!);
  if (index < 0 || index >= checks.length) return fail("Check not found.");
  checks.splice(index, 1);

  const subject = lesson.course.slug === "mathematics" ? "mathematics" : lesson.course.slug === "english" ? "english" : "general";
  const script = buildTeachingScript({ title: lesson.title, summary: lesson.summary, notes: lesson.notes ?? "", subject, checks });
  await prisma.lesson.update({ where: { id: lessonId }, data: { narrationScript: JSON.stringify(script) } });
  await audit({ actorId: session.id, actorEmail: session.email, action: "AI_CHECK_REMOVE", entity: "Lesson", entityId: lessonId, details: `index=${index}` });
  revalidatePath(`/instructor/courses/${lesson.course.slug}`);
  return { success: "Comprehension check removed." };
}
