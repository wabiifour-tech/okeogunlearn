"use server";

import { z } from "zod";
import { prisma } from "@/lib/db";
import { createSession, destroySession, hashPassword, verifyPassword, getSession } from "@/lib/auth";
import { getSettings } from "@/lib/settings";
import { audit } from "@/lib/audit";
import { nextRegistrationId } from "@/lib/ids";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export type RegisterState = { error?: string; fieldErrors?: Record<string, string> } | null;
export type LoginState = { error?: string } | null;

const registerSchema = z.object({
  firstName: z.string().trim().min(2, "First name is required").max(60),
  lastName: z.string().trim().min(2, "Last name is required").max(60),
  email: z.string().trim().toLowerCase().email("Enter a valid email"),
  phone: z.string().trim().min(10, "Enter a valid phone number").max(20),
  whatsapp: z.string().trim().min(10, "Enter a valid WhatsApp number").max(20),
  password: z.string().min(8, "Password must be at least 8 characters").max(72),
  state: z.string().trim().min(2, "State is required"),
  school: z.string().trim().min(2, "School is required"),
  currentClass: z.enum(["SS1", "SS2", "SS3", "GRADUATE"]),
  examType: z.enum(["WAEC", "NECO", "JAMB"]),
  examYear: z.string().trim().min(4),
  courseSlug: z.enum(["mathematics", "english", "combined"]),
});

export async function registerAction(_prev: RegisterState, formData: FormData): Promise<RegisterState> {
  const ip = clientIp(await headers());
  if (!rateLimit(`register:${ip}`, 8, 60_000)) {
    return { error: "Too many registration attempts. Please wait a minute and try again." };
  }

  const settings = await getSettings();
  if (settings.registration_open !== "true") {
    return { error: "Registration is currently closed. Please contact us for assistance." };
  }

  const raw = Object.fromEntries(formData.entries());
  const parsed = registerSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { error: "Please correct the highlighted fields.", fieldErrors };
  }
  const data = parsed.data;

  const existing = await prisma.user.findUnique({ where: { email: data.email } });
  if (existing) {
    return { error: "An account with this email already exists. Please log in instead.", fieldErrors: { email: "Email already registered" } };
  }

  const activeYears = (await prisma.examYear.findMany({ where: { isActive: true } })).map((y) => y.year);
  const examYears = settings.exam_years.split(",").map((s) => s.trim()).filter(Boolean);
  const allowedYears = activeYears.length ? activeYears : examYears;
  if (!allowedYears.includes(data.examYear)) {
    return { error: "Selected examination year is not available.", fieldErrors: { examYear: "Choose a listed examination year" } };
  }

  const course = await prisma.course.findUnique({ where: { slug: data.courseSlug } });
  if (!course || !course.isActive) {
    return { error: "Selected course is not available." };
  }

  const regId = await nextRegistrationId(settings.registration_id_prefix, data.examYear);
  const passwordHash = await hashPassword(data.password);

  const user = await prisma.user.create({
    data: {
      regId,
      email: data.email,
      passwordHash,
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone,
      whatsapp: data.whatsapp,
      state: data.state,
      school: data.school,
      currentClass: data.currentClass,
      examType: data.examType,
      examYear: data.examYear,
      role: "STUDENT",
    },
  });

  // Payment record created immediately in PENDING — the course stays locked
  // until an administrator verifies the actual bank credit.
  const reference = `OGL-PAY-${user.id.slice(-6).toUpperCase()}${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  await prisma.payment.create({
    data: {
      reference,
      userId: user.id,
      courseId: course.id,
      amount: course.price,
      status: "PENDING",
      payerName: `${data.firstName} ${data.lastName}`,
    },
  });

  await audit({
    actorId: user.id,
    actorEmail: user.email,
    action: "REGISTER",
    entity: "User",
    entityId: user.id,
    details: `regId=${regId} course=${course.slug} amount=${course.price}`,
  });

  await createSession({
    id: user.id,
    regId: user.regId,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    role: user.role,
  });

  redirect("/register/success");
}

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const ip = clientIp(await headers());
  if (!rateLimit(`login:${ip}`, 10, 60_000)) {
    return { error: "Too many login attempts. Please wait a minute and try again." };
  }

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "");
  if (!email || !password) return { error: "Enter your email and password." };

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return { error: "Invalid email or password." };
  }
  if (user.status !== "ACTIVE") {
    return { error: "This account has been suspended. Please contact support." };
  }

  await audit({ actorId: user.id, actorEmail: user.email, action: "LOGIN", entity: "User", entityId: user.id });

  await createSession({
    id: user.id,
    regId: user.regId,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    role: user.role,
  });

  if (["SUPER_ADMIN", "ADMIN", "INSTRUCTOR"].includes(user.role)) {
    redirect(next.startsWith("/admin") ? next : "/admin");
  } else {
    redirect(next.startsWith("/dashboard") ? next : "/dashboard");
  }
}

export async function logoutAction(): Promise<void> {
  const session = await getSession();
  if (session) {
    await audit({ actorId: session.id, actorEmail: session.email, action: "LOGOUT", entity: "User", entityId: session.id });
  }
  await destroySession();
  redirect("/");
}
