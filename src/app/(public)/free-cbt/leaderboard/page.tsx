import Link from "next/link";
import { Flame, Info, Medal, Trophy } from "lucide-react";
import { getLeaderboard, getStreak, LEADERBOARD_WINDOWS, type LeaderboardWindow } from "@/lib/gamification";
import { requireStudent } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const metadata = { title: "CBT Leaderboard — Oke Ogun Learn" };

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

export default async function PublicLeaderboardPage({
  searchParams,
}: {
  searchParams: Promise<{ w?: string }>;
}) {
  const { w } = await searchParams;
  const window: LeaderboardWindow = LEADERBOARD_WINDOWS.includes(w as LeaderboardWindow)
    ? (w as LeaderboardWindow)
    : "week";

  const session = await requireStudent();
  const [board, streak] = await Promise.all([
    getLeaderboard(session?.id ?? null, window),
    session ? getStreak(session.id) : Promise.resolve(null),
  ]);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">CBT Leaderboard</h1>
          <p className="mt-1 text-sm text-slate-600">
            2 points per correct answer · +10 bonus per A1 session · guests are not ranked
          </p>
        </div>
        <Link href="/free-cbt" className="btn-outline !px-4 !py-2 text-sm">
          Back to practice
        </Link>
      </div>

      {/* window tabs */}
      <div className="flex gap-2">
        {TABS.map((t) => (
          <Link
            key={t.key}
            href={`/free-cbt/leaderboard?w=${t.key}`}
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
              Practice still counts — streaks and badges keep recording quietly and will appear here once leaderboards are enabled.
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* my rank strip (students only) */}
          {session && (
            <div className="card flex flex-wrap items-center justify-between gap-3 !py-4">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-navy font-display text-lg font-bold text-white">
                  {board.myRank ?? "–"}
                </div>
                <div>
                  <p className="font-semibold text-navy">Your rank {board.myRank ? `#${board.myRank}` : "—"}</p>
                  <p className="text-xs text-slate-500">of {board.totalPlayers} ranked players this {window === "all" ? "overall" : window}</p>
                </div>
              </div>
              {streak && streak.currentStreak > 0 && (
                <p className="flex items-center gap-1.5 text-sm font-semibold text-navy">
                  <Flame size={16} className="text-gold" /> {streak.currentStreak}-day streak
                </p>
              )}
              <Link href="/dashboard/leaderboard" className="btn-outline !px-4 !py-2 text-sm">
                <Medal size={16} /> My achievements
              </Link>
            </div>
          )}

          {board.rows.length === 0 ? (
            <div className="card flex items-start gap-3">
              <Info size={20} className="mt-0.5 shrink-0 text-slate-400" />
              <div>
                <p className="font-semibold text-navy">No ranked sessions yet</p>
                <p className="mt-1 text-sm text-slate-600">
                  Be the first — <Link href="/register" className="font-semibold text-navy underline-offset-2 hover:underline">create a free account</Link> and finish a practice session to claim the top spot.
                </p>
              </div>
            </div>
          ) : (
            <div className="card overflow-x-auto !p-0">
              <table className="w-full min-w-[560px] text-sm">
                <thead>
                  <tr className="border-b border-slate-100 text-left text-xs uppercase tracking-wider text-slate-500">
                    <th className="px-4 py-3">#</th>
                    <th className="px-4 py-3">Student</th>
                    <th className="px-4 py-3 text-right">Points</th>
                    <th className="px-4 py-3 text-right">Sessions</th>
                    <th className="px-4 py-3 text-right">Accuracy</th>
                    <th className="px-4 py-3 text-right">A1s</th>
                  </tr>
                </thead>
                <tbody>
                  {board.rows.map((r) => (
                    <tr
                      key={r.userId}
                      className={`border-b border-slate-50 last:border-0 ${r.isMe ? "bg-teal-brand/5" : ""}`}
                    >
                      <td className="px-4 py-3">
                        <span className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${RANK_STYLE[r.rank] ?? "bg-slate-100 text-slate-600"}`}>
                          {r.rank}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-semibold text-navy">{r.name}{r.isMe ? " (you)" : ""}</td>
                      <td className="px-4 py-3 text-right font-bold text-navy">{r.points}</td>
                      <td className="px-4 py-3 text-right text-slate-600">{r.sessions}</td>
                      <td className="px-4 py-3 text-right text-slate-600">{r.accuracy.toFixed(0)}%</td>
                      <td className="px-4 py-3 text-right text-slate-600">{r.a1s}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <p className="flex items-start gap-2 text-xs text-slate-500">
            <Trophy size={14} className="mt-0.5 shrink-0 text-gold" />
            Names are shown as first name + last initial for privacy. Rankings cover logged-in students only.
          </p>
        </>
      )}
    </div>
  );
}
