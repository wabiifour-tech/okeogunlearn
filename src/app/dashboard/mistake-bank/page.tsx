import { redirect } from "next/navigation";
import Link from "next/link";
import { Flame, MessageSquareWarning, Repeat2 } from "lucide-react";
import { requireStudent } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { MathText } from "@/components/math";

export const dynamic = "force-dynamic";
export const metadata = { title: "Mistake Bank" };

export default async function MistakeBankPage() {
  const session = await requireStudent();
  if (!session) redirect("/login");

  const mistakes = await prisma.mistakeItem.findMany({
    where: { userId: session.id, resolved: false },
    orderBy: { lastWrongAt: "desc" },
    take: 60,
    include: {
      question: { include: { subject: { select: { name: true, slug: true } } } },
    },
  });

  const worst = [...mistakes].sort((a, b) => b.wrongCount - a.wrongCount)[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Personal Mistake Bank</h1>
        <p className="mt-1 text-sm text-slate-500">
          Every question you get wrong in practice lands here automatically. Answer it correctly in a later session and it clears itself.
        </p>
      </div>

      {mistakes.length === 0 ? (
        <div className="card text-sm text-slate-500">
          <MessageSquareWarning size={22} className="mb-2 text-teal-brand" />
          Your mistake bank is empty — either you have not practised yet, or you are getting everything right.
          <Link href="/free-cbt" className="ml-1 font-semibold text-blue-brand hover:underline">Start a practice session →</Link>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="card">
              <MessageSquareWarning size={20} className="text-red-400" />
              <p className="mt-2 font-display text-3xl font-extrabold text-navy">{mistakes.length}</p>
              <p className="text-sm text-slate-500">unresolved mistakes</p>
            </div>
            {worst && (
              <div className="card">
                <Repeat2 size={20} className="text-gold" />
                <p className="mt-2 font-display text-3xl font-extrabold text-navy">{worst.wrongCount}×</p>
                <p className="text-sm text-slate-500">most repeated mistake: {worst.question.topic}</p>
              </div>
            )}
            <div className="card">
              <Flame size={20} className="text-red-500" />
              <p className="mt-2 font-display text-3xl font-extrabold text-navy">
                {[...new Set(mistakes.map((m) => m.question.subject.name))].length}
              </p>
              <p className="text-sm text-slate-500">subjects needing attention</p>
            </div>
          </div>

          <div className="space-y-4">
            {mistakes.map((m) => (
              <div key={m.id} className="card">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {m.question.subject.name} · {m.question.topic} · answered wrong {m.wrongCount}×
                </p>
                <p className="mt-2 font-semibold text-navy"><MathText text={m.question.questionText} /></p>
                <div className="mt-3 space-y-1.5 text-sm">
                  {(JSON.parse(m.question.options) as string[]).map((opt, i) => (
                    <p key={i} className={`rounded-lg px-3 py-1.5 ${i === m.question.correctIndex ? "bg-teal-brand/10 font-semibold text-teal-brand" : "text-slate-600"}`}>
                      {String.fromCharCode(65 + i)}. <MathText text={opt} />
                    </p>
                  ))}
                </div>
                <p className="mt-3 rounded-xl bg-cream p-3 text-sm text-slate-700"><strong className="text-navy">Explanation:</strong> <MathText text={m.question.explanation} /></p>
                <Link
                  href={`/free-cbt/${m.question.subject.slug}`}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-brand hover:underline"
                >
                  Practise {m.question.subject.name} to clear this →
                </Link>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
