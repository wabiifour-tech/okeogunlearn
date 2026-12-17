"use client";

import { useActionState } from "react";
import { KeyRound, Save } from "lucide-react";
import { changePasswordAction, updateProfileAction, type StudentState } from "@/app/actions/student";

export function ProfileForm({
  user,
  examYears,
}: {
  user: {
    firstName: string; lastName: string; phone: string; whatsapp: string;
    state: string; school: string; currentClass: string; examType: string; examYear: string;
  };
  examYears: string[];
}) {
  const [state, formAction, pending] = useActionState<StudentState, FormData>(updateProfileAction, null);

  return (
    <form action={formAction} className="space-y-4">
      {state?.error && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{state.error}</p>}
      {state?.success && <p className="rounded-xl border border-teal-brand/40 bg-teal-brand/5 px-4 py-3 text-sm text-teal-brand">{state.success}</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="p-first">First name</label>
          <input id="p-first" name="firstName" defaultValue={user.firstName} className="input" required />
        </div>
        <div>
          <label className="label" htmlFor="p-last">Last name</label>
          <input id="p-last" name="lastName" defaultValue={user.lastName} className="input" required />
        </div>
        <div>
          <label className="label" htmlFor="p-phone">Phone number</label>
          <input id="p-phone" name="phone" defaultValue={user.phone} className="input" required />
        </div>
        <div>
          <label className="label" htmlFor="p-wa">WhatsApp number</label>
          <input id="p-wa" name="whatsapp" defaultValue={user.whatsapp} className="input" required />
        </div>
        <div>
          <label className="label" htmlFor="p-state">State</label>
          <input id="p-state" name="state" defaultValue={user.state} className="input" required />
        </div>
        <div>
          <label className="label" htmlFor="p-school">School</label>
          <input id="p-school" name="school" defaultValue={user.school} className="input" required />
        </div>
        <div>
          <label className="label" htmlFor="p-class">Current class</label>
          <select id="p-class" name="currentClass" defaultValue={user.currentClass} className="input">
            {["SS1", "SS2", "SS3", "GRADUATE"].map((c) => <option key={c} value={c}>{c === "GRADUATE" ? "Graduate" : c}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="p-exam">Examination</label>
          <div className="flex gap-2">
            <select id="p-exam" name="examType" defaultValue={user.examType} className="input">
              {["WAEC", "NECO", "JAMB"].map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <select name="examYear" defaultValue={user.examYear} className="input w-32">
              {examYears.map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
        </div>
      </div>
      <button type="submit" disabled={pending} className="btn-primary">
        <Save size={16} /> {pending ? "Saving…" : "Save Profile"}
      </button>
      <p className="text-xs text-slate-400">Your registration ID and email cannot be changed. Contact support if either is incorrect.</p>
    </form>
  );
}

export function PasswordForm() {
  const [state, formAction, pending] = useActionState<StudentState, FormData>(changePasswordAction, null);

  return (
    <form action={formAction} className="space-y-4">
      {state?.error && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{state.error}</p>}
      {state?.success && <p className="rounded-xl border border-teal-brand/40 bg-teal-brand/5 px-4 py-3 text-sm text-teal-brand">{state.success}</p>}
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="label" htmlFor="pw-cur">Current password</label>
          <input id="pw-cur" name="currentPassword" type="password" className="input" required />
        </div>
        <div>
          <label className="label" htmlFor="pw-new">New password</label>
          <input id="pw-new" name="newPassword" type="password" minLength={8} className="input" required />
        </div>
        <div>
          <label className="label" htmlFor="pw-conf">Confirm new password</label>
          <input id="pw-conf" name="confirmPassword" type="password" minLength={8} className="input" required />
        </div>
      </div>
      <button type="submit" disabled={pending} className="btn-primary">
        <KeyRound size={16} /> {pending ? "Updating…" : "Change Password"}
      </button>
    </form>
  );
}
