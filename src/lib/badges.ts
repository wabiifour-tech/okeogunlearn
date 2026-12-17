/**
 * Phase 5 — Badge catalog.
 * Pure data, no server imports, so both server components and the CBT client
 * can share the same definitions. Award logic lives in src/lib/gamification.ts.
 */

export type BadgeCategory = "PRACTICE" | "ACCURACY" | "STREAK" | "BREADTH" | "LEARNING" | "MASTERY";

export type BadgeDef = {
  code: string;
  name: string;
  description: string;
  category: BadgeCategory;
  /** metric key used for progress display + award check */
  metric: BadgeMetric;
  /** threshold the metric must reach */
  goal: number;
  /** higher = rarer; used for tier styling */
  tier: 1 | 2 | 3;
};

export type BadgeMetric =
  | "sessions" // submitted CBT sessions (all-time)
  | "questionsAnswered" // questions answered in CBT (all-time)
  | "perfectSessions" // sessions with 100% on >= 10 questions
  | "a1Sessions" // sessions graded A1
  | "streakDays" // current study streak
  | "subjectsPracticed" // distinct CBT subjects
  | "lessonsCompleted" // lessons marked complete
  | "certificates" // certificates issued
  | "mistakesResolved"; // mistake-bank items cleared by later correct answers

export const BADGE_CATALOG: BadgeDef[] = [
  // Practice volume
  { code: "PRACTICE_1", name: "First Steps", description: "Submit your first CBT practice session.", category: "PRACTICE", metric: "sessions", goal: 1, tier: 1 },
  { code: "PRACTICE_10", name: "Getting Serious", description: "Submit 10 CBT practice sessions.", category: "PRACTICE", metric: "sessions", goal: 10, tier: 1 },
  { code: "PRACTICE_50", name: "Half Century", description: "Submit 50 CBT practice sessions.", category: "PRACTICE", metric: "sessions", goal: 50, tier: 2 },
  { code: "PRACTICE_100", name: "Century Scholar", description: "Submit 100 CBT practice sessions.", category: "PRACTICE", metric: "sessions", goal: 100, tier: 3 },
  // Question volume
  { code: "QUESTIONS_100", name: "Question Century", description: "Answer 100 CBT questions.", category: "PRACTICE", metric: "questionsAnswered", goal: 100, tier: 1 },
  { code: "QUESTIONS_500", name: "Question Machine", description: "Answer 500 CBT questions.", category: "PRACTICE", metric: "questionsAnswered", goal: 500, tier: 2 },
  { code: "QUESTIONS_1000", name: "Thousand Club", description: "Answer 1,000 CBT questions.", category: "PRACTICE", metric: "questionsAnswered", goal: 1000, tier: 3 },
  // Accuracy
  { code: "PERFECT_FIRST", name: "Perfect Paper", description: "Score 100% in a session of at least 10 questions.", category: "ACCURACY", metric: "perfectSessions", goal: 1, tier: 3 },
  { code: "A1_FIRST", name: "A1 Achiever", description: "Earn an A1 grade (75%+) in a session.", category: "ACCURACY", metric: "a1Sessions", goal: 1, tier: 1 },
  { code: "A1_TEN", name: "A1 Machine", description: "Earn A1 in 10 different sessions.", category: "ACCURACY", metric: "a1Sessions", goal: 10, tier: 2 },
  // Streaks
  { code: "STREAK_3", name: "Warming Up", description: "Study 3 days in a row.", category: "STREAK", metric: "streakDays", goal: 3, tier: 1 },
  { code: "STREAK_7", name: "Week Warrior", description: "Study 7 days in a row.", category: "STREAK", metric: "streakDays", goal: 7, tier: 2 },
  { code: "STREAK_14", name: "Fortnight Focus", description: "Study 14 days in a row.", category: "STREAK", metric: "streakDays", goal: 14, tier: 2 },
  { code: "STREAK_30", name: "Iron Discipline", description: "Study 30 days in a row.", category: "STREAK", metric: "streakDays", goal: 30, tier: 3 },
  // Breadth
  { code: "SUBJECTS_3", name: "Explorer", description: "Practise 3 different subjects.", category: "BREADTH", metric: "subjectsPracticed", goal: 3, tier: 1 },
  { code: "SUBJECTS_6", name: "All-Rounder", description: "Practise 6 different subjects.", category: "BREADTH", metric: "subjectsPracticed", goal: 6, tier: 2 },
  { code: "SUBJECTS_12", name: "Master of Twelve", description: "Practise all 12 subjects.", category: "BREADTH", metric: "subjectsPracticed", goal: 12, tier: 3 },
  // Learning
  { code: "LESSON_1", name: "Lesson One", description: "Complete your first lesson.", category: "LEARNING", metric: "lessonsCompleted", goal: 1, tier: 1 },
  { code: "LESSON_10", name: "Class Regular", description: "Complete 10 lessons.", category: "LEARNING", metric: "lessonsCompleted", goal: 10, tier: 2 },
  { code: "CERT_1", name: "Certified", description: "Earn your first course certificate.", category: "LEARNING", metric: "certificates", goal: 1, tier: 3 },
  // Mastery
  { code: "MISTAKES_10", name: "Mistake Master", description: "Clear 10 mistakes from your mistake bank.", category: "MASTERY", metric: "mistakesResolved", goal: 10, tier: 2 },
];

export const BADGES_BY_CODE: Record<string, BadgeDef> = Object.fromEntries(
  BADGE_CATALOG.map((b) => [b.code, b]),
);

export const CATEGORY_LABELS: Record<BadgeCategory, string> = {
  PRACTICE: "Practice",
  ACCURACY: "Accuracy",
  STREAK: "Streaks",
  BREADTH: "Breadth",
  LEARNING: "Learning",
  MASTERY: "Mastery",
};

export const CATEGORY_STYLES: Record<BadgeCategory, string> = {
  PRACTICE: "bg-blue-brand/10 text-blue-brand",
  ACCURACY: "bg-teal-brand/10 text-teal-brand",
  STREAK: "bg-gold/15 text-amber-600",
  BREADTH: "bg-purple-100 text-purple-700",
  LEARNING: "bg-navy/10 text-navy",
  MASTERY: "bg-red-100 text-red-600",
};

export function tierLabel(tier: number): string {
  return tier === 3 ? "Legendary" : tier === 2 ? "Gold" : "Bronze";
}
