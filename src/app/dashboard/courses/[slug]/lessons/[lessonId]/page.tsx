import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, FileDown, FileText, MonitorPlay, PlayCircle, Sparkles } from "lucide-react";
import { requireStudent } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { hasActiveEntitlement } from "@/lib/entitlements";
import { embedUrl } from "@/lib/content";
import { getSettings } from "@/lib/settings";
import { MathText } from "@/components/math";
import { LessonCompleteButton } from "@/components/lesson-progress";

export const dynamic = "force-dynamic";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string; lessonId: string }>;
}) {
  const { slug, lessonId } = await params;
  const session = await requireStudent();
  if (!session) redirect("/login");

  const course = await prisma.course.findUnique({ where: { slug } });
  if (!course) notFound();

  // Entitlement is enforced BEFORE anything else is queried.
  const allowed = await hasActiveEntitlement(session.id, slug);
  if (!allowed) {
    return (
      <div className="mx-auto max-w-lg">
        <div className="card text-center">
          <h1 className="font-display text-xl font-bold text-navy">Access required</h1>
          <p className="mt-3 text-sm text-slate-600">You need active access to {course.name} to open this lesson.</p>
          <Link href="/dashboard/payments" className="btn-primary mt-5">Purchase Access</Link>
        </div>
      </div>
    );
  }

  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    include: { module: { select: { title: true } }, materials: { select: { id: true, title: true, url: true, kind: true } } },
  });
  if (!lesson || lesson.courseId !== course.id || !lesson.isPublished) notFound();

  const settings = await getSettings();
  const tutorEnabled = settings.ai_classroom_enabled === "true" && settings.ai_tutor_enabled === "true";

  // Ordered flat list of published lessons in this course, for prev/next + position
  const flat = await prisma.lesson.findMany({
    where: { courseId: course.id, isPublished: true },
    orderBy: [{ module: { sortOrder: "asc" } }, { sortOrder: "asc" }],
    select: { id: true, title: true },
  });
  const idx = flat.findIndex((l) => l.id === lesson.id);
  const prev = idx > 0 ? flat[idx - 1] : null;
  const next = idx >= 0 && idx < flat.length - 1 ? flat[idx + 1] : null;

  const progressRec = await prisma.lessonProgress.findUnique({
    where: { userId_lessonId: { userId: session.id, lessonId } },
  });

  const video = embedUrl(lesson.videoUrl);

  return (
    <div className="space-y-6">
      <div>
        <Link href={`/dashboard/courses/${slug}`} className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-navy">
          <ArrowLeft size={15} /> {course.name}
        </Link>
        <p className="text-xs font-semibold uppercase tracking-widest text-teal-brand">{lesson.module.title}</p>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-navy sm:text-3xl">{lesson.title}</h1>
        {lesson.summary && <p className="mt-2 max-w-2xl text-sm text-slate-600">{lesson.summary}</p>}
        <p className="mt-2 text-xs text-slate-400">
          Lesson {idx + 1} of {flat.length}
          {lesson.durationMin ? ` · about ${lesson.durationMin} min` : ""}
        </p>
      </div>

      {/* AI Classroom entry */}
      {lesson.aiClassroomEnabled && lesson.scriptStatus === "READY" && (
        <div className="card flex flex-wrap items-center justify-between gap-3 border-teal-brand/40 bg-teal-brand/5">
          <div className="flex items-start gap-3">
            <Sparkles size={24} className="mt-0.5 shrink-0 text-teal-brand" />
            <div>
              <h2 className="font-display font-bold text-navy">Oke Ogun AI Classroom is ready for this lesson</h2>
              <p className="mt-1 text-sm text-slate-600">
                Narrated teaching with an animated whiteboard, progressive equations, interactive checks{tutorEnabled ? " and an AI tutor" : ""}.
              </p>
            </div>
          </div>
          <Link href={`/dashboard/courses/${slug}/lessons/${lesson.id}/ai-classroom`} className="btn-gold !px-5 !py-2.5 text-sm">
            <PlayCircle size={17} className="inline" /> Enter AI Classroom
          </Link>
        </div>
      )}

      {/* Video */}
      {video ? (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-black">
          <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
            <iframe
              src={video}
              title={lesson.title}
              className="absolute inset-0 h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      ) : (
        <div className="card flex items-center gap-3 border-dashed text-sm text-slate-500">
          <MonitorPlay size={20} className="text-slate-300" />
          The video for this lesson is being uploaded. The notes below are ready — study them now.
        </div>
      )}

      {/* Complete toggle */}
      <div className="flex flex-wrap items-center gap-4">
        <LessonCompleteButton lessonId={lesson.id} initialCompleted={Boolean(progressRec)} />
        <span className="text-xs text-slate-400">Marking lessons complete builds your course progress towards the certificate requirement.</span>
      </div>

      {/* Notes */}
      {lesson.notes && (
        <div className="card">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-navy"><BookOpen size={18} /> Lesson notes</h2>
            <a href={`/api/lessons/${lesson.id}/revision-sheet`} className="text-xs font-semibold text-blue-brand hover:underline">
              <FileDown size={14} className="inline" /> Download revision sheet
            </a>
          </div>
          <div className="mt-3 space-y-4 leading-relaxed text-slate-700">
            {lesson.notes.split(/\n{2,}/).map((para, i) => (
              <p key={i} className="whitespace-pre-line text-[15px]">
                <MathText text={para} />
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Materials attached to this lesson */}
      {lesson.materials.length > 0 && (
        <div className="card">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-navy"><FileText size={18} /> Lesson materials</h2>
          <ul className="mt-3 divide-y divide-slate-100">
            {lesson.materials.map((m) => (
              <li key={m.id} className="flex items-center justify-between gap-3 py-2.5">
                <span className="text-sm text-navy">{m.title} <span className="badge !bg-slate-100 !text-slate-500">{m.kind}</span></span>
                <a href={m.url} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-blue-brand hover:underline">Open →</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Prev / next */}
      <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
        {prev ? (
          <Link href={`/dashboard/courses/${slug}/lessons/${prev.id}`} className="btn-outline !px-4 !py-2 text-xs">
            <ArrowLeft size={14} className="inline" /> {prev.title.slice(0, 28)}{prev.title.length > 28 ? "…" : ""}
          </Link>
        ) : <span />}
        {next && (
          <Link href={`/dashboard/courses/${slug}/lessons/${next.id}`} className="btn-primary !px-4 !py-2 text-xs">
            {next.title.slice(0, 28)}{next.title.length > 28 ? "…" : ""} <ArrowRight size={14} className="inline" />
          </Link>
        )}
      </div>

      {progressRec && (
        <p className="flex items-center gap-1.5 text-xs text-teal-brand">
          <CheckCircle2 size={14} /> Completed on {progressRec.completedAt.toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" })}
        </p>
      )}
    </div>
  );
}
