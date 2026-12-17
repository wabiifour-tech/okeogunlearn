"use client";

import { useActionState } from "react";
import { Save } from "lucide-react";
import { saveMemoryItemAction, type ActionState } from "@/app/actions/admin";

export type MemoryEdit = {
  id: string;
  subjectId: string;
  category: string;
  title: string;
  content: string;
  example: string | null;
  examApplication: string | null;
  recallQuestion: string | null;
  recallAnswer: string | null;
  tags: string | null;
};

export function MemoryItemForm({
  subjects,
  editing,
}: {
  subjects: Array<{ id: string; name: string }>;
  editing: MemoryEdit | null;
}) {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(saveMemoryItemAction, null);

  return (
    <form action={formAction} className="space-y-4">
      {state?.error && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{state.error}</p>}
      {state?.success && <p className="rounded-xl border border-teal-brand/40 bg-teal-brand/5 px-4 py-3 text-sm text-teal-brand">{state.success}</p>}
      {editing && <input type="hidden" name="id" value={editing.id} />}

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="label" htmlFor="m-subject">Subject</label>
          <select id="m-subject" name="subjectId" className="input" defaultValue={editing?.subjectId ?? subjects[0]?.id}>
            {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="m-category">Card type</label>
          <select id="m-category" name="category" className="input" defaultValue={editing?.category ?? "CONCEPT"}>
            <option value="CONCEPT">Important concept</option>
            <option value="DEFINITION">Definition</option>
            <option value="FORMULA">Formula</option>
            <option value="EXAMPLE">Worked example</option>
            <option value="APPLICATION">Exam application</option>
            <option value="RECALL">Quick recall</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="m-tags">Tags (comma separated)</label>
          <input id="m-tags" name="tags" className="input" defaultValue={editing?.tags ?? ""} placeholder="algebra, waec" />
        </div>
      </div>

      <div>
        <label className="label" htmlFor="m-title">Title</label>
        <input id="m-title" name="title" required className="input" defaultValue={editing?.title} placeholder="e.g. Quadratic Formula" />
      </div>
      <div>
        <label className="label" htmlFor="m-content">Main content <span className="text-slate-400">(math with $…$)</span></label>
        <textarea id="m-content" name="content" required rows={2} className="input" defaultValue={editing?.content} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="m-example">Worked example (optional)</label>
          <textarea id="m-example" name="example" rows={2} className="input" defaultValue={editing?.example ?? ""} />
        </div>
        <div>
          <label className="label" htmlFor="m-app">Examination application (optional)</label>
          <textarea id="m-app" name="examApplication" rows={2} className="input" defaultValue={editing?.examApplication ?? ""} />
        </div>
        <div>
          <label className="label" htmlFor="m-rq">Quick-recall question (optional)</label>
          <input id="m-rq" name="recallQuestion" className="input" defaultValue={editing?.recallQuestion ?? ""} />
        </div>
        <div>
          <label className="label" htmlFor="m-ra">Quick-recall answer</label>
          <input id="m-ra" name="recallAnswer" className="input" defaultValue={editing?.recallAnswer ?? ""} />
        </div>
      </div>

      <button type="submit" disabled={pending} className="btn-primary">
        <Save size={16} /> {pending ? "Saving…" : editing ? "Update Card" : "Add Card"}
      </button>
      {editing && <a href="/admin/memory-box" className="ml-3 text-sm font-semibold text-slate-500 hover:text-navy">Cancel edit</a>}
    </form>
  );
}
