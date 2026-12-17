// ═══════════════════════════════════════════════════════════════════
// OKE OGUN LEARN — Question Bank Engine
// Shared helpers for building the WAEC/NECO-standard CBT question bank.
// Deterministic: every generator is seeded, so rebuilds are identical.
//
// A "question" object shape (subject files return arrays of these):
//   { topic, text, options: [4 strings], correctIndex, explanation, difficulty }
// ═══════════════════════════════════════════════════════════════════

const BANNED = [
  "all of the above", "none of the above", "all the above", "none of these",
  "a and b", "b and c", "a and c", "b and d", "a, b", "both a", "both b",
  "option a", "option b", "option c", "option d", "as above", "all of these",
];

// ── Deterministic RNG ────────────────────────────────────────────────
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function shuffle(rng, arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

export function sampleN(rng, arr, n) {
  return shuffle(rng, arr).slice(0, n);
}

// Pretty number: integers plain (with thousands separators), decimals trimmed.
export function nfmt(n) {
  if (typeof n !== "number" || !isFinite(n)) return String(n);
  if (Number.isInteger(n)) {
    return Math.abs(n) >= 10000 ? n.toLocaleString("en-US") : String(n);
  }
  const rounded = Math.round(n * 1000) / 1000;
  return String(rounded);
}

// ── Core question builder ────────────────────────────────────────────
// correct/distractors may be numbers (formatted with nfmt).
// Options are shuffled here, so authors never manage option order.
export function mkQ({ topic, text, correct, distractors, explanation, difficulty = "MEDIUM" }) {
  const t = (s) => (typeof s === "number" ? nfmt(s) : String(s).trim());
  const txt = t(text);
  if (!txt) throw new Error(`[${topic}] empty question text`);
  const opts = [t(correct), ...distractors.map(t)];
  if (opts.length !== 4) throw new Error(`[${topic}] need 3 distractors: "${txt.slice(0, 60)}"`);
  const lower = opts.map((o) => o.toLowerCase());
  for (const o of lower) {
    for (const b of BANNED) {
      if (o.includes(b)) throw new Error(`[${topic}] banned option "${o}" in "${txt.slice(0, 60)}"`);
    }
    if (o.length === 0) throw new Error(`[${topic}] empty option in "${txt.slice(0, 60)}"`);
  }
  if (new Set(lower).size !== 4) throw new Error(`[${topic}] duplicate options in "${txt.slice(0, 60)}": ${JSON.stringify(opts)}`);
  if (!explanation || !String(explanation).trim()) throw new Error(`[${topic}] missing explanation in "${txt.slice(0, 60)}"`);
  if (!["EASY", "MEDIUM", "HARD"].includes(difficulty)) throw new Error(`[${topic}] bad difficulty`);
  const order = shuffle(mulberry32(hashSeed(txt)), [0, 1, 2, 3]);
  return {
    topic,
    text: txt,
    options: order.map((i) => opts[i]),
    correctIndex: order.indexOf(0),
    explanation: String(explanation).trim(),
    difficulty,
  };
}

// ── Numeric question helper ──────────────────────────────────────────
// wrongs: candidate wrong answers (numbers or strings). Invalid/colliding
// candidates are dropped; if fewer than 3 remain, deterministic near-misses
// of the correct value are generated so the question always completes.
export function numQ({ rng, topic, text, correct, wrongs = [], explanation, difficulty = "MEDIUM" }) {
  const cKey = typeof correct === "number" ? nfmt(correct) : String(correct).trim();
  const seen = new Set([cKey.toLowerCase()]);
  const good = [];
  for (const w of wrongs) {
    const s = typeof w === "number" ? nfmt(w) : String(w).trim();
    if (!s || seen.has(s.toLowerCase())) continue;
    seen.add(s.toLowerCase());
    good.push(s);
    if (good.length === 3) break;
  }
  let pad = 1;
  const base = typeof correct === "number" ? correct : parseFloat(String(correct).replace(/,/g, ""));
  while (good.length < 3 && isFinite(base)) {
    const delta = Math.max(Math.abs(base) * 0.05, pad) * (pad % 2 === 1 ? 1 : -1) * (1 + Math.floor(rng() * 3) * 0.1);
    const cand = nfmt(base + delta);
    if (!seen.has(cand.toLowerCase())) { seen.add(cand.toLowerCase()); good.push(cand); }
    pad++;
    if (pad > 40) break;
  }
  if (good.length < 3) throw new Error(`[${topic}] cannot build distractors for "${text}"`);
  return mkQ({ topic, text, correct, distractors: good, explanation, difficulty });
}

// ── Term/definition pair generator ───────────────────────────────────
// pairs: [[term, definition], ...] — definition is a short noun phrase
// WITHOUT a trailing period. pool: all pairs of the subject (fallback
// distractor source when a topic has few pairs).
// Returns 1 or 2 questions per pair (both=true).
export function pairQuestions({ rng, topic, pairs, pool, both = true, difficulty = "MEDIUM" }) {
  const defs = pairs.map((p) => p[1]);
  const terms = pairs.map((p) => p[0]);
  const allDefs = (pool ?? pairs).map((p) => p[1]);
  const allTerms = (pool ?? pairs).map((p) => p[0]);
  const out = [];
  const T1 = [
    (t) => `Which of the following best describes ${t}?`,
    (t) => `Which of the following correctly defines ${t}?`,
    (t) => `${t} can best be described as`,
  ];
  const T2 = [
    (d) => `Which term does this describe: ${d}?`,
    (d) => `The term best defined as "${d}" is`,
    (d) => `Which of the following is described here: ${d}?`,
  ];
  pairs.forEach(([term, def]) => {
    // direction 1: term → definition (distractors = other definitions)
    const d1 = sampleN(rng, allDefs.filter((d) => d !== def), 3);
    if (d1.length === 3) {
      out.push(mkQ({
        topic,
        text: pick(rng, T1)(term),
        correct: cap(def),
        distractors: d1.map(cap),
        explanation: `${term} — ${def}.`,
        difficulty,
      }));
    }
    // direction 2: definition → term (distractors = other terms)
    if (both) {
      const t2 = sampleN(rng, allTerms.filter((x) => x !== term), 3);
      if (t2.length === 3) {
        out.push(mkQ({
          topic,
          text: pick(rng, T2)(def),
          correct: term,
          distractors: t2,
          explanation: `${term} — ${def}.`,
          difficulty,
        }));
      }
    }
  });
  return out;
}

function cap(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

// ── Validation (used by check.mjs and build.mjs) ─────────────────────
export function validateSubject(slug, questions) {
  const errors = [];
  const seen = new Set();
  const topics = new Map();
  questions.forEach((q, i) => {
    if (!q.topic || !q.topic.trim()) errors.push(`#${i} empty topic`);
    if (!q.text || !q.text.trim()) errors.push(`#${i} empty text`);
    if (!Array.isArray(q.options) || q.options.length !== 4) errors.push(`#${i} options != 4`);
    if (q.correctIndex == null || q.correctIndex < 0 || q.correctIndex > 3) errors.push(`#${i} bad correctIndex`);
    else if (new Set(q.options.map((o) => String(o).toLowerCase())).size !== 4) errors.push(`#${i} duplicate options: ${q.text.slice(0, 50)}`);
    for (const b of BANNED) {
      if (q.options.some((o) => String(o).toLowerCase().includes(b))) {
        errors.push(`#${i} banned option in: ${q.text.slice(0, 50)}`);
        break;
      }
    }
    if (!q.explanation || !String(q.explanation).trim()) errors.push(`#${i} missing explanation: ${q.text.slice(0, 50)}`);
    if (!["EASY", "MEDIUM", "HARD"].includes(q.difficulty)) errors.push(`#${i} bad difficulty: ${q.text.slice(0, 50)}`);
    const key = q.text.toLowerCase().replace(/\s+/g, " ").trim();
    if (seen.has(key)) errors.push(`#${i} duplicate text: ${q.text.slice(0, 60)}`);
    seen.add(key);
    topics.set(q.topic, (topics.get(q.topic) ?? 0) + 1);
  });
  return { slug, count: questions.length, errors, topics };
}
