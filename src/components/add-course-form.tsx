"use client";

import { useActionState } from "react";
import { PlusCircle } from "lucide-react";
import { addCourseAction, type StudentState } from "@/app/actions/student";

export function AddCourseForm({ courses }: { courses: Array<{ slug: string; name: string; price: number }> }) {
  const [state, formAction, pending] = useActionState<StudentState, FormData>(addCourseAction, null);

  return (
    <form action={formAction} className="space-y-4">
      {state?.error && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{state.error}</p>}
      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <select name="courseSlug" required className="input" defaultValue={courses[0]?.slug ?? ""}>
          {courses.map((c) => (
            <option key={c.slug} value={c.slug}>{c.name} — ₦{c.price.toLocaleString("en-NG")}</option>
          ))}
        </select>
        <button type="submit" disabled={pending} className="btn-primary !py-2.5 whitespace-nowrap">
          <PlusCircle size={16} /> {pending ? "Creating…" : "Add Course"}
        </button>
      </div>
      <p className="text-xs text-slate-500">
        A new pending payment record is created instantly. Transfer the amount, then send the receipt on WhatsApp for verification.
      </p>
    </form>
  );
}
