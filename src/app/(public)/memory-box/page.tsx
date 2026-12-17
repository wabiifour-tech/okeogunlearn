import Link from "next/link";
import { prisma } from "@/lib/db";
import { MemoryBoxBrowser } from "@/components/memory-box-browser";

export const dynamic = "force-dynamic";
export const metadata = { title: "Oke Ogun Memory Box" };

export default async function MemoryBoxPage() {
  const [subjects, items] = await Promise.all([
    prisma.subject.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } }),
    prisma.memoryBoxItem.findMany({
      where: { isActive: true },
      include: { subject: { select: { name: true, slug: true } } },
      orderBy: { createdAt: "asc" },
    }),
  ]);

  return (
    <>
      <section className="bg-navy py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h1 className="font-display text-4xl font-extrabold">Oke Ogun Memory Box</h1>
          <p className="mt-3 max-w-2xl text-white/75">
            Your dedicated revision companion: important concepts, definitions, formulas, worked
            examples, examination applications and quick-recall questions. Search, filter, bookmark
            and revise daily.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <MemoryBoxBrowser
          subjects={subjects.map((s) => ({ slug: s.slug, name: s.name }))}
          items={items.map((i) => ({
            id: i.id,
            subject: i.subject.name,
            category: i.category,
            title: i.title,
            content: i.content,
            example: i.example,
            examApplication: i.examApplication,
            recallQuestion: i.recallQuestion,
            recallAnswer: i.recallAnswer,
          }))}
        />
        <p className="mt-8 text-center text-sm text-slate-500">
          Want the full revision experience?{" "}
          <Link href="/register" className="font-semibold text-blue-brand hover:underline">Register now</Link> —
          enrolled students can bookmark any card and follow a daily revision plan.
        </p>
      </section>
    </>
  );
}
