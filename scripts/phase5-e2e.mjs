// Phase 5 end-to-end test: streaks, badges, leaderboards (gamification).
// Run with server on :3101:  node scripts/phase5-e2e.mjs
// Uses the fresh student prepared by phase5-auth-test.mjs and prisma for
// direct state checks (same DATABASE_URL as the server).
import fs from "node:fs";
import { PrismaClient } from "@prisma/client";

const BASE = "http://localhost:3101";
const studentCookie = fs.readFileSync("/tmp/p5student.txt", "utf8").trim();
const studentId = fs.readFileSync("/tmp/p5studentid.txt", "utf8").trim();
const J = { "Content-Type": "application/json" };
const prisma = new PrismaClient();

let pass = 0, fail = 0;
function check(name, ok, detail = "") {
  if (ok) { pass++; console.log(`  ✓ ${name}${detail ? " — " + detail : ""}`); }
  else { fail++; console.log(`  ✗ ${name}${detail ? " — " + detail : ""}`); }
}

const get = async (path, cookie) => {
  const res = await fetch(BASE + path, { headers: cookie ? { cookie } : {}, redirect: "manual" });
  return { status: res.status, text: await res.text(), headers: res.headers };
};

/** Run one full CBT session as the student; returns the submit response. */
async function runSession(subjectSlug, mode = "QUICK", choice = 0) {
  const q = await fetch(`${BASE}/api/cbt/questions?subject=${subjectSlug}&mode=${mode}&count=10`, {
    headers: { cookie: studentCookie },
  });
  const qb = await q.json();
  if (!q.ok) throw new Error(qb.error || "questions failed");
  const answers = qb.questions.map((qq) => ({ id: qq.id, choice }));
  const res = await fetch(`${BASE}/api/cbt/submit`, {
    method: "POST",
    headers: { ...J, cookie: studentCookie },
    body: JSON.stringify({ attemptId: qb.attemptId, timeSpentSec: 60, answers }),
  });
  return await res.json();
}

function lagosDay(date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos" }).format(date);
}

console.log("── Access control ──");
{
  const lb = await get("/dashboard/leaderboard");
  check("leaderboard requires login", lb.status === 307 || lb.status === 302 || (lb.headers.get("location") ?? "").includes("/login"), `status ${lb.status}`);
  const ach = await get("/dashboard/achievements");
  check("achievements requires login", ach.status === 307 || ach.status === 302 || (ach.headers.get("location") ?? "").includes("/login"), `status ${ach.status}`);
}

console.log("── First session: streak starts, first badge ──");
let expectedPoints = 0;
{
  const r = await runSession("mathematics");
  check("session marked", typeof r.correctCount === "number", `${r.correctCount}/${r.total} correct, grade ${r.grade}`);
  check("streak started at 1", r.streak?.currentStreak === 1 && r.streak?.incremented === true, JSON.stringify(r.streak));
  const codes = (r.newBadges ?? []).map((b) => b.code);
  check("PRACTICE_1 awarded on first session", codes.includes("PRACTICE_1"), codes.join(",") || "none");
  check("QUESTIONS_100 NOT awarded at 10 questions", !codes.includes("QUESTIONS_100"));
  expectedPoints += r.correctCount * 2 + (r.grade === "A1" ? 10 : 0);

  // second session the same day: streak idempotent, no duplicate badge
  const r2 = await runSession("english-language");
  check("streak stays 1 on same day", r2.streak?.currentStreak === 1 && r2.streak?.incremented === false, JSON.stringify(r2.streak));
  const codes2 = (r2.newBadges ?? []).map((b) => b.code);
  check("no duplicate PRACTICE_1", !codes2.includes("PRACTICE_1"), codes2.join(",") || "none new");
  expectedPoints += r2.correctCount * 2 + (r2.grade === "A1" ? 10 : 0);

  // notification written for the badge
  const notif = await prisma.notification.findFirst({ where: { userId: studentId, title: { contains: "Badge earned" } } });
  check("badge notification created", Boolean(notif), notif?.title ?? "none");
  check("notification deep-links to achievements", notif?.link === "/dashboard/achievements");
}

console.log("── Badges: page + catalog ──");
{
  const page = await get("/dashboard/achievements", studentCookie);
  check("achievements page 200", page.status === 200);
  const countMatch = page.text.match(/(\d+)(?:<!-- -->|\s)+of(?:<!-- -->|\s)+(\d+)(?:<!-- -->|\s)+badges earned/);
  check("shows earned count (1 of 21)", countMatch && countMatch[1] === "1" && countMatch[2] === "21", countMatch ? `${countMatch[1]} of ${countMatch[2]}` : "not found");
  check("locked badges show progress", page.text.includes("/10") || page.text.includes("0/10"));
  check("PRACTICE_1 listed as earned", page.text.includes("First Steps"));
  check("badge notification link present in nav", page.text.includes("Achievements"));
  const dbBadges = await prisma.badgeAward.findMany({ where: { userId: studentId } });
  check("only earned badges in DB (PRACTICE_1, possibly A1_FIRST)",
    dbBadges.length >= 1 && dbBadges.every((b) => ["PRACTICE_1", "A1_FIRST"].includes(b.code)),
    dbBadges.map((b) => b.code).join(","));
}

console.log("── Leaderboard: page, points math, masking ──");
{
  const page = await get("/dashboard/leaderboard?w=all", studentCookie);
  check("leaderboard page 200", page.status === 200);
  // the sidebar shell legitimately shows the student their own full name —
  // the privacy requirement is that the LEADERBOARD BODY never does
  // (RSC flight data after </main> also carries the shell props, so bound the slice)
  const mainStart = page.text.indexOf("<main");
  const mainEnd = page.text.indexOf("</main>");
  const mainHtml = mainStart >= 0 && mainEnd > mainStart ? page.text.slice(mainStart, mainEnd) : page.text;
  check("student appears on leaderboard (masked)", mainHtml.includes("Chidera N."), "masked name check");
  check("full last name NOT exposed by leaderboard", !mainHtml.includes("Nwachukwu"));
  check("points formula shown", page.text.includes("2 points per correct answer"));
  const row = page.text.match(/Chidera N\.[\s\S]{0,200}?(\d+)<\/td>/);
  const shownPoints = row ? Number(row[1]) : -1;
  check("points value matches 2×correct (+10 A1 bonus)", shownPoints === expectedPoints, `shown ${shownPoints} vs expected ${expectedPoints}`);
  check("my rank shown", /#1|My rank/.test(page.text), (page.text.match(/My rank[\s\S]{0,80}?#\d+/) || [""])[0].slice(0, 40));

  const week = await get("/dashboard/leaderboard?w=week", studentCookie);
  check("week window includes today's activity", week.text.includes("Chidera N."));
  const month = await get("/dashboard/leaderboard?w=month", studentCookie);
  check("month window includes today's activity", month.text.includes("Chidera N."));
}

console.log("── Streak across days (simulated) ──");
{
  // simulate that the student also studied the previous two days
  const yesterday = lagosDay(new Date(Date.now() - 24 * 3600_000));
  await prisma.userStreak.update({
    where: { userId: studentId },
    data: { currentStreak: 2, longestStreak: 2, lastActiveDate: yesterday },
  });
  const r = await runSession("physics");
  check("streak continues across days → 3", r.streak?.currentStreak === 3 && r.streak?.incremented === true, JSON.stringify(r.streak));
  const codes = (r.newBadges ?? []).map((b) => b.code);
  check("STREAK_3 badge awarded at 3 days", codes.includes("STREAK_3"), codes.join(",") || "none");
  expectedPoints += r.correctCount * 2 + (r.grade === "A1" ? 10 : 0);

  const streakRow = await prisma.userStreak.findUnique({ where: { userId: studentId } });
  check("longest streak tracked", streakRow?.longestStreak === 3, `longest=${streakRow?.longestStreak}`);

  const ach = await get("/dashboard/achievements", studentCookie);
  check("achievements page reflects 3-day streak", ach.text.includes("Warming Up"), "STREAK_3 named 'Warming Up'");
}

console.log("── Guests: no streak, no badges, not ranked ──");
{
  const q = await fetch(`${BASE}/api/cbt/questions?subject=biology&mode=QUICK&count=5`);
  const qb = await q.json();
  if (q.status === 429 && qb.limitReached) {
    check("guest daily quota already used today (limit intact)", true, "skipped: guest limit reached earlier today");
  } else {
    check("guest can start a session", q.ok && qb.questions?.length === 5);
    if (q.ok) {
      const res = await fetch(`${BASE}/api/cbt/submit`, {
        method: "POST",
        headers: J,
        body: JSON.stringify({ attemptId: qb.attemptId, timeSpentSec: 30, answers: qb.questions.map((qq) => ({ id: qq.id, choice: 1 })) }),
      });
      const rb = await res.json();
      check("guest submission marked", res.status === 200 && typeof rb.correctCount === "number");
      check("guest gets no streak", rb.streak === null, JSON.stringify(rb.streak));
      check("guest gets no badges", Array.isArray(rb.newBadges) && rb.newBadges.length === 0, JSON.stringify(rb.newBadges));
      const guestAttempt = await prisma.cbtAttempt.findUnique({ where: { id: qb.attemptId } });
      check("guest attempt is anonymous (no userId)", guestAttempt?.userId === null, `userId=${guestAttempt?.userId}`);
    }
  }
}

console.log("── Kill switch: gamification_enabled=false ──");
{
  await prisma.setting.upsert({
    where: { key: "gamification_enabled" },
    create: { key: "gamification_enabled", value: "false" },
    update: { value: "false" },
  });
  const before = await prisma.badgeAward.count({ where: { userId: studentId } });

  const r = await runSession("chemistry");
  check("submission still marks while gamification off", typeof r.correctCount === "number", `${r.correctCount}/${r.total}`);
  check("no badges while off", (r.newBadges ?? []).length === 0, JSON.stringify(r.newBadges));
  check("no streak surfaced while off", r.streak === null, JSON.stringify(r.streak));

  const lb = await get("/dashboard/leaderboard", studentCookie);
  check("leaderboard shows switched-off notice", lb.status === 200 && /switched off/i.test(lb.text));
  const ach = await get("/dashboard/achievements", studentCookie);
  check("achievements page still renders (paused notice)", ach.status === 200 && /switched off/i.test(ach.text));

  const after = await prisma.badgeAward.count({ where: { userId: studentId } });
  check("no badges were awarded while off", after === before, `${before} → ${after}`);

  // restore
  await prisma.setting.update({ where: { key: "gamification_enabled" }, data: { value: "true" } });
  const r2 = await runSession("chemistry");
  check("streak resumed after re-enable (still same day)", r2.streak?.currentStreak === 3 && r2.streak?.incremented === false, JSON.stringify(r2.streak));

  // clean up: reset setting to default (delete row so SETTING_DEFAULTS applies)
  await prisma.setting.deleteMany({ where: { key: "gamification_enabled" } });
  const enabled = await get("/dashboard/leaderboard", studentCookie);
  check("leaderboard back on after reset", enabled.status === 200 && !/switched off/i.test(enabled.text));
}

console.log("── Leaderboard ranking math across users ──");
{
  // another user with one A1-heavy session? Use the phase4 student (Adaeze) as the
  // second ranked player and verify relative ordering by points from the DB.
  const attempts = await prisma.cbtAttempt.findMany({ where: { userId: { not: null }, submittedAt: { not: null } }, select: { userId: true, correctCount: true, grade: true } });
  const pts = {};
  for (const a of attempts) {
    pts[a.userId] = (pts[a.userId] ?? 0) + a.correctCount * 2 + (a.grade === "A1" ? 10 : 0);
  }
  const page = await get("/dashboard/leaderboard?w=all", studentCookie);
  let okRows = true;
  const names = Object.keys(pts);
  for (const uid of names) {
    const re = new RegExp(`>${pts[uid]}<`);
    if (!re.test(page.text)) okRows = false;
  }
  check("every ranked user's points visible on page", okRows && names.length >= 2, `${names.length} users ranked`);
  const myTotal = pts[studentId] ?? 0;
  const better = names.filter((u) => (pts[u] ?? 0) > myTotal).length;
  const rankShown = page.text.match(/#(\d+)[\s\S]{0,120}?My rank/);
  check("my rank = 1 + count of higher-point users", rankShown && Number(rankShown[1]) === better + 1, `shown #${rankShown?.[1]}, expected #${better + 1}`);
}

console.log("── Regression: earlier phases untouched ──");
{
  const cbt = await get("/api/cbt/questions?subject=mathematics&mode=QUICK&count=5", studentCookie);
  const body = JSON.parse(cbt.text || "null");
  check("CBT still serves questions", body?.questions?.length === 5);
  const dash = await get("/dashboard", studentCookie);
  check("dashboard overview renders with engagement strip", dash.status === 200 && dash.text.includes("streak"), "Phase 5 card visible");
  const p4 = fs.existsSync("/tmp/p4student.txt") ? fs.readFileSync("/tmp/p4student.txt", "utf8").trim() : null;
  if (p4) {
    const certs = await get("/dashboard/certificates", p4);
    check("phase 4 certificates page still 200", certs.status === 200);
    const analytics = await get("/dashboard/analytics", p4);
    check("phase 4 analytics page still 200", analytics.status === 200);
  }
  const jamb = await get("/jamb");
  check("JAMB still not activated", /coming soon|COMING SOON|Coming soon/i.test(jamb.text), "jamb_status unchanged");
}

console.log("── Idempotence: backfill re-run changes nothing ──");
{
  const before = await prisma.badgeAward.findMany({ where: { userId: studentId }, orderBy: { code: "asc" } });
  const { execSync } = await import("node:child_process");
  execSync("npx tsx --import ./scripts/server-only-stub.mjs scripts/gamification-backfill.mjs", { stdio: "pipe", cwd: process.cwd() });
  const after = await prisma.badgeAward.findMany({ where: { userId: studentId }, orderBy: { code: "asc" } });
  check("backfill re-run awards nothing new", before.length === after.length, `${before.length} badges`);
}

await prisma.$disconnect();
console.log(`\nPhase 5 E2E: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
