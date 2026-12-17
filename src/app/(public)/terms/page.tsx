import { getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";
export const metadata = { title: "Terms and Conditions" };

export default async function TermsPage() {
  const s = await getSettings();
  const updated = "December 2025";
  return (
    <>
      <section className="bg-navy py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h1 className="font-display text-4xl font-extrabold">Terms and Conditions</h1>
          <p className="mt-2 text-sm text-white/60">Last updated: {updated}</p>
        </div>
      </section>
      <section className="mx-auto max-w-3xl space-y-8 px-4 py-14 sm:px-6">
        <div>
          <h2 className="font-display text-xl font-bold text-navy">1. Agreement</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            By registering for OKE OGUN LEARN you agree to these terms, which govern your use of the
            platform operated by Oke Ogun Learn. If you do not agree, please do not register.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-navy">2. Accounts and eligibility</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            Registration is open to SS1–SS3 students, secondary school graduates and examination
            candidates. You must provide accurate information (name, school, class, examination type
            and year). Each student is responsible for keeping their login credentials confidential.
            Accounts must not be shared — sharing login details or course content is a breach of
            these terms and may lead to suspension without refund.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-navy">3. Payments</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-700">
            <li>All payments are made by bank transfer to the account details shown at checkout and in your dashboard.</li>
            <li>Course prices are: Mathematics ₦5,000 · English Language ₦5,000 · combined package ₦11,000 (prices shown at checkout prevail).</li>
            <li>After transferring, you must send the receipt to our official WhatsApp ({s.contact_whatsapp}) with your registration ID and transaction reference.</li>
            <li>Access is activated only after an administrator verifies the actual bank credit. Screenshots are not proof of payment.</li>
            <li>Each purchase entitles you to 12 months of access to that specific course from the approval date, unless a different duration is set by the administrators at the time of purchase.</li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-navy">4. Course access and entitlements</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            Entitlements are enforced individually: paying for Mathematics does not unlock English
            Language lessons and vice versa. Access expires automatically at the end of the paid
            period; you may renew or extend at any time. We may revoke access obtained through
            error, fraud or abuse, with a refund where appropriate.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-navy">5. Refunds</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            Because access is granted immediately after verification, payments are generally
            non-refundable once access has been activated. If a payment was made twice for the same
            course, or a payment cannot be verified and access was never granted, contact us within
            7 days and we will resolve it — by activation, extension or refund of the duplicate.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-navy">6. Certificates</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            Certificates are issued when a student meets the completion requirement configured by
            the administrators (80% by default). Payment alone does not qualify a student for a
            certificate. Certificates carry a unique ID and verification code checkable on the
            platform.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-navy">7. Content and intellectual property</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            All lessons, notes, questions and materials are for the personal use of the registered
            student. Recording, redistributing or reselling platform content is prohibited. Where
            genuine past questions are used, they are clearly labelled with their source paper;
            questions labelled "Oke Ogun Practice" are original items written for practice.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-navy">8. Acceptable use</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            Do not attempt to access other students' records, probe or attack the platform,
            circumvent payment or entitlement checks, or use the platform for anything unlawful.
            We may suspend accounts that violate these rules, and we keep audit logs to enforce them.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-navy">9. Limitation of liability</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            The platform is provided with reasonable care but without warranty of uninterrupted
            availability. We are not liable for examination outcomes or indirect losses. Nothing in
            these terms limits liability that cannot be limited by law.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-navy">10. Contact</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            Questions about these terms: {s.contact_email} · {s.contact_phone_1} · WhatsApp {s.contact_whatsapp}.
          </p>
        </div>
      </section>
    </>
  );
}
