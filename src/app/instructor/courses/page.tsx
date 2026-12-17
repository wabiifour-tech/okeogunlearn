import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { requireRole, STAFF_ROLES } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { manageableCourses } from "@/lib/content";

export const dynamic = "force-dynamic";
export const metadata = { title: "Course Content" };

export default async function InstructorCoursesPage() {
  const session = await requireRole(STAFF_ROLES);
  if (!session) redirect("/login?next=/instructor/courses");

  const courses = await manageableCourses(session);
  const withCounts = await Promise.all(
    courses.map(async (c) => ({
      course: c,
      modules: await prisma.lessonModule.count({ where: { courseId: c.id } }),
      lessons: await prisma.lesson.count({ where: { courseId: c.id } }),
      published: await prisma.lesson.count({ where: { courseId: c.id, isPublished: true } }),
      materials: await prisma.material.count({ where: { courseId: c.id } }),
    })),
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Course Content</h1>
        <p className="mt-1 text-sm text-slate-500">Open a course to manage its modules, lessons and study materials.</p>
      </div>

      {withCounts.length === 0 ? (
        <div className="card text-sm text-slate-500">No courses are assigned to you yet.</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {withCounts.map((c) => (
            <Link key={c.course.id} href={`/instructor/courses/${c.course.slug}`} className="card group transition hover:border-teal-brand">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-navy">{c.course.name}</h2>
                <ArrowRight size={18} className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-teal-brand" />
              </div>
              <p className="mt-2 text-xs text-slate-500">
                {c.modules} modules · {c.published}/{c.lessons} lessons published · {c.materials} materials
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
