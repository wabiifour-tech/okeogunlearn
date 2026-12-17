import { redirect } from "next/navigation";
import { requireRole, ADMIN_ROLES } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { assignInstructorAction, removeInstructorAction, setUserRoleAction } from "@/app/actions/instructor";
import { ActionForm } from "@/components/action-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Staff & Instructors" };

export default async function AdminStaffPage() {
  const session = await requireRole(ADMIN_ROLES);
  if (!session) redirect("/login?next=/admin/staff");
  const isSuper = session.role === "SUPER_ADMIN";

  const [staff, courses] = await Promise.all([
    prisma.user.findMany({
      where: { role: { in: ["SUPER_ADMIN", "ADMIN", "INSTRUCTOR"] } },
      orderBy: [{ role: "asc" }, { firstName: "asc" }],
      include: { instructorAssignments: { include: { course: { select: { name: true, slug: true } } } } },
    }),
    prisma.course.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } }),
  ]);

  const input = "input !py-2 text-sm";
  const label = "label !text-xs";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Staff &amp; Instructors</h1>
        <p className="mt-1 text-sm text-slate-500">
          Promote a student to INSTRUCTOR from their profile page. Instructors then manage only the courses assigned below —
          they never see payments or financial records.
        </p>
      </div>

      {staff.length === 0 && <div className="card text-sm text-slate-500">No staff accounts yet.</div>}

      <ul className="space-y-4">
        {staff.map((u) => (
          <li key={u.id} className="card">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-display text-lg font-bold text-navy">
                  {u.firstName} {u.lastName}
                  <span className="ml-2 badge !bg-navy/10 !text-navy">{u.role.replace("_", " ")}</span>
                  {u.status !== "ACTIVE" && <span className="ml-1 badge !bg-red-100 !text-red-600">{u.status}</span>}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  <span className="font-mono">{u.regId}</span> · {u.email} · {u.phone}
                </p>
                <p className="mt-2 text-xs text-slate-600">
                  {u.instructorAssignments.length === 0
                    ? "Not assigned to any course"
                    : `Assigned courses: ${u.instructorAssignments.map((a) => a.course.name).join(", ")}`}
                </p>
              </div>
              {isSuper && (
                <ActionForm action={setUserRoleAction} hiddenFields={{ userId: u.id }} submitLabel="Change role" submitClass="btn-outline !px-4 !py-2 text-xs">
                  <select name="role" defaultValue={u.role} className={`${input} w-44`} aria-label="Role">
                    {["STUDENT", "INSTRUCTOR", "ADMIN", "SUPER_ADMIN"].map((r) => (
                      <option key={r} value={r}>{r.replace("_", " ")}</option>
                    ))}
                  </select>
                </ActionForm>
              )}
            </div>

            {u.instructorAssignments.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-2">
                {u.instructorAssignments.map((a) => (
                  <li key={a.id}>
                    <ActionForm action={removeInstructorAction} hiddenFields={{ userId: u.id, courseId: a.courseId }} submitLabel={`Remove from ${a.course.name}`} submitClass="btn-outline !px-3 !py-1.5 text-xs !border-red-200 !text-red-600" confirmText={`Remove ${u.firstName} from ${a.course.name}?`} />
                  </li>
                ))}
              </ul>
            )}

            {u.role === "INSTRUCTOR" && u.instructorAssignments.length < courses.length && (
              <div className="mt-4 max-w-md rounded-xl bg-cream p-3">
                <p className={label}>Assign to course</p>
                <ActionForm action={assignInstructorAction} hiddenFields={{ userId: u.id }} submitLabel="Assign">
                  <select name="courseId" className={`${input} w-full`} aria-label="Course to assign">
                    {courses.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </ActionForm>
              </div>
            )}
          </li>
        ))}
      </ul>

      <div className="card border-dashed text-sm text-slate-500">
        <p className="font-semibold text-navy">How roles work</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li><b>Super Admin</b> — full control including staff roles and settings.</li>
          <li><b>Admin</b> — students, payments, content, certificates and reports.</li>
          <li><b>Instructor</b> — only the courses assigned to them (curriculum, materials, live classes, assignments). No access to payments or other students.</li>
        </ul>
        <p className="mt-2">To promote a registered user to INSTRUCTOR, open their profile from Students and use the role tool above after they appear here — or change their role directly here as Super Admin.</p>
      </div>
    </div>
  );
}
