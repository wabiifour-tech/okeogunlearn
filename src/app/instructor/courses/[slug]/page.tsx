import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, FileText, Film, GraduationCap, Sparkles, Trash2 } from "lucide-react";
import { requireRole, STAFF_ROLES } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { requireManageableCourse } from "@/lib/content";
import {
  upsertModuleAction, deleteModuleAction,
  upsertLessonAction, toggleLessonPublishAction, deleteLessonAction,
  upsertMaterialAction, deleteMaterialAction,
} from "@/app/actions/instructor";
import { ActionForm } from "@/components/action-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Curriculum Manager" };

export default async function CourseContentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const session = await requireRole(STAFF_ROLES);
  if (!session) redirect("/login?next=/instructor/courses");

  const course = await requireManageableCourse(session, slug);
  if (!course) {
    const exists = await prisma.course.findUnique({ where: { slug } });
    if (!exists) notFound();
    return (
      <div className="card max-w-lg text-sm text-slate-600">
        You are not assigned to <b>{exists.name}</b>. An administrator must assign you to this course before you can manage it.
      </div>
    );
  }

  const [modules, materials, lessons] = await Promise.all([
    prisma.lessonModule.findMany({ where: { courseId: course.id }, orderBy: { sortOrder: "asc" }, include: { lessons: { orderBy: { sortOrder: "asc" } } } }),
    prisma.material.findMany({ where: { courseId: course.id }, orderBy: { createdAt: "desc" }, include: { lesson: { select: { title: true } } } }),
    prisma.lesson.findMany({ where: { courseId: course.id }, select: { id: true, title: true } }),
  ]);

  const input = "input !py-2 text-sm w-full";
  const label = "label !text-xs";

  return (
    <div className="space-y-8">
      <div>
        <Link href="/instructor/courses" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-navy">
          <ArrowLeft size={15} /> Course Content
        </Link>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">{course.name} — Curriculum</h1>
        <p className="mt-1 text-sm text-slate-500">
          Create modules, add lessons (video + notes), then publish. Students only see published lessons of this course.
        </p>
      </div>

      {/* Curriculum tree */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-bold text-navy">Modules &amp; Lessons</h2>

        {modules.map((m) => (
          <div key={m.id} className="card">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-display font-bold text-navy">{m.title}</h3>
                {m.description && <p className="mt-1 text-xs text-slate-500">{m.description}</p>}
                <p className="mt-1 text-[11px] text-slate-400">order {m.sortOrder} · {m.lessons.length} lessons</p>
              </div>
              <ActionForm action={deleteModuleAction} hiddenFields={{ courseId: course.id, moduleId: m.id }} submitLabel="Delete module" submitClass="btn-outline !border-red-200 !text-red-600" confirmText={`Delete module “${m.title}” and ALL its lessons?`}>
                <span className="hidden" />
              </ActionForm>
            </div>

            <ul className="mt-4 divide-y divide-slate-100">
              {m.lessons.length === 0 && <li className="py-2 text-xs text-slate-400">No lessons yet.</li>}
              {m.lessons.map((l) => (
                <li key={l.id} className="flex flex-wrap items-center justify-between gap-3 py-2.5">
                  <div className="min-w-0">
                    <p className="flex items-center gap-2 text-sm font-medium text-navy">
                      <Film size={14} className={l.videoUrl ? "text-teal-brand" : "text-slate-300"} />
                      {l.title}
                      {l.isPublished ? (
                        <span className="badge !bg-teal-brand/10 !text-teal-brand">published</span>
                      ) : (
                        <span className="badge !bg-slate-100 !text-slate-500">draft</span>
                      )}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      order {l.sortOrder}{l.durationMin ? ` · ${l.durationMin} min` : ""}{l.videoUrl ? " · has video" : " · no video"}{l.notes ? " · has notes" : " · no notes"}{l.aiClassroomEnabled ? " · AI Classroom live" : ""}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/instructor/courses/${slug}/lessons/${l.id}/ai`} className="btn-outline !px-3 !py-1.5 text-xs" aria-label="Manage AI Classroom">
                      <Sparkles size={13} className="inline text-teal-brand" /> AI
                    </Link>
                    <ActionForm action={toggleLessonPublishAction} hiddenFields={{ courseId: course.id, lessonId: l.id }} submitLabel={l.isPublished ? "Unpublish" : "Publish"} submitClass="btn-outline !px-3 !py-1.5 text-xs" />
                    <ActionForm action={deleteLessonAction} hiddenFields={{ courseId: course.id, lessonId: l.id }} submitLabel="Delete" submitClass="btn-outline !border-red-200 !px-3 !py-1.5 !text-red-600 text-xs" confirmText={`Delete lesson “${l.title}”?`} />
                  </div>
                </li>
              ))}
            </ul>

            <details className="mt-3">
              <summary className="cursor-pointer text-xs font-semibold text-blue-brand">+ Add lesson to “{m.title}”</summary>
              <div className="mt-3 rounded-xl bg-cream p-4">
                <ActionForm action={upsertLessonAction} hiddenFields={{ courseId: course.id, moduleId: m.id }} submitLabel="Create lesson">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className={label}>Lesson title</label>
                      <input name="title" required className={input} placeholder="e.g. Indices — laws and applications" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className={label}>One-line summary</label>
                      <input name="summary" className={input} placeholder="What the student will learn" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className={label}>Video URL (YouTube link — paste the real link; leave empty if none yet)</label>
                      <input name="videoUrl" type="url" className={input} placeholder="https://www.youtube.com/watch?v=…" />
                    </div>
                    <div>
                      <label className={label}>Duration (minutes)</label>
                      <input name="durationMin" type="number" min={0} max={600} className={input} />
                    </div>
                    <div>
                      <label className={label}>Order in module</label>
                      <input name="sortOrder" type="number" min={0} max={999} defaultValue={m.lessons.length + 1} className={input} />
                    </div>
                    <div className="sm:col-span-2">
                      <label className={label}>Lesson notes (supports $x^2$ math notation)</label>
                      <textarea name="notes" rows={6} className={input} placeholder="Write the teaching notes, worked examples, key formulas…" />
                    </div>
                  </div>
                </ActionForm>
              </div>
            </details>
          </div>
        ))}

        <div className="card border-dashed">
          <h3 className="font-display font-bold text-navy">New module</h3>
          <div className="mt-3 max-w-xl">
            <ActionForm action={upsertModuleAction} hiddenFields={{ courseId: course.id }} submitLabel="Create module">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className={label}>Module title</label>
                  <input name="title" required className={input} placeholder="e.g. Algebraic Processes" />
                </div>
                <div>
                  <label className={label}>Order</label>
                  <input name="sortOrder" type="number" min={0} max={999} defaultValue={modules.length + 1} className={input} />
                </div>
                <div className="sm:col-span-2">
                  <label className={label}>Short description (optional)</label>
                  <input name="description" className={input} />
                </div>
              </div>
            </ActionForm>
          </div>
        </div>
      </section>

      {/* Materials */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-bold text-navy">Study Materials</h2>
        <div className="card">
          {materials.length === 0 ? (
            <p className="text-sm text-slate-400">No materials yet. Add links to PDFs, slides or documents you host (Google Drive, school server…).</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {materials.map((mat) => (
                <li key={mat.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="flex items-center gap-2 text-sm font-medium text-navy"><FileText size={15} className="text-blue-brand" /> {mat.title} <span className="badge !bg-slate-100 !text-slate-500">{mat.kind}</span></p>
                    <p className="mt-0.5 truncate text-[11px] text-slate-400">{mat.url}{mat.lesson ? ` · attached to “${mat.lesson.title}”` : " · course-wide"}</p>
                  </div>
                  <div className="flex gap-3">
                    <a href={mat.url} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-blue-brand hover:underline">Open</a>
                    <ActionForm action={deleteMaterialAction} hiddenFields={{ courseId: course.id, materialId: mat.id }} submitLabel="Remove" submitClass="btn-outline !border-red-200 !px-3 !py-1.5 !text-red-600 text-xs" confirmText={`Remove material “${mat.title}”?`} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="card border-dashed">
          <h3 className="font-display font-bold text-navy">Add material</h3>
          <div className="mt-3 max-w-xl">
            <ActionForm action={upsertMaterialAction} hiddenFields={{ courseId: course.id }} submitLabel="Add material">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className={label}>Title</label>
                  <input name="title" required className={input} placeholder="e.g. Algebra workbook (PDF)" />
                </div>
                <div>
                  <label className={label}>Type</label>
                  <select name="kind" className={input} defaultValue="PDF">
                    {["PDF", "DOC", "SLIDES", "LINK", "VIDEO"].map((k) => <option key={k} value={k}>{k}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className={label}>URL (https link to the file)</label>
                  <input name="url" type="url" required className={input} placeholder="https://drive.google.com/…" />
                </div>
                <div className="sm:col-span-2">
                  <label className={label}>Attach to lesson (optional)</label>
                  <select name="lessonId" className={input} defaultValue="">
                    <option value="">— course-wide material —</option>
                    {lessons.map((l) => <option key={l.id} value={l.id}>{l.title}</option>)}
                  </select>
                </div>
              </div>
            </ActionForm>
          </div>
        </div>
      </section>

      <p className="flex items-center gap-2 text-xs text-slate-400">
        <GraduationCap size={14} /> Course completion for certificates = published lessons completed ÷ total published lessons.
        <Trash2 size={0} className="hidden" />
      </p>
    </div>
  );
}
