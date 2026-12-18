import Link from "next/link";
import { ArrowRight, BookOpenCheck, GraduationCap, Trophy } from "lucide-react";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Free CBT Practice Centre" };

export default async function FreeCBTPage() {
  const subjects = await prisma.subject.findMany({
    where: { isActive: true, isFree: true },
    orderBy: { sortOrder: "asc" },
    include: { _count: { select: { questions: { where: { isActive: true } } } } },
  });
  const topicsLoaded = await prisma.curriculumTopic.count();

  return (
    <>
      <section className="bg-navy py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h1 className="font-display text-4xl font-extrabold">Free CBT Practice Centre</h1>
          <p className="mt-3 max-w-2xl text-white/75">
            Practice computer-based tests exactly the way exams are written. Visitors get{" "}
            <strong className="text-white">10 free questions daily</strong> — no account needed.
            Registered students enjoy extended daily practice, saved scores and a personal mistake bank.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {subjects.map((s) => (
            <Link
              key={s.id}
              href={`/free-cbt/${s.slug}`}
              className="card group flex flex-col transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                {["mathematics", "english-language"].includes(s.slug)
                  ? <BookOpenCheck size={24} className="text-blue-brand" />
                  : <GraduationCap size={24} className="text-teal-brand" />}
                <span className="badge bg-slate-100 text-slate-500">{s._count.questions} questions</span>
              </div>
              <h2 className="mt-3 font-display text-lg font-bold text-navy group-hover:text-blue-brand">{s.name}</h2>
              <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-navy">
                Start practice <ArrowRight size={14} className="transition group-hover:translate-x-1" />
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold/50 bg-gold/10 px-5 py-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-navy">
            <Trophy size={18} className="text-gold" />
            Think you can top the chart? See who leads this week.
          </p>
          <Link href="/free-cbt/leaderboard" className="btn-primary !px-4 !py-2 text-sm">
            View leaderboard <ArrowRight size={14} />
          </Link>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-cream p-6 text-sm leading-relaxed text-slate-600">
          <p className="font-display text-base font-bold text-navy">About our questions</p>
          <p className="mt-2">
            Every question is clearly labelled with its source. Genuine verified past questions carry
            the actual paper (e.g. "WAEC 2023"). Questions written by Oke Ogun are always labelled{" "}
            <strong>"Oke Ogun Practice"</strong> — we never present practice questions as authentic past
            questions.
          </p>
          <p className="mt-2">
            Each of the {subjects.length} subjects carries <strong>1,000 senior-secondary questions</strong> built on the
            full WAEC &amp; NECO syllabus ({topicsLoaded} topics in total), written and checked to WAEC/NECO standards —
            no primary-school fillers, no repeats, and every question stays inside its own subject.
            Items are tagged WAEC-style or NECO-style so you can drill exactly the way each exam is set.
          </p>
        </div>
      </section>
    </>
  );
}
