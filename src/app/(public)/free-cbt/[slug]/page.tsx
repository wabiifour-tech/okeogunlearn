import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { CBTPractice } from "@/components/cbt-practice";

export const dynamic = "force-dynamic";

export default async function SubjectPracticePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const subject = await prisma.subject.findUnique({ where: { slug } });
  if (!subject || !subject.isActive) notFound();

  const [topics, session, count] = await Promise.all([
    prisma.question.findMany({
      where: { subjectId: subject.id, isActive: true },
      select: { topic: true },
      distinct: ["topic"],
    }),
    getSession(),
    prisma.question.count({ where: { subjectId: subject.id, isActive: true } }),
  ]);

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Link href="/free-cbt" className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-navy">
        <ArrowLeft size={15} /> All subjects
      </Link>
      <div className="mb-4 rounded-xl border border-slate-200 bg-cream px-4 py-3 text-sm text-slate-600">
        <strong className="text-navy">{count} questions</strong> · full WAEC &amp; NECO syllabus coverage ({topics.length} topics) · WAEC-style and NECO-style items · every session freshly shuffled
      </div>
      <CBTPractice
        subjectSlug={subject.slug}
        subjectName={subject.name}
        topics={topics.map((t) => t.topic)}
        canBookmark={!!session}
      />
    </section>
  );
}
