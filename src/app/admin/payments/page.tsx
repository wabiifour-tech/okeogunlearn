import { redirect } from "next/navigation";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { requireRole, ADMIN_ROLES } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { naira } from "@/lib/settings";
import { approvePaymentAction, rejectPaymentAction } from "@/app/actions/admin";
import { ActionForm } from "@/components/action-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Payment Verification" };

export default async function AdminPaymentsPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const session = await requireRole(ADMIN_ROLES);
  if (!session) redirect("/login?next=/admin/payments"); // instructors never reach here
  const { tab } = await searchParams;
  const active = tab === "approved" || tab === "rejected" ? tab : tab === "history" ? "history" : "pending";

  const [pending, approved, rejected] = await Promise.all([
    prisma.payment.findMany({
      where: { status: "PENDING" },
      orderBy: { createdAt: "asc" },
      include: {
        user: { select: { firstName: true, lastName: true, regId: true, email: true, whatsapp: true, school: true } },
        course: { select: { name: true } },
        reviewedBy: { select: { firstName: true, lastName: true } },
      },
    }),
    prisma.payment.findMany({
      where: { status: "APPROVED" },
      orderBy: { reviewedAt: "desc" },
      take: 100,
      include: {
        user: { select: { firstName: true, lastName: true, regId: true, email: true, whatsapp: true, school: true } },
        course: { select: { name: true } },
        reviewedBy: { select: { firstName: true, lastName: true } },
      },
    }),
    prisma.payment.findMany({
      where: { status: "REJECTED" },
      orderBy: { reviewedAt: "desc" },
      take: 100,
      include: {
        user: { select: { firstName: true, lastName: true, regId: true, email: true, whatsapp: true, school: true } },
        course: { select: { name: true } },
        reviewedBy: { select: { firstName: true, lastName: true } },
      },
    }),
  ]);

  const tabs = [
    { key: "pending", label: `Pending (${pending.length})` },
    { key: "approved", label: `Approved (${approved.length})` },
    { key: "rejected", label: `Rejected (${rejected.length})` },
    { key: "history", label: "Verification policy" },
  ];

  const list = active === "pending" ? pending : active === "approved" ? approved : rejected;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Payment Verification</h1>
        <p className="mt-1 text-sm text-slate-500">
          Compare each request against the <strong className="text-navy">actual bank credit</strong> before approving.
          Screenshots and app notifications are not proof of payment. Every decision is recorded in the audit log.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <a
            key={t.key}
            href={`/admin/payments?tab=${t.key}`}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              active === t.key ? "bg-navy text-white" : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            {t.label}
          </a>
        ))}
      </div>

      {active === "history" ? (
        <div className="card text-sm leading-relaxed text-slate-600">
          <h2 className="font-display text-lg font-bold text-navy">Verification workflow</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5">
            <li>Student registers or adds a course → a PENDING payment record with a unique reference is created automatically.</li>
            <li>The student transfers the exact amount to the configured bank account and sends the receipt via WhatsApp.</li>
            <li>You (the administrator) confirm the transfer actually landed in the bank account for that amount and reference.</li>
            <li>Approve here → the correct course entitlement is activated automatically, the student is notified, and the action is audited.</li>
            <li>Reject (with a reason) if no matching credit exists — the student is notified with your reason and can resolve it with support.</li>
            <li>Never approve based on screenshots. Instructors cannot access this page at all — payment approval is admin-only.</li>
          </ol>
        </div>
      ) : active === "pending" ? (
        list.length === 0 ? (
          <div className="card text-sm text-slate-500">
            <Clock size={20} className="mb-2 text-slate-300" /> No pending payments. You are fully up to date.
          </div>
        ) : (
          <div className="space-y-4">
            {list.map((p) => (
              <div key={p.id} className={`card ${p.id === pending[0]?.id ? "border-gold/50" : ""}`}>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-navy">
                      {p.user.firstName} {p.user.lastName}
                      <span className="ml-2 font-mono text-xs text-slate-400">{p.user.regId}</span>
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      {p.course.name} · <strong className="text-teal-brand">{naira(p.amount)}</strong> · ref{" "}
                      <span className="font-mono text-xs">{p.reference}</span>
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Requested {p.createdAt.toLocaleString("en-NG", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })} ·
                      payer name: {p.payerName} · {p.user.school}
                    </p>
                    <p className="text-xs text-slate-500">WhatsApp: {p.user.whatsapp} · Email: {p.user.email}</p>
                  </div>
                  <div className="w-full max-w-md space-y-3">
                    <ActionForm action={approvePaymentAction} hiddenFields={{ paymentId: p.id }} submitLabel="Approve & Activate Access" submitClass="btn-teal">
                      <input name="adminNote" className="input !py-2 text-xs" placeholder="Optional note, e.g. bank credit confirmed" />
                    </ActionForm>
                    <ActionForm
                      action={rejectPaymentAction}
                      hiddenFields={{ paymentId: p.id }}
                      submitLabel="Reject (with reason)"
                      submitClass="btn-outline !border-red-200 !text-red-600"
                      confirmText="Reject this payment? The student will be notified with your reason."
                    >
                      <input name="adminNote" required className="input !py-2 text-xs" placeholder="Required reason, e.g. no bank credit found for this reference" />
                    </ActionForm>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        <div className="card overflow-x-auto">
          {list.length === 0 ? (
            <p className="text-sm text-slate-500">No {active} payments yet.</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wider text-slate-400">
                  <th className="pb-2 pr-4">Student</th>
                  <th className="pb-2 pr-4">Course</th>
                  <th className="pb-2 pr-4">Amount</th>
                  <th className="pb-2 pr-4">Reference</th>
                  <th className="pb-2 pr-4">Reviewed by</th>
                  <th className="pb-2">Date</th>
                </tr>
              </thead>
              <tbody>
                {list.map((p) => (
                  <tr key={p.id} className="border-b border-slate-100 last:border-0">
                    <td className="py-2.5 pr-4">
                      <span className="font-semibold text-navy">{p.user.firstName} {p.user.lastName}</span>
                      <span className="block font-mono text-[11px] text-slate-400">{p.user.regId}</span>
                    </td>
                    <td className="py-2.5 pr-4 text-slate-600">{p.course.name}</td>
                    <td className="py-2.5 pr-4 font-semibold">{naira(p.amount)}</td>
                    <td className="py-2.5 pr-4 font-mono text-xs">{p.reference}</td>
                    <td className="py-2.5 pr-4 text-slate-600">{p.reviewedBy ? `${p.reviewedBy.firstName} ${p.reviewedBy.lastName}` : "—"}</td>
                    <td className="py-2.5">
                      <span className={`badge ${p.status === "APPROVED" ? "bg-teal-brand/10 text-teal-brand" : "bg-red-100 text-red-600"}`}>
                        {p.status === "APPROVED" ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                        {p.reviewedAt?.toLocaleDateString("en-NG", { day: "numeric", month: "short" })}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
