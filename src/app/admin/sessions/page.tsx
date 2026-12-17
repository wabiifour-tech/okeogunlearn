import { redirect } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { requireRole, ADMIN_ROLES } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { addSessionAction, addExamYearAction, setCurrentSessionAction, toggleExamYearAction } from "@/app/actions/admin";
import { ActionForm } from "@/components/action-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Academic Sessions & Exam Years" };

export default async function AdminSessionsPage() {
  const session = await requireRole(ADMIN_ROLES);
  if (!session) redirect("/login?next=/admin/sessions");

  const [sessions, examYears] = await Promise.all([
    prisma.academicSession.findMany({ orderBy: { name: "desc" } }),
    prisma.examYear.findMany({ orderBy: { year: "desc" } }),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Academic Sessions &amp; Exam Years</h1>
        <p className="mt-1 text-sm text-slate-500">
          Create future sessions and examination years ahead of time. Students can only select examination years that are enabled here.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="card">
          <h2 className="font-display text-lg font-bold text-navy">Academic sessions</h2>
          <ul className="mt-4 space-y-2.5">
            {sessions.map((s) => (
              <li key={s.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3.5 text-sm">
                <span className="font-semibold text-navy">
                  {s.name} {s.isCurrent && <span className="badge ml-2 bg-teal-brand/10 text-teal-brand"><CheckCircle2 size={12} /> current</span>}
                </span>
                {!s.isCurrent && (
                  <ActionForm action={setCurrentSessionAction} hiddenFields={{ id: s.id }} submitLabel="Set Current" submitClass="btn-outline !px-3 !py-1.5 text-xs" />
                )}
              </li>
            ))}
          </ul>
          <div className="mt-5 border-t border-slate-100 pt-4">
            <ActionForm action={addSessionAction} hiddenFields={{}} submitLabel="Create Session">
              <input name="name" required className="input !py-2 text-sm" placeholder="e.g. 2027/2028" />
            </ActionForm>
          </div>
        </div>

        <div className="card">
          <h2 className="font-display text-lg font-bold text-navy">Examination years</h2>
          <ul className="mt-4 space-y-2.5">
            {examYears.map((y) => (
              <li key={y.year} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3.5 text-sm">
                <span className="font-semibold text-navy">{y.year}</span>
                <div className="flex items-center gap-2">
                  <span className={`badge ${y.isActive ? "bg-teal-brand/10 text-teal-brand" : "bg-slate-100 text-slate-500"}`}>{y.isActive ? "enabled" : "disabled"}</span>
                  <ActionForm action={toggleExamYearAction} hiddenFields={{ year: y.year, isActive: String(!y.isActive) }} submitLabel={y.isActive ? "Disable" : "Enable"} submitClass="btn-outline !px-3 !py-1.5 text-xs" />
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-5 border-t border-slate-100 pt-4">
            <ActionForm action={addExamYearAction} hiddenFields={{}} submitLabel="Add Year">
              <input name="year" required className="input !py-2 text-sm" placeholder="e.g. 2029" inputMode="numeric" />
            </ActionForm>
          </div>
        </div>
      </div>
    </div>
  );
}
