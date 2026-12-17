/* Component test: script builder + latex→speech + local tutor (no server needed) */
process.env.AUTH_SECRET = "test-secret-for-component-tests-only-16ch";
import { buildTeachingScript, parseScript } from "../src/lib/ai/script-builder";
import { speakable, latexToSpeech } from "../src/lib/ai/latex";

const mathNotes = `The laws of indices let you simplify expressions with powers quickly and correctly.

The six laws you must know: $a^m \\times a^n = a^{m+n}$; $a^m \\div a^n = a^{m-n}$; $(a^m)^n = a^{mn}$; $a^0 = 1$ (for $a \\neq 0$); $a^{-n} = \\frac{1}{a^n}$; and $a^{\\frac{1}{n}} = \\sqrt[n]{a}$.

Worked example: simplify $\\frac{3^5 \\times 3^{-2}}{3^2}$. Add the indices on top: $5 + (-2) = 3$, so the expression is $\\frac{3^3}{3^2} = 3^{3-2} = 3$. Notice that every step uses exactly one law — exam solutions are usually two or three short steps like this.

Common trap: multiplying indices when the bases are being multiplied but the powers differ, e.g. $2^3 \\times 3^2$ cannot be merged — only the same base allows index addition. Always check the base first.

For graphs, a linear equation such as $y = 2x + 1$ plots as a straight line.`;

const englishNotes = `Read the questions first, then the passage. Knowing what is asked turns your first reading into a targeted search instead of a memory test.

On the first pass, identify three things: the topic of each paragraph (usually its first or second sentence), the writer's overall purpose, and the tone. The main idea of a paragraph is normally stated in the topic sentence; supporting sentences give examples, reasons or evidence.

Exam tip: match answer length to marks. A 2-mark question needs a sentence; a 5-mark question needs a developed answer with a reason and an example drawn from the passage.`;

const math = buildTeachingScript({
  title: "Indices — laws and applications",
  summary: "The laws of indices and how exam questions apply them.",
  notes: mathNotes,
  subject: "mathematics",
  checks: [
    { question: "What is $2^3 \\times 2^4$?", options: ["$2^7$", "$2^{12}$", "$4^7$", "$8^4$"], correctIndex: 0, explanation: "Same base → add indices." },
  ],
});

const english = buildTeachingScript({
  title: "Approaching a comprehension passage",
  summary: "A step-by-step method for reading and answering.",
  notes: englishNotes,
  subject: "english",
});

console.log("— math script —");
console.log("scenes:", math.scenes.map((s) => s.kind).join(", "));
console.log("total seconds:", math.scenes.reduce((a, s) => a + s.seconds, 0));
console.log("speakable fraction:", speakable("$\\frac{3^3}{3^2} = 3^{3-2}$"));
console.log("— english script —");
console.log("scenes:", english.scenes.map((s) => s.kind).join(", "));
console.log("keywords[1]:", english.scenes[1]?.keywords.join(", "));

// Roundtrip: parse(parse(JSON.stringify)) must equal
const rt = parseScript(JSON.stringify(math));
console.log("roundtrip scenes:", rt?.scenes.length === math.scenes.length ? "OK" : "FAIL");

// Local tutor test (pure function — no server imports)
const { localTutor } = await import("../src/lib/ai/providers");
const answer = localTutor(
  { lessonTitle: "Indices", subjectName: "Mathematics", notes: mathNotes, summary: null, tutorNotes: null, keywords: ["indices"] },
  "How do I simplify 3^5 times 3^-2 over 3^2?",
  [{ label: "Memory Box — Mathematics", text: "BODMAS: evaluate brackets first." }],
  [],
);
console.log("— local tutor —");
console.log(answer.provider, "| sources:", answer.sources.join(","));
console.log(answer.content.slice(0, 160) + "…");
const miss = localTutor({ lessonTitle: "Indices", subjectName: "Mathematics", notes: mathNotes, summary: null, tutorNotes: null, keywords: ["indices"] }, "What is the capital of France?", [], []);
console.log("miss handled:", miss.content.includes("could not find") ? "OK" : "FAIL");
