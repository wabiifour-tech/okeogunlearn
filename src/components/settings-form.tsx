"use client";

import { useActionState } from "react";
import { Save } from "lucide-react";
import type { SettingKey } from "@/lib/settings-defaults";
import { saveSettingsAction, type ActionState } from "@/app/actions/admin";

type Field = { key: SettingKey; label: string; hint?: string; type?: string; group: string };

export function SettingsForm({
  groups,
  fields,
  settings,
}: {
  groups: string[];
  fields: Field[];
  settings: Record<string, string>;
}) {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(saveSettingsAction, null);

  return (
    <form action={formAction} className="space-y-6">
      {state?.error && <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{state.error}</p>}
      {state?.success && <p className="rounded-xl border border-teal-brand/40 bg-teal-brand/5 px-4 py-3 text-sm text-teal-brand">{state.success}</p>}

      {groups.map((g) => (
        <div key={g} className="card">
          <h2 className="font-display text-lg font-bold text-navy">{g}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {fields.filter((f) => f.group === g).map((f) => (
              <div key={f.key}>
                <label htmlFor={f.key} className="label">{f.label}</label>
                <input
                  id={f.key}
                  name={f.key}
                  type={f.type ?? "text"}
                  defaultValue={settings[f.key]}
                  className="input"
                />
                {f.hint && <p className="mt-1 text-xs text-slate-400">{f.hint}</p>}
              </div>
            ))}
          </div>
        </div>
      ))}

      <button type="submit" disabled={pending} className="btn-primary">
        <Save size={16} /> {pending ? "Saving…" : "Save All Settings"}
      </button>
    </form>
  );
}
