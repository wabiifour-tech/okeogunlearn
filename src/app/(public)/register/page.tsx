import { Suspense } from "react";
import { prisma } from "@/lib/db";
import { getSettings } from "@/lib/settings";
import { RegisterForm } from "@/components/register-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Register" };

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ course?: string }>;
}) {
  const { course } = await searchParams;
  const [courses, settings] = await Promise.all([
    prisma.course.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } }),
    getSettings(),
  ]);

  const examTypes = settings.exam_types.split(",").map((t) => t.trim()).filter(Boolean);
  const activeYears = await prisma.examYear.findMany({ where: { isActive: true }, orderBy: { year: "asc" } });
  const examYears = (activeYears.length
    ? activeYears.map((y) => y.year)
    : settings.exam_years.split(",").map((y) => y.trim())
  ).filter(Boolean);

  return (
    <section className="bg-cream py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="card">
          <h1 className="font-display text-3xl font-extrabold text-navy">Create your student account</h1>
          <p className="mt-2 leading-relaxed text-slate-600">
            Register for the {settings.current_session} academic session. After registration you will
            see your unique registration ID, the exact payment amount and our bank details.
          </p>
          <div className="mt-7">
            <Suspense>
              <RegisterForm
                courses={courses.map((c) => ({ value: c.slug, label: `${c.name} — ₦${c.price.toLocaleString("en-NG")}` }))}
                examTypes={examTypes}
                examYears={examYears}
                defaultCourse={course}
              />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
