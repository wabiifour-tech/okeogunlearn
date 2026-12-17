import { redirect } from "next/navigation";
import { requireRole, ADMIN_ROLES } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { saveQuestionAction, toggleQuestionAction, deleteQuestionAction } from "@/app/actions/admin";
import { QuestionForm } from "@/components/question-form";
import { ActionForm } from "@/components/action-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Question Bank" };

export default async function AdminQuestionsPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string; edit?: string }>;
}) {
  const session = await requireRole(ADMIN_ROLES);
  if (!session) redirect("/login?next=/admin/questions");
  const { subject, edit } = await searchParams;

  const subjects = await prisma.subject.findMany({ orderBy: { sortOrder: "asc" } });
  const activeSubject = subjects.find((s) => s.slug === subject) ?? subjects[0];

  const [questions, editing] = await Promise.all([
    activeSubject
      ? prisma.question.findMany({
          where: { subjectId: activeSubject.id },
          orderBy: { createdAt: "desc" },
          take: 100,
          include: { subject: { select: { name: true } } },
        })
      : Promise.resolve([]),
    edit ? prisma.question.findUnique({ where: { id: edit } }) : Promise.resolve(null),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Question Bank</h1>
        <p className="mt-1 text-sm text-slate-500">
          Create and manage CBT questions. Use math notation with $…$ (e.g. $2^3$). Verified past questions must cite their paper; original questions must be labelled "Oke Ogun Practice".
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {subjects.map((s) => (
          <a key={s.id} href={`/admin/questions?subject=${s.slug}`} className={`rounded-xl px-3.5 py-2 text-sm font-semibold ${activeSubject?.id === s.id ? "bg-navy text-white" : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"}`}>
            {s.name}
          </a>
        ))}
      </div>

      <div className="card">
        <h2 className="font-display text-lg font-bold text-navy">{editing ? "Edit question" : "Add a question"}</h2>
        <div className="mt-4">
          <QuestionForm
            subjects={subjects.map((s) => ({ id: s.id, name: s.name }))}
            defaultSubjectId={activeSubject?.id}
            editing={editing
              ? {
                  id: editing.id,
                  subjectId: editing.subjectId,
                  topic: editing.topic,
                  questionText: editing.questionText,
                  options: JSON.parse(editing.options) as string[],
                  correctIndex: editing.correctIndex,
                  explanation: editing.explanation,
                  isVerifiedPast: editing.isVerifiedPast,
                  sourceLabel: editing.sourceLabel,
                  difficulty: editing.difficulty,
                }
              : null}
          />
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-sm font-semibold text-slate-500">{activeSubject?.name} — {questions.length} question{questions.length === 1 ? "" : "s"} (latest 100)</p>
        {questions.map((q) => (
          <div key={q.id} className={`card !p-4 ${!q.isActive ? "opacity-60" : ""}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {q.topic} · {q.difficulty} ·{" "}
                  {q.isVerifiedPast
                    ? <span className="text-teal-brand">verified past — {q.sourceLabel}</span>
                    : <span className="text-blue-brand">Oke Ogun Practice</span>}
                </p>
                <p className="mt-1.5 font-medium text-navy">{q.questionText}</p>
                <p className="mt-1 text-xs text-slate-500">
                  Answer: {String.fromCharCode(65 + q.correctIndex)} — {JSON.parse(q.options)[q.correctIndex]}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <a href={`/admin/questions?subject=${activeSubject?.slug}&edit=${q.id}`} className="btn-outline !px-3 !py-1.5 text-xs">Edit</a>
                <ActionForm action={toggleQuestionAction} hiddenFields={{ id: q.id, isActive: String(!q.isActive) }} submitLabel={q.isActive ? "Deactivate" : "Activate"} submitClass="btn-outline !px-3 !py-1.5 text-xs" />
                <ActionForm action={deleteQuestionAction} hiddenFields={{ id: q.id }} submitLabel="Delete" submitClass="btn-outline !border-red-200 !px-3 !py-1.5 text-xs !text-red-600" confirmText="Delete this question permanently? If students have answered it, it will be deactivated instead." />
              </div>
            </div>
          </div>
        ))}
        {questions.length === 0 && (
          <div className="card text-sm text-slate-500">No questions for this subject yet — add the first one above.</div>
        )}
      </div>
    </div>
  );
}
