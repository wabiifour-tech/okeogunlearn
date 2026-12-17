import { redirect } from "next/navigation";
import { requireStudent } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "CBT Results" };

export default async function ResultsPage() {
  const session = await requireStudent();
  if (!session) redirect("/login");

  const attempts = await prisma.cbtAttempt.findMany({
    where: { userId: session.id, submittedAt: { not: null } },
    orderBy: { submittedAt: "desc" },
    take: 50,
    include: { subject: { select: { name: true } } },
  });

  const bySubject = new Map<string, { n: number; total: number }>();
  for (const a of attempts) {
    const e = bySubject.get(a.subject.name) ?? { n: 0, total: 0 };
    e.n += 1;
    e.total += a.scorePercent;
    bySubject.set(a.subject.name, e);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">CBT Results</h1>
        <p className="mt-1 text-sm text-slate-500">Your saved practice history and performance analytics.</p>
      </div>

      {attempts.length === 0 ? (
        <div className="card text-sm text-slate-500">
          No results yet — completed practice sessions appear here automatically with per-question explanations.
        </div>
      ) : (
        <>
          <div className="card">
            <h2 className="font-display text-lg font-bold text-navy">Subject averages</h2>
            <div className="mt-4 space-y-3">
              {[...bySubject.entries()].map(([name, e]) => {
                const avg = Math.round(e.total / e.n);
                return (
                  <div key={name}>
                    <div className="flex justify-between text-sm">
                      <span className="font-semibold text-navy">{name}</span>
                      <span className="text-slate-500">{avg}% average · {e.n} session{e.n === 1 ? "" : "s"}</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${avg >= 70 ? "bg-teal-brand" : avg >= 50 ? "bg-gold" : "bg-red-400"}`}
                        style={{ width: `${avg}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card overflow-x-auto">
            <h2 className="font-display text-lg font-bold text-navy">Session history</h2>
            <table className="mt-4 w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wider text-slate-400">
                  <th className="pb-2 pr-4">Subject</th>
                  <th className="pb-2 pr-4">Mode</th>
                  <th className="pb-2 pr-4">Topic</th>
                  <th className="pb-2 pr-4">Score</th>
                  <th className="pb-2 pr-4">Grade</th>
                  <th className="pb-2 pr-4">Time</th>
                  <th className="pb-2">Date</th>
                </tr>
              </thead>
              <tbody>
                {attempts.map((a) => (
                  <tr key={a.id} className="border-b border-slate-100 last:border-0">
                    <td className="py-2.5 pr-4 font-semibold text-navy">{a.subject.name}</td>
                    <td className="py-2.5 pr-4 text-slate-500">{a.mode}</td>
                    <td className="py-2.5 pr-4 text-slate-500">{a.topic ?? "—"}</td>
                    <td className={`py-2.5 pr-4 font-bold ${a.scorePercent >= 70 ? "text-teal-brand" : a.scorePercent >= 50 ? "text-yellow-600" : "text-red-500"}`}>
                      {a.correctCount}/{a.totalQuestions} ({a.scorePercent}%)
                    </td>
                    <td className="py-2.5 pr-4">
                      {a.grade ? <span className="badge bg-navy/5 font-bold text-navy">{a.grade}</span> : <span className="text-slate-300">—</span>}
                    </td>
                    <td className="py-2.5 pr-4 text-slate-500">{Math.floor(a.timeSpentSec / 60)}m {a.timeSpentSec % 60}s</td>
                    <td className="py-2.5 text-slate-500">{a.submittedAt?.toLocaleDateString("en-NG", { day: "numeric", month: "short" })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
