/**
 * Platform setting defaults — shared between the settings service and the
 * seed script (the seed must not import server-only modules).
 */
export const SETTING_DEFAULTS = {
  // Branding & contact
  site_name: "OKE OGUN LEARN",
  tagline: "Prepare Better. Understand Deeper. Achieve More.",
  contact_phone_1: "+234 816 588 1562",
  contact_phone_2: "+234 906 122 4539",
  contact_whatsapp: "+2349061224539",
  contact_email: "nextgeninitiative@gmail.com",

  // Bank details (payment verification)
  bank_name: "OPay",
  bank_name_alt: "PalmPay",
  bank_account_name: "ABOLAJI ODEWABI",
  bank_account_number: "7018172587",

  // Academic configuration
  current_session: "2026/2027",
  registration_id_prefix: "OGL",
  exam_types: "WAEC,NECO,JAMB",
  exam_years: "2026,2027,2028",

  // CBT limits
  guest_daily_limit: "10",
  student_daily_limit: "50",

  // JAMB programme status: COMING_SOON | REGISTRATION_OPEN | ACTIVE | CLOSED
  jamb_status: "COMING_SOON",

  // Certificates (Phase 4): completion percentage required
  certificate_completion_pct: "80",

  // Gamification (Phase 5): streaks, badges, leaderboards
  gamification_enabled: "true",

  // Registration settings
  registration_open: "true",

  // AI Classroom (Phase 2) — providers are configurable at runtime; keys stay in env only
  ai_classroom_enabled: "true",
  // auto = platform gateway when available, graceful fallback to local retrieval tutor
  ai_tutor_provider: "auto",
  ai_tutor_enabled: "true",
  ai_tutor_daily_limit: "20",
  // SpeechSynthesis voice preference chain for narration
  ai_narration_voice: "en-NG",
} as const;

export type SettingKey = keyof typeof SETTING_DEFAULTS;
