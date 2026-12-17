"use client";

import { useActionState } from "react";
import type { ActionState } from "@/app/actions/admin";

export function ActionForm({
  action,
  hiddenFields,
  submitLabel,
  submitClass = "btn-primary",
  confirmText,
  children,
  disabled,
}: {
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  hiddenFields: Record<string, string>;
  submitLabel: string;
  submitClass?: string;
  confirmText?: string;
  children?: React.ReactNode;
  disabled?: boolean;
}) {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(action, null);

  return (
    <form
      action={formAction}
      onSubmit={(e) => {
        if (confirmText && !window.confirm(confirmText)) e.preventDefault();
      }}
      className="space-y-2"
    >
      {Object.entries(hiddenFields).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      {children}
      {state?.error && <p className="text-xs font-medium text-red-600">{state.error}</p>}
      {state?.success && <p className="text-xs font-medium text-teal-brand">{state.success}</p>}
      <button type="submit" disabled={pending || disabled} className={`${submitClass} !px-4 !py-2 text-xs whitespace-nowrap`}>
        {pending ? "Working…" : submitLabel}
      </button>
    </form>
  );
}
