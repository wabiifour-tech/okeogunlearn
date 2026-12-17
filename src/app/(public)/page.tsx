import Link from "next/link";
import {
  ArrowRight, BadgeCheck, BookOpen, ClipboardCheck, GraduationCap, LineChart,
  MonitorPlay, Sparkles, TimerReset, Wallet, ShieldCheck, MessageCircle,
} from "lucide-react";
import { prisma } from "@/lib/db";
import { getSettings, naira } from "@/lib/settings";

export const dynamic = "force-dynamic";

const FAQ_PREVIEW = [
  {
    q: "How do I pay for a course?",
    a: "Payment is by bank transfer only. Register, select your course and you will be shown our bank details and your unique transaction reference. After transferring, send the receipt to our official WhatsApp line for verification.",
  },
  {
    q: "How long does verification take?",
    a: "An administrator checks the actual bank credit and approves your access — usually within 24 hours. Payments are never activated automatically from screenshots.",
  },
  {
    q: "How long do I have access to my course?",
    a: "Every course includes 12 months of access from the day your payment is approved. You can renew or extend your access from your dashboard at any time.",
  },
  {
    q: "Is the CBT practice really free?",
    a: "Yes. Visitors get 10 free questions daily, no account needed. Registered students enjoy extended daily practice limits, saved results, a mistake bank and bookmarks.",
  },
];

export default async function HomePage() {
  const [courses, settings] = await Promise.all([
    prisma.course.findMany({ where: { isActive: true, slug: { not: "combined" } }, orderBy: { sortOrder: "asc" } }),
    getSettings(),
  ]);
  const combined = await prisma.course.findUnique({ where: { slug: "combined" } });
  const totalLessonsNote = courses.length ? `${courses.length} core subjects` : "";

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-brand/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-teal-brand/20 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-brand">
              <Sparkles size={13} /> Built for WAEC • NECO • JAMB success
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Prepare Better. <span className="text-teal-brand">Understand Deeper.</span> Achieve More.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              Online lessons, structured revision and CBT practice for SS1–SS3 students and exam
              candidates preparing for <strong className="text-white">WAEC, NECO and JAMB</strong> —
              built by teachers who understand the syllabus and the exam.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register" className="btn-gold !px-6 !py-3.5 text-base">
                Register Now <ArrowRight size={18} />
              </Link>
              <Link href="/free-cbt" className="btn-outline !border-white/30 !bg-white/10 !px-6 !py-3.5 text-base !text-white hover:!bg-white/20">
                Try Free CBT Practice
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/70">
              <span className="flex items-center gap-2"><BadgeCheck size={16} className="text-teal-brand" /> Verified bank-transfer payments</span>
              <span className="flex items-center gap-2"><ShieldCheck size={16} className="text-teal-brand" /> Secure student accounts</span>
              <span className="flex items-center gap-2"><TimerReset size={16} className="text-teal-brand" /> 12 months access</span>
            </div>
          </div>
          <div className="animate-rise grid gap-4 sm:grid-cols-2">
            {[
              { icon: MonitorPlay, title: "Video Lessons", text: "Clear, syllabus-aligned recorded lessons for every topic." },
              { icon: ClipboardCheck, title: "CBT Practice", text: "Timed practice with automatic marking and full explanations." },
              { icon: BookOpen, title: "Memory Box", text: "Formulas, definitions and quick-recall cards for fast revision." },
              { icon: LineChart, title: "Progress Tracking", text: "Scores, streaks and analytics that show exactly where to improve." },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur transition hover:bg-white/15">
                <f.icon size={26} className="text-gold" />
                <h3 className="mt-3 font-display text-lg font-bold">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses & pricing */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20" id="courses">
        <div className="text-center">
          <h2 className="font-display text-3xl font-extrabold text-navy sm:text-4xl">Courses &amp; Pricing</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            One-time payment. 12 months of access from payment approval. {settings.current_session} academic session.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {courses.map((c) => (
            <div key={c.id} className="card flex flex-col transition hover:shadow-md">
              <div className="flex items-center justify-between">
                <GraduationCap size={26} className="text-blue-brand" />
                <span className="badge bg-teal-brand/10 text-teal-brand">One-time payment</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-navy">{c.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{c.description.split(". ")[0]}.</p>
              <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-4">
                <div>
                  <p className="font-display text-2xl font-extrabold text-navy">{naira(c.price)}</p>
                  <p className="text-xs text-slate-500">/ {c.durationMonths} months access</p>
                </div>
                <Link href={`/courses/${c.slug}`} className="btn-primary !px-4 !py-2">Enrol</Link>
              </div>
            </div>
          ))}
        </div>
        {combined && (
          <div className="mt-8 overflow-hidden rounded-2xl bg-navy p-8 text-white shadow-md">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <span className="badge bg-gold/20 text-gold">Best value</span>
                <h3 className="mt-3 font-display text-2xl font-bold">{combined.name}</h3>
                <p className="mt-2 max-w-xl text-sm text-white/70">
                  Everything in Mathematics and English Language, one payment, {combined.durationMonths} months of access — save {naira(courses.reduce((s, c) => s + c.price, 0) - combined.price)} compared to buying both separately.
                </p>
              </div>
              <div className="text-left md:text-right">
                <p className="font-display text-3xl font-extrabold text-gold">{naira(combined.price)}</p>
                <Link href="/courses/combined" className="btn-gold mt-3">Get the Package <ArrowRight size={16} /></Link>
              </div>
            </div>
          </div>
        )}
        <p className="mt-6 flex items-center justify-center gap-2 text-center text-sm text-slate-500">
          <Wallet size={15} /> Bank transfer only · Payment verified against actual bank credit before access is activated
        </p>
      </section>

      {/* Exam preparation */}
      <section className="bg-cream py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-extrabold text-navy sm:text-4xl">Built around your examination</h2>
              <p className="mt-4 leading-relaxed text-slate-600">
                Whether you are writing WAEC, NECO or moving on to JAMB, every lesson, note and practice
                question on OKE OGUN LEARN is mapped to what the exam actually tests — so revision time
                turns into marks.
              </p>
              <ul className="mt-6 space-y-4">
                {[
                  ["SS1–SS3 coverage", "Lessons follow the full senior secondary syllabus, topic by topic."],
                  ["WAEC & NECO focus", "Exam-style assessments with automatic marking and worked solutions."],
                  ["JAMB pathway", "A dedicated JAMB programme with CBT simulation is coming — join the waitlist."],
                ].map(([t, d]) => (
                  <li key={t} className="flex gap-3">
                    <BadgeCheck size={20} className="mt-0.5 shrink-0 text-teal-brand" />
                    <div>
                      <p className="font-semibold text-navy">{t}</p>
                      <p className="text-sm text-slate-600">{d}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/courses" className="btn-primary">See All Courses</Link>
                <Link href="/jamb" className="btn-outline">JAMB — Coming Soon</Link>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {["WAEC", "NECO", "JAMB", `${totalLessonsNote}`].map((exam, i) => (
                <div key={exam} className={`card text-center ${i === 3 ? "sm:col-span-2 bg-navy text-white" : ""}`}>
                  <p className={`font-display text-2xl font-extrabold ${i === 3 ? "text-gold" : "text-blue-brand"}`}>
                    {i === 3 ? "2" : exam}
                  </p>
                  <p className={`mt-1 text-sm ${i === 3 ? "text-white/70" : "text-slate-600"}`}>
                    {i === 3 ? "core subjects with full course programmes" : "examination pathways supported"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Free features */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20">
        <div className="text-center">
          <h2 className="font-display text-3xl font-extrabold text-navy sm:text-4xl">Start free — no payment needed</h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Practice immediately, then upgrade when you are ready for the full course programmes.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { href: "/free-cbt", icon: TimerReset, title: "Free CBT Practice Centre", text: "12 subjects including Mathematics, English, Physics, Chemistry, Biology, Government and more. Timed tests, automatic marking and instant explanations." },
            { href: "/memory-box", icon: BookOpen, title: "Oke Ogun Memory Box", text: "Important concepts, formulas, definitions, worked examples and quick-recall questions — the fastest way to revise." },
            { href: "/register", icon: LineChart, title: "Student Progress Tools", text: "Register free to save scores, build a personal mistake bank, bookmark tricky questions and track your streak." },
          ].map((f) => (
            <Link key={f.href} href={f.href} className="card group transition hover:-translate-y-1 hover:shadow-md">
              <f.icon size={26} className="text-teal-brand" />
              <h3 className="mt-4 font-display text-lg font-bold text-navy group-hover:text-blue-brand">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.text}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-navy">
                Open <ArrowRight size={15} className="transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-center font-display text-3xl font-extrabold text-navy sm:text-4xl">Frequently asked questions</h2>
          <div className="mt-8 space-y-4">
            {FAQ_PREVIEW.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-5 open:shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-navy">
                  {f.q}
                  <span className="text-teal-brand transition group-open:rotate-45">＋</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-6 text-center">
            <Link href="/faq" className="text-sm font-semibold text-blue-brand hover:underline">See all questions on the FAQ page →</Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <div className="rounded-3xl bg-gradient-to-br from-navy via-navy-700 to-blue-brand p-10 text-center text-white md:p-16">
          <GraduationCap size={44} className="mx-auto text-gold" />
          <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl font-extrabold sm:text-4xl">
            Your examination will not wait. Start preparing today.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/75">
            Register in minutes, pay by bank transfer, and get verified access to the full
            Mathematics and English Language programmes.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/register" className="btn-gold !px-7 !py-3.5 text-base">Register Now</Link>
            <a
              href={`https://wa.me/${settings.contact_whatsapp.replace(/\D/g, "")}`}
              className="btn-outline !border-white/30 !bg-white/10 !px-7 !py-3.5 text-base !text-white hover:!bg-white/20"
              target="_blank" rel="noopener noreferrer"
            >
              <MessageCircle size={17} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
