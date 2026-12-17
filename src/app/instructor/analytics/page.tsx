import { redirect } from "next/navigation";
import { AlertTriangle, BarChart3, GraduationCap, Medal } from "lucide-react";
import { requireRole, STAFF_ROLES } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { manageableCourses } from "@/lib/content";

export const dynamic = "force-dynamic";
export const metadata = { title: "Course Analytics" };

/**
 * Phase 4 — Instructor analytics: class completion, at-risk students,
 * top performers and average CBT performance per assigned course.
 */
export default async function InstructorAnalyticsPage() {
  const session = await requireRole(STAFF_ROLES);
  if (!session) redirect("/login?next=/instructor/analytics");

  const courses = await manageableCourses(session);

  const perCourse = await Promise.all(
    courses.map(async (course) => {
      const [enrolled, lessonTotal] = await Promise.all([
        prisma.enrolment.findMany({
          where: { courseId: course.id, status: "ACTIVE", accessExpiresAt: { gt: new Date() } },
          include: { user: { select: { id: true, firstName: true, lastName: true } } },
        }),
        prisma.lesson.count({ where: { courseId: course.id, isPublished: true } }),
      ]);

      // per-student lesson completion
      const students = await Promise.all(
        enrolled.map(async (e) => {
          const done = await prisma.lessonProgress.count({
            where: { userId: e.user.id, lesson: { courseId: course.id, isPublished: true } },
          });
          const pct = lessonTotal > 0 ? Math.round((done / lessonTotal) * 100) : 0;
          // CBT performance in this course's subject(s) — course slugs are
          // mathematics | english | combined; subject slugs differ for English
          const subjectSlugs =
            course.slug === "mathematics" ? ["mathematics"] :
            course.slug === "english" ? ["english-language"] :
            ["mathematics", "english-language"];
          const attempts = await prisma.cbtAttempt.findMany({
            where: { userId: e.user.id, submittedAt: { not: null }, subject: { slug: { in: subjectSlugs } } },
            select: { scorePercent: true },
            take: 50,
          });
          const cbtAvg = attempts.length ? Math.round(attempts.reduce((s, a) => s + a.scorePercent, 0) / attempts.length) : null;
          return { name: `${e.user.firstName} ${e.user.lastName}`, pct, cbtAvg };
        }),
      );

      const activeStudents = students.filter((s) => s.pct > 0);
      const avgCompletion = activeStudents.length
        ? Math.round(activeStudents.reduce((s, x) => s + x.pct, 0) / activeStudents.length)
        : 0;
      const atRisk = students.filter((s) => s.pct < 50);
      const top = [...students].sort((a, b) => b.pct - a.pct || (b.cbtAvg ?? 0) - (a.cbtAvg ?? 0)).slice(0, 5);
      const cbtRows = students.filter((s) => s.cbtAvg !== null);
      const avgCbt = cbtRows.length ? Math.round(cbtRows.reduce((s, x) => s + (x.cbtAvg ?? 0), 0) / cbtRows.length) : null;

      return { course, lessonTotal, students, avgCompletion, atRisk, top, avgCbt };
    }),
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Course Analytics</h1>
        <p className="mt-1 text-sm text-slate-500">
          Class completion, at-risk students and CBT performance for the courses you teach.
        </p>
      </div>

      {perCourse.length === 0 ? (
        <div className="card text-sm text-slate-500">No courses assigned to you yet.</div>
      ) : (
        perCourse.map(({ course, lessonTotal, students, avgCompletion, atRisk, top, avgCbt }) => (
          <div key={course.id} className="card">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-lg font-bold text-navy">{course.name}</h2>
              <span className="text-xs text-slate-400">{lessonTotal} published lessons</span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl bg-slate-50 p-3.5">
                <GraduationCap size={16} className="text-blue-brand" />
                <p className="mt-1.5 font-display text-lg font-extrabold text-navy">{students.length}</p>
                <p className="text-[11px] text-slate-500">Active students</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3.5">
                <BarChart3 size={16} className="text-teal-brand" />
                <p className="mt-1.5 font-display text-lg font-extrabold text-navy">{avgCompletion}%</p>
                <p className="text-[11px] text-slate-500">Avg completion (started)</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3.5">
                <AlertTriangle size={16} className="text-red-500" />
                <p className="mt-1.5 font-display text-lg font-extrabold text-navy">{atRisk.length}</p>
                <p className="text-[11px] text-slate-500">Below 50% progress</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3.5">
                <Medal size={16} className="text-gold" />
                <p className="mt-1.5 font-display text-lg font-extrabold text-navy">{avgCbt === null ? "—" : `${avgCbt}%`}</p>
                <p className="text-[11px] text-slate-500">Avg CBT score (subject)</p>
              </div>
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-2">
              <div>
                <h3 className="text-sm font-bold text-navy">Completion by student</h3>
                {students.length === 0 ? (
                  <p className="mt-2 text-xs text-slate-400">No active enrolments.</p>
                ) : (
                  <div className="mt-2.5 max-h-56 space-y-2.5 overflow-y-auto pr-1">
                    {students.map((s) => (
                      <div key={s.name}>
                        <div className="flex items-baseline justify-between text-xs">
                          <span className="font-semibold text-navy">{s.name}</span>
                          <span className="text-slate-500">{s.pct}%{s.cbtAvg !== null ? ` · CBT ${s.cbtAvg}%` : ""}</span>
                        </div>
                        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full ${s.pct >= 80 ? "bg-teal-brand" : s.pct >= 50 ? "bg-gold" : "bg-red-400"}`}
                            style={{ width: `${Math.max(s.pct, 2)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-sm font-bold text-navy">Top performers</h3>
                <ol className="mt-2.5 space-y-2">
                  {top.map((s, i) => (
                    <li key={s.name} className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 px-3 py-2 text-sm">
                      <span className="flex items-center gap-2.5">
                        <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${i === 0 ? "bg-gold text-navy" : "bg-slate-100 text-slate-500"}`}>{i + 1}</span>
                        <span className="font-semibold text-navy">{s.name}</span>
                      </span>
                      <span className="text-xs text-slate-500">{s.pct}% complete</span>
                    </li>
                  ))}
                </ol>
                {atRisk.length > 0 && (
                  <p className="mt-3 text-xs text-red-500">
                    {atRisk.length} student{atRisk.length === 1 ? "" : "s"} below 50% — consider a check-in message before the next live class.
                  </p>
                )}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
