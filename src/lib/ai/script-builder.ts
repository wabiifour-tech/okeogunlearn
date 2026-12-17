import "server-only";
import type { BoardStep, CheckSpec, DiagramSpec, Scene, TeachingScript } from "./types";
import { speakable } from "./latex";

/**
 * Deterministic teaching-script builder.
 *
 * Converts an instructor-authored lesson (title, summary, notes — the VERIFIED
 * source of truth) into a structured scene timeline for the AI Classroom:
 * narration, progressive whiteboard writing, keyword captions, diagrams and
 * summary. No external AI is involved here: the output is reproducible and
 * exactly traceable to the instructor's notes, so nothing unvalidated is
 * ever published.
 */

const STOPWORDS = new Set(
  `a an and are as at be by for from has have how if in into is it its of on or that the their them then there these this to was were what when which with you your we our they he she not can will must do does did done than then thus so such also very much many most more some any each other between because while during about above below over under again further once here there where why both all but its it's`.split(/\s+/),
);

const TIP_STARTERS = ["exam tip", "common trap", "strategy", "method for", "practise", "watch", "beware", "note:", "important:", "remember"];
const EXAMPLE_STARTERS = ["worked example", "worked examples", "example:", "for example"];

function words(text: string): string[] {
  return text.replace(/\$/g, " ").replace(/[^a-zA-Z0-9\s'-]/g, " ").split(/\s+/).filter(Boolean);
}

function extractKeywords(text: string, limit = 5): string[] {
  const counts = new Map<string, number>();
  for (const w of words(text)) {
    const k = w.toLowerCase();
    if (k.length < 4 || STOPWORDS.has(k)) continue;
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || b[0].length - a[0].length)
    .slice(0, limit)
    .map(([w]) => w);
}

function estimateSeconds(text: string, wpm = 150): number {
  const n = words(text).length;
  return Math.max(4, Math.round((n / wpm) * 60) + 1);
}

/** Try to parse a simple y = ax^2+bx+c or y = ax+b equation for a graph diagram. */
function parseGraph(text: string): DiagramSpec | null {
  const m = text.match(/y\s*=\s*(-?\d*)\s*x\^?2?\s*([+-]\s*\d+)?\s*x?\s*([+-]\s*\d+)?/i);
  if (!m) return null;
  const aRaw = m[1]?.replace(/\s/g, "") ?? "";
  const bRaw = m[2]?.replace(/\s/g, "") ?? "";
  const cRaw = m[3]?.replace(/\s/g, "") ?? "";
  const num = (s: string, dflt: number) => (s === "" || s === "+" ? dflt : s === "-" ? -dflt : Number(s));
  const isQuadratic = /x\^2|x²/i.test(text);
  if (isQuadratic) {
    const a = num(aRaw, 1);
    const b = bRaw ? num(bRaw, 1) : 0;
    const c = cRaw ? num(cRaw, 0) : 0;
    if (Number.isNaN(a) || Number.isNaN(b) || Number.isNaN(c)) return null;
    return { type: "graph", fn: "quadratic", a, b, c, label: `y = ${a}x² ${b >= 0 ? "+" : "−"} ${Math.abs(b)}x ${c >= 0 ? "+" : "−"} ${Math.abs(c)}` };
  }
  const a = num(aRaw, 1);
  const b = cRaw ? num(cRaw, 0) : bRaw ? num(bRaw, 0) : 0;
  if (Number.isNaN(a) || Number.isNaN(b)) return null;
  if (a === 0 && b === 0) return null;
  return { type: "graph", fn: "linear", a, b, label: `y = ${a}x ${b >= 0 ? "+" : "−"} ${Math.abs(b)}` };
}

function detectDiagram(text: string): DiagramSpec | null {
  const lower = text.toLowerCase();
  if (/\bgraph\b|plot|sketch the graph|parabola|straight line graph/i.test(text)) {
    const g = parseGraph(text);
    if (g) return g;
  }
  if (lower.includes("number line")) {
    const nums = [...text.matchAll(/(-?\d+(?:\.\d+)?)/g)].map((m) => Number(m[1]));
    if (nums.length >= 2) {
      const sorted = nums.slice(0, 6).sort((a, b) => a - b);
      const from = Math.floor(sorted[0]) - 1;
      const to = Math.ceil(sorted[sorted.length - 1]) + 1;
      return { type: "numberline", from, to, marks: sorted, label: "Number line" };
    }
  }
  if (lower.includes("triangle") && lower.includes("hypotenuse")) {
    return { type: "triangle", sides: [3, 4, 5], angleLabel: "θ", label: "Right-angled triangle (3-4-5)" };
  }
  if (/\bsector\b/i.test(text) && /angle|θ|degrees|°/i.test(text)) {
    const deg = text.match(/(\d+)\s*°/);
    return { type: "circle", angleDegrees: deg ? Number(deg[1]) : 90, radius: 7, label: "Circle with sector" };
  }
  return null;
}

function sentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+(?=[A-Z'(]|$)/)
    .map((s) => s.trim())
    .filter((s) => s.length > 1);
}

function stepsFromSentences(list: string[]): BoardStep[] {
  const steps: BoardStep[] = [];
  for (const s of list) {
    const hasMath = (s.match(/\$/g) ?? []).length >= 2;
    if (hasMath) {
      // Split each equation chunk into its own progressive step when the sentence has several
      const chunks = s.split(/(?<=\$\$^\$)|(?=\$)/).filter((c) => c.trim().length > 0);
      const pieces = chunks.length > 1 && (s.match(/\$/g) ?? []).length >= 4 ? chunks : [s];
      for (const piece of pieces) {
        const trimmed = piece.trim();
        if (!trimmed || trimmed === "$") continue;
        steps.push({ display: trimmed, speak: speakable(trimmed) });
      }
    } else {
      steps.push({ display: s, speak: s });
    }
  }
  return steps.length ? steps : [{ display: list[0] ?? "", speak: speakable(list[0] ?? "") }];
}

let sceneCounter = 0;
function sid(): string {
  sceneCounter += 1;
  return `s${Date.now().toString(36)}${sceneCounter}`;
}

export type ScriptLessonInput = {
  title: string;
  summary: string | null;
  notes: string | null;
  subject: "mathematics" | "english" | "general";
  checks?: CheckSpec[];
};

export function buildTeachingScript(input: ScriptLessonInput): TeachingScript {
  const scenes: Scene[] = [];
  const notes = input.notes?.trim() || "";
  const paragraphs = notes.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  const wpm = 150;

  // Intro
  scenes.push({
    id: sid(),
    kind: "title",
    caption: input.title,
    keywords: extractKeywords(`${input.title} ${input.summary ?? ""}`, 4),
    narration: `Welcome to this Oke Ogun AI Classroom lesson: ${input.title}. ${input.summary ? input.summary : "Let us begin."}`,
    seconds: estimateSeconds(`Welcome to this Oke Ogun AI Classroom lesson: ${input.title}. ${input.summary ?? ""}`, wpm),
  });

  let exampleCount = 0;
  let tipCount = 0;

  for (const para of paragraphs) {
    const lower = para.toLowerCase();
    const isFirstSentence = sentences(para)[0] ?? "";
    const lowerFirst = isFirstSentence.toLowerCase();

    // Worked example → example scene with progressive steps
    if (EXAMPLE_STARTERS.some((e) => lowerFirst.startsWith(e) || lower.startsWith(e))) {
      exampleCount += 1;
      const sents = sentences(para);
      scenes.push({
        id: sid(),
        kind: "example",
        caption: `Worked example ${exampleCount}`,
        keywords: extractKeywords(para, 5),
        narration: speakable(para),
        steps: stepsFromSentences(sents),
        seconds: Math.max(8, estimateSeconds(para, wpm)),
      });
      continue;
    }

    // Tip / trap / strategy → tip callout
    if (TIP_STARTERS.some((t) => lowerFirst.startsWith(t) || lower.startsWith(t))) {
      tipCount += 1;
      scenes.push({
        id: sid(),
        kind: "tip",
        caption: tipCount === 1 ? "Exam tip" : `Key point ${tipCount}`,
        keywords: extractKeywords(para, 4),
        narration: speakable(para),
        steps: [{ display: para, speak: speakable(para) }],
        seconds: estimateSeconds(para, wpm),
      });
      continue;
    }

    // Equation-heavy paragraph → whiteboard writing scene
    const mathCount = (para.match(/\$/g) ?? []).length;
    if (mathCount >= 4) {
      const diagram = detectDiagram(para);
      scenes.push({
        id: sid(),
        kind: "board",
        caption: isFirstSentence.replace(/\$[^$]+\$/g, "").trim().slice(0, 90) || "On the board",
        keywords: extractKeywords(para, 5),
        narration: speakable(para),
        steps: stepsFromSentences(sentences(para)),
        seconds: Math.max(10, estimateSeconds(para, wpm * 0.85)),
        diagram: diagram ?? undefined,
      });
      continue;
    }

    // Diagram opportunity without heavy math
    const diagram = detectDiagram(para);
    if (diagram) {
      scenes.push({
        id: sid(),
        kind: "diagram",
        caption: diagram.label ?? "Illustration",
        keywords: extractKeywords(para, 4),
        narration: speakable(para),
        diagram,
        seconds: Math.max(8, estimateSeconds(para, wpm)),
      });
      continue;
    }

    // Regular concept scene — keep the ORIGINAL paragraph as the display step
    // (with $…$ intact) so the whiteboard renders the real maths, while the
    // narration uses the speakable version.
    scenes.push({
      id: sid(),
      kind: "concept",
      caption: isFirstSentence.replace(/\$[^$]+\$/g, "").trim().slice(0, 90) || para.slice(0, 80),
      keywords: extractKeywords(para, 5),
      narration: speakable(para),
      steps: [{ display: para, speak: speakable(para) }],
      seconds: estimateSeconds(para, wpm),
    });
  }

  // Interactive checks (instructor-authored or seed-authored — part of the stored script)
  (input.checks ?? []).forEach((check, i) => {
    scenes.push({
      id: sid(),
      kind: "check",
      caption: `Quick check ${i + 1}`,
      keywords: [],
      narration: speakable(check.question),
      check,
      seconds: 12,
    });
  });

  // Summary
  const lastConcept = [...scenes].reverse().find((s) => s.kind === "concept" || s.kind === "board");
  scenes.push({
    id: sid(),
    kind: "summary",
    caption: "Lesson recap",
    keywords: extractKeywords(notes, 5),
    narration: `That completes ${input.title}. Review the lesson notes and the revision sheet, and use the AI tutor if anything is unclear. Keep going — you are preparing better every day.`,
    seconds: 8,
  });
  void lastConcept;

  return { version: 1, lessonTitle: input.title, subject: input.subject, scenes, wpm };
}

/** Parse a stored script safely. */
export function parseScript(json: string | null | undefined): TeachingScript | null {
  if (!json) return null;
  try {
    const parsed = JSON.parse(json) as TeachingScript;
    if (!parsed || !Array.isArray(parsed.scenes) || parsed.scenes.length === 0) return null;
    return parsed;
  } catch {
    return null;
  }
}
