"use client";

import { useActionState } from "react";
import { ShieldCheck } from "lucide-react";
import { setupSuperAdminAction, type ActionState } from "@/app/actions/admin";

export function SetupForm() {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(setupSuperAdminAction, null);

  if (state?.success) {
    return (
      <div className="rounded-xl border border-teal-brand/40 bg-teal-brand/5 p-5 text-sm leading-relaxed text-navy">
        <strong>Super Admin created successfully.</strong> You can now{" "}
        <a href="/login" className="font-semibold text-blue-brand hover:underline">log in to the admin console</a>.
        Keep the SETUP_TOKEN in your environment file for the record, but never commit it to source control.
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      {state?.error && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{state.error}</p>}
      <div>
        <label htmlFor="setupToken" className="label">Setup token (from SETUP_TOKEN in .env)</label>
        <input id="setupToken" name="setupToken" required className="input font-mono" placeholder="Paste the one-time token" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="s-first" className="label">First name</label>
          <input id="s-first" name="firstName" required className="input" />
        </div>
        <div>
          <label htmlFor="s-last" className="label">Last name</label>
          <input id="s-last" name="lastName" required className="input" />
        </div>
        <div>
          <label htmlFor="s-email" className="label">Email (this becomes the admin login)</label>
          <input id="s-email" name="email" type="email" required className="input" />
        </div>
        <div>
          <label htmlFor="s-phone" className="label">Phone number</label>
          <input id="s-phone" name="phone" required className="input" placeholder="+234 800 000 0000" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="s-password" className="label">Admin password <span className="text-slate-400">(min. 10 characters)</span></label>
          <input id="s-password" name="password" type="password" minLength={10} required className="input" />
        </div>
      </div>
      <button type="submit" disabled={pending} className="btn-primary w-full !py-3.5">
        <ShieldCheck size={18} /> {pending ? "Creating…" : "Create Super Admin"}
      </button>
    </form>
  );
}
