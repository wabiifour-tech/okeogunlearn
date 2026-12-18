import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft, BookOpenCheck, HelpCircle, ShieldCheck, Trophy } from "lucide-react";
import { getSettings } from "@/lib/settings";
import { LoginForm } from "@/components/auth-forms";

export const dynamic = "force-dynamic";
export const metadata = { title: "Student Login" };

const PERKS = [
  { icon: BookOpenCheck, title: "12,000 practice questions", text: "Exam-style CBT for all 12 subjects with instant marking and WAEC grades" },
  { icon: Trophy, title: "Leaderboards & badges", text: "Earn points, build daily streaks and climb the class rankings" },
  { icon: ShieldCheck, title: "Your progress, saved", text: "Mistake bank, bookmarks and score history — pick up where you left off" },
];

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const settings = await getSettings();

  return (
    <section className="bg-cream">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl lg:grid-cols-2">
        {/* Brand panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-navy px-10 py-12 text-white lg:flex">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-brand/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-teal-brand/20 blur-3xl" />
          <div className="relative">
            <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition hover:text-white">
              <ArrowLeft size={16} /> Back to home
            </Link>
            <h2 className="mt-10 font-display text-4xl font-extrabold leading-tight">
              Prepare Better.<br />Understand Deeper.<br /><span className="text-gold">Achieve More.</span>
            </h2>
            <p className="mt-4 max-w-md text-white/70">
              Welcome back to Oke Ogun Learn — the study companion built for WAEC, NECO and JAMB candidates.
            </p>
          </div>
          <div className="relative space-y-5">
            {PERKS.map((p) => (
              <div key={p.title} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                  <p.icon size={20} className="text-gold" />
                </div>
                <div>
                  <p className="font-semibold">{p.title}</p>
                  <p className="mt-0.5 text-sm text-white/60">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="relative text-xs text-white/40">
            {settings.current_session} session · Passwords are encrypted and never stored in plain text
          </p>
        </div>

        {/* Form panel */}
        <div className="flex items-center justify-center px-4 py-14 sm:px-6">
          <div className="w-full max-w-md">
            <div className="card !shadow-xl">
              <div className="lg:hidden">
                <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition hover:text-navy">
                  <ArrowLeft size={15} /> Home
                </Link>
              </div>
              <h1 className="mt-3 font-display text-3xl font-extrabold text-navy lg:mt-0">Welcome back</h1>
              <p className="mt-1.5 text-sm text-slate-600">Sign in to continue your preparation.</p>
              <div className="mt-7">
                <Suspense>
                  <LoginForm next={next} />
                </Suspense>
              </div>
            </div>

            <a
              href={`https://wa.me/${settings.contact_whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent("Hello Oke Ogun Learn, I need help logging in. My registration ID is ")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 transition hover:border-teal-brand/40"
            >
              <HelpCircle size={16} className="shrink-0 text-teal-brand" />
              <span>
                Trouble logging in? <strong className="text-navy">Chat with us on WhatsApp</strong> — have your registration ID ready.
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
