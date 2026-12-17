"use client";

import { useActionState } from "react";
import { Save } from "lucide-react";
import { saveQuestionAction, type ActionState } from "@/app/actions/admin";

export type QuestionEdit = {
  id: string;
  subjectId: string;
  topic: string;
  questionText: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  isVerifiedPast: boolean;
  sourceLabel: string;
  difficulty: string;
};

export function QuestionForm({
  subjects,
  defaultSubjectId,
  editing,
}: {
  subjects: Array<{ id: string; name: string }>;
  defaultSubjectId?: string;
  editing: QuestionEdit | null;
}) {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(saveQuestionAction, null);
  const opts = editing?.options ?? ["", "", "", ""];

  return (
    <form action={formAction} className="space-y-4">
      {state?.error && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{state.error}</p>}
      {state?.success && <p className="rounded-xl border border-teal-brand/40 bg-teal-brand/5 px-4 py-3 text-sm text-teal-brand">{state.success}</p>}
      {editing && <input type="hidden" name="id" value={editing.id} />}

      <div className="grid gap-4 sm:grid-cols-4">
        <div>
          <label className="label" htmlFor="q-subject">Subject</label>
          <select id="q-subject" name="subjectId" className="input" defaultValue={editing?.subjectId ?? defaultSubjectId}>
            {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="q-topic">Topic</label>
          <input id="q-topic" name="topic" required className="input" defaultValue={editing?.topic} placeholder="e.g. Indices" />
        </div>
        <div>
          <label className="label" htmlFor="q-diff">Difficulty</label>
          <select id="q-diff" name="difficulty" className="input" defaultValue={editing?.difficulty ?? "MEDIUM"}>
            <option value="EASY">Easy</option>
            <option value="MEDIUM">Medium</option>
            <option value="HARD">Hard</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="q-correct">Correct option</label>
          <select id="q-correct" name="correctIndex" className="input" defaultValue={String(editing?.correctIndex ?? 0)}>
            <option value="0">A</option>
            <option value="1">B</option>
            <option value="2">C</option>
            <option value="3">D</option>
          </select>
        </div>
      </div>

      <div>
        <label className="label" htmlFor="q-text">Question text <span className="text-slate-400">(math with $…$, e.g. $\sqrt{50}$)</span></label>
        <textarea id="q-text" name="questionText" required rows={2} className="input" defaultValue={editing?.questionText} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i}>
            <label className="label" htmlFor={`q-opt${i}`}>Option {String.fromCharCode(65 + i)}</label>
            <input id={`q-opt${i}`} name={`option${String.fromCharCode(65 + i)}`} required className="input" defaultValue={opts[i]} />
          </div>
        ))}
      </div>

      <div>
        <label className="label" htmlFor="q-exp">Explanation (shown after submission)</label>
        <textarea id="q-exp" name="explanation" required rows={2} className="input" defaultValue={editing?.explanation} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="q-source">Source label</label>
          <input id="q-source" name="sourceLabel" required className="input" defaultValue={editing?.sourceLabel ?? "Oke Ogun Practice"} placeholder="Oke Ogun Practice or e.g. WAEC 2023" />
        </div>
        <label className="flex items-end gap-2.5 pb-2.5 text-sm text-slate-600">
          <input type="checkbox" name="isVerifiedPast" defaultChecked={editing?.isVerifiedPast} className="mb-2.5 accent-teal-brand" />
          <span className="pb-2">This is a genuine verified past question (must cite the paper and year)</span>
        </label>
      </div>

      <button type="submit" disabled={pending} className="btn-primary">
        <Save size={16} /> {pending ? "Saving…" : editing ? "Update Question" : "Add Question"}
      </button>
      {editing && <a href="/admin/questions" className="ml-3 text-sm font-semibold text-slate-500 hover:text-navy">Cancel edit</a>}
    </form>
  );
}
