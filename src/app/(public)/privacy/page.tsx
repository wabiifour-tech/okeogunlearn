import { getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";
export const metadata = { title: "Privacy Policy" };

export default async function PrivacyPage() {
  const s = await getSettings();
  const updated = "December 2025";
  return (
    <>
      <section className="bg-navy py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h1 className="font-display text-4xl font-extrabold">Privacy Policy</h1>
          <p className="mt-2 text-sm text-white/60">Last updated: {updated}</p>
        </div>
      </section>
      <section className="mx-auto max-w-3xl space-y-8 px-4 py-14 sm:px-6">
        <div>
          <h2 className="font-display text-xl font-bold text-navy">1. Who we are</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            OKE OGUN LEARN is an online educational platform operated by the Oke Ogun Learn team
            ("we", "us"). Contact: {s.contact_email} · WhatsApp {s.contact_whatsapp} · {s.contact_phone_1}.
            We operate fully online and collect only the information needed to run the platform.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-navy">2. Information we collect</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-700">
            <li><strong>Registration data:</strong> first and last name, email address, phone number, WhatsApp number, state, school, current class, examination type and examination year.</li>
            <li><strong>Account credentials:</strong> passwords are stored only as bcrypt hashes — we can never read your password.</li>
            <li><strong>Payment records:</strong> the course, amount, transaction reference and verification decisions for bank-transfer payments.</li>
            <li><strong>Learning data:</strong> practice attempts, scores, bookmarks, mistake-bank entries and lesson progress.</li>
            <li><strong>Technical data:</strong> basic request logs used for security and rate limiting.</li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-navy">3. How we use your information</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            We use your data to create and secure your account, verify payments and activate the
            correct course entitlements, deliver lessons and practice tools, track your learning
            progress, contact you about your account (including payment verification), and keep
            audit records required for platform integrity. We do not sell your data, and we do not
            share it with third parties except where required to operate the platform (for example
            hosting) or to comply with the law.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-navy">4. Data protection compliance</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            We design our data handling with Nigeria's data protection requirements in mind
            (including the Nigeria Data Protection Act). That means: we collect only what is
            necessary; students can request access to, correction of, or deletion of their personal
            data by emailing {s.contact_email}; access to student records is restricted to
            authorised administrators; and staff can never view another student's private records
            beyond what administration requires. Because our learners are minors in many cases, we
            ask that registration be done with the knowledge of a parent or guardian.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-navy">5. Storage and security</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            Data is stored in a managed PostgreSQL database with access controls. Sessions use
            signed, HTTP-only cookies. Administrative actions are recorded in an audit log.
            Payment verification records include who approved or rejected a payment and when.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-navy">6. Your rights</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            You may request a copy of your data, ask us to correct it, or ask us to delete your
            account, by contacting {s.contact_email} with your registration ID. We will respond
            within a reasonable time. Deleting your account removes your personal data; aggregate
            anonymised platform statistics may be retained.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-navy">7. Changes to this policy</h2>
          <p className="mt-3 leading-relaxed text-slate-700">
            If we change this policy we will update this page and, for significant changes, notify
            registered students by announcement in their dashboard.
          </p>
        </div>
      </section>
    </>
  );
}
