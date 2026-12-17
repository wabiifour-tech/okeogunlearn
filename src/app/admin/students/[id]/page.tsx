import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Lock, Unlock } from "lucide-react";
import { requireRole, ADMIN_ROLES } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { naira } from "@/lib/settings";
import { getEntitlements } from "@/lib/entitlements";
import { grantAccessAction, revokeAccessAction, setStudentStatusAction } from "@/app/actions/admin";
import { ActionForm } from "@/components/action-form";

export const dynamic = "force-dynamic";

export default async function AdminStudentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await requireRole(ADMIN_ROLES);
  if (!session) redirect("/login?next=/admin/students");
  const { id } = await params;

  const student = await prisma.user.findUnique({ where: { id } });
  if (!student || student.role !== "STUDENT") notFound();

  const [entitlements, payments, attempts] = await Promise.all([
    getEntitlements(student.id),
    prisma.payment.findMany({ where: { userId: student.id }, orderBy: { createdAt: "desc" }, include: { course: { select: { name: true } }, reviewedBy: { select: { firstName: true, lastName: true } } } }),
    prisma.cbtAttempt.findMany({ where: { userId: student.id, submittedAt: { not: null } }, orderBy: { submittedAt: "desc" }, take: 10, include: { subject: { select: { name: true } } } }),
  ]);
  const courses = await prisma.course.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } });

  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/students" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-navy">
          <ArrowLeft size={15} /> All students
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">{student.firstName} {student.lastName}</h1>
            <p className="mt-1 text-sm text-slate-500">
              <span className="font-mono font-semibold text-navy">{student.regId}</span> · {student.email} · {student.phone} · WhatsApp {student.whatsapp}
            </p>
            <p className="mt-0.5 text-sm text-slate-500">
              {student.school} · {student.currentClass} · {student.examType} {student.examYear} · joined{" "}
              {student.createdAt.toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" })}
            </p>
          </div>
          <ActionForm
            action={setStudentStatusAction}
            hiddenFields={{ userId: student.id, status: student.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE" }}
            submitLabel={student.status === "ACTIVE" ? "Suspend Account" : "Reactivate Account"}
            submitClass={student.status === "ACTIVE" ? "btn-outline !border-red-200 !text-red-600" : "btn-teal"}
            confirmText={student.status === "ACTIVE" ? "Suspend this student? They will be logged out and unable to log in." : undefined}
          />
        </div>
      </div>

      {/* Course entitlements */}
      <div className="card">
        <h2 className="font-display text-lg font-bold text-navy">Course entitlements</h2>
        {entitlements.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">No entitlements yet.</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {entitlements.map((e) => (
              <li key={e.courseId} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 text-sm">
                <div>
                  <p className="font-semibold text-navy">{e.name}</p>
                  <p className="text-xs text-slate-500">
                    {e.accessExpiresAt?.toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" })}
                    {e.daysRemaining !== null ? ` · ${e.daysRemaining} days remaining` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`badge ${e.status === "ACTIVE" ? "bg-teal-brand/10 text-teal-brand" : e.status === "EXPIRED" ? "bg-gold/15 text-yellow-700" : "bg-red-100 text-red-600"}`}>{e.status}</span>
                  {e.status !== "REVOKED" && (
                    <ActionForm
                      action={revokeAccessAction}
                      hiddenFields={{ userId: student.id, courseSlug: e.slug }}
                      submitLabel="Revoke"
                      submitClass="btn-outline !border-red-200 !text-red-600"
                      confirmText={`Revoke ${e.name} access for this student?`}
                    />
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-5 rounded-xl bg-cream p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-navy"><Unlock size={15} className="text-teal-brand" /> Grant access manually</p>
          <p className="mt-1 text-xs text-slate-500">
            Use only for documented exceptions (e.g. confirmed duplicate payment, offline arrangement). Regular activations should follow the payment verification flow.
          </p>
          <div className="mt-3">
            <ActionForm action={grantAccessAction} hiddenFields={{ userId: student.id }} submitLabel="Grant Access">
              <div className="flex gap-2">
                <select name="courseSlug" className="input !py-2 text-sm" defaultValue={courses[0]?.slug}>
                  {courses.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
                </select>
                <input name="months" type="number" min={1} max={36} defaultValue={12} className="input !w-28 !py-2 text-sm" aria-label="Months of access" />
              </div>
            </ActionForm>
          </div>
        </div>
      </div>

      {/* Payments */}
      <div className="card overflow-x-auto">
        <h2 className="font-display text-lg font-bold text-navy">Payment history</h2>
        {payments.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">No payments.</p>
        ) : (
          <table className="mt-4 w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wider text-slate-400">
                <th className="pb-2 pr-4">Reference</th>
                <th className="pb-2 pr-4">Course</th>
                <th className="pb-2 pr-4">Amount</th>
                <th className="pb-2 pr-4">Status</th>
                <th className="pb-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.id} className="border-b border-slate-100 last:border-0">
                  <td className="py-2.5 pr-4 font-mono text-xs">{p.reference}</td>
                  <td className="py-2.5 pr-4">{p.course.name}</td>
                  <td className="py-2.5 pr-4">{naira(p.amount)}</td>
                  <td className="py-2.5 pr-4">
                    <span className={`badge ${p.status === "APPROVED" ? "bg-teal-brand/10 text-teal-brand" : p.status === "PENDING" ? "bg-gold/15 text-yellow-700" : "bg-red-100 text-red-600"}`}>{p.status}</span>
                    {p.reviewedBy && <span className="block text-[11px] text-slate-400">by {p.reviewedBy.firstName} {p.reviewedBy.lastName}</span>}
                  </td>
                  <td className="py-2.5 text-slate-500">{p.createdAt.toLocaleDateString("en-NG", { day: "numeric", month: "short" })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Recent CBT */}
      <div className="card overflow-x-auto">
        <h2 className="font-display text-lg font-bold text-navy">Recent practice sessions</h2>
        {attempts.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500"><Lock size={14} className="mr-1 inline" /> No practice sessions yet.</p>
        ) : (
          <table className="mt-4 w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wider text-slate-400">
                <th className="pb-2 pr-4">Subject</th>
                <th className="pb-2 pr-4">Mode</th>
                <th className="pb-2 pr-4">Score</th>
                <th className="pb-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {attempts.map((a) => (
                <tr key={a.id} className="border-b border-slate-100 last:border-0">
                  <td className="py-2.5 pr-4 font-semibold text-navy">{a.subject.name}</td>
                  <td className="py-2.5 pr-4 text-slate-500">{a.mode}</td>
                  <td className="py-2.5 pr-4 font-bold text-navy">{a.correctCount}/{a.totalQuestions} ({a.scorePercent}%)</td>
                  <td className="py-2.5 text-slate-500">{a.submittedAt?.toLocaleDateString("en-NG", { day: "numeric", month: "short" })}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
