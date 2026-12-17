import { redirect } from "next/navigation";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { requireStudent } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getSettings, naira } from "@/lib/settings";
import { buildWhatsAppMessage, whatsappLink } from "@/lib/ids";
import { PaymentBankCard } from "@/components/payment-widgets";
import { AddCourseForm } from "@/components/add-course-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Payments" };

export default async function PaymentsPage({
  searchParams,
}: {
  searchParams: Promise<{ new?: string }>;
}) {
  const { new: newRef } = await searchParams;
  const session = await requireStudent();
  if (!session) redirect("/login");

  const [user, payments, settings, courses] = await Promise.all([
    prisma.user.findUnique({ where: { id: session.id } }),
    prisma.payment.findMany({ where: { userId: session.id }, orderBy: { createdAt: "desc" }, include: { course: { select: { name: true } } } }),
    getSettings(),
    prisma.course.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } }),
  ]);
  if (!user) redirect("/login");

  const pending = payments.filter((p) => p.status === "PENDING");
  const history = payments.filter((p) => p.status !== "PENDING");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Payments</h1>
        <p className="mt-1 text-sm text-slate-500">
          Bank transfer only. Access is activated after an administrator verifies the actual bank credit — never automatically from screenshots.
        </p>
      </div>

      {newRef && (
        <div className="rounded-2xl border border-teal-brand/40 bg-teal-brand/5 p-4 text-sm text-navy">
          Payment request <strong className="font-mono">{newRef}</strong> created. Complete the bank transfer below and send your receipt on WhatsApp.
        </div>
      )}

      {pending.map((p) => {
        const message = buildWhatsAppMessage({
          firstName: user.firstName,
          lastName: user.lastName,
          regId: user.regId,
          email: user.email,
          courseName: p.course.name,
          amount: p.amount,
          reference: p.reference,
        });
        return (
          <PaymentBankCard
            key={p.id}
            bankName={settings.bank_name}
            bankNameAlt={settings.bank_name_alt}
            accountName={settings.bank_account_name}
            accountNumber={settings.bank_account_number}
            amount={naira(p.amount)}
            reference={p.reference}
            courseName={p.course.name}
            waLink={whatsappLink(settings.contact_whatsapp, message)}
          />
        );
      })}

      {/* Payment history */}
      <div className="card">
        <h2 className="font-display text-lg font-bold text-navy">Payment history</h2>
        {history.length === 0 && pending.length === 0 ? (
          <p className="mt-4 text-sm text-slate-500">No payments yet. Add a course below to get started.</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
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
                {[...pending, ...history].map((p) => (
                  <tr key={p.id} className="border-b border-slate-100 last:border-0">
                    <td className="py-2.5 pr-4 font-mono text-xs text-slate-600">{p.reference}</td>
                    <td className="py-2.5 pr-4 font-semibold text-navy">{p.course.name}</td>
                    <td className="py-2.5 pr-4">{naira(p.amount)}</td>
                    <td className="py-2.5 pr-4">
                      {p.status === "APPROVED" && <span className="badge bg-teal-brand/10 text-teal-brand"><CheckCircle2 size={12} /> Approved{p.reviewedAt ? ` ${p.reviewedAt.toLocaleDateString("en-NG", { day: "numeric", month: "short" })}` : ""}</span>}
                      {p.status === "PENDING" && <span className="badge bg-gold/15 text-yellow-700"><Clock size={12} /> Awaiting verification</span>}
                      {p.status === "REJECTED" && <span className="badge bg-red-100 text-red-600"><XCircle size={12} /> Rejected</span>}
                    </td>
                    <td className="py-2.5 text-slate-500">{p.createdAt.toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {history.some((p) => p.status === "REJECTED") && (
          <p className="mt-4 rounded-xl bg-red-50 p-3 text-xs text-red-600">
            A rejected payment means the transfer could not be confirmed in the bank account for that reference. Contact us on WhatsApp {settings.contact_whatsapp} with your receipt.
          </p>
        )}
      </div>

      {/* Add another course */}
      <div className="card">
        <h2 className="font-display text-lg font-bold text-navy">Add or renew a course</h2>
        <p className="mt-1 text-sm text-slate-500">
          Purchasing Mathematics never unlocks English lessons and vice versa — each course needs its own verified payment. The combined package covers both.
        </p>
        <div className="mt-4">
          <AddCourseForm courses={courses.map((c) => ({ slug: c.slug, name: c.name, price: c.price }))} />
        </div>
      </div>
    </div>
  );
}
