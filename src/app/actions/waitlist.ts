"use server";

import { z } from "zod";
import { prisma } from "@/lib/db";
import { rateLimit, clientIp } from "@/lib/rate-limit";
import { headers } from "next/headers";

export type WaitlistState = { error?: string; success?: string } | null;

const schema = z.object({
  fullName: z.string().trim().min(3, "Enter your full name").max(80),
  email: z.string().trim().toLowerCase().email("Enter a valid email"),
  phone: z.string().trim().min(10, "Enter a valid phone number").max(20),
  subjects: z.array(z.string()).min(1, "Select at least one subject").max(8),
});

export async function waitlistAction(_prev: WaitlistState, formData: FormData): Promise<WaitlistState> {
  const ip = clientIp(await headers());
  if (!rateLimit(`waitlist:${ip}`, 5, 60_000)) return { error: "Too many submissions. Please wait a minute." };

  const subjects = formData.getAll("subjects").map(String).filter(Boolean);
  const parsed = schema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    subjects,
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const existing = await prisma.waitlistEntry.findUnique({ where: { email: parsed.data.email } });
  if (existing) return { error: "This email is already on the JAMB waitlist." };

  await prisma.waitlistEntry.create({
    data: {
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      subjects: JSON.stringify(parsed.data.subjects),
    },
  });
  return { success: "You are on the JAMB waitlist. We will contact you when registration opens." };
}
