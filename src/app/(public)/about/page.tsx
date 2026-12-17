import Link from "next/link";
import { BadgeCheck, GraduationCap, HeartHandshake, Target } from "lucide-react";
import { getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";
export const metadata = { title: "About OKE OGUN LEARN" };

export default async function AboutPage() {
  const settings = await getSettings();
  return (
    <>
      <section className="bg-navy py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h1 className="font-display text-4xl font-extrabold">About OKE OGUN LEARN</h1>
          <p className="mt-3 max-w-3xl text-white/75">
            Oke Ogun Learn is an educational technology platform helping senior secondary
            students and examination candidates prepare better, understand deeper and achieve more.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-2xl font-bold text-navy">Our mission</h2>
        <p className="mt-4 leading-relaxed text-slate-700">
          Every year, thousands of bright Nigerian students sit for WAEC, NECO and JAMB with
          insufficient structured preparation — not because they cannot learn, but because good
          teaching, organised revision and honest practice materials are hard to reach. OKE OGUN LEARN
          exists to close that gap. We deliver clear, syllabus-aligned lessons in Mathematics and
          English Language, a revision system that actually sticks (the Memory Box), and a
          computer-based testing environment that mirrors the real exam experience.
        </p>
        <p className="mt-4 leading-relaxed text-slate-700">
          The platform is built and operated by the Oke Ogun Learn team, with a focus on
          education support for secondary school students. Our teaching emphasises understanding
          first: when a student understands why a method works, exam questions become
          opportunities rather than traps.
        </p>

        <h2 className="mt-12 font-display text-2xl font-bold text-navy">What we stand for</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {[
            { icon: GraduationCap, t: "Understanding over cramming", d: "Lessons build concepts step by step, with worked examples before assessment." },
            { icon: BadgeCheck, t: "Honest practice materials", d: "Genuine verified past questions are clearly labelled with their paper. Questions we write ourselves are always labelled Oke Ogun Practice — we never mislabel practice questions as past questions." },
            { icon: ShieldCheckIcon, t: "Payments handled with integrity", d: "Bank-transfer payments are verified against actual bank credit by a person. Screenshots never activate access." },
            { icon: Target, t: "Exam relevance", d: "Everything we teach is mapped to what WAEC, NECO and JAMB actually assess." },
          ].map((v) => (
            <div key={v.t} className="card">
              <v.icon size={24} className="text-teal-brand" />
              <h3 className="mt-3 font-semibold text-navy">{v.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.d}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-12 font-display text-2xl font-bold text-navy">Who we serve</h2>
        <p className="mt-4 leading-relaxed text-slate-700">
          SS1, SS2 and SS3 students, secondary school graduates preparing to re-sit examinations,
          and candidates preparing for JAMB. The platform currently runs on the {settings.current_session} academic
          session and supports WAEC and NECO preparation, with a dedicated JAMB programme on the way.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/register" className="btn-primary">Join OKE OGUN LEARN</Link>
          <Link href="/contact" className="btn-outline">
            <HeartHandshake size={17} /> Talk to Us
          </Link>
        </div>
        <p className="mt-6 text-sm text-slate-500">
          Reach us anytime on WhatsApp ({settings.contact_whatsapp}) or email {settings.contact_email}.
        </p>
      </section>
    </>
  );
}

function ShieldCheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
