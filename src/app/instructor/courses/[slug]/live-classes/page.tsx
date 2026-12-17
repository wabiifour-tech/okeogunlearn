import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { requireRole, STAFF_ROLES } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { requireManageableCourse } from "@/lib/content";
import { scheduleLiveClassAction, updateLiveClassAction, deleteLiveClassAction } from "@/app/actions/instructor";
import { ActionForm } from "@/components/action-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Live Classes" };

export default async function CourseLiveClassesPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const session = await requireRole(STAFF_ROLES);
  if (!session) redirect("/login?next=/instructor");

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

  const classes = await prisma.liveClass.findMany({
    where: { courseId: course.id },
    orderBy: { scheduledFor: "desc" },
  });

  const input = "input !py-2 text-sm w-full";
  const label = "label !text-xs";

  return (
    <div className="space-y-6">
      <div>
        <Link href="/instructor" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-navy">
          <ArrowLeft size={15} /> Instructor Studio
        </Link>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">{course.name} — Live Classes</h1>
        <p className="mt-1 text-sm text-slate-500">
          Schedule classes, set the join link (Zoom/Meet/YouTube Live…), and flip to LIVE when the class starts. Enrolled students are notified automatically.
        </p>
      </div>

      <div className="card border-dashed">
        <h3 className="flex items-center gap-2 font-display font-bold text-navy"><CalendarDays size={17} /> Schedule a live class</h3>
        <div className="mt-3">
          <ActionForm action={scheduleLiveClassAction} hiddenFields={{ courseId: course.id }} submitLabel="Schedule class">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={label}>Title</label>
                <input name="title" required className={input} placeholder="e.g. Revision clinic — trigonometry" />
              </div>
              <div>
                <label className={label}>Date &amp; time</label>
                <input name="scheduledFor" type="datetime-local" required className={input} />
              </div>
              <div>
                <label className={label}>Join URL (can also be set later)</label>
                <input name="joinUrl" type="url" className={input} placeholder="https://meet.google.com/… or https://zoom.us/j/…" />
              </div>
              <div className="sm:col-span-2">
                <label className={label}>Description (optional)</label>
                <textarea name="description" rows={2} className={input} placeholder="What will be covered" />
              </div>
            </div>
          </ActionForm>
        </div>
      </div>

      {classes.length === 0 && <div className="card text-sm text-slate-500">No live classes scheduled for this course yet.</div>}

      <ul className="space-y-4">
        {classes.map((c) => (
          <li key={c.id} className="card">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="badge bg-teal-brand/10 text-teal-brand">{c.status}{c.status === "LIVE" ? " NOW" : ""}</p>
                <h3 className="mt-2 font-display text-lg font-bold text-navy">{c.title}</h3>
                <p className="mt-1 text-xs text-slate-500">
                  {c.scheduledFor.toLocaleString("en-NG", { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                </p>
                {c.description && <p className="mt-2 text-sm text-slate-600">{c.description}</p>}
                {c.joinUrl && <a href={c.joinUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-xs font-semibold text-blue-brand hover:underline">Join link →</a>}
              </div>
              <ActionForm action={deleteLiveClassAction} hiddenFields={{ courseId: course.id, liveClassId: c.id }} submitLabel="Delete" submitClass="btn-outline !border-red-200 !text-red-600" confirmText={`Delete “${c.title}”?`} />
            </div>

            <div className="mt-4 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2">
              <ActionForm action={updateLiveClassAction} hiddenFields={{ courseId: course.id, liveClassId: c.id }} submitLabel="Update class">
                <div className="grid gap-2">
                  <div>
                    <label className={label}>Status</label>
                    <select name="status" className={input} defaultValue={c.status}>
                      {["SCHEDULED", "LIVE", "COMPLETED", "CANCELLED"].map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className={label}>Join URL</label>
                    <input name="joinUrl" type="url" defaultValue={c.joinUrl ?? ""} className={input} />
                  </div>
                </div>
              </ActionForm>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
