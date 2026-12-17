import { Clock, Mail, MessageCircle, Phone } from "lucide-react";
import { getSettings } from "@/lib/settings";
import { whatsappLink } from "@/lib/ids";

export const dynamic = "force-dynamic";
export const metadata = { title: "Contact Us" };

export default async function ContactPage() {
  const s = await getSettings();
  return (
    <>
      <section className="bg-navy py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h1 className="font-display text-4xl font-extrabold">Contact Us</h1>
          <p className="mt-3 max-w-2xl text-white/75">
            Questions about registration, payment verification or course access? We are happy to help.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-2">
        <div className="card">
          <h2 className="font-display text-xl font-bold text-navy">Official contact channels</h2>
          <ul className="mt-5 space-y-5 text-sm">
            <li className="flex items-start gap-3">
              <Phone size={20} className="mt-0.5 shrink-0 text-teal-brand" />
              <div>
                <p className="font-semibold text-navy">Phone</p>
                <p className="mt-1 text-slate-600">{s.contact_phone_1} · {s.contact_phone_2}</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <MessageCircle size={20} className="mt-0.5 shrink-0 text-teal-brand" />
              <div>
                <p className="font-semibold text-navy">WhatsApp (payments &amp; support)</p>
                <p className="mt-1 text-slate-600">{s.contact_whatsapp}</p>
                <a
                  href={whatsappLink(s.contact_whatsapp, "Hello OKE OGUN LEARN, I have a question.")}
                  target="_blank" rel="noopener noreferrer"
                  className="btn-teal mt-3 !px-4 !py-2 text-xs"
                >Open WhatsApp Chat</a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Mail size={20} className="mt-0.5 shrink-0 text-teal-brand" />
              <div>
                <p className="font-semibold text-navy">Email</p>
                <a className="mt-1 block text-blue-brand hover:underline" href={`mailto:${s.contact_email}`}>{s.contact_email}</a>
              </div>
            </li>
          </ul>
        </div>

        <div className="card">
          <h2 className="font-display text-xl font-bold text-navy">Payment verification notes</h2>
          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-600">
            <li><strong className="text-navy">Always include your reference.</strong> When you send your receipt on WhatsApp, include your registration ID and transaction reference so your payment can be matched quickly.</li>
            <li><strong className="text-navy">Bank transfer only.</strong> We do not accept card payments, and access is never activated from a screenshot alone.</li>
            <li><strong className="text-navy">Verification time.</strong> Verification happens after the administrator confirms the actual bank credit — typically within 24 hours.</li>
            <li><strong className="text-navy">No physical address.</strong> OKE OGUN LEARN operates fully online; all support is handled by phone, WhatsApp and email.</li>
          </ul>
          <div className="mt-5 flex items-center gap-2 rounded-xl bg-cream p-4 text-sm text-slate-600">
            <Clock size={16} className="shrink-0 text-teal-brand" />
            Support is available on WhatsApp daily, and email replies are sent within one working day.
          </div>
        </div>
      </section>
    </>
  );
}
