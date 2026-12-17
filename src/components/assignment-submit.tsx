"use client";

import { useActionState } from "react";
import { submitAssignmentAction } from "@/app/actions/student";
import type { StudentState } from "@/app/actions/student";

export function AssignmentSubmitForm({
  assignmentId,
  existing,
  disabledReason,
}: {
  assignmentId: string;
  existing: { content: string; linkUrl: string | null } | null;
  disabledReason?: string;
}) {
  const [state, formAction, pending] = useActionState<StudentState, FormData>(submitAssignmentAction, null);

  if (disabledReason) {
    return <p className="mt-3 rounded-lg bg-slate-50 p-3 text-xs text-slate-500">{disabledReason}</p>;
  }

  return (
    <form action={formAction} className="mt-3 space-y-2">
      <input type="hidden" name="assignmentId" value={assignmentId} />
      <textarea
        name="content"
        rows={5}
        required
        defaultValue={existing?.content ?? ""}
        placeholder="Type your answer here…"
        className="input w-full text-sm"
      />
      <input
        name="linkUrl"
        type="url"
        defaultValue={existing?.linkUrl ?? ""}
        placeholder="Optional: link to your document (https://drive.google.com/…)"
        className="input w-full text-sm"
      />
      {state?.error && <p className="text-xs font-medium text-red-600">{state.error}</p>}
      {state?.success && <p className="text-xs font-medium text-teal-brand">{state.success}</p>}
      <button type="submit" disabled={pending} className="btn-primary !px-4 !py-2 text-xs">
        {pending ? "Submitting…" : existing ? "Update submission" : "Submit answer"}
      </button>
    </form>
  );
}
