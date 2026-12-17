import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BadgeCheck, Clock, ShieldCheck, Target, Users } from "lucide-react";
import { prisma } from "@/lib/db";
import { naira, getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export default async function CourseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [course, settings] = await Promise.all([
    prisma.course.findUnique({ where: { slug } }),
    getSettings(),
  ]);
  if (!course || !course.isActive) notFound();

  // Curriculum preview: real modules and published lesson titles from the LMS
  const modules = await prisma.lessonModule.findMany({
    where: { courseId: course.id },
    orderBy: { sortOrder: "asc" },
    include: { lessons: { where: { isPublished: true }, orderBy: { sortOrder: "asc" }, select: { id: true, title: true, durationMin: true } } },
  });
  const lessonCount = modules.reduce((n, m) => n + m.lessons.length, 0);

  const isCombined = course.slug === "combined";
  const target = isCombined ? "Mathematics and English Language" : course.name;

  return (
    <>
      <section className="bg-navy py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-brand">
            {isCombined ? "Course package" : "Course"} · {settings.current_session} session
          </p>
          <h1 className="mt-2 font-display text-4xl font-extrabold">{course.name}</h1>
          <p className="mt-3 max-w-3xl leading-relaxed text-white/75">{course.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <p className="font-display text-3xl font-extrabold text-gold">{naira(course.price)}</p>
            <span className="flex items-center gap-1.5 text-sm text-white/70"><Clock size={15} /> {course.durationMonths} months access · one-time payment</span>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={`/register?course=${course.slug}`} className="btn-gold !px-6">Register &amp; Pay <ArrowRight size={17} /></Link>
            <Link href="/free-cbt" className="btn-outline !border-white/30 !bg-white/10 !text-white hover:!bg-white/20">Try Free Practice First</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <h2 className="font-display text-2xl font-bold text-navy">What is included</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {(JSON.parse(course.features) as string[]).map((f) => (
              <li key={f} className="flex gap-2.5 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
                <BadgeCheck size={18} className="mt-0.5 shrink-0 text-teal-brand" /> {f}
              </li>
            ))}
          </ul>

          <h2 className="mt-10 font-display text-2xl font-bold text-navy">Curriculum</h2>
          {lessonCount > 0 ? (
            <>
              <p className="mt-2 text-sm text-slate-500">
                {modules.length} module{modules.length === 1 ? "" : "s"} · {lessonCount} published lessons — the live lesson library inside OKE OGUN LEARN.
              </p>
              <div className="mt-5 space-y-4">
                {modules.map((m, i) => (
                  <div key={m.id} className="rounded-2xl border border-slate-200 bg-white p-5">
                    <h3 className="flex items-center gap-2.5 font-semibold text-navy">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-navy text-xs font-bold text-white">{i + 1}</span>
                      {m.title}
                    </h3>
                    {m.description && <p className="mt-1.5 pl-9 text-sm text-slate-500">{m.description}</p>}
                    <ul className="mt-3 space-y-1.5 pl-9">
                      {m.lessons.map((l) => (
                        <li key={l.id} className="flex items-center justify-between gap-3 text-sm text-slate-600">
                          <span className="truncate">{l.title}</span>
                          {l.durationMin ? <span className="shrink-0 text-xs text-slate-400">{l.durationMin} min</span> : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="mt-2 text-sm text-slate-500">
              The full lesson library for this programme is being published right now — register today and the lessons appear
              in your student dashboard as your instructors release them.
            </p>
          )}

          <h2 className="mt-10 font-display text-2xl font-bold text-navy">Who this is for</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {[
              { icon: Users, title: "SS1 – SS3 students", text: `Building a strong foundation in ${target} across the senior secondary years.` },
              { icon: Target, title: "WAEC & NECO candidates", text: "Focused revision, exam-style practice and worked solutions." },
              { icon: GraduationIcon, title: "Graduates re-sitting", text: "Structured preparation for the next attempt or for JAMB requirements." },
            ].map((c) => (
              <div key={c.title} className="card">
                <c.icon size={22} className="text-blue-brand" />
                <h3 className="mt-3 font-semibold text-navy">{c.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{c.text}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="h-fit lg:sticky lg:top-24">
          <div className="card">
            <h3 className="font-display text-lg font-bold text-navy">Payment summary</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between"><dt className="text-slate-500">Course</dt><dd className="font-semibold text-navy">{course.name}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Amount</dt><dd className="font-semibold text-navy">{naira(course.price)}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Access</dt><dd className="font-semibold text-navy">{course.durationMonths} months</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Session</dt><dd className="font-semibold text-navy">{settings.current_session}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">Method</dt><dd className="font-semibold text-navy">Bank transfer only</dd></div>
            </dl>
            <div className="mt-5 rounded-xl bg-teal-brand/10 p-4 text-xs leading-relaxed text-navy">
              <p className="flex items-start gap-2">
                <ShieldCheck size={15} className="mt-0.5 shrink-0 text-teal-brand" />
                Access is activated only after an administrator confirms the actual bank credit —
                usually within 24 hours of your transfer.
              </p>
            </div>
            <Link href={`/register?course=${course.slug}`} className="btn-primary mt-5 w-full">Register &amp; Pay Now</Link>
            <p className="mt-3 text-center text-xs text-slate-500">
              Questions? WhatsApp <strong>{settings.contact_whatsapp}</strong>
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}

function GraduationIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
    </svg>
  );
}
