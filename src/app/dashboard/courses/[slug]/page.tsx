import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  ArrowLeft, BookOpen, CheckCircle2, ClipboardList, CircleDashed, FileText,
  Lock, MonitorPlay,
} from "lucide-react";
import { requireStudent } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { hasActiveEntitlement } from "@/lib/entitlements";
import { getCourseProgress } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function CourseAccessPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const session = await requireStudent();
  if (!session) redirect("/login");

  const course = await prisma.course.findUnique({ where: { slug } });
  if (!course) notFound();

  // Server-side entitlement enforcement — a student who paid only for
  // Mathematics can never open the paid English course page.
  const allowed = await hasActiveEntitlement(session.id, slug);
  if (!allowed) {
    return (
      <div className="mx-auto max-w-lg">
        <div className="card text-center">
          <Lock size={36} className="mx-auto text-gold" />
          <h1 className="mt-4 font-display text-2xl font-bold text-navy">{course.name} is locked</h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            You do not have active access to this course. Purchase it from the payments page —
            access is activated after your bank transfer is verified by an administrator.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/dashboard/payments" className="btn-primary">Purchase Access</Link>
            <Link href="/dashboard/courses" className="btn-outline">My Courses</Link>
          </div>
        </div>
      </div>
    );
  }

  const entitlement = await prisma.enrolment.findFirst({
    where: { userId: session.id, course: { slug }, status: "ACTIVE" },
  });

  const [modules, materials, progress] = await Promise.all([
    prisma.lessonModule.findMany({
      where: { courseId: course.id },
      orderBy: { sortOrder: "asc" },
      include: { lessons: { where: { isPublished: true }, orderBy: { sortOrder: "asc" } } },
    }),
    prisma.material.findMany({ where: { courseId: course.id }, orderBy: { createdAt: "desc" }, take: 6 }),
    getCourseProgress(session.id, course.id),
  ]);

  const completedIds = new Set(
    (await prisma.lessonProgress.findMany({ where: { userId: session.id, lesson: { courseId: course.id } }, select: { lessonId: true } })).map((p) => p.lessonId),
  );

  return (
    <div className="space-y-6">
      <div>
        <Link href="/dashboard/courses" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-navy">
          <ArrowLeft size={15} /> My Courses
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">{course.name}</h1>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-teal-brand">
              <CheckCircle2 size={15} /> Access active
              {entitlement && ` until ${entitlement.accessExpiresAt.toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" })}`}
            </p>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-navy">Your progress</h2>
            <p className="mt-1 text-sm text-slate-500">
              {progress.completed} of {progress.totalPublished} published lessons completed
              {progress.totalPublished > 0 && ` — ${progress.percent}%`}
            </p>
          </div>
          <div className="flex gap-2">
            <Link href={`/dashboard/courses/${slug}/assignments`} className="btn-outline !px-4 !py-2 text-xs">
              <ClipboardList size={14} className="inline" /> Assignments
            </Link>
            <Link href="/dashboard/live-classes" className="btn-outline !px-4 !py-2 text-xs">Live Classes</Link>
          </div>
        </div>
        <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-teal-brand transition-all" style={{ width: `${progress.percent}%` }} />
        </div>
        <p className="mt-2 text-[11px] text-slate-400">
          Certificates require 80% completion (set by the school) — keep going!
        </p>
      </div>

      {/* Curriculum */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-bold text-navy">Curriculum</h2>
        {modules.length === 0 && (
          <div className="card border-dashed">
            <div className="flex items-start gap-3">
              <MonitorPlay size={22} className="mt-0.5 shrink-0 text-teal-brand" />
              <div>
                <h3 className="font-display font-bold text-navy">Lessons are being prepared</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Your instructors are loading the lesson library for this course right now. Your access clock only
                  starts when your payment is approved, so nothing is lost. Meanwhile, keep practising in the{" "}
                  <Link href="/free-cbt" className="font-semibold text-blue-brand hover:underline">free CBT centre</Link> and
                  revise with the <Link href="/memory-box" className="font-semibold text-blue-brand hover:underline">Memory Box</Link>.
                </p>
              </div>
            </div>
          </div>
        )}
        {modules.map((m) => (
          <div key={m.id} className="card">
            <h3 className="font-display font-bold text-navy">{m.title}</h3>
            {m.description && <p className="mt-1 text-xs text-slate-500">{m.description}</p>}
            <ul className="mt-3 divide-y divide-slate-100">
              {m.lessons.length === 0 && <li className="py-2 text-xs text-slate-400">Lessons coming soon.</li>}
              {m.lessons.map((l) => {
                const done = completedIds.has(l.id);
                return (
                  <li key={l.id}>
                    <Link href={`/dashboard/courses/${slug}/lessons/${l.id}`} className="flex items-center justify-between gap-3 py-3 transition hover:bg-slate-50">
                      <span className="flex min-w-0 items-center gap-3">
                        {done ? (
                          <CheckCircle2 size={17} className="shrink-0 text-teal-brand" />
                        ) : (
                          <CircleDashed size={17} className="shrink-0 text-slate-300" />
                        )}
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-medium text-navy">{l.title}</span>
                          {l.summary && <span className="block truncate text-xs text-slate-400">{l.summary}</span>}
                        </span>
                      </span>
                      <span className="flex shrink-0 items-center gap-2 text-[11px] text-slate-400">
                        {l.videoUrl && <MonitorPlay size={14} className="text-teal-brand" />}
                        {l.durationMin ? `${l.durationMin} min` : ""}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>

      {/* Materials */}
      {materials.length > 0 && (
        <section>
          <h2 className="font-display text-lg font-bold text-navy">Study materials</h2>
          <div className="card mt-3">
            <ul className="divide-y divide-slate-100">
              {materials.map((mat) => (
                <li key={mat.id} className="flex items-center justify-between gap-3 py-3">
                  <span className="flex min-w-0 items-center gap-2 text-sm text-navy">
                    <FileText size={15} className="shrink-0 text-blue-brand" />
                    <span className="truncate">{mat.title}</span>
                    <span className="badge !bg-slate-100 !text-slate-500">{mat.kind}</span>
                  </span>
                  <a href={mat.url} target="_blank" rel="noopener noreferrer" className="shrink-0 text-xs font-semibold text-blue-brand hover:underline">
                    Open →
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <p className="flex items-center gap-2 text-xs text-slate-400">
        <BookOpen size={14} /> Assignments for this course live on the assignments page — open it from the progress card above.
      </p>
    </div>
  );
}
