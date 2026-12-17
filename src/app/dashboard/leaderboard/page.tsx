import Link from "next/link";
import { redirect } from "next/navigation";
import { Flame, Info, Medal, Trophy } from "lucide-react";
import { requireStudent } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getLeaderboard, getStreak, LEADERBOARD_WINDOWS, type LeaderboardWindow } from "@/lib/gamification";

export const dynamic = "force-dynamic";
export const metadata = { title: "Leaderboard" };

const TABS: Array<{ key: LeaderboardWindow; label: string }> = [
  { key: "week", label: "This Week" },
  { key: "month", label: "This Month" },
  { key: "all", label: "All Time" },
];

const RANK_STYLE: Record<number, string> = {
  1: "bg-gold text-navy",
  2: "bg-slate-300 text-navy",
  3: "bg-amber-700 text-white",
};

export default async function LeaderboardPage({
  searchParams,
}: {
  searchParams: Promise<{ w?: string }>;
}) {
  const session = await requireStudent();
  if (!session) redirect("/login");

  const { w } = await searchParams;
  const window: LeaderboardWindow = LEADERBOARD_WINDOWS.includes(w as LeaderboardWindow)
    ? (w as LeaderboardWindow)
    : "week";

  const [board, streak, badgeCount] = await Promise.all([
    getLeaderboard(session.id, window),
    getStreak(session.id),
    prisma.badgeAward.count({ where: { userId: session.id } }),
  ]);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Leaderboard</h1>
          <p className="mt-1 text-sm text-slate-600">
            2 points per correct answer · +10 bonus per A1 session · guests are not ranked
          </p>
        </div>
        <Link href="/dashboard/achievements" className="btn-outline !px-4 !py-2 text-sm">
          <Medal size={16} /> My achievements
        </Link>
      </div>

      {/* window tabs */}
      <div className="flex gap-2">
        {TABS.map((t) => (
          <Link
            key={t.key}
            href={`/dashboard/leaderboard?w=${t.key}`}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              t.key === window ? "bg-navy text-white" : "border border-slate-200 bg-white text-slate-600 hover:border-navy/30"
            }`}
          >
            {t.label}
          </Link>
        ))}
      </div>

      {!board.enabled ? (
        <div className="card flex items-start gap-3">
          <Info size={20} className="mt-0.5 shrink-0 text-slate-400" />
          <div>
            <p className="font-semibold text-navy">Leaderboards are currently switched off</p>
            <p className="mt-1 text-sm text-slate-600">
              Your streaks and badges keep recording quietly and will be waiting for you here.
            </p>
          </div>
        </div>
      ) : board.rows.length === 0 ? (
        <div className="card text-center">
          <Trophy size={32} className="mx-auto text-slate-300" />
          <p className="mt-3 font-semibold text-navy">No results yet for this period</p>
          <p className="mt-1 text-sm text-slate-600">
            Take a CBT practice session to appear on the class leaderboard.
          </p>
          <Link href="/practice" className="btn-primary mt-4 inline-flex">Start practising</Link>
        </div>
      ) : (
        <>
          {/* my summary */}
          <div className="card flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/15 text-gold"><Flame size={22} /></span>
              <div>
                <p className="font-display text-xl font-extrabold text-navy">{streak.currentStreak} day{streak.currentStreak === 1 ? "" : "s"}</p>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Current streak</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-brand/10 text-teal-brand"><Medal size={22} /></span>
              <div>
                <p className="font-display text-xl font-extrabold text-navy">{badgeCount}</p>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Badges earned</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy/10 text-navy"><Trophy size={22} /></span>
              <div>
                <p className="font-display text-xl font-extrabold text-navy">
                  {board.myRank ? `#${board.myRank}` : "—"}
                </p>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">My rank</p>
              </div>
            </div>
            <p className="ml-auto text-xs text-slate-400">{board.totalPlayers} student{board.totalPlayers === 1 ? "" : "s"} ranked</p>
          </div>

          {/* podium for the top 3 */}
          {[...board.rows].filter((r) => r.rank <= 3).length > 0 && (
            <div className="grid gap-3 sm:grid-cols-3">
              {[...board.rows].sort((a, b) => a.rank - b.rank).slice(0, 3).map((r) => (
                <div
                  key={r.userId}
                  className={`card text-center ${r.rank === 1 ? "border-gold/60 !bg-gradient-to-b !from-gold/10 !to-white" : ""} ${r.isMe ? "ring-2 ring-teal-brand" : ""}`}
                >
                  <span className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full font-display text-sm font-extrabold ${RANK_STYLE[r.rank] ?? "bg-slate-100 text-slate-500"}`}>
                    {r.rank}
                  </span>
                  <p className="mt-2 font-semibold text-navy">{r.name}{r.isMe ? " (you)" : ""}</p>
                  <p className="font-display text-2xl font-extrabold text-navy">{r.points}<span className="ml-1 text-xs font-semibold text-slate-400">pts</span></p>
                  <p className="mt-1 text-xs text-slate-500">{r.sessions} session{r.sessions === 1 ? "" : "s"} · {r.accuracy}% accuracy</p>
                </div>
              ))}
            </div>
          )}

          {/* full table */}
          <div className="card overflow-x-auto !p-0">
            <table className="w-full min-w-[540px] text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wider text-slate-500">
                  <th className="px-4 py-3 font-semibold">#</th>
                  <th className="px-4 py-3 font-semibold">Student</th>
                  <th className="px-4 py-3 text-right font-semibold">Points</th>
                  <th className="px-4 py-3 text-right font-semibold">Sessions</th>
                  <th className="px-4 py-3 text-right font-semibold">Accuracy</th>
                  <th className="px-4 py-3 text-right font-semibold">A1s</th>
                </tr>
              </thead>
              <tbody>
                {board.rows.map((r, i) => {
                  const prev = board.rows[i - 1];
                  const separated = prev && r.rank > prev.rank + 1; // my own row appended after top N
                  return (
                    <tr
                      key={r.userId}
                      className={`border-b border-slate-100 last:border-0 ${r.isMe ? "bg-teal-brand/5 font-semibold" : ""} ${separated ? "border-t-2 border-dashed border-slate-200" : ""}`}
                    >
                      <td className="px-4 py-3 text-slate-500">
                        {separated ? "…" : ""}
                        <span className={`ml-1 inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${RANK_STYLE[r.rank] ?? "bg-slate-100 text-slate-500"}`}>{r.rank}</span>
                      </td>
                      <td className="px-4 py-3 text-navy">{r.name}{r.isMe ? <span className="ml-1.5 text-xs font-bold text-teal-brand">YOU</span> : null}</td>
                      <td className="px-4 py-3 text-right font-display font-bold text-navy">{r.points}</td>
                      <td className="px-4 py-3 text-right text-slate-600">{r.sessions}</td>
                      <td className="px-4 py-3 text-right text-slate-600">{r.accuracy}%</td>
                      <td className="px-4 py-3 text-right text-slate-600">{r.a1s}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-slate-400">
            Names are shown as first name + last initial for privacy. Rankings cover logged-in students only.
          </p>
        </>
      )}
    </div>
  );
}
