import Link from "next/link";
import { redirect } from "next/navigation";
import { BookOpen, CalendarDays, ClipboardList, FileText, PlayCircle, Users } from "lucide-react";
import { requireRole, STAFF_ROLES } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { manageableCourses } from "@/lib/content";

export const dynamic = "force-dynamic";
export const metadata = { title: "Instructor Studio" };

export default async function InstructorOverviewPage() {
  const session = await requireRole(STAFF_ROLES);
  if (!session) redirect("/login?next=/instructor");

  const courses = await manageableCourses(session);

  const stats = await Promise.all(
    courses.map(async (c) => {
      const [lessons, published, liveClasses, assignments, pendingGrading] = await Promise.all([
        prisma.lesson.count({ where: { courseId: c.id } }),
        prisma.lesson.count({ where: { courseId: c.id, isPublished: true } }),
        prisma.liveClass.count({ where: { courseId: c.id, status: { in: ["SCHEDULED", "LIVE"] } } }),
        prisma.assignment.count({ where: { courseId: c.id, isPublished: true } }),
        prisma.assignmentSubmission.count({ where: { assignment: { courseId: c.id }, status: "SUBMITTED" } }),
      ]);
      return { course: c, lessons, published, liveClasses, assignments, pendingGrading };
    }),
  );

  const totals = stats.reduce(
    (acc, s) => ({
      published: acc.published + s.published,
      live: acc.live + s.liveClasses,
      pending: acc.pending + s.pendingGrading,
    }),
    { published: 0, live: 0, pending: 0 },
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Instructor Studio</h1>
        <p className="mt-1 text-sm text-slate-500">
          Welcome, {session.firstName}. You manage {courses.length === 1 ? "1 course" : `${courses.length} courses`} — build the
          curriculum, schedule live classes and grade assignments below.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Published lessons", value: totals.published, icon: PlayCircle },
          { label: "Upcoming / live classes", value: totals.live, icon: CalendarDays },
          { label: "Submissions to grade", value: totals.pending, icon: ClipboardList },
        ].map((s) => (
          <div key={s.label} className="card flex items-center gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy/5 text-navy">
              <s.icon size={22} />
            </span>
            <div>
              <p className="font-display text-2xl font-extrabold text-navy">{s.value}</p>
              <p className="text-xs text-slate-500">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {courses.length === 0 ? (
        <div className="card text-sm text-slate-500">
          You are not assigned to any course yet. An administrator assigns instructors to courses from the admin console.
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {stats.map((s) => (
            <div key={s.course.id} className="card">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-navy">{s.course.name}</h2>
                  <p className="mt-1 text-xs text-slate-400">
                    {s.published}/{s.lessons} lessons published · {s.assignments} assignments · {s.liveClasses} upcoming classes
                  </p>
                </div>
                {s.pendingGrading > 0 && (
                  <span className="badge bg-gold/20 text-navy">{s.pendingGrading} to grade</span>
                )}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link href={`/instructor/courses/${s.course.slug}`} className="btn-outline !px-4 !py-2 text-xs">
                  <BookOpen size={14} className="inline" /> Curriculum
                </Link>
                <Link href={`/instructor/courses/${s.course.slug}/assignments`} className="btn-outline !px-4 !py-2 text-xs">
                  <ClipboardList size={14} className="inline" /> Assignments
                </Link>
                <Link href={`/instructor/courses/${s.course.slug}/live-classes`} className="btn-outline !px-4 !py-2 text-xs">
                  <CalendarDays size={14} className="inline" /> Live Classes
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="card border-dashed text-sm text-slate-500">
        <p className="flex items-center gap-2 font-semibold text-navy"><FileText size={16} /> Content policy</p>
        <p className="mt-2 leading-relaxed">
          Only you and the administrators can see this studio. Students only ever see <b>published</b> lessons of courses they
          have paid access to. Video links must be real URLs you supply (YouTube, Drive, Loom…) — the platform never invents
          content. Every create, edit and grade action is written to the audit log.
        </p>
      </div>
    </div>
  );
}
