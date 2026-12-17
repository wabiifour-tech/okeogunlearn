import Link from "next/link";
import { redirect } from "next/navigation";
import { ClipboardList } from "lucide-react";
import { requireRole, STAFF_ROLES } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { manageableCourses } from "@/lib/content";

export const dynamic = "force-dynamic";
export const metadata = { title: "Grading Queue" };

export default async function InstructorGradingPage() {
  const session = await requireRole(STAFF_ROLES);
  if (!session) redirect("/login?next=/instructor");

  const courses = await manageableCourses(session);
  const courseIds = courses.map((c) => c.id);

  const pending = courseIds.length
    ? await prisma.assignmentSubmission.findMany({
        where: { status: "SUBMITTED", assignment: { courseId: { in: courseIds } } },
        orderBy: { submittedAt: "asc" },
        include: {
          user: { select: { firstName: true, lastName: true, regId: true } },
          assignment: { select: { title: true, maxScore: true, course: { select: { name: true, slug: true } } } },
        },
      })
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Grading Queue</h1>
        <p className="mt-1 text-sm text-slate-500">Submissions awaiting your grade across all courses you manage.</p>
      </div>

      {pending.length === 0 ? (
        <div className="card flex items-center gap-3 text-sm text-slate-500">
          <ClipboardList size={22} className="text-slate-300" />
          Nothing to grade right now. New submissions appear here the moment a student submits.
        </div>
      ) : (
        <ul className="space-y-3">
          {pending.map((s) => (
            <li key={s.id} className="card flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-navy">
                  {s.user.firstName} {s.user.lastName} <span className="font-mono text-xs text-slate-400">{s.user.regId}</span>
                  <span className="text-slate-400"> — {s.assignment.course.name}</span>
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  “{s.assignment.title}” · submitted {s.submittedAt.toLocaleString("en-NG", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
              <Link href={`/instructor/courses/${s.assignment.course.slug}/assignments`} className="btn-primary !px-4 !py-2 text-xs">
                Grade now
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
