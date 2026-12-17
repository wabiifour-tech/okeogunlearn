"use client";

import { useActionState } from "react";
import { BellPlus } from "lucide-react";
import { waitlistAction, type WaitlistState } from "@/app/actions/waitlist";

const JAMB_SUBJECTS = [
  "Use of English", "Mathematics", "Physics", "Chemistry", "Biology",
  "Government", "Economics", "Literature in English",
];

export function WaitlistForm() {
  const [state, formAction, pending] = useActionState<WaitlistState, FormData>(waitlistAction, null);

  if (state?.success) {
    return (
      <div className="rounded-xl border border-teal-brand/40 bg-teal-brand/5 p-5 text-sm text-navy">
        {state.success}
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      {state?.error && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{state.error}</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="wl-name" className="label">Full name *</label>
          <input id="wl-name" name="fullName" required className="input" placeholder="Chideraa Okafor" />
        </div>
        <div>
          <label htmlFor="wl-email" className="label">Email *</label>
          <input id="wl-email" name="email" type="email" required className="input" placeholder="you@example.com" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="wl-phone" className="label">Phone / WhatsApp *</label>
          <input id="wl-phone" name="phone" required className="input" placeholder="0906 122 4539" />
        </div>
      </div>
      <fieldset>
        <legend className="label">Planned JAMB subjects (select all that apply)</legend>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {JAMB_SUBJECTS.map((s) => (
            <label key={s} className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-700 has-checked:border-teal-brand has-checked:bg-teal-brand/5">
              <input type="checkbox" name="subjects" value={s} className="accent-teal-brand" />
              {s}
            </label>
          ))}
        </div>
      </fieldset>
      <button type="submit" disabled={pending} className="btn-primary w-full !py-3.5">
        <BellPlus size={18} /> {pending ? "Joining…" : "Join the JAMB Waitlist"}
      </button>
      <p className="text-center text-xs text-slate-400">
        No payment is collected for JAMB until the programme is officially activated.
      </p>
    </form>
  );
}
