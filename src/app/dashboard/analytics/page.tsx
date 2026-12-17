import Link from "next/link";
import { redirect } from "next/navigation";
import { BarChart3, Target, TrendingUp, Trophy, Zap } from "lucide-react";
import { requireStudent } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Performance Analytics" };

type DetailRow = { topic: string; correct: boolean };

/** WAEC grade of a percentage. */
function gradeOf(pct: number): string {
  if (pct >= 75) return "A1"; if (pct >= 70) return "B2"; if (pct >= 65) return "B3";
  if (pct >= 60) return "C4"; if (pct >= 55) return "C5"; if (pct >= 50) return "C6";
  if (pct >= 45) return "D7"; if (pct >= 40) return "E8"; return "F9";
}

export default async function AnalyticsPage() {
  const session = await requireStudent();
  if (!session) redirect("/login");

  const attempts = await prisma.cbtAttempt.findMany({
    where: { userId: session.id, submittedAt: { not: null } },
    include: { subject: { select: { name: true } } },
    orderBy: { submittedAt: "asc" },
    take: 300,
  });

  const noData = attempts.length === 0;

  // ── Aggregate subject performance ──
  const bySubject = new Map<string, { total: number; score: number; questions: number; correct: number }>();
  for (const a of attempts) {
    const e = bySubject.get(a.subject.name) ?? { total: 0, score: 0, questions: 0, correct: 0 };
    e.total += 1;
    e.score += a.scorePercent;
    e.questions += a.totalQuestions;
    e.correct += a.correctCount;
    bySubject.set(a.subject.name, e);
  }
  const subjects = [...bySubject.entries()].map(([name, e]) => ({
    name,
    avg: e.total ? Math.round(e.score / e.total) : 0,
    attempts: e.total,
    accuracy: e.questions ? Math.round((e.correct / e.questions) * 100) : 0,
  })).sort((a, b) => b.avg - a.avg);
  const bestSubject = subjects[0];

  // ── Topic-level strengths / weaknesses (from attempt details) ──
  const topicStats = new Map<string, { asked: number; correct: number; subject: string }>();
  for (const a of attempts) {
    let rows: DetailRow[] = [];
    try { rows = JSON.parse(a.details) as DetailRow[]; } catch { rows = []; }
    for (const r of rows) {
      if (!r.topic) continue;
      const key = `${a.subject.name}::${r.topic}`;
      const e = topicStats.get(key) ?? { asked: 0, correct: 0, subject: a.subject.name };
      e.asked += 1;
      if (r.correct) e.correct += 1;
      topicStats.set(key, e);
    }
  }
  const topicRows = [...topicStats.entries()]
    .map(([key, e]) => ({ subject: e.subject, topic: key.split("::")[1], asked: e.asked, pct: Math.round((e.correct / e.asked) * 100) }))
    .filter((t) => t.asked >= 3);
  const strongest = [...topicRows].sort((a, b) => b.pct - a.pct || b.asked - a.asked).slice(0, 6);
  const weakest = [...topicRows].sort((a, b) => a.pct - b.pct || b.asked - a.asked).slice(0, 6);

  // ── Trend: last 20 sessions ──
  const trend = attempts.slice(-20).map((a) => ({
    pct: Math.round(a.scorePercent),
    label: a.submittedAt?.toLocaleDateString("en-NG", { day: "numeric", month: "short" }) ?? "",
  }));

  // ── Grade distribution ──
  const grades = ["A1", "B2", "B3", "C4", "C5", "C6", "D7", "E8", "F9"];
  const gradeCount = new Map<string, number>(grades.map((g) => [g, 0]));
  for (const a of attempts) if (a.grade) gradeCount.set(a.grade, (gradeCount.get(a.grade) ?? 0) + 1);
  const maxGrade = Math.max(1, ...gradeCount.values());

  // ── Overall stats ──
  const totalQ = attempts.reduce((s, a) => s + a.totalQuestions, 0);
  const totalC = attempts.reduce((s, a) => s + a.correctCount, 0);
  const overall = totalQ ? Math.round((totalC / totalQ) * 100) : 0;
  const avgSession = attempts.length ? Math.round(attempts.reduce((s, a) => s + a.scorePercent, 0) / attempts.length) : 0;
  const days = new Set(attempts.map((a) => a.submittedAt?.toISOString().slice(0, 10))).size;
  const minutes = Math.round(attempts.reduce((s, a) => s + a.timeSpentSec, 0) / 60);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Performance Analytics</h1>
        <p className="mt-1 text-sm text-slate-500">
          WAEC-standard analytics of your CBT practice — subject averages, score trend, topic-level strengths and weaknesses.
        </p>
      </div>

      {noData ? (
        <div className="card text-sm text-slate-500">
          <p>No practice data yet. Complete a few CBT sessions in the{" "}
            <Link href="/free-cbt" className="font-semibold text-blue-brand hover:underline">Free CBT Practice Center</Link>{" "}
            and this page will fill with your personal performance analytics.</p>
        </div>
      ) : (
        <>
          {/* Stat cards */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { icon: Zap, label: "Sessions", value: String(attempts.length), hint: `${days} active day${days === 1 ? "" : "s"}` },
              { icon: Target, label: "Questions answered", value: String(totalQ), hint: `${minutes} min practised` },
              { icon: BarChart3, label: "Overall accuracy", value: `${overall}%`, hint: `${totalC} correct` },
              { icon: TrendingUp, label: "Average score", value: `${avgSession}%`, hint: `WAEC grade ${gradeOf(avgSession)}` },
              { icon: Trophy, label: "Best subject", value: bestSubject ? bestSubject.name.split(" ")[0] : "—", hint: bestSubject ? `${bestSubject.avg}% average` : "" },
            ].map((s) => (
              <div key={s.label} className="card p-4">
                <s.icon size={18} className="text-teal-brand" />
                <p className="mt-2 font-display text-xl font-extrabold text-navy">{s.value}</p>
                <p className="text-xs font-medium text-slate-500">{s.label}</p>
                {s.hint && <p className="text-[11px] text-slate-400">{s.hint}</p>}
              </div>
            ))}
          </div>

          {/* Subject performance bars */}
          <div className="card">
            <h2 className="font-display text-lg font-bold text-navy">Subject performance</h2>
            <p className="mt-0.5 text-xs text-slate-400">Average session score per subject (at least 1 session)</p>
            <div className="mt-4 space-y-3.5">
              {subjects.map((s) => (
                <div key={s.name}>
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="font-semibold text-navy">{s.name}</span>
                    <span className="text-slate-500">
                      {s.avg}% · grade {gradeOf(s.avg)} · {s.attempts} session{s.attempts === 1 ? "" : "s"}
                    </span>
                  </div>
                  <div className="mt-1.5 flex h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${s.avg >= 70 ? "bg-teal-brand" : s.avg >= 50 ? "bg-gold" : "bg-red-400"}`}
                      style={{ width: `${s.avg}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Score trend */}
          {trend.length >= 2 && (
            <div className="card">
              <h2 className="font-display text-lg font-bold text-navy">Score trend</h2>
              <p className="mt-0.5 text-xs text-slate-400">Your last {trend.length} sessions (oldest to newest)</p>
              <div className="mt-4">
                <svg viewBox="0 0 640 180" className="w-full" role="img" aria-label="Score trend line chart">
                  {/* grid */}
                  {[0, 25, 50, 75, 100].map((g) => (
                    <g key={g}>
                      <line x1="40" x2="620" y1={160 - g * 1.4} y2={160 - g * 1.4} stroke="#e2e8f0" strokeWidth="1" />
                      <text x="30" y={164 - g * 1.4} fontSize="9" fill="#94a3b8" textAnchor="end">{g}</text>
                    </g>
                  ))}
                  {/* pass line at 50% */}
                  <line x1="40" x2="620" y1={160 - 50 * 1.4} y2={160 - 50 * 1.4} stroke="#F59E0B" strokeWidth="1" strokeDasharray="4 3" />
                  {/* polyline */}
                  {(() => {
                    const n = trend.length;
                    const step = n > 1 ? 560 / (n - 1) : 0;
                    const pts = trend.map((t, i) => `${(40 + i * step).toFixed(1)},${(160 - t.pct * 1.4).toFixed(1)}`);
                    const area = `40,160 ${pts.join(" ")} ${(40 + (n - 1) * step).toFixed(1)},160`;
                    return (
                      <>
                        <polygon points={area} fill="#08A6A6" opacity="0.08" />
                        <polyline points={pts.join(" ")} fill="none" stroke="#08A6A6" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                        {trend.map((t, i) => (
                          <circle key={i} cx={40 + i * step} cy={160 - t.pct * 1.4} r="3.2" fill="#0B1F4D" />
                        ))}
                      </>
                    );
                  })()}
                </svg>
                <div className="mt-1 flex justify-between pl-10 pr-2 text-[10px] text-slate-400">
                  {trend.map((t, i) => (
                    <span key={i} className={trend.length > 10 && i % 2 === 1 ? "hidden sm:inline" : ""}>{t.label}</span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Strengths & weaknesses */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card">
              <h2 className="font-display text-lg font-bold text-teal-brand">Strongest topics</h2>
              <ul className="mt-3 space-y-2.5">
                {strongest.map((t) => (
                  <li key={`${t.subject}-${t.topic}`} className="flex items-center justify-between gap-3 text-sm">
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-navy">{t.topic}</p>
                      <p className="text-xs text-slate-400">{t.subject} · {t.asked} questions</p>
                    </div>
                    <span className={`badge shrink-0 bg-teal-brand/10 font-bold text-teal-brand`}>{t.pct}%</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h2 className="font-display text-lg font-bold text-red-500">Topics to revise</h2>
              <ul className="mt-3 space-y-2.5">
                {weakest.map((t) => (
                  <li key={`${t.subject}-${t.topic}`} className="flex items-center justify-between gap-3 text-sm">
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-navy">{t.topic}</p>
                      <p className="text-xs text-slate-400">{t.subject} · {t.asked} questions</p>
                    </div>
                    <span className={`badge shrink-0 ${t.pct < 40 ? "bg-red-50 text-red-600" : "bg-gold/15 text-yellow-700"} font-bold`}>{t.pct}%</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-slate-400">
                Practise weak topics directly from the{" "}
                <Link href="/free-cbt" className="font-semibold text-blue-brand hover:underline">CBT center</Link> — pick TOPIC mode.
              </p>
            </div>
          </div>

          {/* Grade distribution */}
          <div className="card">
            <h2 className="font-display text-lg font-bold text-navy">WAEC grade distribution</h2>
            <p className="mt-0.5 text-xs text-slate-400">How your sessions map to WAEC grades (A1 best → F9 fail)</p>
            <div className="mt-5 flex h-44 items-end gap-2 sm:gap-3">
              {grades.map((g) => {
                const n = gradeCount.get(g) ?? 0;
                const h = Math.round((n / maxGrade) * 100);
                const band = ["A1", "B2", "B3"].includes(g) ? "bg-teal-brand" : ["C4", "C5", "C6"].includes(g) ? "bg-gold" : "bg-red-400";
                return (
                  <div key={g} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                    <span className="text-xs font-bold text-navy">{n || ""}</span>
                    <div className={`w-full max-w-9 rounded-t-md ${band}`} style={{ height: `${Math.max(h, n ? 4 : 0)}%` }} />
                    <span className="text-[10px] font-semibold text-slate-500">{g}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
