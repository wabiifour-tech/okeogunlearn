import { redirect } from "next/navigation";
import { requireRole, ADMIN_ROLES } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { naira } from "@/lib/settings";
import { saveCourseAction } from "@/app/actions/admin";
import { ActionForm } from "@/components/action-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Course Management" };

export default async function AdminCoursesPage() {
  const session = await requireRole(ADMIN_ROLES);
  if (!session) redirect("/login?next=/admin/courses");

  const courses = await prisma.course.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Course Management</h1>
        <p className="mt-1 text-sm text-slate-500">
          Prices and access durations. Changing the price affects new registrations immediately; existing pending payments keep the amount they were created with.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {courses.map((c) => (
          <div key={c.id} className="card">
            <h2 className="font-display text-lg font-bold text-navy">{c.name}</h2>
            <p className="mt-1 text-xs text-slate-400">slug: {c.slug} · currently {naira(c.price)} / {c.durationMonths} months</p>
            <div className="mt-4">
              <ActionForm action={saveCourseAction} hiddenFields={{ courseId: c.id }} submitLabel="Save Course">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="label !text-xs" htmlFor={`price-${c.id}`}>Price (₦)</label>
                    <input id={`price-${c.id}`} name="price" type="number" min={0} max={10000000} defaultValue={c.price} className="input !py-2 text-sm" />
                  </div>
                  <div>
                    <label className="label !text-xs" htmlFor={`dur-${c.id}`}>Access (months)</label>
                    <input id={`dur-${c.id}`} name="durationMonths" type="number" min={1} max={60} defaultValue={c.durationMonths} className="input !py-2 text-sm" />
                  </div>
                </div>
                <label className="flex items-center gap-2 text-xs text-slate-600">
                  <input type="checkbox" name="isActive" value="true" defaultChecked={c.isActive} className="accent-teal-brand" />
                  Course visible and purchasable
                </label>
              </ActionForm>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
