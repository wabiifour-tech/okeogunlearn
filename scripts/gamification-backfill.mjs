/**
 * Phase 5 gamification backfill — replays existing student activity so
 * streaks and badges reflect the past (not just from now on).
 *
 * Replay rules
 *  - Study events = submitted CBT attempts + completed lessons, per user,
 *    ordered chronologically; the streak engine is fed each event date
 *    (same-day events are idempotent).
 *  - Badges are then checked once per user against final metrics.
 *  - Re-running is safe: streaks converge, badge awards are unique.
 *
 * Run against the DB you want (DATABASE_URL):
 *   npx tsx --import ./scripts/server-only-stub.mjs scripts/gamification-backfill.mjs
 */
import { PrismaClient } from "@prisma/client";
import { lagosDayKey, recordStreakActivity, checkAndAwardBadges } from "../src/lib/gamification";

const prisma = new PrismaClient();

async function main() {
  const [attempts, lessons] = await Promise.all([
    prisma.cbtAttempt.findMany({
      where: { userId: { not: null }, submittedAt: { not: null } },
      select: { userId: true, submittedAt: true },
    }),
    prisma.lessonProgress.findMany({ select: { userId: true, completedAt: true } }),
  ]);

  // group events by user, chronological
  const eventsByUser = new Map();
  const push = (userId, at) => {
    const list = eventsByUser.get(userId) ?? [];
    list.push(at);
    eventsByUser.set(userId, list);
  };
  for (const a of attempts) push(a.userId, a.submittedAt);
  for (const l of lessons) push(l.userId, l.completedAt);

  console.log(`Users with study activity: ${eventsByUser.size}`);

  for (const [userId, events] of eventsByUser) {
    const user = await prisma.user.findUnique({ where: { id: userId }, select: { regId: true } });
    events.sort((a, b) => a.getTime() - b.getTime());
    // replay chronologically; collapse to one event per distinct Lagos day
    let lastDay = "";
    for (const e of events) {
      const day = lagosDayKey(e);
      if (day === lastDay) continue;
      lastDay = day;
      await recordStreakActivity(userId, e);
    }
    const before = await prisma.badgeAward.count({ where: { userId } });
    const awarded = await checkAndAwardBadges(userId);
    const after = await prisma.badgeAward.count({ where: { userId } });
    console.log(
      `  ${user?.regId ?? userId}: ${events.length} events across ${new Set(events.map((e) => lagosDayKey(e))).size} days → streak replayed, badges ${before}→${after} (+${awarded.length} new)`,
    );
  }

  console.log("Backfill complete.");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
