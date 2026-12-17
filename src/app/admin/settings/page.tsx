import { redirect } from "next/navigation";
import { requireRole, ADMIN_ROLES } from "@/lib/auth";
import { SETTING_DEFAULTS } from "@/lib/settings-defaults";
import { getSettings } from "@/lib/settings";
import { saveSettingsAction } from "@/app/actions/admin";
import { SettingsForm } from "@/components/settings-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Platform Settings" };

const FIELDS: Array<{ key: keyof typeof SETTING_DEFAULTS; label: string; hint?: string; type?: string; group: string }> = [
  { key: "contact_phone_1", label: "Phone number 1", group: "Contact" },
  { key: "contact_phone_2", label: "Phone number 2", group: "Contact" },
  { key: "contact_whatsapp", label: "WhatsApp number", hint: "Digits only with country code, e.g. 2349061224539", group: "Contact" },
  { key: "contact_email", label: "Support email", group: "Contact" },

  { key: "bank_name", label: "Bank name (primary)", hint: "e.g. OPay", group: "Bank details" },
  { key: "bank_name_alt", label: "Bank name (alternative)", hint: "e.g. PalmPay", group: "Bank details" },
  { key: "bank_account_name", label: "Account name", group: "Bank details" },
  { key: "bank_account_number", label: "Account number", group: "Bank details" },

  { key: "current_session", label: "Current academic session", hint: "Format: 2026/2027", group: "Academics" },
  { key: "registration_id_prefix", label: "Registration ID prefix", hint: "Default: OGL", group: "Academics" },

  { key: "guest_daily_limit", label: "Guest daily CBT limit", hint: "Questions per day for visitors (default 10)", type: "number", group: "CBT & Certificates" },
  { key: "student_daily_limit", label: "Student daily CBT limit", hint: "Questions per day for registered students", type: "number", group: "CBT & Certificates" },
  { key: "certificate_completion_pct", label: "Certificate completion requirement (%)", type: "number", group: "CBT & Certificates" },

  { key: "gamification_enabled", label: "Gamification enabled (true/false)", hint: "Streaks, badges and the student leaderboard (Phase 5)", group: "Gamification" },

  { key: "jamb_status", label: "JAMB programme status", hint: "COMING_SOON · REGISTRATION_OPEN · ACTIVE · CLOSED", group: "Platform" },
  { key: "registration_open", label: "Registration open (true/false)", group: "Platform" },

  { key: "ai_classroom_enabled", label: "AI Classroom enabled (true/false)", hint: "Master switch — hides every AI Classroom entry when false", group: "AI Classroom" },
  { key: "ai_tutor_enabled", label: "AI Tutor enabled (true/false)", hint: "The interactive tutor inside lessons", group: "AI Classroom" },
  { key: "ai_tutor_provider", label: "AI tutor provider", hint: "auto (recommended) · zai (platform gateway) · local (zero-cost retrieval)", group: "AI Classroom" },
  { key: "ai_tutor_daily_limit", label: "AI tutor daily limit per student", type: "number", hint: "Questions per student per day (default 20)", group: "AI Classroom" },
  { key: "ai_narration_voice", label: "Narration voice preference", hint: "Language code, e.g. en-NG — devices fall back automatically if unavailable", group: "AI Classroom" },
];

export default async function AdminSettingsPage() {
  const session = await requireRole(ADMIN_ROLES);
  if (!session) redirect("/login?next=/admin/settings");

  const settings = await getSettings();
  const groups = [...new Set(FIELDS.map((f) => f.group))];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Platform Settings</h1>
        <p className="mt-1 text-sm text-slate-500">
          Routine platform management — contact details, bank account, CBT limits, JAMB status — all from here. No code changes required.
        </p>
      </div>

      <SettingsForm groups={groups} fields={FIELDS} settings={settings} />
    </div>
  );
}
