import Link from "next/link";
import { Mail, Phone, MessageCircle } from "lucide-react";
import { LogoMark } from "./logo";

export function SiteFooter({
  contact,
}: {
  contact: { phone1: string; phone2: string; email: string; whatsapp: string };
}) {
  return (
    <footer className="border-t border-slate-200 bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark size={38} />
            <span className="font-display text-lg font-extrabold">
              OKE OGUN LEARN<span className="text-brand-green">.</span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            Oke Ogun Learn helps SS1–SS3 students and exam candidates prepare better,
            understand deeper and achieve more in WAEC, NECO and JAMB.
          </p>
        </div>
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white/90">Platform</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/70">
            <li><Link className="hover:text-white" href="/courses">Courses &amp; Pricing</Link></li>
            <li><Link className="hover:text-white" href="/free-cbt">Free CBT Practice</Link></li>
            <li><Link className="hover:text-white" href="/memory-box">Memory Box</Link></li>
            <li><Link className="hover:text-white" href="/jamb">JAMB Programme</Link></li>
            <li><Link className="hover:text-white" href="/register">Register</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white/90">Support</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/70">
            <li><Link className="hover:text-white" href="/faq">FAQ</Link></li>
            <li><Link className="hover:text-white" href="/contact">Contact Us</Link></li>
            <li><Link className="hover:text-white" href="/privacy">Privacy Policy</Link></li>
            <li><Link className="hover:text-white" href="/terms">Terms &amp; Conditions</Link></li>
            <li><Link className="hover:text-white" href="/login">Student Login</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white/90">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-2"><Phone size={15} className="mt-0.5 shrink-0 text-teal-brand" /><span>{contact.phone1}<br />{contact.phone2}</span></li>
            <li className="flex items-center gap-2"><MessageCircle size={15} className="shrink-0 text-teal-brand" />WhatsApp: {contact.whatsapp}</li>
            <li className="flex items-center gap-2"><Mail size={15} className="shrink-0 text-teal-brand" /><a className="hover:text-white" href={`mailto:${contact.email}`}>{contact.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <p className="mx-auto max-w-7xl px-4 text-center text-xs text-white/50 sm:px-6">
          © {new Date().getFullYear()} Oke Ogun Learn. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
