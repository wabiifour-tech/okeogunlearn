import "server-only";
import { prisma } from "./db";
import { getSetting } from "./settings";
import { audit } from "./audit";
import { BADGE_CATALOG, BADGES_BY_CODE, type BadgeDef, type BadgeMetric } from "./badges";

/**
 * Phase 5 — Gamification engine: study streaks, badges, leaderboards.
 *
 * Design notes
 * - Day boundaries use the Africa/Lagos calendar (WAT, fixed UTC+1 — no DST),
 *   so a study day is what a Nigerian student would call a day.
 * - Streaks and badges are idempotent: safe to call on every CBT submission
 *   and lesson completion; a badge is never awarded twice.
 * - Leaderboard points are computed only from stored attempt columns:
 *     2 points per correct answer + 10 bonus per A1-graded session.
 * - Everything here is gated by the `gamification_enabled` platform setting.
 */

export const LEADERBOARD_WINDOWS = ["week", "month", "all"] as const;
export type LeaderboardWindow = (typeof LEADERBOARD_WINDOWS)[number];

const LAGOS_OFFSET = "+01:00"; // WAT, fixed — no daylight saving

export function lagosDayKey(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos" }).format(date);
}

function dayKeyToUtc(dayKey: string): Date {
  return new Date(`${dayKey}T00:00:00${LAGOS_OFFSET}`);
}

function previousDayKey(dayKey: string): string {
  // operate at noon so any rounding can never jump a calendar day
  const noon = new Date(`${dayKey}T12:00:00${LAGOS_OFFSET}`);
  return lagosDayKey(new Date(noon.getTime() - 24 * 3600_000));
}

export async function isGamificationEnabled(): Promise<boolean> {
  return (await getSetting("gamification_enabled")) !== "false";
}

// ─────────────────────────── Streaks ───────────────────────────

export type StreakState = {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  incremented: boolean;
};

/** Read-only streak state (0 / null when the student has never studied). */
export async function getStreak(userId: string): Promise<StreakState> {
  const row = await prisma.userStreak.findUnique({ where: { userId } });
  return {
    currentStreak: row?.currentStreak ?? 0,
    longestStreak: row?.longestStreak ?? 0,
    lastActiveDate: row?.lastActiveDate ?? null,
    incremented: false,
  };
}

/**
 * Record one study activity (CBT submission or lesson completion) and advance
 * the streak. Idempotent within a Lagos calendar day.
 */
export async function recordStreakActivity(userId: string, at: Date = new Date()): Promise<StreakState> {
  const day = lagosDayKey(at);
  const existing = await prisma.userStreak.findUnique({ where: { userId } });

  if (!existing) {
    await prisma.userStreak.create({
      data: { userId, currentStreak: 1, longestStreak: 1, lastActiveDate: day },
    });
    return { currentStreak: 1, longestStreak: 1, lastActiveDate: day, incremented: true };
  }

  if (existing.lastActiveDate === day) {
    return { currentStreak: existing.currentStreak, longestStreak: existing.longestStreak, lastActiveDate: day, incremented: false };
  }

  const continues = existing.lastActiveDate === previousDayKey(day);
  const current = continues ? existing.currentStreak + 1 : 1;
  const longest = Math.max(existing.longestStreak, current);
  await prisma.userStreak.update({
    where: { userId },
    data: { currentStreak: current, longestStreak: longest, lastActiveDate: day },
  });
  return { currentStreak: current, longestStreak: longest, lastActiveDate: day, incremented: true };
}

// ─────────────────────────── Badge engine ───────────────────────────

export type BadgeMetrics = Record<BadgeMetric, number>;

/** All badge metrics for one student, from real stored activity only. */
export async function getBadgeMetrics(userId: string): Promise<BadgeMetrics> {
  const [attempts, streak, lessons, certificates, resolved] = await Promise.all([
    prisma.cbtAttempt.findMany({
      where: { userId, submittedAt: { not: null } },
      select: { subjectId: true, grade: true, scorePercent: true, totalQuestions: true, details: true },
    }),
    prisma.userStreak.findUnique({ where: { userId } }),
    prisma.lessonProgress.count({ where: { userId } }),
    prisma.certificate.count({ where: { userId } }),
    prisma.mistakeItem.count({ where: { userId, resolved: true } }),
  ]);

  let questionsAnswered = 0;
  let perfectSessions = 0;
  let a1Sessions = 0;
  const subjects = new Set<string>();
  for (const a of attempts) {
    subjects.add(a.subjectId);
    if (a.grade === "A1") a1Sessions += 1;
    let answered = 0;
    try {
      const details = JSON.parse(a.details) as Array<{ chosen: number | null }>;
      answered = details.filter((d) => d.chosen !== null && d.chosen >= 0).length;
    } catch {
      answered = 0;
    }
    questionsAnswered += answered;
    if (a.scorePercent === 100 && answered >= 10) perfectSessions += 1;
  }

  return {
    sessions: attempts.length,
    questionsAnswered,
    perfectSessions,
    a1Sessions,
    streakDays: streak?.currentStreak ?? 0,
    subjectsPracticed: subjects.size,
    lessonsCompleted: lessons,
    certificates,
    mistakesResolved: resolved,
  };
}

/**
 * Check every catalog badge against the student's metrics and award any that
 * are newly earned. Idempotent; returns only the badges awarded by THIS call.
 */
export async function checkAndAwardBadges(userId: string): Promise<BadgeDef[]> {
  if (!(await isGamificationEnabled())) return [];

  const [metrics, awarded] = await Promise.all([
    getBadgeMetrics(userId),
    prisma.badgeAward.findMany({ where: { userId }, select: { code: true } }),
  ]);
  const already = new Set(awarded.map((a) => a.code));

  const fresh: BadgeDef[] = [];
  for (const badge of BADGE_CATALOG) {
    if (already.has(badge.code)) continue;
    if (metrics[badge.metric] >= badge.goal) fresh.push(badge);
  }
  if (fresh.length === 0) return [];

  const user = await prisma.user.findUnique({ where: { id: userId }, select: { email: true } });
  const saved: BadgeDef[] = [];
  for (const badge of fresh) {
    try {
      await prisma.badgeAward.create({ data: { userId, code: badge.code } });
      saved.push(badge);
      await prisma.notification.create({
        data: {
          userId,
          title: `Badge earned: ${badge.name}`,
          body: `${badge.description} Keep it up!`,
          link: "/dashboard/achievements",
        },
      });
      if (user) {
        await audit({
          actorId: userId,
          actorEmail: user.email,
          action: "BADGE_AWARDED",
          entity: "BadgeAward",
          entityId: badge.code,
          details: `badge=${badge.code}`,
        }).catch(() => {}); // audit failure must never block an award
      }
    } catch {
      // unique race (concurrent submissions) — the badge already exists, skip
    }
  }
  return saved;
}

// ─────────────────────────── Achievements overview ───────────────────────────

export type Achievement = {
  badge: BadgeDef;
  earned: boolean;
  awardedAt: Date | null;
  progress: number; // current metric value
};

export async function getAchievements(userId: string): Promise<{ metrics: BadgeMetrics; achievements: Achievement[] }> {
  const [metrics, awards] = await Promise.all([
    getBadgeMetrics(userId),
    prisma.badgeAward.findMany({ where: { userId }, select: { code: true, awardedAt: true } }),
  ]);
  const byCode = new Map(awards.map((a) => [a.code, a.awardedAt]));
  return {
    metrics,
    achievements: BADGE_CATALOG.map((badge) => ({
      badge,
      earned: byCode.has(badge.code),
      awardedAt: byCode.get(badge.code) ?? null,
      progress: Math.min(metrics[badge.metric], badge.goal),
    })),
  };
}

// ─────────────────────────── Leaderboard ───────────────────────────

export const LEADERBOARD_TOP_N = 20;

export type LeaderboardRow = {
  rank: number;
  userId: string;
  name: string; // masked: first name + last initial
  points: number;
  sessions: number;
  correct: number;
  accuracy: number; // 0-100
  a1s: number;
  isMe: boolean;
};

export function leaderboardWindowStart(window: LeaderboardWindow): Date | null {
  const today = lagosDayKey(new Date());
  if (window === "week") {
    const start = dayKeyToUtc(today); // today 00:00 Lagos as a UTC instant
    // Lagos is a fixed +1h ahead of UTC → its weekday = weekday of (instant + 1h)
    const lagosWeekday = new Date(start.getTime() + 3600_000).getUTCDay(); // 0=Sun … 6=Sat
    const back = (lagosWeekday + 6) % 7; // Monday → 0 back
    return new Date(start.getTime() - back * 86_400_000);
  }
  if (window === "month") {
    return dayKeyToUtc(today.slice(0, 7) + "-01");
  }
  return null; // all time
}

/**
 * Class leaderboard. Points = 2 per correct answer + 10 per A1 session.
 * Only logged-in students appear (guests never do); names are masked to
 * first name + last initial. Returns the top N plus the caller's own row.
 */
export async function getLeaderboard(
  userId: string | null,
  window: LeaderboardWindow = "all",
): Promise<{ enabled: boolean; rows: LeaderboardRow[]; myRank: number | null; totalPlayers: number }> {
  const enabled = await isGamificationEnabled();
  if (!enabled) return { enabled: false, rows: [], myRank: null, totalPlayers: 0 };

  const since = leaderboardWindowStart(window);
  const attempts = await prisma.cbtAttempt.findMany({
    where: {
      userId: { not: null },
      submittedAt: { not: null, ...(since ? { gte: since } : {}) },
    },
    select: { userId: true, correctCount: true, totalQuestions: true, grade: true },
  });

  const agg = new Map<string, { points: number; sessions: number; correct: number; total: number; a1s: number }>();
  for (const a of attempts) {
    const uid = a.userId as string;
    let row = agg.get(uid);
    if (!row) {
      row = { points: 0, sessions: 0, correct: 0, total: 0, a1s: 0 };
      agg.set(uid, row);
    }
    row.sessions += 1;
    row.correct += a.correctCount;
    row.total += a.totalQuestions;
    row.points += a.correctCount * 2;
    if (a.grade === "A1") {
      row.a1s += 1;
      row.points += 10;
    }
  }

  const userIds = [...agg.keys()];
  const users = await prisma.user.findMany({
    where: { id: { in: userIds } },
    select: { id: true, firstName: true, lastName: true, status: true },
  });
  const masked = new Map(users.map((u) => [u.id, `${u.firstName} ${u.lastName.charAt(0).toUpperCase()}.`]));

  type Full = LeaderboardRow & { rawName: string };
  const all: Full[] = userIds.map((uid) => {
    const a = agg.get(uid)!;
    return {
      rank: 0,
      userId: uid,
      name: masked.get(uid) ?? "Student",
      rawName: masked.get(uid) ?? "Student",
      points: a.points,
      sessions: a.sessions,
      correct: a.correct,
      accuracy: a.total > 0 ? Math.round((a.correct / a.total) * 1000) / 10 : 0,
      a1s: a.a1s,
      isMe: uid === userId,
    };
  });

  all.sort((x, y) => y.points - x.points || y.correct - x.correct || x.sessions - y.sessions || x.rawName.localeCompare(y.rawName));
  all.forEach((r, i) => (r.rank = i + 1));

  const myRank = userId ? all.find((r) => r.userId === userId)?.rank ?? null : null;
  const top = all.slice(0, LEADERBOARD_TOP_N);
  const mine = userId ? all.find((r) => r.userId === userId && !top.includes(r)) : undefined;

  const rows = mine ? [...top, mine] : top;
  return { enabled: true, rows, myRank, totalPlayers: all.length };
}

/** Convenience for overview cards. */
export function badgeDefFor(code: string): BadgeDef | undefined {
  return BADGES_BY_CODE[code];
}
