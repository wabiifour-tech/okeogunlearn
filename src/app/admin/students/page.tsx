import Link from "next/link";
import { redirect } from "next/navigation";
import { Search } from "lucide-react";
import { requireRole, STAFF_ROLES } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getEntitlements } from "@/lib/entitlements";

export const dynamic = "force-dynamic";
export const metadata = { title: "Student Management" };

export default async function AdminStudentsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const session = await requireRole(STAFF_ROLES);
  if (!session) redirect("/login?next=/admin/students");
  const { q } = await searchParams;

  const students = await prisma.user.findMany({
    where: {
      role: "STUDENT",
      ...(q ? {
        OR: [
          { firstName: { contains: q } },
          { lastName: { contains: q } },
          { email: { contains: q.toLowerCase() } },
          { regId: { contains: q.toUpperCase() } },
          { school: { contains: q } },
        ],
      } : {}),
    },
    orderBy: { createdAt: "desc" },
    take: 100,
    select: { id: true, firstName: true, lastName: true, regId: true, email: true, school: true, currentClass: true, examType: true, examYear: true, status: true, createdAt: true },
  });

  const entitlementLists = await Promise.all(students.map((s) => getEntitlements(s.id)));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Students</h1>
          <p className="mt-1 text-sm text-slate-500">{students.length} student account{students.length === 1 ? "" : "s"} · search by name, email, registration ID or school.</p>
        </div>
        <form className="relative w-full max-w-xs">
          <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input name="q" defaultValue={q ?? ""} className="input !pl-10 !py-2 text-sm" placeholder="Search students…" />
        </form>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wider text-slate-400">
              <th className="pb-3 pr-4">Student</th>
              <th className="pb-3 pr-4">School</th>
              <th className="pb-3 pr-4">Exam</th>
              <th className="pb-3 pr-4">Courses</th>
              <th className="pb-3 pr-4">Status</th>
              <th className="pb-3">Joined</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 && (
              <tr><td colSpan={6} className="py-6 text-center text-slate-400">No students found.</td></tr>
            )}
            {students.map((s, i) => {
              const active = entitlementLists[i].filter((e) => e.status === "ACTIVE");
              return (
                <tr key={s.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                  <td className="py-3 pr-4">
                    <Link href={`/admin/students/${s.id}`} className="font-semibold text-navy hover:underline">
                      {s.firstName} {s.lastName}
                    </Link>
                    <span className="block font-mono text-[11px] text-slate-400">{s.regId}</span>
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{s.school}<span className="block text-[11px] text-slate-400">{s.currentClass}</span></td>
                  <td className="py-3 pr-4 text-slate-600">{s.examType} {s.examYear}</td>
                  <td className="py-3 pr-4">
                    {active.length === 0 ? <span className="text-slate-400">—</span> : (
                      <span className="text-xs">{active.map((e) => `${e.name} (${e.daysRemaining}d)`).join(", ")}</span>
                    )}
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`badge ${s.status === "ACTIVE" ? "bg-teal-brand/10 text-teal-brand" : "bg-red-100 text-red-600"}`}>{s.status}</span>
                  </td>
                  <td className="py-3 text-slate-500">{s.createdAt.toLocaleDateString("en-NG", { day: "numeric", month: "short" })}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
