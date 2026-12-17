import Link from "next/link";
import { redirect } from "next/navigation";
import { CalendarDays } from "lucide-react";
import { requireRole, STAFF_ROLES } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { manageableCourses } from "@/lib/content";

export const dynamic = "force-dynamic";
export const metadata = { title: "Live Classes" };

export default async function InstructorLiveClassesPage() {
  const session = await requireRole(STAFF_ROLES);
  if (!session) redirect("/login?next=/instructor");

  const courses = await manageableCourses(session);
  const courseIds = courses.map((c) => c.id);

  const classes = courseIds.length
    ? await prisma.liveClass.findMany({
        where: { courseId: { in: courseIds } },
        orderBy: { scheduledFor: "desc" },
        include: { course: { select: { name: true, slug: true } } },
      })
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Live Classes</h1>
        <p className="mt-1 text-sm text-slate-500">All scheduled classes across your courses. Manage each class from its course page.</p>
      </div>

      {classes.length === 0 ? (
        <div className="card flex items-center gap-3 text-sm text-slate-500">
          <CalendarDays size={22} className="text-slate-300" />
          No live classes scheduled yet.
        </div>
      ) : (
        <ul className="space-y-3">
          {classes.map((c) => (
            <li key={c.id} className="card flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-navy">
                  <span className="badge mr-2 !bg-teal-brand/10 !text-teal-brand">{c.status}</span>
                  {c.title} <span className="text-slate-400">— {c.course.name}</span>
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {c.scheduledFor.toLocaleString("en-NG", { weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
              <Link href={`/instructor/courses/${c.course.slug}/live-classes`} className="btn-outline !px-4 !py-2 text-xs">Manage</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
