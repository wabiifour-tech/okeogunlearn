import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Sparkles } from "lucide-react";
import { requireRole, STAFF_ROLES } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { requireManageableCourse } from "@/lib/content";
import { parseScript } from "@/lib/ai/script-builder";
import {
  regenerateAiScriptAction, toggleAiClassroomAction, saveAiSettingsAction,
  addAiCheckAction, removeAiCheckAction,
} from "@/app/actions/instructor";
import { ActionForm } from "@/components/action-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "AI Classroom Manager" };

export default async function LessonAiPage({
  params,
}: {
  params: Promise<{ slug: string; lessonId: string }>;
}) {
  const { slug, lessonId } = await params;
  const session = await requireRole(STAFF_ROLES);
  if (!session) redirect("/login?next=/instructor");

  const course = await requireManageableCourse(session, slug);
  if (!course) {
    const exists = await prisma.course.findUnique({ where: { slug } });
    if (!exists) notFound();
    return <div className="card max-w-lg text-sm text-slate-600">You are not assigned to <b>{exists.name}</b>.</div>;
  }

  const lesson = await prisma.lesson.findUnique({ where: { id: lessonId } });
  if (!lesson || lesson.courseId !== course.id) notFound();

  const script = parseScript(lesson.narrationScript);
  const checks = (script?.scenes ?? []).filter((s) => s.kind === "check" && s.check).map((s) => s.check!);
  const keywords = lesson.keywords ? (JSON.parse(lesson.keywords) as string[]) : [];

  const input = "input !py-2 text-sm w-full";
  const label = "label !text-xs";

  return (
    <div className="space-y-6">
      <div>
        <Link href={`/instructor/courses/${slug}`} className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-navy">
          <ArrowLeft size={15} /> {course.name} — Curriculum
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="flex items-center gap-2 font-display text-2xl font-extrabold text-navy sm:text-3xl">
              <Sparkles size={22} className="text-teal-brand" /> AI Classroom — {lesson.title}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              A narrated, animated classroom generated <b>from your verified lesson notes</b> — you control what students see.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className={`badge ${lesson.scriptStatus === "READY" ? "!bg-teal-brand/10 !text-teal-brand" : "!bg-slate-100 !text-slate-500"}`}>
              script: {lesson.scriptStatus}
            </span>
            <span className={`badge ${lesson.aiClassroomEnabled ? "!bg-gold/20 !text-navy" : "!bg-slate-100 !text-slate-500"}`}>
              {lesson.aiClassroomEnabled ? "PUBLISHED to students" : "not published"}
            </span>
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="card border-dashed text-sm leading-relaxed text-slate-600">
        <p className="font-semibold text-navy">How the AI Classroom stays trustworthy</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>The teaching script (scenes, narration, captions) is built <b>only from the lesson notes you have written</b> — nothing is invented and nothing is published without your action.</li>
          <li>Narration uses the student&rsquo;s device voice with Nigerian English preferred; students can also replay, pause and change speed.</li>
          <li>The AI tutor answers <b>only from these notes</b> (plus your tutor guidance) and is rate-limited per student per day.</li>
          <li>Every generate/publish action is recorded in the audit log.</li>
        </ul>
      </div>

      {/* Generate + publish */}
      <div className="card">
        <h2 className="font-display text-lg font-bold text-navy">1 · Teaching script</h2>
        <p className="mt-1 text-sm text-slate-500">
          Generate the scene timeline from the current notes. Regenerate any time after editing your notes — comprehension checks are preserved.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <ActionForm action={regenerateAiScriptAction} hiddenFields={{ lessonId }} submitLabel={script ? "Regenerate from notes" : "Generate from notes"} />
          <ActionForm
            action={toggleAiClassroomAction}
            hiddenFields={{ lessonId }}
            submitLabel={lesson.aiClassroomEnabled ? "Unpublish AI Classroom" : "Publish AI Classroom"}
            submitClass={lesson.aiClassroomEnabled ? "btn-outline !border-red-200 !text-red-600" : "btn-teal"}
            confirmText={lesson.aiClassroomEnabled ? "Hide the AI Classroom from students?" : undefined}
          />
          {script && (
            <span className="text-xs text-slate-400">
              {script.scenes.length} scenes · ~{Math.round(script.scenes.reduce((a, s) => a + s.seconds, 0) / 60)} min · {script.scenes.filter((s) => s.kind === "board").length} board · {script.scenes.filter((s) => s.kind === "example").length} worked examples · {checks.length} checks
            </span>
          )}
        </div>

        {script && (
          <details className="mt-4">
            <summary className="cursor-pointer text-xs font-semibold text-blue-brand">Review the scene timeline ({script.scenes.length} scenes)</summary>
            <ol className="mt-3 space-y-2">
              {script.scenes.map((s, i) => (
                <li key={s.id} className="rounded-xl bg-cream p-3 text-sm">
                  <p className="font-semibold text-navy">
                    {i + 1}. <span className="badge !bg-navy/10 !text-navy">{s.kind}</span> {s.caption}
                    <span className="ml-2 text-xs font-normal text-slate-400">~{s.seconds}s</span>
                  </p>
                  {s.keywords.length > 0 && (
                    <p className="mt-1 text-[11px] text-slate-400">keywords: {s.keywords.join(", ")}</p>
                  )}
                  <details className="mt-1">
                    <summary className="cursor-pointer text-[11px] font-semibold text-blue-brand">narration</summary>
                    <p className="mt-1 whitespace-pre-line text-xs text-slate-600">{s.narration}</p>
                  </details>
                </li>
              ))}
            </ol>
          </details>
        )}
      </div>

      {/* Tutor guidance + narration audio */}
      <div className="card">
        <h2 className="font-display text-lg font-bold text-navy">2 · Tutor guidance &amp; narration</h2>
        <div className="mt-3 max-w-2xl">
          <ActionForm action={saveAiSettingsAction} hiddenFields={{ lessonId }} submitLabel="Save settings">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={label}>Instructor guidance for the AI tutor (optional — shapes how it answers)</label>
                <textarea name="tutorNotes" rows={3} defaultValue={lesson.tutorNotes ?? ""} className={input} placeholder="e.g. Emphasise that the base must match before adding indices; warn against merging 2^3 x 3^2." />
              </div>
              <div className="sm:col-span-2">
                <label className={label}>Caption keywords (comma-separated — highlighted during playback)</label>
                <input name="keywords" defaultValue={keywords.join(", ")} className={input} placeholder="indices, base, power" />
              </div>
              <div className="sm:col-span-2">
                <label className={label}>Studio-quality narration audio URL (optional — replaces device voice)</label>
                <input name="narrationAudioUrl" type="url" defaultValue={lesson.narrationAudioUrl ?? ""} className={input} placeholder="https://…/indices-narration.mp3" />
              </div>
            </div>
          </ActionForm>
        </div>
      </div>

      {/* Comprehension checks */}
      <div className="card">
        <h2 className="font-display text-lg font-bold text-navy">3 · Comprehension checks ({checks.length}/5)</h2>
        <ul className="mt-3 space-y-3">
          {checks.map((c, i) => (
            <li key={i} className="rounded-xl bg-cream p-4">
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-semibold text-navy">{i + 1}. {c.question}</p>
                <ActionForm action={removeAiCheckAction} hiddenFields={{ lessonId, index: String(i) }} submitLabel="Remove" submitClass="btn-outline !border-red-200 !px-3 !py-1.5 !text-red-600 text-xs" />
              </div>
              <p className="mt-1.5 text-xs text-slate-500">
                {c.options.map((o, j) => `${String.fromCharCode(65 + j)}. ${o}`).join(" · ")} — <b className={c.options[c.correctIndex] ? "text-teal-brand" : ""}>answer: {String.fromCharCode(65 + c.correctIndex)}</b>
              </p>
              <p className="mt-1 text-xs text-slate-500">Why: {c.explanation}</p>
            </li>
          ))}
          {checks.length === 0 && <li className="text-sm text-slate-400">No checks yet — students love the interactive pause; add one or two.</li>}
        </ul>
        {checks.length < 5 && (
          <details className="mt-4">
            <summary className="cursor-pointer text-xs font-semibold text-blue-brand">+ Add a comprehension check</summary>
            <div className="mt-3 max-w-2xl rounded-xl bg-cream p-4">
              <ActionForm action={addAiCheckAction} hiddenFields={{ lessonId }} submitLabel="Add check">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className={label}>Question (supports $x^2$ math)</label>
                    <input name="question" required className={input} placeholder="e.g. What is $2^3 \times 2^4$?" />
                  </div>
                  <div><label className={label}>Option A</label><input name="optionA" required className={input} /></div>
                  <div><label className={label}>Option B</label><input name="optionB" required className={input} /></div>
                  <div><label className={label}>Option C</label><input name="optionC" required className={input} /></div>
                  <div><label className={label}>Option D</label><input name="optionD" required className={input} /></div>
                  <div>
                    <label className={label}>Correct option</label>
                    <select name="correct" className={input} defaultValue="A">
                      <option value="A">A</option><option value="B">B</option><option value="C">C</option><option value="D">D</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className={label}>Explanation shown after answering</label>
                    <input name="explanation" required className={input} placeholder="Same base → add the indices: 2^(3+4) = 2^7." />
                  </div>
                </div>
              </ActionForm>
            </div>
          </details>
        )}
      </div>
    </div>
  );
}
