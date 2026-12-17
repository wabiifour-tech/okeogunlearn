"use server";

import { z } from "zod";
import { prisma } from "@/lib/db";
import { requireRole, ADMIN_ROLES, hashPassword } from "@/lib/auth";
import { audit } from "@/lib/audit";
import { SETTING_DEFAULTS, type SettingKey } from "@/lib/settings-defaults";
import { getSettings, setSetting } from "@/lib/settings";
import { grantEntitlement, revokeEntitlement } from "@/lib/entitlements";
import { revalidatePath } from "next/cache";

export type ActionState = { error?: string; success?: string } | null;

async function requireAdmin() {
  const admin = await requireRole(ADMIN_ROLES);
  if (!admin) return null;
  return admin;
}
// ─────────────────────── First-time Super Admin setup ───────────────────────

const setupSchema = z.object({
  firstName: z.string().trim().min(2).max(60),
  lastName: z.string().trim().min(2).max(60),
  email: z.string().trim().toLowerCase().email(),
  phone: z.string().trim().min(10).max(20),
  password: z.string().min(10, "Use at least 10 characters").max(72),
  setupToken: z.string().min(1),
});

export async function setupSuperAdminAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const setupToken = String(formData.get("setupToken") ?? "").trim();
  const envToken = process.env.SETUP_TOKEN;
  if (!envToken) return { error: "SETUP_TOKEN is not configured in the environment. Add it first, then restart the server." };
  if (setupToken !== envToken) {
    await audit({ actorEmail: "unknown", action: "SETUP_DENIED", entity: "User", details: "invalid setup token" });
    return { error: "Invalid setup token." };
  }

  const existingAdmin = await prisma.user.findFirst({ where: { role: "SUPER_ADMIN" } });
  if (existingAdmin) return { error: "A Super Admin already exists. Use the create-admin script for additional staff accounts." };

  const parsed = setupSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const d = parsed.data;
  const year = String(new Date().getFullYear() + 1);
  const count = await prisma.user.count({ where: { regId: { startsWith: `OGL-${year}-` } } });
  const user = await prisma.user.create({
    data: {
      regId: `OGL-${year}-${String(count + 1).padStart(4, "0")}`,
      email: d.email,
      passwordHash: await hashPassword(d.password),
      firstName: d.firstName,
      lastName: d.lastName,
      phone: d.phone,
      whatsapp: d.phone,
      state: "—",
      school: "Oke Ogun Learn",
      currentClass: "STAFF",
      examType: "STAFF",
      examYear: year,
      role: "SUPER_ADMIN",
    },
  });
  await audit({ actorId: user.id, actorEmail: user.email, action: "SETUP_SUPER_ADMIN", entity: "User", entityId: user.id });
  return { success: "Super Admin created. You can now log in to the admin dashboard." };
}

// ─────────────────────── Payment verification ───────────────────────

export async function approvePaymentAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Not authorised." };

  const paymentId = String(formData.get("paymentId") ?? "");
  const payment = await prisma.payment.findUnique({ where: { id: paymentId }, include: { course: true, user: true } });
  if (!payment) return { error: "Payment not found." };
  if (payment.status !== "PENDING") return { error: "This payment has already been reviewed." };

  await prisma.payment.update({
    where: { id: payment.id },
    data: { status: "APPROVED", reviewedById: admin.id, reviewedAt: new Date(), adminNote: String(formData.get("adminNote") ?? "") || null },
  });

  await grantEntitlement(payment.userId, payment.course.slug, payment.course.durationMonths, "PAYMENT");
  await prisma.notification.create({
    data: {
      userId: payment.userId,
      title: "Payment approved — course unlocked",
      body: `Your payment of ₦${payment.amount.toLocaleString("en-NG")} for ${payment.course.name} has been verified and approved. Your access is now active.`,
    },
  });
  await audit({
    actorId: admin.id, actorEmail: admin.email, action: "PAYMENT_APPROVE", entity: "Payment", entityId: payment.id,
    details: `ref=${payment.reference} user=${payment.user.regId} amount=${payment.amount} course=${payment.course.slug}`,
  });

  revalidatePath("/admin/payments");
  revalidatePath("/dashboard");
  return { success: `Approved ${payment.reference}. ${payment.course.name} access activated for ${payment.user.firstName}.` };
}

export async function rejectPaymentAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Not authorised." };

  const paymentId = String(formData.get("paymentId") ?? "");
  const payment = await prisma.payment.findUnique({ where: { id: paymentId }, include: { course: true, user: true } });
  if (!payment) return { error: "Payment not found." };
  if (payment.status !== "PENDING") return { error: "This payment has already been reviewed." };

  const adminNote = String(formData.get("adminNote") ?? "").trim();
  if (adminNote.length < 3) return { error: "Give a short reason for rejecting (e.g. no bank credit found, wrong amount)." };

  await prisma.payment.update({
    where: { id: payment.id },
    data: { status: "REJECTED", reviewedById: admin.id, reviewedAt: new Date(), adminNote },
  });
  const settings = await getSettings();
  await prisma.notification.create({
    data: {
      userId: payment.userId,
      title: "Payment could not be verified",
      body: `Your payment (${payment.reference}) for ${payment.course.name} was not approved. Reason: ${adminNote}. Please contact us on WhatsApp ${settings.contact_whatsapp} or email ${settings.contact_email}.`,
    },
  });
  await audit({
    actorId: admin.id, actorEmail: admin.email, action: "PAYMENT_REJECT", entity: "Payment", entityId: payment.id,
    details: `ref=${payment.reference} user=${payment.user.regId} reason=${adminNote}`,
  });

  revalidatePath("/admin/payments");
  return { success: `Rejected ${payment.reference}. The student has been notified.` };
}

// ─────────────────────── Student management ───────────────────────

export async function setStudentStatusAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Not authorised." };
  const userId = String(formData.get("userId") ?? "");
  const status = String(formData.get("status") ?? "") === "SUSPENDED" ? "SUSPENDED" : "ACTIVE";
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return { error: "Student not found." };
  if (["SUPER_ADMIN", "ADMIN", "INSTRUCTOR"].includes(user.role)) return { error: "Staff accounts cannot be suspended here." };

  await prisma.user.update({ where: { id: userId }, data: { status } });
  await audit({ actorId: admin.id, actorEmail: admin.email, action: status === "SUSPENDED" ? "STUDENT_SUSPEND" : "STUDENT_ACTIVATE", entity: "User", entityId: userId });
  revalidatePath("/admin/students");
  return { success: `${user.firstName} ${user.lastName} is now ${status.toLowerCase()}.` };
}

export async function grantAccessAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Not authorised." };
  const userId = String(formData.get("userId") ?? "");
  const courseSlug = String(formData.get("courseSlug") ?? "");
  const months = Math.max(1, Math.min(36, Number(formData.get("months") ?? 12)));
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return { error: "Student not found." };
  const course = await prisma.course.findUnique({ where: { slug: courseSlug } });
  if (!course) return { error: "Course not found." };

  await grantEntitlement(userId, courseSlug, months, "ADMIN");
  await prisma.notification.create({
    data: { userId, title: "Course access granted", body: `${course.name} access (${months} months) was added to your account by an administrator.` },
  });
  await audit({ actorId: admin.id, actorEmail: admin.email, action: "ACCESS_GRANT", entity: "Enrolment", entityId: userId, details: `course=${courseSlug} months=${months}` });
  revalidatePath(`/admin/students/${userId}`);
  return { success: `${course.name} access granted for ${months} months.` };
}

export async function revokeAccessAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Not authorised." };
  const userId = String(formData.get("userId") ?? "");
  const courseSlug = String(formData.get("courseSlug") ?? "");
  const course = await prisma.course.findUnique({ where: { slug: courseSlug } });
  if (!course) return { error: "Course not found." };
  await revokeEntitlement(userId, courseSlug);
  await audit({ actorId: admin.id, actorEmail: admin.email, action: "ACCESS_REVOKE", entity: "Enrolment", entityId: userId, details: `course=${courseSlug}` });
  revalidatePath(`/admin/students/${userId}`);
  return { success: `${course.name} access revoked.` };
}

// ─────────────────────── Platform settings ───────────────────────

const settingValueSchema = z.string().max(300);

export async function saveSettingsAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Not authorised." };

  const updates: Array<[SettingKey, string]> = [];
  for (const key of Object.keys(SETTING_DEFAULTS) as SettingKey[]) {
    if (formData.has(key)) {
      const value = String(formData.get(key) ?? "").trim();
      const parsed = settingValueSchema.safeParse(value);
      if (!parsed.success) return { error: `Invalid value for ${key}.` };
      updates.push([key, parsed.data]);
    }
  }

  // validate numeric fields
  for (const [key, value] of updates) {
    if (["guest_daily_limit", "student_daily_limit", "certificate_completion_pct", "ai_tutor_daily_limit"].includes(key)) {
      const n = Number(value);
      if (!Number.isInteger(n) || n < 1 || n > 1000) return { error: `${key} must be a number between 1 and 1000.` };
    }
    if (["gamification_enabled", "registration_open", "ai_classroom_enabled", "ai_tutor_enabled"].includes(key) && !["true", "false"].includes(value)) {
      return { error: `${key} must be true or false.` };
    }
  }

  // validate AI provider choice
  const provider = updates.find(([k]) => k === "ai_tutor_provider");
  if (provider && !["auto", "zai", "local"].includes(provider[1])) {
    return { error: "ai_tutor_provider must be auto, zai or local." };
  }

  for (const [key, value] of updates) {
    await setSetting(key, value, admin.id);
  }
  await audit({ actorId: admin.id, actorEmail: admin.email, action: "SETTINGS_UPDATE", entity: "Setting", details: updates.map(([k]) => k).join(",") });
  revalidatePath("/admin/settings");
  revalidatePath("/");
  return { success: `Saved ${updates.length} setting(s).` };
}

export async function saveCourseAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Not authorised." };
  const courseId = String(formData.get("courseId") ?? "");
  const price = Number(formData.get("price") ?? 0);
  const durationMonths = Number(formData.get("durationMonths") ?? 12);
  const isActive = String(formData.get("isActive") ?? "false") === "true";
  if (!Number.isInteger(price) || price < 0 || price > 10_000_000) return { error: "Enter a valid price." };
  if (!Number.isInteger(durationMonths) || durationMonths < 1 || durationMonths > 60) return { error: "Duration must be 1–60 months." };

  const course = await prisma.course.update({ where: { id: courseId }, data: { price, durationMonths, isActive } });
  await audit({ actorId: admin.id, actorEmail: admin.email, action: "COURSE_UPDATE", entity: "Course", entityId: courseId, details: `price=${price} months=${durationMonths} active=${isActive}` });
  revalidatePath("/admin/courses");
  revalidatePath("/courses");
  return { success: `${course.name} updated: ₦${price.toLocaleString("en-NG")}, ${durationMonths} months access.` };
}

export async function addSessionAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Not authorised." };
  const name = String(formData.get("name") ?? "").trim();
  if (!/^\d{4}\/\d{4}$/.test(name)) return { error: "Use the format 2027/2028." };
  const exists = await prisma.academicSession.findUnique({ where: { name } });
  if (exists) return { error: "That session already exists." };
  await prisma.academicSession.create({ data: { name } });
  await audit({ actorId: admin.id, actorEmail: admin.email, action: "SESSION_ADD", entity: "AcademicSession", entityId: name });
  revalidatePath("/admin/sessions");
  return { success: `Academic session ${name} created.` };
}

export async function setCurrentSessionAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Not authorised." };
  const id = String(formData.get("id") ?? "");
  await prisma.$transaction([
    prisma.academicSession.updateMany({ data: { isCurrent: false } }),
    prisma.academicSession.update({ where: { id }, data: { isCurrent: true } }),
  ]);
  await audit({ actorId: admin.id, actorEmail: admin.email, action: "SESSION_SET_CURRENT", entity: "AcademicSession", entityId: id });
  revalidatePath("/admin/sessions");
  return { success: "Current academic session updated." };
}

export async function addExamYearAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Not authorised." };
  const year = String(formData.get("year") ?? "").trim();
  if (!/^\d{4}$/.test(year) || Number(year) < 2025 || Number(year) > 2100) return { error: "Enter a valid 4-digit examination year." };
  await prisma.examYear.upsert({ where: { year }, create: { year }, update: {} });
  await audit({ actorId: admin.id, actorEmail: admin.email, action: "EXAM_YEAR_ADD", entity: "ExamYear", entityId: year });
  revalidatePath("/admin/sessions");
  return { success: `Examination year ${year} added.` };
}

export async function toggleExamYearAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Not authorised." };
  const year = String(formData.get("year") ?? "");
  const isActive = String(formData.get("isActive") ?? "false") === "true";
  await prisma.examYear.update({ where: { year }, data: { isActive } });
  await audit({ actorId: admin.id, actorEmail: admin.email, action: "EXAM_YEAR_TOGGLE", entity: "ExamYear", entityId: year, details: `active=${isActive}` });
  revalidatePath("/admin/sessions");
  return { success: `Examination year ${year} ${isActive ? "enabled" : "disabled"}.` };
}

// ─────────────────────── Question bank ───────────────────────

export async function saveQuestionAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Not authorised." };

  const schema = z.object({
    id: z.string().optional(),
    subjectId: z.string().min(1),
    topic: z.string().trim().min(1, "Topic is required"),
    questionText: z.string().trim().min(5, "Question text is too short"),
    optionA: z.string().trim().min(1, "Option A is required"),
    optionB: z.string().trim().min(1, "Option B is required"),
    optionC: z.string().trim().min(1, "Option C is required"),
    optionD: z.string().trim().min(1, "Option D is required"),
    correctIndex: z.coerce.number().min(0).max(3),
    explanation: z.string().trim().min(5, "An explanation is required"),
    isVerifiedPast: z.string().optional(),
    sourceLabel: z.string().trim().min(2, "Source is required (e.g. WAEC 2023 or Oke Ogun Practice)"),
    difficulty: z.enum(["EASY", "MEDIUM", "HARD"]),
  });
  const parsed = schema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const d = parsed.data;

  const isVerifiedPast = d.isVerifiedPast === "on";
  if (isVerifiedPast && !/\d{4}/.test(d.sourceLabel)) {
    return { error: "Verified past questions must cite a specific paper (e.g. 'WAEC 2023'). Questions you authored must be labelled 'Oke Ogun Practice'." };
  }
  if (!isVerifiedPast && d.sourceLabel.toUpperCase() !== "OKE OGUN PRACTICE") {
    return { error: "Original practice questions must carry the source 'Oke Ogun Practice'." };
  }

  const data = {
    subjectId: d.subjectId,
    topic: d.topic,
    questionText: d.questionText,
    options: JSON.stringify([d.optionA, d.optionB, d.optionC, d.optionD]),
    correctIndex: d.correctIndex,
    explanation: d.explanation,
    isVerifiedPast,
    sourceLabel: d.sourceLabel,
    examType: isVerifiedPast ? d.sourceLabel.split(/\s+/)[0].toUpperCase() : "GENERAL",
    difficulty: d.difficulty,
    createdById: admin.id,
  };

  if (d.id) {
    await prisma.question.update({ where: { id: d.id }, data });
    await audit({ actorId: admin.id, actorEmail: admin.email, action: "QUESTION_UPDATE", entity: "Question", entityId: d.id });
    revalidatePath("/admin/questions");
    return { success: "Question updated." };
  }
  const q = await prisma.question.create({ data });
  await audit({ actorId: admin.id, actorEmail: admin.email, action: "QUESTION_CREATE", entity: "Question", entityId: q.id });
  revalidatePath("/admin/questions");
  return { success: "Question added to the bank." };
}

export async function toggleQuestionAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Not authorised." };
  const id = String(formData.get("id") ?? "");
  const isActive = String(formData.get("isActive") ?? "false") === "true";
  await prisma.question.update({ where: { id }, data: { isActive } });
  await audit({ actorId: admin.id, actorEmail: admin.email, action: "QUESTION_TOGGLE", entity: "Question", entityId: id, details: `active=${isActive}` });
  revalidatePath("/admin/questions");
  return { success: isActive ? "Question activated." : "Question deactivated." };
}

export async function deleteQuestionAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Not authorised." };
  const id = String(formData.get("id") ?? "");
  try {
    await prisma.question.delete({ where: { id } });
  } catch {
    await prisma.question.update({ where: { id }, data: { isActive: false } });
    return { success: "Question is referenced by student records; it was deactivated instead of deleted." };
  }
  await audit({ actorId: admin.id, actorEmail: admin.email, action: "QUESTION_DELETE", entity: "Question", entityId: id });
  revalidatePath("/admin/questions");
  return { success: "Question deleted." };
}

// ─────────────────────── Memory Box ───────────────────────

export async function saveMemoryItemAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Not authorised." };
  const schema = z.object({
    id: z.string().optional(),
    subjectId: z.string().min(1),
    category: z.enum(["CONCEPT", "DEFINITION", "FORMULA", "EXAMPLE", "APPLICATION", "RECALL"]),
    title: z.string().trim().min(3, "Title is required"),
    content: z.string().trim().min(5, "Content is required"),
    example: z.string().trim().optional(),
    examApplication: z.string().trim().optional(),
    recallQuestion: z.string().trim().optional(),
    recallAnswer: z.string().trim().optional(),
    tags: z.string().trim().optional(),
  });
  const parsed = schema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const d = parsed.data;
  const data = {
    subjectId: d.subjectId,
    category: d.category,
    title: d.title,
    content: d.content,
    example: d.example || null,
    examApplication: d.examApplication || null,
    recallQuestion: d.recallQuestion || null,
    recallAnswer: d.recallAnswer || null,
    tags: d.tags || null,
  };
  if (d.id) {
    await prisma.memoryBoxItem.update({ where: { id: d.id }, data });
    await audit({ actorId: admin.id, actorEmail: admin.email, action: "MEMORY_UPDATE", entity: "MemoryBoxItem", entityId: d.id });
    revalidatePath("/admin/memory-box");
    revalidatePath("/memory-box");
    return { success: "Memory Box item updated." };
  }
  const item = await prisma.memoryBoxItem.create({ data });
  await audit({ actorId: admin.id, actorEmail: admin.email, action: "MEMORY_CREATE", entity: "MemoryBoxItem", entityId: item.id });
  revalidatePath("/admin/memory-box");
  revalidatePath("/memory-box");
  return { success: "Memory Box item added." };
}

export async function deleteMemoryItemAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Not authorised." };
  const id = String(formData.get("id") ?? "");
  await prisma.memoryBoxItem.delete({ where: { id } });
  await audit({ actorId: admin.id, actorEmail: admin.email, action: "MEMORY_DELETE", entity: "MemoryBoxItem", entityId: id });
  revalidatePath("/admin/memory-box");
  revalidatePath("/memory-box");
  return { success: "Memory Box item deleted." };
}

// ─────────────────────── Announcements ───────────────────────

export async function saveAnnouncementAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Not authorised." };
  const schema = z.object({
    title: z.string().trim().min(4, "Title is required"),
    body: z.string().trim().min(10, "Message body is required"),
    audience: z.enum(["ALL", "STUDENTS"]),
  });
  const parsed = schema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const a = await prisma.announcement.create({ data: { ...parsed.data, createdById: admin.id } });
  await audit({ actorId: admin.id, actorEmail: admin.email, action: "ANNOUNCEMENT_CREATE", entity: "Announcement", entityId: a.id });
  revalidatePath("/admin/announcements");
  revalidatePath("/dashboard");
  return { success: "Announcement published." };
}

export async function toggleAnnouncementAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Not authorised." };
  const id = String(formData.get("id") ?? "");
  const isActive = String(formData.get("isActive") ?? "false") === "true";
  await prisma.announcement.update({ where: { id }, data: { isActive } });
  await audit({ actorId: admin.id, actorEmail: admin.email, action: "ANNOUNCEMENT_TOGGLE", entity: "Announcement", entityId: id, details: `active=${isActive}` });
  revalidatePath("/admin/announcements");
  return { success: isActive ? "Announcement is live." : "Announcement hidden." };
}
