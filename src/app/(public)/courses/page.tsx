import Link from "next/link";
import { ArrowRight, BadgeCheck, Clock, ShieldCheck } from "lucide-react";
import { prisma } from "@/lib/db";
import { naira } from "@/lib/settings";

export const dynamic = "force-dynamic";
export const metadata = { title: "Courses & Pricing" };

export default async function CoursesPage() {
  const courses = await prisma.course.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } });

  return (
    <>
      <section className="bg-navy py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h1 className="font-display text-4xl font-extrabold">Courses &amp; Pricing</h1>
          <p className="mt-3 max-w-2xl text-white/75">
            Complete SS1–SS3 programmes for WAEC, NECO and JAMB preparation. One-time payment,
            bank transfer only, with access verified and activated by an administrator after
            confirmation of actual bank credit.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {courses.map((c) => (
            <div key={c.id} className={`card flex flex-col ${c.slug === "combined" ? "border-gold/60 shadow-md" : ""}`}>
              {c.slug === "combined" && <span className="badge mb-3 self-start bg-gold/15 text-yellow-700">Best value</span>}
              <h2 className="font-display text-2xl font-bold text-navy">{c.name}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{c.description}</p>
              <ul className="mt-5 space-y-2.5">
                {(JSON.parse(c.features) as string[]).map((f) => (
                  <li key={f} className="flex gap-2.5 text-sm text-slate-700">
                    <BadgeCheck size={17} className="mt-0.5 shrink-0 text-teal-brand" /> {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                <div>
                  <p className="font-display text-3xl font-extrabold text-navy">{naira(c.price)}</p>
                  <p className="flex items-center gap-1.5 text-xs text-slate-500"><Clock size={13} /> {c.durationMonths} months access</p>
                </div>
                <Link href={`/courses/${c.slug}`} className="btn-primary">
                  Enrol Now <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-cream p-6">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold text-navy">
            <ShieldCheck size={20} className="text-teal-brand" /> How payment works
          </h3>
          <ol className="mt-4 grid gap-3 text-sm text-slate-700 md:grid-cols-4">
            {[
              "Register and select your course — the exact amount and bank details are shown.",
              "Transfer the amount to our bank account (bank transfer only).",
              "Send the receipt to our official WhatsApp with your reference.",
              "An administrator verifies the bank credit and unlocks your course.",
            ].map((step, i) => (
              <li key={i} className="rounded-xl bg-white p-4 shadow-sm">
                <span className="font-display font-extrabold text-teal-brand">Step {i + 1}</span>
                <p className="mt-1.5">{step}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs text-slate-500">
            Screenshots are never sufficient for activation — access follows verified bank credit only.
          </p>
        </div>
      </section>
    </>
  );
}
