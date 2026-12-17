import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ClipboardList } from "lucide-react";
import { requireRole, STAFF_ROLES } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { requireManageableCourse } from "@/lib/content";
import {
  upsertAssignmentAction, deleteAssignmentAction, gradeSubmissionAction,
} from "@/app/actions/instructor";
import { ActionForm } from "@/components/action-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Assignments & Grading" };

export default async function CourseAssignmentsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const session = await requireRole(STAFF_ROLES);
  if (!session) redirect("/login?next=/instructor/courses");

  const course = await requireManageableCourse(session, slug);
  if (!course) {
    const exists = await prisma.course.findUnique({ where: { slug } });
    if (!exists) notFound();
    return (
      <div className="card max-w-lg text-sm text-slate-600">
        You are not assigned to <b>{exists.name}</b>. An administrator must assign you to this course first.
      </div>
    );
  }

  const assignments = await prisma.assignment.findMany({
    where: { courseId: course.id },
    orderBy: { createdAt: "desc" },
    include: { submissions: { include: { user: { select: { firstName: true, lastName: true, regId: true } } }, orderBy: { submittedAt: "desc" } } },
  });

  const input = "input !py-2 text-sm w-full";
  const label = "label !text-xs";

  return (
    <div className="space-y-6">
      <div>
        <Link href="/instructor" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-navy">
          <ArrowLeft size={15} /> Instructor Studio
        </Link>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">{course.name} — Assignments</h1>
        <p className="mt-1 text-sm text-slate-500">Post assignments, review submissions and grade. Students are notified automatically.</p>
      </div>

      <div className="card border-dashed">
        <h3 className="flex items-center gap-2 font-display font-bold text-navy"><ClipboardList size={17} /> Post a new assignment</h3>
        <div className="mt-3">
          <ActionForm action={upsertAssignmentAction} hiddenFields={{ courseId: course.id }} submitLabel="Post assignment">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={label}>Title</label>
                <input name="title" required className={input} placeholder="e.g. Weekly problem set — indices" />
              </div>
              <div className="sm:col-span-2">
                <label className={label}>Instructions</label>
                <textarea name="instructions" required rows={4} className={input} placeholder="What the student must do, how to answer, and what to link if working offline…" />
              </div>
              <div>
                <label className={label}>Due date &amp; time (optional)</label>
                <input name="dueAt" type="datetime-local" className={input} />
              </div>
              <div>
                <label className={label}>Maximum score</label>
                <input name="maxScore" type="number" min={1} max={1000} defaultValue={100} className={input} />
              </div>
            </div>
            <label className="flex items-center gap-2 text-xs text-slate-600">
              <input type="checkbox" name="isPublished" value="true" defaultChecked className="accent-teal-brand" />
              Visible to enrolled students immediately
            </label>
          </ActionForm>
        </div>
      </div>

      {assignments.length === 0 && (
        <div className="card text-sm text-slate-500">No assignments yet for this course.</div>
      )}

      {assignments.map((a) => {
        const graded = a.submissions.filter((s) => s.status === "GRADED").length;
        return (
          <div key={a.id} className="card">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-navy">{a.title}</h3>
                <p className="mt-1 whitespace-pre-line text-sm text-slate-600">{a.instructions}</p>
                <p className="mt-2 text-xs text-slate-400">
                  {a.dueAt ? `Due ${a.dueAt.toLocaleString("en-NG", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })} · ` : "No due date · "}
                  max {a.maxScore} pts · {a.submissions.length} submission{a.submissions.length === 1 ? "" : "s"} ({graded} graded)
                  {a.isPublished ? "" : " · HIDDEN from students"}
                </p>
              </div>
              <ActionForm action={deleteAssignmentAction} hiddenFields={{ courseId: course.id, assignmentId: a.id }} submitLabel="Delete" submitClass="btn-outline !border-red-200 !text-red-600" confirmText={`Delete “${a.title}” and all its submissions?`} />
            </div>

            {a.submissions.length > 0 && (
              <ul className="mt-4 space-y-3 border-t border-slate-100 pt-4">
                {a.submissions.map((s) => (
                  <li key={s.id} className="rounded-xl bg-cream p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-navy">
                        {s.user.firstName} {s.user.lastName} <span className="font-mono text-xs text-slate-400">{s.user.regId}</span>
                      </p>
                      <p className="text-xs text-slate-400">
                        submitted {s.submittedAt.toLocaleString("en-NG", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                        {a.dueAt && s.submittedAt > a.dueAt && <span className="ml-2 font-semibold text-red-500">LATE</span>}
                        {s.status === "GRADED" && <span className="ml-2 badge !bg-teal-brand/10 !text-teal-brand">graded {s.score}/{a.maxScore}</span>}
                      </p>
                    </div>
                    <p className="mt-2 whitespace-pre-line text-sm text-slate-700">{s.content}</p>
                    {s.linkUrl && (
                      <a href={s.linkUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-xs font-semibold text-blue-brand hover:underline">
                        Open student document →
                      </a>
                    )}
                    {s.status === "GRADED" && s.feedback && (
                      <p className="mt-2 rounded-lg bg-white p-3 text-sm text-slate-600">Feedback: {s.feedback}</p>
                    )}
                    {s.status !== "GRADED" && (
                      <div className="mt-3 max-w-md">
                        <ActionForm action={gradeSubmissionAction} hiddenFields={{ submissionId: s.id }} submitLabel="Save grade">
                          <div className="grid grid-cols-[100px_1fr] gap-2">
                            <div>
                              <label className={label}>Score / {a.maxScore}</label>
                              <input name="score" type="number" min={0} max={a.maxScore} required className={input} />
                            </div>
                            <div>
                              <label className={label}>Feedback</label>
                              <input name="feedback" className={input} placeholder="What was good, what to improve…" />
                            </div>
                          </div>
                        </ActionForm>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
