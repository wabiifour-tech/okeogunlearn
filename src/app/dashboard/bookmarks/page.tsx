import { redirect } from "next/navigation";
import { BookmarkX } from "lucide-react";
import { requireStudent } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { MathText } from "@/components/math";

export const dynamic = "force-dynamic";
export const metadata = { title: "Bookmarks" };

export default async function BookmarksPage() {
  const session = await requireStudent();
  if (!session) redirect("/login");

  const bookmarks = await prisma.bookmark.findMany({
    where: { userId: session.id },
    orderBy: { createdAt: "desc" },
    include: {
      question: { include: { subject: { select: { name: true } } } },
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Bookmarked Questions</h1>
        <p className="mt-1 text-sm text-slate-500">
          Questions you saved from practice sessions. Bookmarking from practice results arrives with the Phase 3 study tools; the mistake bank below works today.
        </p>
      </div>

      {bookmarks.length === 0 ? (
        <div className="card text-sm text-slate-500">
          <BookmarkX size={22} className="mb-2 text-slate-300" />
          No bookmarks yet. Questions you bookmark will be collected here for focused revision.
        </div>
      ) : (
        <div className="space-y-4">
          {bookmarks.map((b) => {
            const q = b.question;
            return (
              <div key={b.id} className="card">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {q.subject.name} · {q.topic} · {q.sourceLabel}
                </p>
                <p className="mt-2 font-semibold text-navy"><MathText text={q.questionText} /></p>
                <div className="mt-3 space-y-1.5 text-sm">
                  {(JSON.parse(q.options) as string[]).map((opt, i) => (
                    <p key={i} className={`rounded-lg px-3 py-1.5 ${i === q.correctIndex ? "bg-teal-brand/10 font-semibold text-teal-brand" : "text-slate-600"}`}>
                      {String.fromCharCode(65 + i)}. <MathText text={opt} />
                    </p>
                  ))}
                </div>
                <p className="mt-3 rounded-xl bg-cream p-3 text-sm text-slate-700"><strong className="text-navy">Why:</strong> <MathText text={q.explanation} /></p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
