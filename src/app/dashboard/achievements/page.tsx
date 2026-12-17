import Link from "next/link";
import { redirect } from "next/navigation";
import { Check, Crosshair, Flame, Globe, GraduationCap, Info, Lock, Target, Trophy, Zap } from "lucide-react";
import { requireStudent } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getAchievements, getLeaderboard, getStreak } from "@/lib/gamification";
import { BADGE_CATALOG, CATEGORY_LABELS, CATEGORY_STYLES, tierLabel, type BadgeCategory } from "@/lib/badges";

export const dynamic = "force-dynamic";
export const metadata = { title: "My Achievements" };

const CATEGORY_ICON: Record<BadgeCategory, React.ComponentType<{ size?: number; className?: string }>> = {
  PRACTICE: Target,
  ACCURACY: Crosshair,
  STREAK: Flame,
  BREADTH: Globe,
  LEARNING: GraduationCap,
  MASTERY: Zap,
};

const TIER_RING: Record<number, string> = {
  1: "border-slate-300",
  2: "border-gold/70",
  3: "border-teal-brand/70",
};

function fmtDate(d: Date): string {
  return new Intl.DateTimeFormat("en-NG", { day: "numeric", month: "short", year: "numeric" }).format(d);
}

export default async function AchievementsPage() {
  const session = await requireStudent();
  if (!session) redirect("/login");

  const [{ metrics, achievements }, board, streak, recentAwards] = await Promise.all([
    getAchievements(session.id),
    getLeaderboard(session.id, "all"),
    getStreak(session.id),
    prisma.badgeAward.findMany({ where: { userId: session.id }, orderBy: { awardedAt: "desc" }, take: 3 }),
  ]);

  const earnedCount = achievements.filter((a) => a.earned).length;
  const categories = [...new Set(BADGE_CATALOG.map((b) => b.category))];
  const enabled = board.enabled;

  // next badge = closest unearned by progress fraction
  const next = [...achievements]
    .filter((a) => !a.earned)
    .sort((a, b) => b.progress / b.badge.goal - a.progress / a.badge.goal)[0];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">My Achievements</h1>
          <p className="mt-1 text-sm text-slate-600">
            {earnedCount} of {BADGE_CATALOG.length} badges earned{next ? ` · next up: ${next.badge.name} (${next.progress}/${next.badge.goal})` : ""}
          </p>
        </div>
        <Link href="/dashboard/leaderboard" className="btn-outline !px-4 !py-2 text-sm">
          <Trophy size={16} /> Leaderboard
        </Link>
      </div>

      {!enabled && (
        <div className="card flex items-start gap-3">
          <Info size={20} className="mt-0.5 shrink-0 text-slate-400" />
          <div>
            <p className="font-semibold text-navy">Achievements are currently switched off</p>
            <p className="mt-1 text-sm text-slate-600">
              Your activity is still tracked — badges and streaks will resume when the feature is back on.
            </p>
          </div>
        </div>
      )}

      {/* stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Current streak", value: `${metrics.streakDays}`, sub: "days in a row", icon: <Flame size={18} />, tone: "bg-gold/15 text-gold" },
          { label: "Longest streak", value: `${streak.longestStreak}`, sub: "personal best", icon: <Trophy size={18} />, tone: "bg-navy/10 text-navy" },
          { label: "Badges", value: `${earnedCount}/${BADGE_CATALOG.length}`, sub: "earned", icon: <Target size={18} />, tone: "bg-teal-brand/10 text-teal-brand" },
          { label: "All-time rank", value: board.myRank ? `#${board.myRank}` : "—", sub: `${board.totalPlayers} ranked`, icon: <Trophy size={18} />, tone: "bg-blue-brand/10 text-blue-brand" },
        ].map((s) => (
          <div key={s.label} className="card !p-4">
            <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${s.tone}`}>{s.icon}</span>
            <p className="mt-2 font-display text-2xl font-extrabold text-navy">{s.value}</p>
            <p className="text-xs font-medium text-slate-600">{s.label}</p>
            <p className="text-[11px] text-slate-400">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* recent awards */}
      {recentAwards.length > 0 && (
        <div className="card !p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Recently earned</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {recentAwards.map((a) => (
              <span key={a.id} className="badge bg-teal-brand/10 text-teal-brand">
                <Check size={13} /> {a.code.replace(/_/g, " ").toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())} · {fmtDate(a.awardedAt)}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* badge grid by category */}
      {categories.map((cat) => {
        const Icon = CATEGORY_ICON[cat];
        const items = achievements.filter((a) => a.badge.category === cat);
        return (
          <section key={cat} className="space-y-3">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-navy">
              <span className={`flex h-8 w-8 items-center justify-center rounded-xl ${CATEGORY_STYLES[cat]}`}><Icon size={16} /></span>
              {CATEGORY_LABELS[cat]}
              <span className="text-sm font-medium text-slate-400">
                {items.filter((i) => i.earned).length}/{items.length}
              </span>
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((a) => {
                const pct = Math.min(100, Math.round((a.progress / a.badge.goal) * 100));
                return (
                  <div
                    key={a.badge.code}
                    className={`card !p-4 ${a.earned ? `${TIER_RING[a.badge.tier]}` : "opacity-70 grayscale-[.4]"}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${a.earned ? CATEGORY_STYLES[a.badge.category] : "bg-slate-100 text-slate-400"}`}>
                        {a.earned ? <Icon size={20} /> : <Lock size={16} />}
                      </span>
                      <span className="badge bg-slate-100 text-slate-500">{tierLabel(a.badge.tier)}</span>
                    </div>
                    <p className="mt-2.5 font-semibold text-navy">{a.badge.name}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{a.badge.description}</p>
                    {a.earned ? (
                      <p className="mt-2.5 text-xs font-semibold text-teal-brand">
                        <Check size={13} className="mr-1 inline" /> Earned {fmtDate(a.awardedAt as Date)}
                      </p>
                    ) : (
                      <div className="mt-2.5">
                        <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                          <div className="h-full rounded-full bg-teal-brand" style={{ width: `${pct}%` }} />
                        </div>
                        <p className="mt-1 text-[11px] font-medium text-slate-400">{a.progress}/{a.badge.goal}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
