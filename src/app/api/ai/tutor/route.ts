import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requireStudent } from "@/lib/auth";
import { hasActiveEntitlement } from "@/lib/entitlements";
import { getSettings } from "@/lib/settings";
import { rateLimit, clientIp } from "@/lib/rate-limit";
import { answerTutorQuestion } from "@/lib/ai/providers";
import type { TutorSource, TutorTurn } from "@/lib/ai/providers";

export const dynamic = "force-dynamic";

const schema = z.object({
  lessonId: z.string().min(1),
  question: z.string().trim().min(4).max(600),
});

// Course slug → Memory Box subject mapping (verified revision material)
const COURSE_SUBJECT: Record<string, string> = {
  mathematics: "Mathematics",
  english: "English Language",
  combined: "", // both; handled below
};

export async function POST(req: Request) {
  const session = await requireStudent();
  if (!session) return NextResponse.json({ error: "Not logged in." }, { status: 401 });

  const settings = await getSettings();
  if (settings.ai_classroom_enabled !== "true" || settings.ai_tutor_enabled !== "true") {
    return NextResponse.json({ error: "The AI tutor is currently disabled by the school." }, { status: 403 });
  }

  // Burst guard (seconds-scale abuse) — the daily quota is DB-based below.
  if (!rateLimit(`tutor:${session.id}`, 5, 30_000)) {
    return NextResponse.json({ error: "Please wait a moment before asking again." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Ask a question of 4–600 characters." }, { status: 400 });
  const { lessonId, question } = parsed.data;

  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    include: { course: { select: { id: true, slug: true, name: true } } },
  });
  if (!lesson || !lesson.isPublished) return NextResponse.json({ error: "Lesson not found." }, { status: 404 });

  // Server-side entitlement enforcement — the tutor is inside paid lessons.
  const entitled = await hasActiveEntitlement(session.id, lesson.course.slug);
  if (!entitled) return NextResponse.json({ error: "You need active access to this course." }, { status: 403 });

  // Daily quota (DB-based — survives restarts; configurable in admin settings)
  const limit = Number(settings.ai_tutor_daily_limit ?? 20);
  const dayStart = new Date();
  dayStart.setHours(0, 0, 0, 0);
  const usedToday = await prisma.aiTutorMessage.count({
    where: { userId: session.id, role: "STUDENT", createdAt: { gte: dayStart } },
  });
  if (usedToday >= limit) {
    return NextResponse.json(
      { error: `You have reached today's AI tutor limit (${limit} questions). Come back tomorrow — or ask in the next live class.`, limitReached: true },
      { status: 429 },
    );
  }

  // Verified context for the tutor
  const keywords = lesson.keywords ? (JSON.parse(lesson.keywords) as string[]) : [];
  const ctx = {
    lessonTitle: lesson.title,
    subjectName: lesson.course.name,
    notes: lesson.notes ?? "",
    summary: lesson.summary,
    tutorNotes: lesson.tutorNotes,
    keywords,
  };

  let extraSources: TutorSource[] = [];
  if (lesson.course.slug === "combined") {
    const items = await prisma.memoryBoxItem.findMany({ where: { isActive: true }, take: 12, include: { subject: { select: { name: true } } } });
    extraSources = items.map((m) => ({ label: `Memory Box — ${m.subject.name}`, text: `${m.title}: ${m.content}` }));
  } else {
    const subjectName = COURSE_SUBJECT[lesson.course.slug];
    if (subjectName) {
      const items = await prisma.memoryBoxItem.findMany({
        where: { isActive: true, subject: { name: subjectName } },
        include: { subject: { select: { name: true } } },
      });
      extraSources = items.map((m) => ({ label: `Memory Box — ${m.subject.name}`, text: `${m.title}: ${m.content}` }));
    }
  }

  const history: TutorTurn[] = (
    await prisma.aiTutorMessage.findMany({
      where: { userId: session.id, lessonId },
      orderBy: { createdAt: "desc" },
      take: 6,
    })
  ).reverse().map((m) => ({ role: m.role === "STUDENT" ? "STUDENT" : "TUTOR", content: m.content }));

  const providerSetting = (settings.ai_tutor_provider === "zai" || settings.ai_tutor_provider === "local"
    ? settings.ai_tutor_provider
    : "auto") as "auto" | "zai" | "local";

  let answer;
  try {
    answer = await answerTutorQuestion(ctx, question, extraSources, history, providerSetting);
  } catch {
    return NextResponse.json({ error: "The tutor is unavailable right now. Please try again shortly." }, { status: 503 });
  }

  // Persist the exchange (monitoring + history). Only the platform records it —
  // no student PII beyond the platform's own user id goes to any provider.
  await prisma.aiTutorMessage.createMany({
    data: [
      { userId: session.id, lessonId, role: "STUDENT", content: question.slice(0, 600), provider: answer.provider },
      { userId: session.id, lessonId, role: "TUTOR", content: answer.content.slice(0, 4000), provider: answer.provider },
    ],
  });

  void clientIp(req.headers); // available for abuse forensics; not persisted per-question
  const remaining = Math.max(0, limit - (usedToday + 1));
  return NextResponse.json({
    answer: answer.content,
    provider: answer.provider,
    sources: answer.sources,
    remainingToday: remaining,
    history: [
      ...history,
      { role: "STUDENT" as const, content: question },
      { role: "TUTOR" as const, content: answer.content },
    ],
  });
}
