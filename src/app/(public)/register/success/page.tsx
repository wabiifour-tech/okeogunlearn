import Link from "next/link";
import { redirect } from "next/navigation";
import { CheckCircle2, Copy, MessageCircle, ShieldCheck } from "lucide-react";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getSettings, naira } from "@/lib/settings";
import { buildWhatsAppMessage, whatsappLink } from "@/lib/ids";

export const dynamic = "force-dynamic";
export const metadata = { title: "Registration Successful" };

export default async function RegisterSuccessPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  const [user, settings] = await Promise.all([
    prisma.user.findUnique({
      where: { id: session.id },
      include: { payments: { include: { course: true }, orderBy: { createdAt: "desc" }, take: 1 } },
    }),
    getSettings(),
  ]);
  if (!user) redirect("/login");

  const payment = user.payments[0];
  const message = payment
    ? buildWhatsAppMessage({
        firstName: user.firstName,
        lastName: user.lastName,
        regId: user.regId,
        email: user.email,
        courseName: payment.course.name,
        amount: payment.amount,
        reference: payment.reference,
      })
    : "";
  const waLink = whatsappLink(settings.contact_whatsapp, message);

  return (
    <section className="bg-cream py-12">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <div className="card">
          <div className="flex items-center gap-3">
            <CheckCircle2 size={32} className="text-teal-brand" />
            <div>
              <h1 className="font-display text-2xl font-extrabold text-navy">Registration successful</h1>
              <p className="text-sm text-slate-600">Welcome to OKE OGUN LEARN, {user.firstName}.</p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-navy p-6 text-white">
            <p className="text-sm text-white/70">Your registration ID</p>
            <p className="mt-1 font-display text-3xl font-extrabold tracking-wide text-gold">{user.regId}</p>
            <p className="mt-2 text-xs text-white/60">Quote this ID in every message and payment receipt you send us.</p>
          </div>

          {payment && (
            <>
              <h2 className="mt-8 font-display text-lg font-bold text-navy">Next step — pay by bank transfer</h2>
              <dl className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-white p-5 text-sm">
                <div className="flex justify-between gap-4"><dt className="text-slate-500">Course</dt><dd className="font-semibold text-navy">{payment.course.name}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-slate-500">Amount to transfer</dt><dd className="font-display text-lg font-extrabold text-teal-brand">{naira(payment.amount)}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-slate-500">Bank</dt><dd className="font-semibold text-navy">{settings.bank_name} / {settings.bank_name_alt}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-slate-500">Account name</dt><dd className="font-semibold text-navy">{settings.bank_account_name}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-slate-500">Account number</dt><dd className="font-display text-lg font-extrabold tracking-wider text-navy">{settings.bank_account_number}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-slate-500">Your reference</dt><dd className="font-mono text-sm font-semibold text-navy">{payment.reference}</dd></div>
              </dl>

              <ol className="mt-5 space-y-2 text-sm text-slate-700">
                <li><strong>1.</strong> Transfer exactly {naira(payment.amount)} to the account above.</li>
                <li><strong>2.</strong> Send the payment receipt to our official WhatsApp using the button below (your details are pre-filled).</li>
                <li><strong>3.</strong> Keep your course locked until we verify the bank credit — an administrator will approve it, usually within 24 hours.</li>
              </ol>

              <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-teal mt-6 w-full !py-3.5 text-base">
                <MessageCircle size={18} /> Send Receipt on WhatsApp
              </a>
              <p className="mt-3 flex items-start gap-2 rounded-xl bg-gold/10 p-3 text-xs leading-relaxed text-navy">
                <ShieldCheck size={15} className="mt-0.5 shrink-0 text-gold" />
                Payments are never approved automatically from screenshots. Access follows verified bank credit only.
              </p>
            </>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/dashboard" className="btn-primary">Go to My Dashboard</Link>
            <Link href="/free-cbt" className="btn-outline">Practice While You Wait</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
