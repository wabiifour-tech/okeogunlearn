"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { UserPlus } from "lucide-react";
import { registerAction, type RegisterState } from "@/app/actions/auth";

type Option = { value: string; label: string };

export function RegisterForm({
  courses,
  examTypes,
  examYears,
  defaultCourse,
}: {
  courses: Option[];
  examTypes: string[];
  examYears: string[];
  defaultCourse?: string;
}) {
  const [state, formAction, pending] = useActionState<RegisterState, FormData>(registerAction, null);
  const [course, setCourse] = useState(defaultCourse || courses[0]?.value || "mathematics");

  const fe = state?.fieldErrors ?? {};
  const selected = courses.find((c) => c.value === course);

  return (
    <form action={formAction} className="space-y-5">
      {state?.error && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{state.error}</p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="label">First name *</label>
          <input id="firstName" name="firstName" required className="input" placeholder="Chideraa" />
          {fe.firstName && <p className="mt-1 text-xs text-red-600">{fe.firstName}</p>}
        </div>
        <div>
          <label htmlFor="lastName" className="label">Last name *</label>
          <input id="lastName" name="lastName" required className="input" placeholder="Okafor" />
          {fe.lastName && <p className="mt-1 text-xs text-red-600">{fe.lastName}</p>}
        </div>
        <div>
          <label htmlFor="email" className="label">Email address *</label>
          <input id="email" name="email" type="email" required className="input" placeholder="you@example.com" />
          {fe.email && <p className="mt-1 text-xs text-red-600">{fe.email}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="label">Phone number *</label>
          <input id="phone" name="phone" required className="input" placeholder="0816 588 1562" />
          {fe.phone && <p className="mt-1 text-xs text-red-600">{fe.phone}</p>}
        </div>
        <div>
          <label htmlFor="whatsapp" className="label">WhatsApp number *</label>
          <input id="whatsapp" name="whatsapp" required className="input" placeholder="0906 122 4539" />
          {fe.whatsapp && <p className="mt-1 text-xs text-red-600">{fe.whatsapp}</p>}
        </div>
        <div>
          <label htmlFor="password" className="label">Password * <span className="text-slate-400">(min. 8 characters)</span></label>
          <input id="password" name="password" type="password" required minLength={8} className="input" placeholder="••••••••" />
          {fe.password && <p className="mt-1 text-xs text-red-600">{fe.password}</p>}
        </div>
        <div>
          <label htmlFor="state" className="label">State *</label>
          <input id="state" name="state" required className="input" placeholder="Oyo" />
          {fe.state && <p className="mt-1 text-xs text-red-600">{fe.state}</p>}
        </div>
        <div>
          <label htmlFor="school" className="label">School *</label>
          <input id="school" name="school" required className="input" placeholder="Command Secondary School, Ibadan" />
          {fe.school && <p className="mt-1 text-xs text-red-600">{fe.school}</p>}
        </div>
        <div>
          <label htmlFor="currentClass" className="label">Current class *</label>
          <select id="currentClass" name="currentClass" required className="input" defaultValue="SS3">
            {["SS1", "SS2", "SS3", "GRADUATE"].map((c) => (
              <option key={c} value={c}>{c === "GRADUATE" ? "Graduate (finished secondary school)" : c}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="examType" className="label">Examination type *</label>
          <select id="examType" name="examType" required className="input" defaultValue="WAEC">
            {examTypes.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="examYear" className="label">Examination year *</label>
          <select id="examYear" name="examYear" required className="input" defaultValue={examYears[1] ?? examYears[0] ?? "2027"}>
            {examYears.map((y) => <option key={y} value={y}>{y}</option>)}
          </select>
          {fe.examYear && <p className="mt-1 text-xs text-red-600">{fe.examYear}</p>}
        </div>
        <div>
          <label htmlFor="courseSlug" className="label">Select course *</label>
          <select id="courseSlug" name="courseSlug" required className="input" value={course} onChange={(e) => setCourse(e.target.value)}>
            {courses.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
        </div>
      </div>

      {selected && (
        <p className="rounded-xl border border-teal-brand/30 bg-teal-brand/5 px-4 py-3 text-sm text-navy">
          Selected course: <strong>{selected.label}</strong> — you will be shown the exact amount and bank details immediately after registration.
        </p>
      )}

      <label className="flex items-start gap-2.5 text-sm text-slate-600">
        <input type="checkbox" required className="mt-1" />
        <span>
          I agree to the <Link href="/terms" className="font-semibold text-blue-brand hover:underline">Terms and Conditions</Link> and the{" "}
          <Link href="/privacy" className="font-semibold text-blue-brand hover:underline">Privacy Policy</Link>, and I confirm
          my payment will be verified against actual bank credit before course access is activated.
        </span>
      </label>

      <button type="submit" disabled={pending} className="btn-primary w-full !py-3.5 text-base">
        <UserPlus size={18} /> {pending ? "Creating your account…" : "Create Account & Continue to Payment"}
      </button>
      <p className="text-center text-sm text-slate-600">
        Already registered? <Link href="/login" className="font-semibold text-blue-brand hover:underline">Log in</Link>
      </p>
    </form>
  );
}
