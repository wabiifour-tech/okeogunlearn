import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { getSettings } from "@/lib/settings";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { mulberry32, hashSeed, shuffle } from "@/lib/rng";

export const dynamic = "force-dynamic";

/**
 * Serves practice questions. Correct answers are NEVER sent to the client —
 * marking happens server-side in /api/cbt/submit.
 *
 * Modes: QUICK | TOPIC | TIMED | MOCK | DAILY | MISTAKES | BOOKMARKS
 * Filters: topic (TOPIC), level SS1|SS2|SS3 (YEAR), style WAEC|NECO.
 * Every request shuffles server-side with a fresh seed, so repeated sessions
 * never repeat the same question order or selection. Only the selected
 * questions (≤40) are ever loaded into the browser — never the full bank.
 */
export async function GET(req: NextRequest) {
  const ip = clientIp(req.headers);
  if (!rateLimit(`cbt-get:${ip}`, 30, 60_000)) {
    return NextResponse.json({ error: "Too many requests. Slow down." }, { status: 429 });
  }

  const sp = req.nextUrl.searchParams;
  const subjectSlug = sp.get("subject") ?? "";
  const mode = sp.get("mode") ?? "QUICK";
  const topic = sp.get("topic") ?? undefined;
  const level = sp.get("level") ?? undefined; // SS1 | SS2 | SS3
  const style = sp.get("style") ?? undefined; // WAEC | NECO
  const requested = Number(sp.get("count") ?? 10);

  const subject = await prisma.subject.findUnique({ where: { slug: subjectSlug } });
  if (!subject || !subject.isActive) {
    return NextResponse.json({ error: "Subject not found." }, { status: 404 });
  }

  const session = await getSession();
  const settings = await getSettings();
  const guestLimit = Number(settings.guest_daily_limit) || 10;
  const studentLimit = Math.max(50, Number(settings.student_daily_limit) || 50);

  // Daily usage enforcement (guests only)
  const day = new Date().toISOString().slice(0, 10);
  let questionsAllowed = Math.min(requested, studentLimit);
  let dailyRemaining: number | null = null;
  if (!session) {
    const usage = await prisma.guestUsage.findUnique({
      where: { day_fingerprint: { day, fingerprint: ip } },
    });
    const remaining = Math.max(0, guestLimit - (usage?.count ?? 0));
    if (remaining <= 0) {
      return NextResponse.json(
        { error: `Daily free limit reached (${guestLimit} questions). Register for extended practice.`, limitReached: true },
        { status: 429 },
      );
    }
    questionsAllowed = Math.min(requested, remaining);
  }

  // ── Build the candidate pool ──
  // MISTAKES / BOOKMARKS are logged-in-only and come from the user's records.
  if ((mode === "MISTAKES" || mode === "BOOKMARKS") && !session) {
    return NextResponse.json(
      { error: mode === "MISTAKES" ? "The mistake bank needs an account — register or sign in." : "Bookmarks need an account — register or sign in.", needsAuth: true },
      { status: 401 },
    );
  }

  // Topic-level year mapping (SS1/SS2/SS3/GENERAL) for year-based CBT
  let levelTopics: string[] | null = null;
  if (level) {
    const curr = await prisma.curriculumTopic.findMany({
      where: { subjectId: subject.id, level },
      select: { title: true },
    });
    levelTopics = curr.map((t) => t.title);
    if (!levelTopics.length) {
      return NextResponse.json({ error: `No topics mapped to ${level} for this subject yet.` }, { status: 400 });
    }
  }

  let ids: string[] = [];
  if (mode === "MISTAKES") {
    const items = await prisma.mistakeItem.findMany({
      where: { userId: session!.id, resolved: false, question: { subjectId: subject.id, isActive: true } },
      select: { questionId: true, lastWrongAt: true },
      orderBy: { lastWrongAt: "desc" },
      take: 400,
    });
    ids = items.map((m) => m.questionId);
  } else if (mode === "BOOKMARKS") {
    const items = await prisma.bookmark.findMany({
      where: { userId: session!.id, question: { subjectId: subject.id, isActive: true } },
      select: { questionId: true },
      orderBy: { createdAt: "desc" },
      take: 400,
    });
    ids = items.map((m) => m.questionId);
  } else {
    const where = {
      subjectId: subject.id,
      isActive: true,
      ...(topic ? { topic } : {}),
      ...(style ? { examType: style } : {}),
      ...(levelTopics ? { topic: { in: levelTopics } } : {}),
    };
    const pool = await prisma.question.findMany({ where, select: { id: true } });
    ids = pool.map((p) => p.id);
  }

  if (!ids.length) {
    return NextResponse.json(
      { error: mode === "MISTAKES" ? "Your mistake bank is empty — answer a practice session first." : mode === "BOOKMARKS" ? "No bookmarked questions yet — tap the bookmark icon during practice." : "No questions match this filter." },
      { status: 404 },
    );
  }

  // ── Deterministic-but-fresh selection ──
  // DAILY mode: seeded by the date so everyone gets the same set that day.
  // Other modes: seeded by time so every session is a different combination.
  const seedSource = mode === "DAILY" ? `daily::${day}::${subjectSlug}::${topic ?? "all"}::${level ?? "any"}::${style ?? "any"}` : `session::${Date.now()}::${Math.random()}`;
  const rng = mulberry32(hashSeed(seedSource));
  const selectedIds = shuffle(rng, ids).slice(0, Math.min(questionsAllowed, 40));
  const rows = await prisma.question.findMany({ where: { id: { in: selectedIds } } });
  const byId = new Map(rows.map((r) => [r.id, r]));
  const selected = selectedIds.map((id) => byId.get(id)!).filter(Boolean);

  if (!session) {
    const updated = await prisma.guestUsage.upsert({
      where: { day_fingerprint: { day, fingerprint: ip } },
      create: { day, fingerprint: ip, count: selected.length },
      update: { count: { increment: selected.length } },
    });
    dailyRemaining = Math.max(0, guestLimit - updated.count);
  }

  const attempt = await prisma.cbtAttempt.create({
    data: {
      userId: session?.id ?? null,
      subjectId: subject.id,
      mode,
      topic: topic ?? null,
      totalQuestions: selected.length,
      correctCount: 0,
      scorePercent: 0,
    },
  });

  return NextResponse.json({
    attemptId: attempt.id,
    subject: { name: subject.name, slug: subject.slug },
    mode,
    dailyRemaining,
    questions: selected.map((q, idx) => ({
      index: idx,
      id: q.id,
      topic: q.topic,
      text: q.questionText,
      options: JSON.parse(q.options) as string[],
      isVerifiedPast: q.isVerifiedPast,
      sourceLabel: q.sourceLabel,
      difficulty: q.difficulty,
      examType: q.examType,
    })),
  });
}
