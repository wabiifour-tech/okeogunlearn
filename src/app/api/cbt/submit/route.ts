import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { checkAndAwardBadges, isGamificationEnabled, recordStreakActivity } from "@/lib/gamification";

export const dynamic = "force-dynamic";

type SubmittedAnswer = { id: string; choice: number | null };

/** WAEC objective-paper grade bands (A1 best → F9 fail). */
function waecGrade(percent: number): string {
  if (percent >= 75) return "A1";
  if (percent >= 70) return "B2";
  if (percent >= 65) return "B3";
  if (percent >= 60) return "C4";
  if (percent >= 55) return "C5";
  if (percent >= 50) return "C6";
  if (percent >= 45) return "D7";
  if (percent >= 40) return "E8";
  return "F9";
}

/** Server-side marking: grades answers, records the attempt (with WAEC grade),
 *  updates the mistake bank for logged-in students, returns full results. */
export async function POST(req: NextRequest) {
  const ip = clientIp(req.headers);
  if (!rateLimit(`cbt-submit:${ip}`, 30, 60_000)) {
    return NextResponse.json({ error: "Too many requests. Slow down." }, { status: 429 });
  }

  const body = (await req.json().catch(() => null)) as
    | { attemptId?: string; timeSpentSec?: number; answers?: SubmittedAnswer[] }
    | null;
  if (!body?.attemptId || !Array.isArray(body.answers)) {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }

  const attempt = await prisma.cbtAttempt.findUnique({ where: { id: body.attemptId } });
  if (!attempt) return NextResponse.json({ error: "Attempt not found." }, { status: 404 });
  if (attempt.submittedAt) return NextResponse.json({ error: "Attempt already submitted." }, { status: 409 });

  const session = await getSession();
  // Ownership: guests may only submit their own attempt; users likewise.
  if (attempt.userId && attempt.userId !== session?.id) {
    return NextResponse.json({ error: "Not permitted." }, { status: 403 });
  }

  const questionIds = body.answers.map((a) => a.id);
  const questions = await prisma.question.findMany({ where: { id: { in: questionIds } } });
  const qMap = new Map(questions.map((q) => [q.id, q]));

  const results = body.answers.map((a) => {
    const q = qMap.get(a.id);
    const correct = !!q && a.choice === q.correctIndex;
    return {
      id: a.id,
      topic: q?.topic ?? "",
      text: q?.questionText ?? "",
      options: q ? (JSON.parse(q.options) as string[]) : [],
      chosen: a.choice,
      correctIndex: q?.correctIndex ?? -1,
      correct,
      explanation: q?.explanation ?? "",
      isVerifiedPast: q?.isVerifiedPast ?? false,
      sourceLabel: q?.sourceLabel ?? "",
    };
  });

  const answered = results.filter((r) => r.chosen !== null && r.chosen >= 0);
  const correctCount = results.filter((r) => r.correct).length;
  const scorePercent = results.length ? Math.round((correctCount / results.length) * 1000) / 10 : 0;
  const grade = waecGrade(scorePercent);
  const timeSpent = Math.max(0, Math.min(7200, Number(body.timeSpentSec ?? 0)));

  await prisma.cbtAttempt.update({
    where: { id: attempt.id },
    data: {
      correctCount,
      scorePercent,
      grade,
      durationSec: attempt.durationSec ?? null,
      timeSpentSec: timeSpent,
      submittedAt: new Date(),
      details: JSON.stringify(results),
    },
  });

  // Mistake bank for logged-in students
  if (session) {
    for (const r of results.filter((x) => !x.correct && x.chosen !== null && x.chosen >= 0)) {
      await prisma.mistakeItem.upsert({
        where: { userId_questionId: { userId: session.id, questionId: r.id } },
        create: { userId: session.id, questionId: r.id, wrongCount: 1 },
        update: { wrongCount: { increment: 1 }, lastWrongAt: new Date(), resolved: false },
      });
    }
    // questions answered correctly clear any prior mistake entry
    for (const r of results.filter((x) => x.correct)) {
      await prisma.mistakeItem.updateMany({
        where: { userId: session.id, questionId: r.id },
        data: { resolved: true },
      });
    }
  }

  // Phase 5 gamification: streak + badges for logged-in students.
  // Must never break marking — failures are swallowed. When the feature is
  // switched off, the streak still records quietly but nothing is surfaced.
  let streakInfo: { currentStreak: number; longestStreak: number; incremented: boolean } | null = null;
  let newBadges: Array<{ code: string; name: string; description: string }> = [];
  if (session) {
    try {
      const streak = await recordStreakActivity(session.id);
      if (await isGamificationEnabled()) {
        streakInfo = streak;
        const awarded = await checkAndAwardBadges(session.id);
        newBadges = awarded.map((b) => ({ code: b.code, name: b.name, description: b.description }));
      }
    } catch {
      // gamification is best-effort
    }
  }

  return NextResponse.json({
    total: results.length,
    answered: answered.length,
    correctCount,
    scorePercent,
    grade,
    gradeScale: "WAEC A1–F9 (A1 ≥ 75, B2 ≥ 70, B3 ≥ 65, C4 ≥ 60, C5 ≥ 55, C6 ≥ 50, D7 ≥ 45, E8 ≥ 40, F9 < 40)",
    results,
    streak: streakInfo,
    newBadges,
  });
}
