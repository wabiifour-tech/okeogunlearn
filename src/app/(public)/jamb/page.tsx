import { CalendarClock, GraduationCap, Lock } from "lucide-react";
import { getSettings } from "@/lib/settings";
import { prisma } from "@/lib/db";
import { WaitlistForm } from "@/components/waitlist-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "JAMB Programme — Coming Soon" };

const PLANNED = [
  "Use of English", "Mathematics", "Physics", "Chemistry", "Biology",
  "Government", "Economics", "Literature in English",
];

const STATUS_MAP: Record<string, { label: string; cls: string }> = {
  COMING_SOON: { label: "COMING SOON", cls: "bg-gold/15 text-gold" },
  REGISTRATION_OPEN: { label: "REGISTRATION OPEN", cls: "bg-teal-brand/15 text-teal-brand" },
  ACTIVE: { label: "ACTIVE", cls: "bg-teal-brand/15 text-teal-brand" },
  CLOSED: { label: "CLOSED", cls: "bg-red-100 text-red-600" },
};

export default async function JambPage() {
  const settings = await getSettings();
  const jambStatus = settings.jamb_status;
  const status = STATUS_MAP[jambStatus] ?? STATUS_MAP.COMING_SOON;
  const open = jambStatus === "REGISTRATION_OPEN" || jambStatus === "ACTIVE";
  const waitlistCount = await prisma.waitlistEntry.count();

  return (
    <>
      <section className="bg-navy py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <GraduationCap size={44} className="mx-auto text-gold" />
          <p className={`badge mt-5 ${status.cls}`}>{status.label}</p>
          <h1 className="mt-4 font-display text-4xl font-extrabold sm:text-5xl">OKE OGUN LEARN JAMB Programme</h1>
          <p className="mx-auto mt-4 max-w-2xl text-white/75">
            A dedicated JAMB preparation programme with full CBT simulation is in development.
            Join the waitlist to be the first to know when it launches.
          </p>
          <p className="mt-5 flex items-center justify-center gap-2 text-sm text-white/60">
            <CalendarClock size={15} /> {waitlistCount} students already on the waitlist
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-navy">Planned subjects</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {PLANNED.map((s) => (
                <div key={s} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
                  <GraduationCap size={18} className="text-teal-brand" />
                  <span className="text-sm font-semibold text-navy">{s}</span>
                </div>
              ))}
            </div>

            <div className="card mt-8">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-navy">
                <Lock size={18} className="text-gold" /> What to expect
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700">
                <li>• Full CBT simulation with the official JAMB interface conventions and timing.</li>
                <li>• Complete Use of English and subject combination lessons.</li>
                <li>• Performance analytics comparing your scores across subjects.</li>
                <li>• Pricing will be announced when registration opens — no payments are collected before activation.</li>
              </ul>
            </div>
          </div>

          <div className="h-fit lg:sticky lg:top-24">
            <div className="card">
              <h2 className="font-display text-2xl font-bold text-navy">
                {open ? "Register your interest" : "Join the waitlist"}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {open
                  ? "Registration for the JAMB programme is open — leave your details and we will contact you with enrolment details."
                  : "Leave your details and we will contact you the moment the programme opens. Waiting-list students get first access."}
              </p>
              {jambStatus === "CLOSED" ? (
                <p className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-600">
                  The JAMB programme is currently closed. Check back later or contact us for information.
                </p>
              ) : (
                <div className="mt-5">
                  <WaitlistForm />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
