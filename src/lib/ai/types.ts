/**
 * AI Classroom — structured teaching script types.
 * A script is the pre-generated, stored teaching timeline for one lesson.
 * It is derived deterministically from the instructor's VERIFIED notes
 * (source of truth) and is only shown to students once the instructor
 * enables the AI Classroom for that lesson.
 */

export type SceneKind =
  | "title"
  | "concept"
  | "board" // progressive equation / text writing on the whiteboard
  | "example" // worked example with step-by-step display
  | "tip" // exam tip / common trap callout
  | "diagram" // SVG illustration (graph, number line, geometry…)
  | "check" // interactive comprehension check
  | "summary";

export type BoardStep = {
  /** Display text; may contain $...$ latex — rendered with KaTeX and revealed progressively */
  display: string;
  /** Speakable plain text for narration (latex already converted) */
  speak: string;
};

export type DiagramSpec =
  | { type: "graph"; fn: "linear" | "quadratic"; a: number; b: number; c?: number; label?: string }
  | { type: "numberline"; from: number; to: number; marks: number[]; label?: string }
  | { type: "triangle"; sides?: [number, number, number]; angleLabel?: string; label?: string }
  | { type: "circle"; radius?: number; angleDegrees?: number; label?: string };

export type CheckSpec = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type Scene = {
  id: string;
  kind: SceneKind;
  /** Bold caption shown (and spoken) for this scene */
  caption: string;
  /** Terms emphasised in the caption/highlight bar */
  keywords: string[];
  /** Speakable narration for the scene (latex converted to words) */
  narration: string;
  /** For board scenes: progressive steps written onto the whiteboard */
  steps?: BoardStep[];
  /** For diagram scenes */
  diagram?: DiagramSpec;
  /** For check scenes */
  check?: CheckSpec;
  /** Approximate reading duration in seconds (speed-adjustable at playback) */
  seconds: number;
};

export type TeachingScript = {
  version: 1;
  lessonTitle: string;
  subject: "mathematics" | "english" | "general";
  scenes: Scene[];
  /** Words/minute used to estimate scene durations */
  wpm: number;
};

export type TutorContext = {
  lessonTitle: string;
  subjectName: string;
  notes: string;
  summary: string | null;
  tutorNotes: string | null;
  keywords: string[];
};
