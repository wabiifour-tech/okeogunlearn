/**
 * Unit check for the Phase 5 gamification date math (Lagos day keys, week start).
 * Run: node --import ./scripts/server-only-stub.mjs scripts/gamification-math-test.mjs
 */
import { lagosDayKey, leaderboardWindowStart } from "../src/lib/gamification";

let failures = 0;
function eq(label, got, want) {
  const ok = got === want;
  if (!ok) failures++;
  console.log(`${ok ? "PASS" : "FAIL"} ${label}: got=${got} want=${want}`);
}

// Lagos is UTC+1: 2026-12-17T23:30Z is already 2026-12-18 in Lagos
eq("lagosDayKey(23:30Z) rolls to next day", lagosDayKey(new Date("2026-12-17T23:30:00Z")), "2026-12-18");
// 2026-12-18T00:30Z is 01:30 Lagos same date
eq("lagosDayKey(00:30Z) same day", lagosDayKey(new Date("2026-12-18T00:30:00Z")), "2026-12-18");
// fixed-in-time check: known instant
eq("lagosDayKey epoch noon", lagosDayKey(new Date("2026-06-15T12:00:00Z")), "2026-06-15");

// Week start: 2026-12-18 is a Friday. Monday of that week is 2026-12-14 00:00 Lagos = 2026-12-13T23:00Z
const ws = leaderboardWindowStart("week");
eq("week start (Friday 2026-12-18 → Monday)", ws?.toISOString(), "2026-12-13T23:00:00.000Z");

// Month start: December 2026 → 2026-12-01 00:00 Lagos = 2026-11-30T23:00Z
const ms = leaderboardWindowStart("month");
eq("month start", ms?.toISOString(), "2026-11-30T23:00:00.000Z");

// All time
eq("all time has no start", leaderboardWindowStart("all"), null);

// Monday edge: pretend today is Monday 2026-12-14 — recompute formula directly
const monday = new Date("2026-12-13T23:00:00.000Z");
const lagosWeekday = new Date(monday.getTime() + 3600_000).getUTCDay();
eq("Monday weekday back=0", (lagosWeekday + 6) % 7, 0);

process.exit(failures ? 1 : 0);
