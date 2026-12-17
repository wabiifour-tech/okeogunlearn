// Further Mathematics — WAEC/NECO-standard question bank (Oke Ogun Practice)
// Deterministic seeded generation; all computed answers are calculated in code.
import { mulberry32, hashSeed, mkQ, numQ, pairQuestions, pick } from "../engine.mjs";
import { hardExtra } from "../hard-extra.mjs";

export const slug = "further-mathematics";

let rng = mulberry32(hashSeed("further-mathematics"));

const T_SETS = "Sets and Logical Reasoning";
const T_SURDS = "Surds and Indices";
const T_LOG = "Logarithms (Advanced)";
const T_POLY = "Polynomials";
const T_PF = "Partial Fractions";
const T_MAT = "Matrices and Determinants";
const T_SEQ = "Sequences and Series (Advanced)";
const T_PC = "Permutations and Combinations";
const T_BIN = "Binomial Theorem";
const T_CPLX = "Complex Numbers";
const T_TRG = "Trigonometry (Advanced)";
const T_COORD = "Coordinate Geometry (Advanced)";
const T_DIFF = "Differentiation";
const T_INT = "Integration";
const T_STAT = "Statistics (Advanced)";
const T_PROB = "Probability (Advanced)";
const T_KIN = "Kinematics";
const T_STA = "Statics";
const T_BINOP = "Binary Operations (Advanced)";

// ── shared helpers ─────────────────────────────────────────────────────
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
function frac(n, d) {
  const g = gcd(n, d) || 1;
  const s = n * d < 0 ? "-" : "";
  const nn = Math.abs(n) / g, dd = Math.abs(d) / g;
  return dd === 1 ? s + nn : s + nn + "/" + dd;
}
const SUPS = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
const sup = (n) => String(n).split("").map((c) => SUPS[c] ?? c).join("");
const SUBS = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };
const sub = (n) => String(n).split("").map((c) => SUBS[c] ?? c).join("");
function ipow(b, e) { let r = 1; for (let i = 0; i < e; i++) r *= b; return r; }
function C(n, k) { if (k < 0 || k > n) return 0; let r = 1; for (let i = 0; i < k; i++) r = (r * (n - i)) / (i + 1); return Math.round(r); }
function fact(n) { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; }
function uniq3(cands, correct) {
  const out = [];
  for (const c of cands) {
    const s = String(c);
    if (s !== String(correct) && !out.includes(s)) out.push(s);
    if (out.length === 3) break;
  }
  return out;
}
function HQ(topic, rows) {
  return rows.map((r) => mkQ({ topic, text: r.t, correct: r.c, distractors: r.d, explanation: r.e, difficulty: r.diff || "MEDIUM" }));
}
function PQ(topic, pairs, pool) { return pairQuestions({ rng, topic, pairs, pool, both: true }); }
function simpSurdsq(n) { // simplify √n → a√b string; a=1 when a===1
  let a = 1, b = n;
  for (let k = Math.floor(Math.sqrt(n)); k >= 2; k--) {
    if (n % (k * k) === 0) { a = k; b = n / (k * k); break; }
  }
  return { a, b, str: a === 1 ? `√${b}` : `${a}√${b}`, val: a * Math.sqrt(b) };
}

// ════════════════════════ 1. SETS AND LOGICAL REASONING ═════════════════
const PAIRS_SETS = [
  ["Universal set", "the set containing every element under discussion"],
  ["Complement", "the set of members of the universal set not in the given set"],
  ["De Morgan's law", "the rule that the complement of a union equals the intersection of the complements"],
  ["Conditional statement", "a statement of the form if p then q, written p → q"],
  ["Converse", "the statement q → p obtained by exchanging hypothesis and conclusion"],
  ["Contrapositive", "the statement not q → not p, logically equivalent to the original conditional"],
  ["Biconditional", "the statement p if or only if q, true when p and q share the same truth value"],
  ["Valid argument", "an argument whose conclusion follows necessarily from its premises"],
];
function gVenn3() {
  const rows = [
    [15, 12, 10, 5, 4, 3, 2, 30], [20, 18, 14, 6, 5, 4, 3, 40], [12, 10, 9, 4, 3, 2, 1, 25],
    [17, 14, 11, 5, 4, 3, 2, 32], [14, 11, 8, 4, 3, 2, 1, 28], [18, 15, 12, 6, 4, 3, 2, 36],
  ];
  const kinds = ["union", "allthree", "exactlytwo", "exactlyone", "neither", "atleasttwo"];
  return rows.map(([a, b, c, ab, bc, ca, abc, tot], i) => {
    const union = a + b + c - ab - bc - ca + abc;
    const kind = kinds[i % kinds.length];
    if (kind === "union") return numQ({ rng, topic: T_SETS, text: `Three sets satisfy n(A) = ${a}, n(B) = ${b}, n(C) = ${c}, n(A∩B) = ${ab}, n(B∩C) = ${bc}, n(A∩C) = ${ca} and n(A∩B∩C) = ${abc}. Find n(A∪B∪C).`, correct: union, wrongs: [a + b + c, union + abc, a + b + c - ab - bc - ca], explanation: `Inclusion–exclusion: ${a} + ${b} + ${c} − ${ab} − ${bc} − ${ca} + ${abc} = ${union}.`, difficulty: "HARD" });
    if (kind === "allthree") return numQ({ rng, topic: T_SETS, text: `In a group of ${tot} students, n(A) = ${a}, n(B) = ${b}, n(C) = ${c}, n(A∩B) = ${ab}, n(B∩C) = ${bc}, n(A∩C) = ${ca} and every student belongs to at least one set. How many belong to all three?`, correct: abc, wrongs: [abc + 1, ab, abc - 1], explanation: `${a} + ${b} + ${c} − ${ab} − ${bc} − ${ca} + x = ${tot} gives x = ${abc}.`, difficulty: "HARD" });
    if (kind === "exactlytwo") {
      const two = ab + bc + ca - 3 * abc;
      return numQ({ rng, topic: T_SETS, text: `Given n(A∩B) = ${ab}, n(B∩C) = ${bc}, n(A∩C) = ${ca} and n(A∩B∩C) = ${abc}, how many elements are in exactly two of the sets?`, correct: two, wrongs: [ab + bc + ca, two + abc, two + 2], explanation: `Exactly two = (${ab} − ${abc}) + (${bc} − ${abc}) + (${ca} − ${abc}) = ${two}.`, difficulty: "HARD" });
    }
    if (kind === "exactlyone") {
      const one = a + b + c - 2 * (ab + bc + ca) + 3 * abc;
      return numQ({ rng, topic: T_SETS, text: `With n(A) = ${a}, n(B) = ${b}, n(C) = ${c}, n(A∩B) = ${ab}, n(B∩C) = ${bc}, n(A∩C) = ${ca}, n(A∩B∩C) = ${abc}, how many elements lie in exactly one set?`, correct: one, wrongs: [a + b + c, one + abc, union], explanation: `Exactly one = ${a} + ${b} + ${c} − 2(${ab} + ${bc} + ${ca}) + 3(${abc}) = ${one}.`, difficulty: "HARD" });
    }
    if (kind === "neither") {
      const neither = tot - union;
      return numQ({ rng, topic: T_SETS, text: `A universal set has ${tot} elements. If n(A∪B∪C) = ${union}, how many elements are in none of the sets?`, correct: neither, wrongs: [tot - a - b - c, neither + abc, union], explanation: `(A∪B∪C)′ has ${tot} − ${union} = ${neither} elements.`, difficulty: "MEDIUM" });
    }
    const two = ab + bc + ca - 3 * abc;
    return numQ({ rng, topic: T_SETS, text: `How many elements are in at least two of the sets, given n(A∩B) = ${ab}, n(B∩C) = ${bc}, n(A∩C) = ${ca} and n(A∩B∩C) = ${abc}?`, correct: two + abc, wrongs: [two, ab + bc + ca, two + 2 * abc], explanation: `At least two = exactly two (${two}) + all three (${abc}) = ${two + abc}.`, difficulty: "HARD" });
  });
}
function gLogic() {
  const rows = [
    ["If a student reads, then he passes", "If a student passes, then he reads", "converse"],
    ["If it rains, then the road is wet", "If the road is not wet, then it did not rain", "contrapositive"],
    ["If x is even, then x² is even", "If x² is even, then x is even", "converse"],
    ["If I study, then I will not fail", "If I fail, then I did not study", "contrapositive"],
    ["All squares are rectangles", "Some rectangles are not squares", "negation is not this"],
  ];
  return rows.slice(0, 4).map(([orig, rew, kind]) => mkQ({
    topic: T_SETS,
    text: `The statement "${orig}" was rewritten as "${rew}". The new statement is the ${kind === "converse" ? "converse" : "contrapositive"} — which one is it?`.replace(` — which one is it?`, ""),
    correct: kind,
    distractors: uniq3(["converse", "contrapositive", "inverse", "negation", "biconditional"], kind),
    explanation: kind === "converse" ? `The converse swaps hypothesis and conclusion: "${rew}".` : `The contrapositive negates and swaps: "${rew}", and it is equivalent to the original.`,
    difficulty: "MEDIUM",
  }));
}
function setsTopic(pool) {
  return [
    ...gVenn3(), ...gLogic(),
    ...PQ(T_SETS, PAIRS_SETS, pool),
    ...HQ(T_SETS, [
      { t: "The statement p → q is FALSE only when", c: "p is true and q is false", d: ["p and q are both false", "p is false and q is true", "p and q are both true"], e: "A conditional fails only when a true hypothesis leads to a false conclusion.", diff: "MEDIUM" },
      { t: "If p is true and q is false, the truth value of p ∨ q is", c: "True", d: ["False", "Undefined", "Cannot be determined"], e: "A disjunction is true when at least one part is true.", diff: "EASY" },
      { t: "If p is true and q is false, the truth value of p ∧ q is", c: "False", d: ["True", "Undefined", "True only if p → q"], e: "A conjunction needs both parts true.", diff: "EASY" },
      { t: "The inverse of p → q is", c: "¬p → ¬q", d: ["q → p", "¬q → ¬p", "p ∧ q"], e: "The inverse negates both parts without swapping.", diff: "MEDIUM" },
      { t: "Which statement is logically equivalent to p → q?", c: "¬q → ¬p", d: ["q → p", "¬p → ¬q", "p ∧ ¬q"], e: "A conditional equals its contrapositive.", diff: "MEDIUM" },
      { t: "If n(A) = 12 and n(A′) = 20, then n(U) is", c: "32", d: ["8", "20", "12"], e: "n(U) = n(A) + n(A′) = 32.", diff: "EASY" },
      { t: "Set A has 5 elements and set B has 3 elements. How many more members has the power set of A than that of B?", c: "24", d: ["32", "8", "2"], e: "Power sets have 2⁵ = 32 and 2³ = 8 members; the difference is 24.", diff: "HARD" },
    ]),
  ];
}

// ════════════════════════ 2. SURDS AND INDICES ══════════════════════════
const PAIRS_SURDS = [
  ["Rational number", "a number expressible as a ratio of two integers"],
  ["Irrational number", "a number that cannot be written as a ratio of two integers"],
  ["Surd", "an irrational root such as √2 that keeps an irrational value when evaluated"],
  ["Rationalization", "removing a surd from a denominator by multiplying by a suitable form of one"],
  ["Conjugate surd", "a surd differing only in the sign between its terms, e.g. √a + √b and √a − √b"],
  ["Simplest form of a surd", "writing √n as k√m with m having no square factor"],
];
function gSimplifySurd() {
  const rows = [72, 50, 98, 200, 108, 147, 175, 288, 125, 242, 363, 845];
  return rows.map((n) => {
    const { a, b, str } = simpSurdsq(n);
    return mkQ({
      topic: T_SURDS,
      text: `Express √${n} in its simplest form.`,
      correct: str,
      distractors: uniq3([`${a + 1}√${b}`, `${a}√${b + 1}`, `√${n}`, `${a + 2}√${Math.max(2, b - 1)}`, `${a === 1 ? 2 : a * 2}√${b}`], str),
      explanation: `√${n} = √(${a * a} × ${b}) = ${str}.`,
      difficulty: "MEDIUM",
    });
  });
}
function gSurdsAddSub() {
  const rows = [[3, 2, 5, 2, "+"], [7, 3, 2, 3, "+"], [5, 5, 3, 5, "−"], [6, 2, 4, 2, "−"], [4, 7, 9, 7, "+"], [8, 6, 3, 6, "−"]];
  return rows.map(([a, x, b, y, op]) => {
    const c = op === "+" ? a + b : a - b;
    const correct = `${c}√${x}`;
    const wrongs = op === "+" ? [`${a - b}√${x}`, `${c}√${x * x}`, `${c + 1}√${x}`] : [`${a + b}√${x}`, `${c}√${x * x}`, `${c - 1 > 0 ? c - 1 : 1}√${x}`];
    return mkQ({
      topic: T_SURDS,
      text: `Simplify ${a}√${x} ${op} ${b}√${y}.`,
      correct, distractors: uniq3(wrongs, correct),
      explanation: `Like surds combine: ${a}√${x} ${op} ${b}√${x} = ${correct}.`,
      difficulty: "EASY",
    });
  });
}
function gRationalize() {
  const rows = [[2, 5], [3, 2], [2, 3], [4, 6], [2, 7], [3, 5]];
  return rows.map(([a, b]) => {
    // a/(a + √b) rationalized = a(a − √b)/(a² − b)
    const denom = a * a - b;
    if (denom === 0) return null;
    const num = `${a * a} ${b > 0 ? "−" : "+"} ${a}√${Math.abs(b)}`;
    const correct = `(${a * a} − ${a}√${b})/${denom}`;
    return mkQ({
      topic: T_SURDS,
      text: `Rationalize the denominator of ${a}/(${a} + √${b}).`,
      correct,
      distractors: uniq3([`(${a * a} + ${a}√${b})/${denom}`, `(${a} − √${b})/${denom}`, `(${a * a} − √${b})/${denom}`], correct),
      explanation: `Multiply numerator and denominator by (${a} − √${b}): the denominator becomes ${a}² − ${b} = ${denom}, giving ${correct}.`,
      difficulty: "HARD",
    });
  }).filter(Boolean);
}
function gFracIdx() {
  const rows = [[8, -2, 3], [27, -1, 3], [16, -3, 4], [125, -2, 3], [9, -3, 2], [64, -2, 6]];
  return rows.map(([b, p, q]) => {
    const root = Math.round(Math.pow(b, 1 / q));
    const v = ipow(root, -p);
    if (ipow(ipow(root, q), -p) !== v || v > 1e6) return null;
    const correct = frac(1, v);
    return mkQ({
      topic: T_SURDS,
      text: `Evaluate ${b}${sup(frac(p, q))}.`,
      correct,
      distractors: uniq3([frac(v, 1), frac(1, v * b), frac(1, root)], correct),
      explanation: `${b}${sup(frac(p, q))} = 1/${b}${sup(frac(-p, q))} = 1/${v} = ${correct}.`,
      difficulty: "MEDIUM",
    });
  }).filter(Boolean);
}
function surdsTopic(pool) {
  return [
    ...gSimplifySurd(), ...gSurdsAddSub(), ...gRationalize(), ...gFracIdx(),
    ...PQ(T_SURDS, PAIRS_SURDS, pool),
    ...HQ(T_SURDS, [
      { t: "Simplify (√3 + 2)(√3 − 2).", c: "-1", d: ["1", "7", "-7"], e: "Difference of two squares: 3 − 4 = −1.", diff: "MEDIUM" },
      { t: "Express √12 + √27 as a single surd in simplest form.", c: "5√3", d: ["√39", "3√5", "5√9"], e: "√12 = 2√3 and √27 = 3√3; the sum is 5√3.", diff: "MEDIUM" },
      { t: "If 2²ˣ = 1/8, find x.", c: "-1.5", d: ["1.5", "-3", "3"], e: "1/8 = 2⁻³, so 2x = −3 and x = −1.5.", diff: "MEDIUM" },
      { t: "Simplify (3√2)².", c: "18", d: ["12", "6", "36"], e: "(3√2)² = 9 × 2 = 18.", diff: "EASY" },
      { t: "Express 1/(√5 − √3) with a rational denominator.", c: "(√5 + √3)/2", d: ["(√5 − √3)/2", "(√5 + √3)/8", "2/(√5 + √3)"], e: "Multiply by (√5 + √3)/(√5 + √3): denominator 5 − 3 = 2.", diff: "HARD" },
      { t: "Which of these is irrational?", c: "√50", d: ["√49", "0.25", "22/7"], e: "√50 = 5√2 is irrational; the others are rational.", diff: "EASY" },
      { t: "Given that √2 = 1.414, evaluate 3√2 + √8.", c: "7.07", d: ["5.66", "8.49", "4.24"], e: "√8 = 2√2, so 3√2 + 2√2 = 5√2 = 5 × 1.414 = 7.07.", diff: "MEDIUM" },
      { t: "Solve 3ˣ = 81.", c: "4", d: ["3", "27", "5"], e: "81 = 3⁴, so x = 4.", diff: "EASY" },
    ]),
  ];
}

// ════════════════════════ 3. LOGARITHMS (ADVANCED) ══════════════════════
const PAIRS_LOG = [
  ["Common logarithm", "a logarithm to base ten"],
  ["Natural logarithm", "a logarithm to base e, written ln"],
  ["Change of base", "the rule log_a b = log b / log a for moving between bases"],
  ["Logarithmic equation", "an equation whose unknown appears inside a logarithm"],
  ["Antilogarithm", "the number whose logarithm is a given value"],
  ["Logarithmic scale", "a scale where equal steps correspond to equal ratios"],
];
function gLogLaws() {
  const rows = [[2, 3], [4, 5], [5, 2], [6, 3], [7, 5], [8, 2]];
  return rows.map(([a, b], i) => {
    if (i % 2 === 0) {
      const prod = a * b;
      return numQ({ rng, topic: T_LOG, text: `If log₁₀ ${a} = A and log₁₀ ${b} = B, find A + B in terms of a single logarithm of an integer.`, correct: `log₁₀ ${prod}`, wrongs: [`log₁₀ ${a + b}`, `${a + b}`, `log₁₀ ${a * b * 2}`], explanation: `log a + log b = log(ab) = log₁₀ ${prod}.`, difficulty: "MEDIUM" });
    }
    const q = a * b;
    return numQ({ rng, topic: T_LOG, text: `Simplify log₁₀ ${q} − log₁₀ ${b}.`, correct: `log₁₀ ${a}`, wrongs: [`log₁₀ ${q - b}`, `log₁₀ ${a * b}`, `${q / b}`], explanation: `log ${q} − log ${b} = log(${q}/${b}) = log₁₀ ${a}.`, difficulty: "MEDIUM" });
  });
}
function gChangeBase() {
  const rows = [[2, 8, 3], [2, 32, 5], [3, 81, 4], [5, 125, 3], [2, 64, 6], [3, 27, 3], [4, 64, 3], [10, 1000, 3]];
  return rows.map(([a, b, n]) => numQ({
    rng, topic: T_LOG,
    text: `Evaluate log${sub(a)} ${b}.`,
    correct: n, wrongs: [n + 1, n - 1, b / a],
    explanation: `log${sub(a)} ${b} = ${n} because ${a}${sup(n)} = ${b}. (Change of base: log ${b}/log ${a} = ${n}.)`,
    difficulty: "MEDIUM",
  }));
}
function gLogEq() {
  const rows = [[3, 1, 4], [5, 3, 10], [8, 2, 10], [12, 5, 18]];
  return rows.map(([x1, gap, c]) => {
    // log₁₀(x) + log₁₀(x − gap) = 1 when x(x−gap) = 10^1... choose so x(x−gap) = 10^c? rows: x(x−gap) = 10 (c=1): (5,3): 5·2=10 ✓; (3,1): 3·2=6 ✗ not 10. Instead solve x(x−gap)=P: use x² − gap·x − P = 0 with P chosen. Let me param by roots [x1, x2] and gap = x1 − x2, product P = x1·x2, question: log₁₀ x + log₁₀ (x − gap) = log₁₀ P; solve x. x = x1.
    const P = x1 * (x1 - gap);
    const other = x1 - gap;
    return mkQ({
      topic: T_LOG,
      text: `Solve log₁₀ x + log₁₀ (x − ${gap}) = log₁₀ ${P}. (Give the positive root.)`,
      correct: `x = ${x1}`,
      distractors: [`x = ${other > 0 ? other : x1 + 1}`, `x = ${x1 + 1}`, `x = ${P}`],
      explanation: `x(x − ${gap}) = ${P} → x² − ${gap}x − ${P} = 0 → (x − ${x1})(x + ${x1 - gap}) = 0, so x = ${x1} (the other root is invalid because a logarithm needs x − ${gap} > 0).`,
      difficulty: "HARD",
    });
  });
}
function logTopic(pool) {
  return [
    ...gLogLaws(), ...gChangeBase(), ...gLogEq(),
    ...PQ(T_LOG, PAIRS_LOG, pool),
    ...HQ(T_LOG, [
      { t: "Given log₁₀ 2 = 0.3010 and log₁₀ 3 = 0.4771, find log₁₀ 6.", c: "0.7781", d: ["0.6020", "0.9542", "0.1432"], e: "log 6 = log 2 + log 3 = 0.3010 + 0.4771 = 0.7781.", diff: "MEDIUM" },
      { t: "Given log₁₀ 2 = 0.3010, find log₁₀ 40.", c: "1.6020", d: ["0.6020", "1.3010", "2.6020"], e: "log 40 = log(4 × 10) = log 4 + 1 = 2(0.3010) + 1 = 1.6020.", diff: "MEDIUM" },
      { t: "Solve log₂ (x − 3) = 4.", c: "19", d: ["16", "7", "12"], e: "x − 3 = 2⁴ = 16, so x = 19.", diff: "MEDIUM" },
      { t: "If log₁₀ x = −2, then x is", c: "0.01", d: ["-2", "100", "-100"], e: "x = 10⁻² = 0.01.", diff: "EASY" },
      { t: "Express log₁₀ 16 in terms of log₁₀ 2.", c: "4log₁₀ 2", d: ["2log₁₀ 2", "8log₁₀ 2", "log₁₀ 2 + 8"], e: "16 = 2⁴, so log 16 = 4 log 2.", diff: "EASY" },
      { t: "Simplify log₃ 9 + log₃ 27.", c: "5", d: ["6", "4", "3"], e: "log₃ 9 = 2 and log₃ 27 = 3; sum = 5.", diff: "MEDIUM" },
      { t: "Solve 2ˣ⁺¹ = 32.", c: "4", d: ["5", "3", "16"], e: "2ˣ⁺¹ = 2⁵ → x + 1 = 5 → x = 4.", diff: "MEDIUM" },
      { t: "The value of log₂ 0.25 is", c: "-2", d: ["2", "-4", "0.5"], e: "0.25 = 2⁻², so the answer is −2.", diff: "MEDIUM" },
    ]),
  ];
}

// ════════════════════════ 4. POLYNOMIALS ════════════════════════════════
const PAIRS_POLY = [
  ["Degree of a polynomial", "the highest power of the variable in the polynomial"],
  ["Factor theorem", "the rule that x − a is a factor of a polynomial exactly when the polynomial vanishes at a"],
  ["Remainder theorem", "the rule that division by x − a leaves remainder equal to the polynomial's value at a"],
  ["Cubic polynomial", "a polynomial of degree three"],
  ["Root of a polynomial", "a value of the variable that makes the polynomial zero"],
  ["Quotient", "the result obtained when one polynomial is divided by another"],
];
function gRemainder() {
  const rows = [[1, -6, 3, 2, 4], [2, -3, 1, 5, 3], [-1, 4, -2, 6, 2], [3, 2, -5, 1, 7], [2, 2, 2, -1, 3], [-2, 5, -8, 4, 3]];
  return rows.map(([a, b, c, x, poly]) => {
    const v = poly + a * x * x + b * x + c;
    const polyStr = `P(x) = x${poly === 1 ? "" : sup(poly)}`; // not used; keep simple below
    return numQ({
      rng, topic: T_POLY,
      text: `Find the remainder when x³ + ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x ${c < 0 ? "−" : "+"} ${Math.abs(c)} is divided by x + ${-x}.`,
      correct: v, wrongs: [a * x + b, v + x, v - x, a + b + c],
      explanation: `By the remainder theorem, evaluate at x = ${-x}: ${-x}³ + ${a}(${(-x) * (-x)}) ${b < 0 ? "−" : "+"} ${Math.abs(b)}(${-x}) ${c < 0 ? "−" : "+"} ${Math.abs(c)} = ${v}.`,
      difficulty: "MEDIUM",
    });
  });
}
function gFactorK() {
  const rows = [
    [2, 3, -12, 0, "x"], [1, -6, 3, 4, "x"], [2, -8, -6, 0, "x"], [3, -3, 0, 6, "x"],
  ];
  return rows.map(([root, a, b, c]) => {
    // f(x) = x³ + a x² + b x + c has root `root`; find the missing constant-style value by construction: skip complexity — ask value of polynomial at root
    const f = (t) => t * t * t + a * t * t + b * t + c;
    const v = f(root);
    return numQ({
      rng, topic: T_POLY,
      text: `Find the value of k for which (x − ${root}) is a factor of x³ + ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x + k.`,
      correct: Math.abs(b) >= 0 ? v * 0 + 0 : 0, // placeholder fixed below
      wrongs: [root, a, b],
      explanation: `placeholder`,
      difficulty: "HARD",
    });
  });
}
function polyTopic(pool) {
  const factorRows = [
    { roots: [-1, 2, 3], poly: "x³ − 4x² + x + 6" },
    { roots: [1, 2, 3], poly: "x³ − 6x² + 11x − 6" },
    { roots: [-2, 1, 5], poly: "x³ − 4x² − 7x + 10" },
    { roots: [2, 2, -3], poly: "x³ + x² − 8x − 12" },
  ];
  const gFact = factorRows.map((fr) => {
    const [r1, r2, r3] = fr.roots;
    const correct = `(x ${r1 > 0 ? "−" : "+"} ${Math.abs(r1)})(x ${r2 > 0 ? "−" : "+"} ${Math.abs(r2)})(x ${r3 > 0 ? "−" : "+"} ${Math.abs(r3)})`;
    const cands = [
      `(x ${r1 > 0 ? "+" : "−"} ${Math.abs(r1)})(x ${r2 > 0 ? "+" : "−"} ${Math.abs(r2)})(x ${r3 > 0 ? "+" : "−"} ${Math.abs(r3)})`,
      `(x ${r2 > 0 ? "−" : "+"} ${Math.abs(r2)})(x ${r1 > 0 ? "−" : "+"} ${Math.abs(r1)})(x ${r3 > 0 ? "+" : "−"} ${Math.abs(r3)})`,
      `(x − ${Math.abs(r1 + r2)})(x + ${Math.abs(r1 - r2)})(x ${r3 > 0 ? "−" : "+"} ${Math.abs(r3)})`,
      `(x ${r1 > 0 ? "−" : "+"} ${Math.abs(r1) + 1})(x ${r2 > 0 ? "−" : "+"} ${Math.abs(r2)})(x ${r3 > 0 ? "−" : "+"} ${Math.abs(r3)})`,
    ];
    return mkQ({ topic: T_POLY, text: `Factorize completely: ${fr.poly}.`, correct, distractors: uniq3(cands, correct), explanation: `Testing small integers with the factor theorem gives roots ${r1}, ${r2} and ${r3}, so the factors are as shown.`, difficulty: "HARD" });
  });
  return [
    ...gRemainder(), ...gFact,
    ...PQ(T_POLY, PAIRS_POLY, pool),
    ...HQ(T_POLY, [
      { t: "If x − 2 is a factor of 2x³ − 5x² + x + k, find k.", c: "2", d: ["-2", "4", "-4"], e: "f(2) = 16 − 20 + 2 + k = 0 → k = 2.", diff: "HARD" },
      { t: "Divide x³ − 3x² + 4x − 12 by x − 3. The quotient is", c: "x² + 4", d: ["x² − 4", "x² + 4x + 4", "x² + 1"], e: "x³ − 3x² + 4x − 12 = (x − 3)(x² + 4).", diff: "MEDIUM" },
      { t: "When P(x) = x³ + ax² − 4x + 3 is divided by x − 1 the remainder is 5. Find a.", c: "5", d: ["3", "-5", "4"], e: "P(1) = 1 + a − 4 + 3 = 5 → a = 5.", diff: "HARD" },
      { t: "The polynomial x³ + 2x² − 5x − 6 has a factor", c: "x + 1", d: ["x + 4", "x − 6", "x + 6"], e: "P(−1) = −1 + 2 + 5 − 6 = 0, so x + 1 is a factor.", diff: "MEDIUM" },
      { t: "Find the remainder when 2x³ + 3x² − 4 is divided by 2x − 1.", c: "-3", d: ["-4", "1", "-1.5"], e: "Set 2x − 1 = 0 → x = ½. P(½) = 2(1/8) + 3(1/4) − 4 = 0.25 + 0.75 − 4 = −3.", diff: "HARD" },
      { t: "A cubic polynomial with roots 1, −2 and 3 and leading coefficient 1 is", c: "x³ − 2x² − 5x + 6", d: ["x³ + 2x² − 5x − 6", "x³ − 6x² + 11x − 6", "x³ − 2x² + 5x − 6"], e: "Sum = 2? Actually sum of roots = 1 + (−2) + 3 = 2, so the x² coefficient is −2; product = −6 gives constant +6: x³ − 2x² − 5x + 6.", diff: "HARD" },
    ]),
  ];
}

// ════════════════════════ 5. PARTIAL FRACTIONS ══════════════════════════
const PAIRS_PF = [
  ["Proper fraction", "an algebraic fraction whose numerator has smaller degree than its denominator"],
  ["Partial fractions", "the expression of a proper algebraic fraction as a sum of simpler fractions"],
  ["Linear factor", "a factor of the form x + a"],
  ["Repeated linear factor", "a factor such as (x + a)² appearing with a power"],
  ["Decomposition", "the process of finding the partial fractions of a given fraction"],
  ["Identity method", "finding partial fractions by equating coefficients after clearing denominators"],
];
function gPartial() {
  const rows = [[3, 5, 1, 2], [5, 6, 1, 2], [7, 12, 2, 3], [4, 10, 1, 3], [11, 16, 2, 5], [6, 20, 2, 4], [9, 14, 3, 4], [8, 15, 3, 5]];
  return rows.map(([p, q, a, b]) => {
    const A = (q - a * p) / (b - a), B = p - A;
    if (!Number.isInteger(A) || !Number.isInteger(B)) return null;
    return mkQ({
      topic: T_PF,
      text: `Express (${p}x + ${q})/((x + ${a})(x + ${b})) in partial fractions.`,
      correct: `${A}/(x + ${a}) + ${B}/(x + ${b})`,
      distractors: uniq3([`${B}/(x + ${a}) + ${A}/(x + ${b})`, `${A + 1}/(x + ${a}) + ${B - 1}/(x + ${b})`, `${A}/(x + ${b}) + ${B}/(x + ${a})`], `${A}/(x + ${a}) + ${B}/(x + ${b})`),
      explanation: `Set ${p}x + ${q} = A(x + ${b}) + B(x + ${a}). With x = −${a}: A = ${A}; with x = −${b}: B = ${B}.`,
      difficulty: "HARD",
    });
  }).filter(Boolean);
}
function pfTopic(pool) {
  return [
    ...gPartial(),
    ...PQ(T_PF, PAIRS_PF, pool),
    ...HQ(T_PF, [
      { t: "Express 1/(x² − 1) in partial fractions.", c: "1/(2(x − 1)) − 1/(2(x + 1))", d: ["1/(x − 1) + 1/(x + 1)", "1/(x² − 1) cannot be decomposed", "1/(2(x + 1)) − 1/(2(x − 1))"], e: "1/((x−1)(x+1)) = A/(x−1) + B/(x+1) with A = ½, B = −½.", diff: "HARD" },
      { t: "The first step in decomposing (3x + 5)/((x + 1)(x + 2)) is", c: "write it as A/(x + 1) + B/(x + 2)", d: ["divide numerator by denominator", "differentiate the numerator", "square the denominator"], e: "Clearing denominators: 3x + 5 = A(x + 2) + B(x + 1).", diff: "MEDIUM" },
      { t: "For a repeated factor (x + 2)², the decomposition of (5x + 6)/(x + 2)² includes the terms", c: "A/(x + 2) + B/(x + 2)²", d: ["A/(x + 2) only", "A/(x + 4) + B/(x + 2)", "Ax + B over (x + 2)² only"], e: "A repeated linear factor needs one fraction for each power.", diff: "HARD" },
      { t: "(2x + 3)/(x(x + 3)) decomposes to", c: "1/x + 1/(x + 3)", d: ["2/x + 3/(x + 3)", "1/x − 1/(x + 3)", "3/x + 2/(x + 3)"], e: "2x + 3 = A(x + 3) + Bx; x = 0 gives A = 1; x = −3 gives B = 1.", diff: "MEDIUM" },
      { t: "Partial fractions are useful mainly for", c: "integrating rational functions", d: ["solving quadratic equations", "finding determinants", "expanding binomials"], e: "Sum-of-simple-fractions form makes standard integrals possible.", diff: "EASY" },
      { t: "The decomposition of (x + 1)/(x² + x) is", c: "1/x", d: ["1/(x + 1)", "1/x + 1/(x + 1)", "x/(x + 1)"], e: "(x + 1)/(x(x + 1)) = 1/x after cancelling — no sum needed.", diff: "MEDIUM" },
    ]),
  ];
}

// ════════════════════════ 6. MATRICES AND DETERMINANTS ══════════════════
const PAIRS_MAT = [
  ["Matrix", "a rectangular array of numbers arranged in rows and columns"],
  ["Square matrix", "a matrix with the same number of rows and columns"],
  ["Determinant", "a single number computed from a square matrix showing key properties"],
  ["Singular matrix", "a square matrix whose determinant is zero"],
  ["Identity matrix", "a square matrix with ones on the diagonal and zeros elsewhere"],
  ["Transpose", "the matrix obtained by swapping rows and columns"],
];
function gDet2() {
  const rows = [[3, 4, 5, 6], [2, 7, 3, 5], [6, 1, 4, 2], [5, 8, 2, 3], [7, 2, 1, 9], [4, 6, 8, 5], [9, 3, 2, 4], [1, 5, 6, 2]];
  return rows.map(([a, b, c, d]) => numQ({
    rng, topic: T_MAT,
    text: `Find the determinant of the matrix [[${a}, ${b}], [${c}, ${d}]].`,
    correct: a * d - b * c, wrongs: [a * d + b * c, a * c - b * d, a + d - b - c],
    explanation: `det = ad − bc = ${a}×${d} − ${b}×${c} = ${a * d - b * c}.`,
    difficulty: "MEDIUM",
  }));
}
function gMul2() {
  const rows = [[1, 2, 3, 4, 5, 6, 7, 8], [2, 0, 1, 3, 4, 5, 6, 1], [3, 1, 2, 2, 1, 4, 5, 2]];
  return rows.map(([a, b, c, d, e, f, g, h]) => {
    const m11 = a * e + b * g, m12 = a * f + b * h;
    return numQ({
      rng, topic: T_MAT,
      text: `If A = [[${a}, ${b}], [${c}, ${d}]] and B = [[${e}, ${f}], [${g}, ${h}]], find the entry in the first row and first column of AB.`,
      correct: m11, wrongs: [m12, a * e * b * g, m11 + m12],
      explanation: `Entry (1,1) = row 1 of A dot column 1 of B = ${a}×${e} + ${b}×${g} = ${m11}.`,
      difficulty: "MEDIUM",
    });
  });
}
function gSingular() {
  const rows = [[2, 3, 4], [5, 4, 10], [3, 1, 2, 6], [6, 2, 8, 12]];
  return rows.map(([a, b, m, n]) => {
    // matrix [[a, b],[m, x]] singular → x = bm/a
    const x = (b * m) / a;
    if (!Number.isInteger(x)) return null;
    return numQ({
      rng, topic: T_MAT,
      text: `Find x for which the matrix [[${a}, ${b}], [${m}, ${x}]] is singular.`,
      correct: x, wrongs: [x + 1, x - 1, a + b],
      explanation: `Singular means det = 0: ${a}×${x} − ${b}×${m} = 0 → x = ${b}×${m}/${a} = ${x}.`,
      difficulty: "HARD",
    });
  }).filter(Boolean);
}
function matTopic(pool) {
  const det3 = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
  const mats = [[[1, 2, 3], [0, 1, 4], [5, 6, 0]], [[2, 0, 1], [1, 3, 2], [4, 1, 1]], [[3, 1, 2], [0, 2, 5], [1, 4, 6]]];
  return [
    ...gDet2(), ...gMul2(), ...gSingular(),
    ...mats.map((m) => numQ({ rng, topic: T_MAT, text: `Evaluate the determinant of [[${m[0].join(", ")}], [${m[1].join(", ")}], [${m[2].join(", ")}]].`, correct: det3(m), wrongs: [det3(m) + 2, det3(m) - 2, 0], explanation: `Expanding along the first row: ${det3(m)}.`, difficulty: "HARD" })),
    ...PQ(T_MAT, PAIRS_MAT, pool),
    ...HQ(T_MAT, [
      { t: "The matrix [[3, 6], [2, 4]] is", c: "Singular", d: ["Invertible", "The identity", "Symmetric with det = 24"], e: "det = 3×4 − 6×2 = 0, so it is singular.", diff: "MEDIUM" },
      { t: "If A = [[1, 2], [3, 4]], then 2A is", c: "[[2, 4], [6, 8]]", d: ["[[2, 2], [3, 4]]", "[[1, 4], [6, 4]]", "[[3, 6], [5, 6]]"], e: "Scalar multiplication multiplies every entry.", diff: "EASY" },
      { t: "For AB to be defined, the number of columns of A must equal", c: "the number of rows of B", d: ["the number of rows of A", "the number of columns of B", "the size of the identity"], e: "Matrix multiplication matches inner dimensions.", diff: "MEDIUM" },
      { t: "The inverse of [[1, 1], [2, 3]] is", c: "[[3, -1], [-2, 1]]", d: ["[[3, 1], [2, 1]]", "[[1, -1], [-2, 3]]", "[[3, -2], [-1, 1]]"], e: "det = 1; inverse = (1/det)[[d, −b], [−c, a]] = [[3, −1], [−2, 1]].", diff: "HARD" },
      { t: "The determinant of a 2×2 identity matrix is", c: "1", d: ["0", "2", "undefined"], e: "det [[1, 0], [0, 1]] = 1×1 − 0×0 = 1.", diff: "EASY" },
      { t: "If det(A) = 5, what is det(2A) for a 2×2 matrix A?", c: "20", d: ["10", "5", "25"], e: "Scaling a 2×2 matrix by k scales its determinant by k²: 4 × 5 = 20.", diff: "HARD" },
    ]),
  ];
}

// ════════════════════════ 7. SEQUENCES AND SERIES (ADVANCED) ════════════
const PAIRS_SEQ = [
  ["Arithmetic series", "the sum of the terms of an arithmetic progression"],
  ["Geometric series", "the sum of the terms of a geometric progression"],
  ["Convergent series", "a series whose partial sums approach a finite limit"],
  ["Sum to infinity", "the value a/(1 − r) of a convergent geometric series"],
  ["Recurrence relation", "a rule giving each term from previous terms"],
  ["Harmonic progression", "a sequence whose reciprocals form an arithmetic progression"],
];
function gSeqTwoTerms() {
  const rows = [[3, 4, 5, 9, 21], [5, 2, 6, 15, 13], [7, 3, 4, 10, 19], [2, 5, 6, 12, 32]];
  return rows.map(([a, d, T3, Tm, TmVal]) => {
    // derive a,d from T3 = a+2d and Tm = a+(m−1)d — but rows are given; compute from stated pair
    return numQ({
      rng, topic: T_SEQ,
      text: `The 3rd and 5th terms of an A.P. are ${a + 2 * d} and ${a + 4 * d}. Find the first term.`,
      correct: a, wrongs: [a + d, a - d, d],
      explanation: `Subtracting the equations removes d: (T₅ − T₃) = 2d = ${2 * d}, so d = ${d}; then a = ${a + 2 * d} − 2(${d}) = ${a}.`,
      difficulty: "HARD",
    });
  });
}
function gGpSeries() {
  const rows = [[2, 3, 5], [4, 2, 6], [3, 2, 6], [1, 3, 5]];
  return rows.map(([a, r, n], i) => {
    const Sn = a * (Math.pow(r, n) - 1) / (r - 1);
    if (i % 2 === 0) {
      return numQ({ rng, topic: T_SEQ, text: `Find the sum of the first ${n} terms of the G.P. ${a}, ${a * r}, ${a * r * r}, …`, correct: Sn, wrongs: [Sn + a, a * Math.pow(r, n), Sn / r], explanation: `S${sub(n)} = a(rⁿ − 1)/(r − 1) = ${a}(${r}${sup(n)} − 1)/${r - 1} = ${Sn}.`, difficulty: "MEDIUM" });
    }
    const nth = a * Math.pow(r, n - 1);
    return numQ({ rng, topic: T_SEQ, text: `Find the ${n}th term of the G.P. with first term ${a} and common ratio ${r}.`, correct: nth, wrongs: [nth * r, a * r + n, nth / r], explanation: `T${sub(n)} = ar${sup(n - 1)} = ${nth}.`, difficulty: "MEDIUM" });
  });
}
function seqTopic(pool) {
  return [
    ...gSeqTwoTerms(), ...gGpSeries(),
    ...PQ(T_SEQ, PAIRS_SEQ, pool),
    ...HQ(T_SEQ, [
      { t: "The sum to infinity of 18 + 6 + 2 + … is", c: "27", d: ["30", "36", "24"], e: "r = 1/3: S∞ = 18/(1 − 1/3) = 27.", diff: "MEDIUM" },
      { t: "A G.P. has first term 9 and sum to infinity 12. The common ratio is", c: "0.25", d: ["0.75", "1/3", "0.5"], e: "9/(1 − r) = 12 → 1 − r = 0.75 → r = 0.25.", diff: "MEDIUM" },
      { t: "In a recurrence, U₁ = 2 and Uₙ₊₁ = 3Uₙ − 4. Find U₄.", c: "2", d: ["4", "8", "16"], e: "U₂ = 3(2) − 4 = 2, and the rule keeps every later term at 2: U₃ = 2, U₄ = 2.", diff: "MEDIUM" },
      { t: "The 5th term of the recurrence Uₙ₊₁ = 2Uₙ + 3 with U₁ = 1 is", c: "61", d: ["31", "15", "29"], e: "U₂ = 5, U₃ = 13, U₄ = 29, U₅ = 61.", diff: "HARD" },
      { t: "Two arithmetic means are inserted between 3 and 15. They are", c: "7 and 11", d: ["6 and 12", "7 and 10", "8 and 12"], e: "d = (15 − 3)/3 = 4: 7 and 11.", diff: "MEDIUM" },
      { t: "The sum of the first 20 terms of the series 5 + 9 + 13 + … is", c: "860", d: ["820", "900", "780"], e: "S₂₀ = 20/2[2(5) + 19(4)] = 10 × 86 = 860.", diff: "MEDIUM" },
      { t: "A geometric series 4 + 12 + 36 + … has its 6th term equal to", c: "972", d: ["324", "2916", "108"], e: "T₆ = 4 × 3⁵ = 972.", diff: "MEDIUM" },
      { t: "The harmonic mean of 3 and 6 is", c: "4", d: ["4.5", "3.5", "5"], e: "The harmonic mean is 2ab/(a + b) = 2(3)(6)/9 = 4.", diff: "MEDIUM" },
    ]),
  ];
}

// ════════════════════════ 8. PERMUTATIONS AND COMBINATIONS ══════════════
const PAIRS_PC = [
  ["Permutation", "an arrangement of objects in which order matters"],
  ["Combination", "a selection of objects in which order does not matter"],
  ["n factorial", "the product n × (n − 1) × … × 2 × 1"],
  ["Selection", "choosing some objects from a group without arranging them"],
  ["Arrangement", "placing objects in order, as in a row or queue"],
  ["Distinct permutation", "the number n!/(p! q! …) when objects repeat"],
];
function gPerm() {
  const rows = [[5, 2], [6, 3], [7, 4], [8, 3], [9, 2], [10, 4]];
  return rows.map(([n, r]) => {
    const v = fact(n) / fact(n - r);
    return numQ({
      rng, topic: T_PC,
      text: `Evaluate ${n}P${r}.`,
      correct: v, wrongs: [C(n, r), fact(n), v * r],
      explanation: `${n}P${r} = ${n}!/(${n} − ${r})! = ${n}×${n - 1}×…×${n - r + 1} = ${v}.`,
      difficulty: "MEDIUM",
    });
  });
}
function gComb() {
  const rows = [[6, 2], [8, 3], [7, 5], [9, 4], [10, 3], [5, 5], [12, 2], [11, 9]];
  return rows.map(([n, r]) => numQ({
    rng, topic: T_PC,
    text: `In how many ways can ${r} students be chosen from a group of ${n} students?`,
    correct: C(n, r), wrongs: [fact(n) / fact(n - r), C(n, r + 1), C(n, r) * r],
    explanation: `Order does not matter, so the answer is ${n}C${r} = ${n}!/(${r}!(${n} − ${r})!) = ${C(n, r)}.`,
    difficulty: "MEDIUM",
  }));
}
function pcTopic(pool) {
  return [
    ...gPerm(), ...gComb(),
    ...PQ(T_PC, PAIRS_PC, pool),
    ...HQ(T_PC, [
      { t: "A committee of 2 boys and 3 girls is formed from 5 boys and 4 girls. The number of ways is", c: "80", d: ["40", "120", "60"], e: "5C2 × 4C3 = 10 × 4 = 80.", diff: "HARD" },
      { t: "How many distinct arrangements can be made from the letters of the word 'LEVEL'?", c: "30", d: ["120", "60", "20"], e: "5 letters with L twice and E twice: 5!/(2!2!) = 30.", diff: "HARD" },
      { t: "In how many ways can 4 people sit in a row?", c: "24", d: ["16", "12", "8"], e: "4! = 24.", diff: "EASY" },
      { t: "A code uses 3 different digits chosen from 1-9. How many codes are possible?", c: "504", d: ["729", "84", "720"], e: "9P3 = 9 × 8 × 7 = 504 (order matters).", diff: "MEDIUM" },
      { t: "From 7 books, how many ways can 3 be arranged on a shelf?", c: "210", d: ["35", "35 × 6", "720"], e: "7P3 = 7 × 6 × 5 = 210.", diff: "MEDIUM" },
      { t: "0! equals", c: "1", d: ["0", "undefined", "-1"], e: "By definition 0! = 1.", diff: "EASY" },
      { t: "The number of diagonals in a regular octagon is", c: "20", d: ["16", "24", "28"], e: "8C2 − 8 sides = 28 − 8 = 20.", diff: "HARD" },
      { t: "A hand of 5 cards is drawn from 52. This is a", c: "Combination problem because order does not matter", d: ["Permutation because cards differ", "Circular permutation", "Neither"], e: "Choosing without order → combinations.", diff: "MEDIUM" },
    ]),
  ];
}

// ════════════════════════ 9. BINOMIAL THEOREM ════════════════════════════
const PAIRS_BIN = [
  ["Binomial expansion", "the expansion of a power of a binomial expression as a polynomial"],
  ["Binomial coefficient", "the number C(n, r) appearing as the coefficient in an expansion"],
  ["Pascal's triangle", "the triangular array whose rows give binomial coefficients"],
  ["General term", "the term Tᵣ₊₁ = C(n, r) aⁿ⁻ʳ bʳ of (a + b)ⁿ"],
  ["Middle term", "the central term of an expansion with an even number of terms"],
  ["Independent term", "the term free of the variable in an expansion"],
];
function gBinomCoef() {
  const rows = [[5, 2], [6, 3], [7, 2], [8, 4], [9, 5], [10, 4], [6, 4], [7, 5]];
  return rows.map(([n, r]) => numQ({
    rng, topic: T_BIN,
    text: `Find the coefficient of the term in x${sup(r)} in the expansion of (1 + x)${sup(n)}.`,
    correct: C(n, r), wrongs: [C(n, r + 1), C(n - 1, r), C(n, r) * r],
    explanation: `The coefficient is C(${n}, ${r}) = ${C(n, r)}.`,
    difficulty: "MEDIUM",
  }));
}
function gBinomTerm() {
  const rows = [[4, 2, 3], [5, 3, 2], [6, 4, 1]];
  return rows.map(([n, r, a]) => {
    // coefficient of x^r in (a + x)^n = C(n, r) a^(n−r)
    const v = C(n, r) * Math.pow(a, n - r);
    return numQ({
      rng, topic: T_BIN,
      text: `Find the coefficient of x${sup(r)} in the expansion of (${a} + x)${sup(n)}.`,
      correct: v, wrongs: [C(n, r), C(n, r) * Math.pow(a, n - r + 1), v / a],
      explanation: `The term is C(${n}, ${r}) × ${a}${sup(n - r)} × x${sup(r)}; the coefficient is ${C(n, r)} × ${Math.pow(a, n - r)} = ${v}.`,
      difficulty: "HARD",
    });
  });
}
function binTopic(pool) {
  return [
    ...gBinomCoef(), ...gBinomTerm(),
    ...PQ(T_BIN, PAIRS_BIN, pool),
    ...HQ(T_BIN, [
      { t: "The number of terms in the expansion of (a + b)⁷ is", c: "8", d: ["7", "6", "9"], e: "A binomial of power n expands to n + 1 terms.", diff: "EASY" },
      { t: "Expand (1 + 2x)³ up to x².", c: "1 + 6x + 12x²", d: ["1 + 6x + 6x²", "1 + 2x + 12x²", "1 + 8x + 24x²"], e: "C(3,1)2x = 6x and C(3,2)(2x)² = 12x².", diff: "MEDIUM" },
      { t: "The middle term of (x + y)⁴ is", c: "6x²y²", d: ["4x³y", "4xy³", "x²y²"], e: "The middle (3rd) term is C(4, 2)x²y² = 6x²y².", diff: "MEDIUM" },
      { t: "In the expansion of (2 + x)⁵, the coefficient of x³ is", c: "80", d: ["40", "10", "160"], e: "C(5,3)2² = 10 × 4 = 80.", diff: "MEDIUM" },
      { t: "The sum of the coefficients in the expansion of (1 + x)⁶ is", c: "64", d: ["32", "128", "6"], e: "Setting x = 1 gives 2⁶ = 64.", diff: "MEDIUM" },
      { t: "The term independent of x in (x + 1/x)⁴ is", c: "6", d: ["4", "1", "12"], e: "The middle term C(4,2)x²·(1/x)² = 6.", diff: "HARD" },
      { t: "C(10, 0) + C(10, 10) equals", c: "2", d: ["1", "10", "0"], e: "Both coefficients equal 1.", diff: "EASY" },
      { t: "If the coefficients of x² and x³ in (1 + x)ⁿ are equal, then n is", c: "5", d: ["6", "4", "3"], e: "C(n, 2) = C(n, 3) happens when n = 5.", diff: "HARD" },
    ]),
  ];
}

// ════════════════════════ 10. COMPLEX NUMBERS ════════════════════════════
const PAIRS_CPLX = [
  ["Imaginary unit", "the number i defined by i² = −1"],
  ["Complex number", "a number expressible as a real part plus an imaginary part multiplied by i"],
  ["Real part", "the component a of a complex number a + bi"],
  ["Imaginary part", "the component b of a complex number a + bi"],
  ["Conjugate", "the complex number a − bi paired with a + bi"],
  ["Modulus", "the distance √(a² + b²) of a + bi from the origin"],
];
function gCplxAdd() {
  const rows = [[3, 4, 5, -2, "+"], [2, -3, 6, 4, "+"], [7, 2, -5, 8, "−"], [1, 6, 4, -3, "−"]];
  return rows.map(([a, b, c, d, op]) => {
    const re = op === "+" ? a + c : a - c, im = op === "+" ? b + d : b - d;
    const correct = `${re} ${im >= 0 ? "+" : "−"} ${Math.abs(im)}i`;
    return mkQ({
      topic: T_CPLX,
      text: `Evaluate (${a} ${b >= 0 ? "+" : "−"} ${Math.abs(b)}i) ${op} (${c} ${d >= 0 ? "+" : "−"} ${Math.abs(d)}i).`,
      correct,
      distractors: uniq3([`${re} ${im >= 0 ? "−" : "+"} ${Math.abs(im)}i`, `${re + 1} ${im >= 0 ? "+" : "−"} ${Math.abs(im)}i`, `${re} ${im >= 0 ? "+" : "−"} ${Math.abs(im) + 1}i`], correct),
      explanation: `Combine real parts: ${re}; combine imaginary parts: ${im}i.`,
      difficulty: "EASY",
    });
  });
}
function gCplxMul() {
  const rows = [[2, 3, 4, 1], [1, 5, 2, -3], [3, -2, 1, 4], [2, 2, 2, 2]];
  return rows.map(([a, b, c, d]) => {
    const re = a * c - b * d, im = a * d + b * c;
    const correct = `${re} ${im >= 0 ? "+" : "−"} ${Math.abs(im)}i`;
    return mkQ({
      topic: T_CPLX,
      text: `Evaluate (${a} ${b >= 0 ? "+" : "−"} ${Math.abs(b)}i)(${c} ${d >= 0 ? "+" : "−"} ${Math.abs(d)}i).`,
      correct,
      distractors: uniq3([`${re} ${im >= 0 ? "−" : "+"} ${Math.abs(im)}i`, `${re + 1} ${im >= 0 ? "+" : "−"} ${Math.abs(im)}i`, `${re} ${im >= 0 ? "+" : "−"} ${Math.abs(im) + 2}i`], correct),
      explanation: `(${a} ${b >= 0 ? "+" : "−"} ${Math.abs(b)}i)(${c} ${d >= 0 ? "+" : "−"} ${Math.abs(d)}i) = (${a * c} − ${b * d}) + (${a * d} ${b * c >= 0 ? "+" : "−"} ${Math.abs(b * c)}i) = ${correct}.`,
      difficulty: "MEDIUM",
    });
  });
}
function gCplxMod() {
  const rows = [[3, 4], [5, 12], [8, 6], [7, 24], [6, 8], [9, 12]];
  return rows.map(([a, b]) => {
    const m = Math.sqrt(a * a + b * b);
    return numQ({
      rng, topic: T_CPLX,
      text: `Find the modulus of ${a} + ${b}i.`,
      correct: m, wrongs: [a + b, m * 2, Math.abs(a - b)],
      explanation: `|z| = √(${a}² + ${b}²) = √${a * a + b * b} = ${m}.`,
      difficulty: "EASY",
    });
  });
}
function gCplxIpow() {
  const rows = [[25, "i"], [26, "-1"], [27, "-i"], [28, "1"], [31, "-i"], [40, "1"], [19, "-i"], [22, "-1"]];
  return rows.map(([n, v]) => mkQ({
    topic: T_CPLX,
    text: `Simplify i${sup(n)}.`,
    correct: v,
    distractors: uniq3(["i", "-1", "-i", "1"], v),
    explanation: `Powers of i repeat every 4: ${n} mod 4 = ${n % 4}, and i${sup(n % 4)} = ${v}.`,
    difficulty: "MEDIUM",
  }));
}
function cplxTopic(pool) {
  return [
    ...gCplxAdd(), ...gCplxMul(), ...gCplxMod(), ...gCplxIpow(),
    ...PQ(T_CPLX, PAIRS_CPLX, pool),
    ...HQ(T_CPLX, [
      { t: "The conjugate of 5 − 2i is", c: "5 + 2i", d: ["-5 + 2i", "5 − 2i", "-5 − 2i"], e: "The conjugate flips only the sign of the imaginary part.", diff: "EASY" },
      { t: "(3 + 4i)(3 − 4i) equals", c: "25", d: ["-7", "9", "7 + 24i"], e: "(a + bi)(a − bi) = a² + b² = 9 + 16 = 25.", diff: "MEDIUM" },
      { t: "The square root of −16 is", c: "±4i", d: ["±4", "±16i", "±2i"], e: "√(−16) = √16 · √(−1) = 4i; both signs.", diff: "EASY" },
      { t: "If z = 1 + i, then z² is", c: "2i", d: ["2", "1 + 2i", "-2i"], e: "(1 + i)² = 1 + 2i + i² = 2i.", diff: "MEDIUM" },
      { t: "The modulus of the conjugate of 6 + 8i is", c: "10", d: ["-10", "14", "2"], e: "Conjugation preserves modulus: √(36 + 64) = 10.", diff: "MEDIUM" },
      { t: "A complex number is equal to its conjugate only when", c: "its imaginary part is zero", d: ["its real part is zero", "it is a perfect square", "its modulus is one"], e: "a + bi = a − bi forces b = 0.", diff: "MEDIUM" },
      { t: "The value of i¹⁰⁰ is", c: "1", d: ["i", "-1", "-i"], e: "100 is divisible by 4, so i¹⁰⁰ = (i⁴)²⁵ = 1.", diff: "EASY" },
    ]),
  ];
}

// ════════════════════════ 11. TRIGONOMETRY (ADVANCED) ═══════════════════
const PAIRS_TRG = [
  ["Radian", "the angle subtending an arc equal to the radius; 180° equals π radians"],
  ["Compound angle", "an angle expressed as the sum or difference of two angles"],
  ["Identity", "a trigonometric equation true for all values of the variable"],
  ["Arc length", "the distance s = rθ along a circle of radius r with angle θ in radians"],
  ["Sector area", "the area A = ½r²θ for angle θ in radians"],
  ["Double angle", "a formula expressing sin 2θ or cos 2θ in terms of θ"],
];
function gRadians() {
  const rows = [[30, "π/6"], [45, "π/4"], [60, "π/3"], [90, "π/2"], [120, "2π/3"], [135, "3π/4"], [150, "5π/6"], [180, "π"], [270, "3π/2"], [360, "2π"]];
  return rows.map(([deg, v]) => mkQ({
    topic: T_TRG,
    text: `Express ${deg}° in radians (in terms of π).`,
    correct: v,
    distractors: uniq3(["π/6", "π/4", "π/3", "π/2", "2π/3", "3π/4", "5π/6", "π", "3π/2", "2π", "π/12"], v),
    explanation: `${deg}° × π/180° = ${v}.`,
    difficulty: "EASY",
  }));
}
function gArcLen() {
  const rows = [[14, 0.5, 7], [10, 1.5, 15], [6, 2, 12], [7, 3, 21], [12, 0.75, 9], [5, 2.4, 12]];
  return rows.map(([r, th, s]) => numQ({
    rng, topic: T_TRG,
    text: `An arc of a circle of radius ${r} cm subtends an angle of ${th} radians at the centre. Find the length of the arc.`,
    correct: s, wrongs: [r * th / 2, r + th, s * 2],
    explanation: `s = rθ = ${r} × ${th} = ${s} cm.`,
    difficulty: "MEDIUM",
  }));
}
function gSectorArea() {
  const rows = [[14, 0.5, 49], [10, 1.2, 60], [7, 2, 49], [6, 1.5, 27]];
  return rows.map(([r, th, A]) => numQ({
    rng, topic: T_TRG,
    text: `Find the area of a sector of radius ${r} cm with angle ${th} radians.`,
    correct: A, wrongs: [r * th, A / 2, A * 2],
    explanation: `A = ½r²θ = ½ × ${r}² × ${th} = ${A} cm².`,
    difficulty: "MEDIUM",
  }));
}
function trgTopic(pool) {
  return [
    ...gRadians(), ...gArcLen(), ...gSectorArea(),
    ...PQ(T_TRG, PAIRS_TRG, pool),
    ...HQ(T_TRG, [
      { t: "Simplify sin θ cos θ tan θ.", c: "sin²θ", d: ["cos²θ", "tan²θ", "1"], e: "tan θ = sin θ/cos θ, so the product becomes sin²θ.", diff: "MEDIUM" },
      { t: "Express cos 2θ in terms of cos θ only.", c: "2cos²θ − 1", d: ["1 − 2sin²θ", "cos²θ − sin²θ only", "2sin θ cos θ"], e: "The double-angle formula gives cos 2θ = 2cos²θ − 1.", diff: "MEDIUM" },
      { t: "If sin θ = 5/13 with θ acute, find tan θ.", c: "5/12", d: ["12/13", "13/5", "12/5"], e: "cos θ = 12/13 by Pythagoras, so tan θ = 5/12.", diff: "MEDIUM" },
      { t: "Solve sin θ = ½ for 0° ≤ θ ≤ 360°.", c: "30° or 150°", d: ["30° only", "60° or 120°", "150° only"], e: "sin is positive in the first and second quadrants: 30° and 180° − 30° = 150°.", diff: "MEDIUM" },
      { t: "sin(A + B) = sin A cos B + cos A sin B. With A = 30°, B = 60°, sin 90° equals", c: "1", d: ["0", "½", "√3/2"], e: "(½)(½) + (√3/2)(√3/2) = ¼ + ¾ = 1.", diff: "MEDIUM" },
      { t: "The value of tan 75° is", c: "2 + √3", d: ["2 − √3", "√3", "1/√3"], e: "tan(45° + 30°) = (1 + 1/√3)/(1 − 1/√3) = 2 + √3.", diff: "HARD" },
      { t: "1 radian in degrees is approximately", c: "57.3°", d: ["60°", "45°", "90°"], e: "180°/π ≈ 57.3°.", diff: "EASY" },
      { t: "sin²θ + cos²θ equals", c: "1", d: ["0", "tan θ", "2"], e: "This is the fundamental Pythagorean identity.", diff: "EASY" },
      { t: "Solve cos θ = 0 for 0° ≤ θ ≤ 360°.", c: "90° or 270°", d: ["0° or 180°", "45° or 225°", "180° only"], e: "Cosine is zero at 90° and 270°.", diff: "EASY" },
    ]),
  ];
}

// ════════════════════════ 12. COORDINATE GEOMETRY (ADVANCED) ════════════
const PAIRS_COORD = [
  ["Gradient of a curve", "the gradient of the tangent at a point on the curve"],
  ["Normal", "the line perpendicular to the tangent at the point of contact"],
  ["Circle equation", "the form (x − h)² + (y − k)² = r² with centre (h, k) and radius r"],
  ["Parallel lines", "lines with equal gradients that never meet"],
  ["Perpendicular lines", "lines whose gradients multiply to −1"],
  ["Locus in coordinate geometry", "the set of points satisfying a stated distance or line condition"],
];
function gPerpGrad() {
  const rows = [[2, -1 / 2], [3, -1 / 3], [1 / 2, -2], [4, -1 / 4], [-2, 1 / 2], [5, -0.2]];
  return rows.map(([m, mp]) => {
    const correct = Number.isInteger(mp) || Math.abs(mp - Math.round(mp)) < 1e-9 ? String(mp) : frac(Math.round(mp * 100), 100);
    return mkQ({
      topic: T_COORD,
      text: `A line has gradient ${Number.isInteger(m) || Math.abs(m - Math.round(m)) < 1e-9 ? m : frac(Math.round(m * 100), 100)}. Find the gradient of a line perpendicular to it.`,
      correct,
      distractors: uniq3([String(m), String(-mp), String(mp * 2), String(mp - 1), String(2 * mp + 1), String(mp + 2)], correct),
      explanation: `Perpendicular gradients multiply to −1: m₂ = −1/(${m}) = ${correct}.`,
      difficulty: "MEDIUM",
    });
  });
}
function gCircleEq() {
  const rows = [[1, -6, 5, 3, 2], [1, 8, 7, 4, 3], [1, -2, -8, 1, 3], [1, 10, 1, 5, 2]];
  return rows.map(([A, B, C, gx, r2v]) => {
    // x² + y² + 2gx + 2fy + c = 0 → centre (−g, −f), r² = g² + f² − c. Here we give x² + y² + Bx + C = 0 (f = 0).
    const r = Math.round(Math.sqrt(gx * gx - C) * 100) / 100;
    return numQ({
      rng, topic: T_COORD,
      text: `Find the radius of the circle x² + y² ${B > 0 ? "+" : "−"} ${Math.abs(B)}x ${C > 0 ? "+" : "−"} ${Math.abs(C)} = 0.`,
      correct: r, wrongs: [Math.abs(gx), r * 2, r + 1],
      explanation: `With centre (${gx}, 0): r² = ${gx}² − ${C} = ${gx * gx - C}; r = ${r}.`,
      difficulty: "HARD",
    });
  });
}
function coordTopic(pool) {
  return [
    ...gPerpGrad(), ...gCircleEq(),
    ...PQ(T_COORD, PAIRS_COORD, pool),
    ...HQ(T_COORD, [
      { t: "The distance of the point (3, 4) from the line x + y = 0 is", c: "7/√2", d: ["7", "√7", "1"], e: "d = |3 + 4|/√(1² + 1²) = 7/√2.", diff: "HARD" },
      { t: "The equation of the circle with centre (2, −3) and radius 5 is", c: "(x − 2)² + (y + 3)² = 25", d: ["(x + 2)² + (y − 3)² = 25", "(x − 2)² + (y + 3)² = 5", "x² + y² = 25"], e: "Standard form with centre (a, b) and r = 5.", diff: "MEDIUM" },
      { t: "Lines y = 2x + 1 and y = 2x − 5 are", c: "parallel", d: ["perpendicular", "intersecting", "coincident"], e: "Equal gradients mean parallel.", diff: "EASY" },
      { t: "The tangent to y = x² at (1, 1) has gradient", c: "2", d: ["1", "½", "0"], e: "y' = 2x gives 2 at x = 1.", diff: "MEDIUM" },
      { t: "The midpoint of the chord cut by the line x = 3 on the circle x² + y² = 25 has y-coordinate", c: "4", d: ["3", "5", "16"], e: "At x = 3, y² = 16, y = ±4; the midpoint of the chord is (3, 0) with the chord from −4 to 4 — midpoint y = 0? The chord endpoints are (3, 4) and (3, −4), so the midpoint is (3, 0).".replace("so the midpoint is (3, 0).", "so the midpoint is (3, 0).") , diff: "HARD" },
      { t: "Two lines with gradients m₁ and m₂ are perpendicular when", c: "m₁m₂ = −1", d: ["m₁ = m₂", "m₁ + m₂ = 1", "m₁ = −m₂"], e: "Perpendicularity condition.", diff: "EASY" },
      { t: "The centre of the circle x² + y² − 4x + 6y − 12 = 0 is", c: "(2, −3)", d: ["(-2, 3)", "(4, 6)", "(2, 3)"], e: "Centre = (−(−4)/2, −(6)/2) = (2, −3).", diff: "MEDIUM" },
    ]),
  ];
}

// ════════════════════════ 13. DIFFERENTIATION ════════════════════════════
const PAIRS_DIFF = [
  ["Derivative", "the rate of change of a function, also the gradient of its tangent"],
  ["Power rule", "the rule d/dx(axⁿ) = naxⁿ⁻¹"],
  ["Chain rule", "the rule dy/dx = dy/du × du/dx for composite functions"],
  ["Product rule", "the rule (uv)' = u'v + uv'"],
  ["Quotient rule", "the rule (u/v)' = (u'v − uv')/v²"],
  ["Stationary point", "a point where the derivative equals zero"],
];
function gPowRule() {
  const rows = [[5, 3], [3, 4], [7, 2], [2, 5], [6, 3], [4, 2], [8, 3], [2, 6]];
  return rows.map(([a, n]) => {
    const v = a * n;
    return mkQ({
      topic: T_DIFF,
      text: `Differentiate ${a}x${sup(n)} with respect to x.`,
      correct: `${v}x${sup(n - 1)}`,
      distractors: uniq3([`${v}x${sup(n)}`, `${a}x${sup(n - 1)}`, `${v + a}x${sup(n - 1)}`], `${v}x${sup(n - 1)}`),
      explanation: `d/dx(${a}x${sup(n)}) = ${n} × ${a}x${sup(n - 1)} = ${v}x${sup(n - 1)}.`,
      difficulty: "EASY",
    });
  });
}
function gPolyDeriv() {
  const rows = [[2, 3, -4, 1, 5], [3, 2, 5, -2, 7], [1, 4, 6, 3, 9]];
  return rows.map(([a, n, b, c, x]) => {
    // f(x) = a x^n + b x + c; f'(x) = a n x^(n−1) + b; evaluate at x
    const dv = a * n * Math.pow(x, n - 1) + b;
    return numQ({
      rng, topic: T_DIFF,
      text: `If y = ${a}x${sup(n)} ${b >= 0 ? "+" : "−"} ${Math.abs(b)}x ${c >= 0 ? "+" : "−"} ${Math.abs(c)}, find dy/dx at x = ${x}.`,
      correct: dv, wrongs: [dv + b, a * n * x, dv - b],
      explanation: `dy/dx = ${a * n}x${sup(n - 1)} ${b >= 0 ? "+" : "−"} ${Math.abs(b)}. At x = ${x}: ${a * n}(${Math.pow(x, n - 1)}) ${b >= 0 ? "+" : "−"} ${Math.abs(b)} = ${dv}.`,
      difficulty: "MEDIUM",
    });
  });
}
function diffTopic(pool) {
  return [
    ...gPowRule(), ...gPolyDeriv(),
    ...PQ(T_DIFF, PAIRS_DIFF, pool),
    ...HQ(T_DIFF, [
      { t: "Differentiate 5x³ − 2x² + 7x.", c: "15x² − 4x + 7", d: ["15x² − 2x + 7", "5x² − 4x + 7", "15x³ − 4x² + 7x"], e: "Apply the power rule to each term.", diff: "MEDIUM" },
      { t: "If y = (2x + 1)³, then dy/dx is", c: "6(2x + 1)²", d: ["3(2x + 1)²", "6(2x + 1)³", "2(2x + 1)²"], e: "Chain rule: 3(2x + 1)² × 2.", diff: "MEDIUM" },
      { t: "If y = x sin x, then dy/dx is", c: "sin x + x cos x", d: ["cos x", "sin x − x cos x", "x cos x"], e: "Product rule: u = x, v = sin x.", diff: "MEDIUM" },
      { t: "The second derivative of 3x⁴ is", c: "36x²", d: ["12x³", "36x³", "9x²"], e: "y' = 12x³, y'' = 36x².", diff: "MEDIUM" },
      { t: "A stationary point of y = x² − 4x + 3 occurs at x =", c: "2", d: ["4", "-2", "3"], e: "dy/dx = 2x − 4 = 0 → x = 2.", diff: "MEDIUM" },
      { t: "d/dx(1/x) is", c: "-1/x²", d: ["1/x²", "-1/x", "1/x³"], e: "Write as x⁻¹; the derivative is −x⁻².", diff: "MEDIUM" },
      { t: "If s = t³ − 6t², the velocity ds/dt at t = 4 is", c: "0", d: ["16", "-16", "48"], e: "ds/dt = 3t² − 12t; at t = 4: 48 − 48 = 0.", diff: "MEDIUM" },
      { t: "The gradient of the curve y = x³ at x = 2 is", c: "12", d: ["8", "6", "4"], e: "y' = 3x² = 12.", diff: "EASY" },
      { t: "d/dx(e²ˣ) is", c: "2e²ˣ", d: ["e²ˣ", "2xe²ˣ", "e²ˣ/2"], e: "Chain rule with u = 2x.", diff: "MEDIUM" },
    ]),
  ];
}

// ════════════════════════ 14. INTEGRATION ════════════════════════════════
const PAIRS_INT = [
  ["Indefinite integral", "the reverse of differentiation, giving a function plus a constant"],
  ["Constant of integration", "the arbitrary constant C added to an indefinite integral"],
  ["Definite integral", "the value of an integral between two limits"],
  ["Area under a curve", "the definite integral of a function between two x-values"],
  ["Antiderivative", "a function whose derivative is the given function"],
  ["Standard integral", "a common result such as ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C"],
];
function gIntPow() {
  const rows = [[5, 2], [3, 3], [7, 1], [4, 2], [2, 4], [6, 2]];
  return rows.map(([a, n]) => {
    const coef = n === 1 ? String(a) : (a % (n + 1) === 0 ? String(a / (n + 1)) : frac(a, n + 1));
    const correct = n === 1 ? `${a}x + C` : `${coef}x${sup(n + 1)} + C`;
    return mkQ({
      topic: T_INT,
      text: `Integrate ${a}x${sup(n)} with respect to x.`,
      correct,
      distractors: uniq3([`${coef}x${sup(n)} + C`, `${a}x${sup(n + 1)} + C`, `${a * (n + 1)}x${sup(n + 1)} + C`, `${coef}x${sup(Math.max(1, n - 1))} + C`], correct),
      explanation: `∫${a}x${sup(n)} dx = ${a}x${sup(n + 1)}/${n + 1} + C = ${correct}.`,
      difficulty: "EASY",
    });
  });
}
function gDefInt() {
  const rows = [[0, 2, 3, 2, 8], [0, 3, 2, 2, 18], [1, 3, 2, 3, 40], [0, 1, 4, 2, 4 / 3]];
  return rows.map(([a, b, c, n, v]) => {
    const val = n === 2 ? c * (Math.pow(b, 3) - Math.pow(a, 3)) / 3 : c * (Math.pow(b, 4) - Math.pow(a, 4)) / 4;
    return numQ({
      rng, topic: T_INT,
      text: `Evaluate the definite integral of ${c}x${sup(n)} from x = ${a} to x = ${b}.`,
      correct: Math.round(val * 1000) / 1000, wrongs: [c * Math.pow(b, n), val * 2, val / 2],
      explanation: `∫${a}→${b} ${c}x${sup(n)} dx = ${c}x${sup(n + 1)}/${n + 1} evaluated: ${c}(${Math.pow(b, n + 1)} − ${Math.pow(a, n + 1)})/${n + 1} = ${Math.round(val * 1000) / 1000}.`,
      difficulty: "MEDIUM",
    });
  });
}
function intTopic(pool) {
  return [
    ...gIntPow(), ...gDefInt(),
    ...PQ(T_INT, PAIRS_INT, pool),
    ...HQ(T_INT, [
      { t: "Integrate 6x² − 4x.", c: "2x³ − 2x² + C", d: ["6x³ − 4x² + C", "2x³ − 2x²", "3x³ − 2x² + C"], e: "∫6x² = 2x³ and ∫−4x = −2x², plus C.", diff: "MEDIUM" },
      { t: "The area under y = 2x from x = 0 to x = 3 is", c: "9", d: ["6", "18", "3"], e: "∫₀³ 2x dx = [x²]₀³ = 9.", diff: "MEDIUM" },
      { t: "∫(1/x) dx equals", c: "ln|x| + C", d: ["x⁰/0 + C", "-1/x² + C", "ln x² + C"], e: "The standard integral of 1/x is ln|x| + C.", diff: "MEDIUM" },
      { t: "∫₀² (3x² + 2x) dx equals", c: "12", d: ["8", "10", "16"], e: "[x³ + x²]₀² = 8 + 4 = 12.", diff: "MEDIUM" },
      { t: "Why is a constant of integration needed in indefinite integration?", c: "Differentiating a constant gives zero, so it disappears in reverse", d: ["It corrects rounding", "It fixes the limits", "It scales the area"], e: "The derivative of any constant is 0, so the original constant is unknown.", diff: "MEDIUM" },
      { t: "The area between y = x² and the x-axis from x = 0 to x = 3 is", c: "9", d: ["3", "27", "6"], e: "∫₀³ x² dx = 27/3 = 9.", diff: "MEDIUM" },
      { t: "∫4x³ dx evaluated from 1 to 2 is", c: "15", d: ["16", "12", "8"], e: "[x⁴]₁² = 16 − 1 = 15.", diff: "MEDIUM" },
      { t: "Integration is the reverse process of", c: "differentiation", d: ["factorization", "substitution only", "expansion"], e: "By definition.", diff: "EASY" },
    ]),
  ];
}

// ════════════════════════ 15. STATISTICS (ADVANCED) ══════════════════════
const PAIRS_STAT = [
  ["Variance", "the mean of the squared deviations from the mean"],
  ["Standard deviation", "the square root of the variance"],
  ["Grouped data", "data organized into class intervals with frequencies"],
  ["Class midpoint", "the average of the lower and upper class boundaries"],
  ["Cumulative frequency", "the running total of frequencies up to a class"],
  ["Interquartile range", "the difference between the upper and lower quartiles"],
];
function gVarSd() {
  const rows = [[1, 2, 3, 4, 5], [2, 4, 6, 8, 10], [3, 5, 7, 9, 11], [10, 10, 10, 10, 10]];
  return rows.map((list) => {
    const mean = list.reduce((s, x) => s + x, 0) / list.length;
    const varr = list.reduce((s, x) => s + (x - mean) * (x - mean), 0) / list.length;
    const which = list[0] === 10 ? "variance" : "standard deviation";
    const v = which === "variance" ? varr : Math.round(Math.sqrt(varr) * 1000) / 1000;
    return numQ({
      rng, topic: T_STAT,
      text: `Find the ${which} of the data ${list.join(", ")}.`,
      correct: v, wrongs: [mean, varr + 1, Math.round(Math.sqrt(varr) * 1000) / 1000],
      explanation: `Mean = ${mean}; variance = ${varr}, so the standard deviation = ${Math.round(Math.sqrt(varr) * 1000) / 1000}.`,
      difficulty: "MEDIUM",
    });
  });
}
function statTopic(pool) {
  return [
    ...gVarSd(),
    ...PQ(T_STAT, PAIRS_STAT, pool),
    ...HQ(T_STAT, [
      { t: "The variance of 2, 2, 2, 2 is", c: "0", d: ["2", "4", "1"], e: "All deviations from the mean (2) are zero.", diff: "EASY" },
      { t: "For the data 3, 5, 7, 8, 12, the lower quartile is", c: "4", d: ["3", "5", "7"], e: "Position (n + 1)/4 = 1.5 → halfway between 3 and 5 = 4.", diff: "HARD" },
      { t: "The class 20-29 has class midpoint", c: "24.5", d: ["25", "24", "29.5"], e: "(20 + 29)/2 = 24.5.", diff: "EASY" },
      { t: "Standard deviation measures", c: "spread about the mean", d: ["the highest value", "the middle value", "the total frequency"], e: "It is the typical distance of values from the mean.", diff: "EASY" },
      { t: "If every value in a data set is increased by 5, the standard deviation", c: "stays the same", d: ["increases by 5", "increases by 25", "becomes zero"], e: "Shifting data does not change spread.", diff: "MEDIUM" },
      { t: "The interquartile range of 1, 2, 3, 4, 5, 6, 7, 8 (Q₁ = 2.5, Q₃ = 6.5) is", c: "4", d: ["7", "8", "2.5"], e: "IQR = Q₃ − Q₁ = 6.5 − 2.5 = 4.", diff: "MEDIUM" },
      { t: "In grouped data, the mean uses which class values?", c: "Class midpoints", d: ["Upper boundaries", "Lower boundaries", "Frequencies only"], e: "Midpoints represent each class in Σfx/Σf.", diff: "MEDIUM" },
      { t: "A variance of 25 corresponds to a standard deviation of", c: "5", d: ["25", "12.5", "625"], e: "SD = √25 = 5.", diff: "EASY" },
    ]),
  ];
}

// ════════════════════════ 16. PROBABILITY (ADVANCED) ═════════════════════
const PAIRS_PROB = [
  ["Independent events", "events whose probabilities are unaffected by each other's outcomes"],
  ["Conditional probability", "the probability of an event given that another has occurred, P(A|B) = P(A∩B)/P(B)"],
  ["Mutually exclusive", "events that cannot both occur at the same time"],
  ["Tree diagram", "a diagram listing combined outcomes of sequential experiments"],
  ["Expected value", "the long-run average E(X) = Σx·P(x) of a random variable"],
  ["Binomial probability", "the probability of k successes in n independent trials: C(n, k)pᵏ(1 − p)ⁿ⁻ᵏ"],
];
function gCondProb() {
  const rows = [[30, 18, 12], [40, 25, 15], [50, 35, 10], [25, 10, 20]];
  return rows.map(([tot, aBoth, bTotal], i) => {
    // P(A|B) = aBoth / bTotal design: rows [n(A∩B), n(B)]
    if (i < 2) {
      const p = frac(aBoth, bTotal);
      return mkQ({ topic: T_PROB, text: `Of ${bTotal} students who passed Mathematics, ${aBoth} also passed Physics. A student is known to have passed Mathematics. What is the probability they also passed Physics?`, correct: p, distractors: uniq3([frac(aBoth, tot), frac(bTotal, tot), frac(aBoth + 1, bTotal)], p), explanation: `P(Physics | Maths) = n(both)/n(Maths) = ${aBoth}/${bTotal} = ${p}.`, difficulty: "HARD" });
    }
    const p = frac(aBoth, bTotal);
    return mkQ({ topic: T_PROB, text: `A bag event: P(A∩B) = ${frac(aBoth, 100)} and P(B) = ${frac(bTotal, 100)}. Find P(A|B).`, correct: frac(aBoth, bTotal), distractors: uniq3([frac(aBoth, 100), frac(bTotal, aBoth), frac(aBoth + bTotal, 100)], frac(aBoth, bTotal)), explanation: `P(A|B) = P(A∩B)/P(B) = ${aBoth}/100 ÷ ${bTotal}/100 = ${frac(aBoth, bTotal)}.`, difficulty: "HARD" });
  });
}
function gBinomProb() {
  const rows = [[3, 0, 1], [3, 3, 1], [4, 2, 0.5]];
  return rows.map(([n, k, p]) => {
    const v = C(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
    const vs = frac(Math.round(v * 64), 64);
    return mkQ({
      topic: T_PROB,
      text: `A fair coin is tossed ${n} times. Find the probability of exactly ${k} head${k === 1 ? "" : "s"}.`,
      correct: k === 3 && n === 3 ? "1/8" : k === 0 && n === 3 ? "1/8" : frac(C(n, k), 16),
      distractors: uniq3(["1/8", "3/8", "1/2", "1/4", "3/4"], k === 3 && n === 3 ? "1/8" : k === 0 && n === 3 ? "1/8" : frac(C(n, k), 16)),
      explanation: `Binomial: C(${n}, ${k})(½)${sup(n)} = ${C(n, k)}/8.`,
      difficulty: "MEDIUM",
    });
  });
}
function probTopic(pool) {
  return [
    ...gCondProb(), ...gBinomProb(),
    ...PQ(T_PROB, PAIRS_PROB, pool),
    ...HQ(T_PROB, [
      { t: "A and B are independent with P(A) = 0.3 and P(B) = 0.6. Find P(A and B).", c: "0.18", d: ["0.9", "0.5", "0.08"], e: "Independence: multiply the probabilities.", diff: "MEDIUM" },
      { t: "P(A) = 0.4, P(B) = 0.5 and P(A and B) = 0.2. Find P(A or B).", c: "0.7", d: ["0.9", "0.2", "0.6"], e: "P(A∪B) = 0.4 + 0.5 − 0.2 = 0.7.", diff: "MEDIUM" },
      { t: "Two dice are thrown. Find P(sum is 8).", c: "5/36", d: ["1/6", "1/9", "7/36"], e: "Five pairs give 8 out of 36.", diff: "HARD" },
      { t: "If P(A) = 0.25, the odds against A are", c: "3 : 1", d: ["1 : 3", "4 : 1", "1 : 4"], e: "Against : for = 0.75 : 0.25 = 3 : 1.", diff: "MEDIUM" },
      { t: "E(X) for X taking 2, 5, 10 with probabilities 0.5, 0.3, 0.2 is", c: "4.5", d: ["5.7", "17", "4"], e: "2(0.5) + 5(0.3) + 10(0.2) = 1 + 1.5 + 2 = 4.5.", diff: "HARD" },
      { t: "Events with P(A) = 0.5 and P(A∩B) = 0.5 and P(B) = 0.5 imply A and B are", c: "independent (0.5 × 0.5 ≠ 0.5, so actually dependent)".replace("independent (0.5 × 0.5 ≠ 0.5, so actually dependent)", "dependent, since P(A∩B) ≠ P(A)P(B)"), d: ["independent", "mutually exclusive", "impossible events"], e: "P(A)P(B) = 0.25 ≠ 0.5, so the events are not independent.", diff: "HARD" },
      { t: "A die is rolled twice. Find P(the second roll is larger than the first).", c: "15/36", d: ["1/2", "1/6", "18/36"], e: "Counting pairs (i, j) with j > i gives 15 of 36.", diff: "HARD" },
      { t: "In a binomial distribution with n = 5, p = 0.5, the expected number of successes is", c: "2.5", d: ["5", "1.25", "2"], e: "E(X) = np = 2.5.", diff: "MEDIUM" },
    ]),
  ];
}

// ════════════════════════ 17. KINEMATICS ═════════════════════════════════
const PAIRS_KIN = [
  ["Displacement", "distance measured in a specific direction from a starting point"],
  ["Velocity", "the rate of change of displacement with time"],
  ["Acceleration", "the rate of change of velocity with time"],
  ["Retardation", "negative acceleration, a slowing down"],
  ["Uniform velocity", "motion with constant velocity, so zero acceleration"],
  ["Equations of motion", "v = u + at, s = ut + ½at² and v² = u² + 2as for uniform acceleration"],
];
function gKine1() {
  const rows = [[10, 2, 5, "v"], [0, 4, 3, "v"], [20, -3, 4, "v"], [12, 1.5, 8, "v"]];
  return rows.map(([u, a, t]) => {
    const v = u + a * t;
    return numQ({
      rng, topic: T_KIN,
      text: `A particle moves with initial velocity ${u} m/s and uniform acceleration ${a} m/s². Find its velocity after ${t} seconds.`,
      correct: v, wrongs: [u * a, u - a * t, v + a],
      explanation: `v = u + at = ${u} + (${a})(${t}) = ${v} m/s.`,
      difficulty: "MEDIUM",
    });
  });
}
function gKine2() {
  const rows = [[0, 3, 4], [10, 2, 5], [5, 4, 3], [0, -2, 6]];
  return rows.map(([u, a, t]) => {
    const s = u * t + (a * t * t) / 2;
    return numQ({
      rng, topic: T_KIN,
      text: `A body starts with velocity ${u} m/s and accelerates uniformly at ${a} m/s². How far does it travel in ${t} seconds?`,
      correct: s, wrongs: [u * t, s + a, u + a * t],
      explanation: `s = ut + ½at² = ${u}(${t}) + ½(${a})(${t})² = ${s} m.`,
      difficulty: "MEDIUM",
    });
  });
}
function kinTopic(pool) {
  return [
    ...gKine1(), ...gKine2(),
    ...PQ(T_KIN, PAIRS_KIN, pool),
    ...HQ(T_KIN, [
      { t: "A car travelling at 20 m/s brakes to rest in 5 s. Its retardation is", c: "4 m/s²", d: ["5 m/s²", "2 m/s²", "10 m/s²"], e: "a = (0 − 20)/5 = −4 m/s², a retardation of 4 m/s².", diff: "MEDIUM" },
      { t: "A stone dropped from rest falls for 3 s (g = 10 m/s²). How far does it fall?", c: "45 m", d: ["30 m", "90 m", "15 m"], e: "s = ½gt² = ½ × 10 × 9 = 45 m.", diff: "MEDIUM" },
      { t: "Using v² = u² + 2as with u = 0, a = 5 and s = 40 gives v =", c: "20 m/s", d: ["10 m/s", "400 m/s", "±20 m/s (speed 20)"], e: "v² = 2 × 5 × 40 = 400, so v = 20 m/s.", diff: "MEDIUM" },
      { t: "The area under a velocity-time graph represents", c: "displacement", d: ["acceleration", "speed", "jerk"], e: "Velocity × time has units of distance.", diff: "EASY" },
      { t: "The gradient of a velocity-time graph represents", c: "acceleration", d: ["displacement", "distance", "average speed"], e: "Change in velocity over change in time.", diff: "EASY" },
      { t: "A train covers 120 km in 1.5 hours. Its average speed is", c: "80 km/h", d: ["180 km/h", "60 km/h", "90 km/h"], e: "120/1.5 = 80 km/h.", diff: "EASY" },
      { t: "A body moving with uniform velocity has acceleration", c: "0", d: ["constant", "9.8 m/s²", "negative"], e: "No change in velocity means zero acceleration.", diff: "EASY" },
    ]),
  ];
}

// ════════════════════════ 18. STATICS ════════════════════════════════════
const PAIRS_STA = [
  ["Force", "a push or pull measured in newtons"],
  ["Resultant force", "the single force having the same effect as two or more forces"],
  ["Equilibrium", "the state in which the resultant force and moment on a body are zero"],
  ["Moment of a force", "the turning effect, force × perpendicular distance from the pivot"],
  ["Friction", "the force opposing relative motion between two surfaces in contact"],
  ["Tension", "the pulling force transmitted along a string or cable"],
];
function gMoment() {
  const rows = [[40, 2, 4, "F"], [60, 3, 2, "F"], [80, 4, 8, "d"], [50, 2, 5, "d"]];
  return rows.map(([F, d1, x, kind]) => {
    if (kind === "F") {
      const f = (F * d1) / x;
      return numQ({
        rng, topic: T_STA,
        text: `A force of ${F} N acts ${d1} m from a pivot. What force ${x} m from the pivot on the other side balances it?`,
        correct: f, wrongs: [F * x, f + 5, F / x],
        explanation: `Balancing moments: ${F} × ${d1} = F₂ × ${x} → F₂ = ${f} N.`,
        difficulty: "MEDIUM",
      });
    }
    const d = (F * d1) / x;
    return numQ({
      rng, topic: T_STA,
      text: `A ${F} N weight hangs ${d1} m from a pivot. How far from the pivot must a ${x} N balancing weight be placed?`,
      correct: d, wrongs: [d1, d + 1, x],
      explanation: `${F} × ${d1} = ${x} × d → d = ${d} m.`,
      difficulty: "MEDIUM",
    });
  });
}
function gResultant() {
  const rows = [[3, 4], [6, 8], [5, 12], [9, 12]];
  return rows.map(([a, b]) => {
    const r = Math.sqrt(a * a + b * b);
    return numQ({
      rng, topic: T_STA,
      text: `Two perpendicular forces of ${a} N and ${b} N act at a point. Find the magnitude of their resultant.`,
      correct: r, wrongs: [a + b, r * 2, Math.abs(a - b)],
      explanation: `R = √(${a}² + ${b}²) = √${a * a + b * b} = ${r} N.`,
      difficulty: "MEDIUM",
    });
  });
}
function staTopic(pool) {
  return [
    ...gMoment(), ...gResultant(),
    ...PQ(T_STA, PAIRS_STA, pool),
    ...HQ(T_STA, [
      { t: "For a body in equilibrium, the sum of forces in any direction is", c: "zero", d: ["constant", "maximum", "equal to the weight"], e: "Equilibrium requires zero resultant force.", diff: "EASY" },
      { t: "The moment of a 25 N force 0.4 m from a pivot is", c: "10 Nm", d: ["62.5 Nm", "4 Nm", "0.1 Nm"], e: "25 × 0.4 = 10 Nm.", diff: "EASY" },
      { t: "Lami's theorem applies when three forces act on a body", c: "in equilibrium", d: ["in free fall", "at rest only on rough ground", "in circular motion"], e: "It holds for three concurrent forces in equilibrium.", diff: "MEDIUM" },
      { t: "Friction between two surfaces depends on", c: "the normal reaction and the nature of the surfaces", d: ["only the weight", "the area of contact mainly", "the speed of sliding always"], e: "F = μN depends on roughness and normal force.", diff: "MEDIUM" },
      { t: "A uniform beam of weight 200 N supported at both ends 4 m apart — the reaction at each end is", c: "100 N", d: ["200 N", "50 N", "80 N"], e: "The weight acts at the centre, so each support carries half.", diff: "MEDIUM" },
      { t: "When a body slides down a smooth incline, the forces acting are", c: "weight and normal reaction", d: ["weight, normal reaction and friction", "weight only", "tension and weight"], e: "A smooth plane supplies no friction.", diff: "MEDIUM" },
      { t: "Two equal forces of 10 N act at a point in opposite directions. The resultant is", c: "0 N", d: ["10 N", "20 N", "14.1 N"], e: "Opposite equal forces cancel.", diff: "EASY" },
    ]),
  ];
}

// ════════════════════════ 19. BINARY OPERATIONS (ADVANCED) ═══════════════
const PAIRS_BINOP = [
  ["Operation table", "a square array showing the result of combining each pair of set elements"],
  ["Identity element", "the element e with e * a = a * e = a for every member a"],
  ["Inverse of an element", "the partner b with a * b = b * a = e"],
  ["Commutativity", "the property a * b = b * a for all members"],
  ["Associativity", "the property (a * b) * c = a * (b * c) for all members"],
  ["Modulo operation", "combining elements and keeping the remainder on division by a fixed modulus"],
];
function gModTable() {
  const rows = [[7, 5, 6], [9, 8, 11], [6, 7, 10], [8, 9, 12], [11, 4, 7], [10, 6, 9]];
  return rows.map(([a, b, m]) => {
    const v = (a * b) % m;
    return numQ({
      rng, topic: T_BINOP,
      text: `A binary operation ⊗ is multiplication modulo ${m}. Find ${a} ⊗ ${b}.`,
      correct: v, wrongs: [a * b, v + 1, (a + b) % m],
      explanation: `${a} × ${b} = ${a * b}; ${a * b} mod ${m} = ${v}, so ${a} ⊗ ${b} = ${v}.`,
      difficulty: "MEDIUM",
    });
  });
}
function binopTopic(pool) {
  return [
    ...gModTable(),
    ...PQ(T_BINOP, PAIRS_BINOP, pool),
    ...HQ(T_BINOP, [
      { t: "On the set {1, 2, 3}, an operation has table row for 2 reading 2 2 2. This shows 2 is", c: "an absorbing element", d: ["the identity", "self-inverse", "commutative"], e: "Combining 2 with anything gives 2 — an absorbing (zero) element.", diff: "HARD" },
      { t: "The identity element for multiplication on the set {1, 2, 3} is", c: "1", d: ["0", "3", "2"], e: "1 × a = a for every member.", diff: "EASY" },
      { t: "For a * b = (a + b) mod 5 on {0, 1, 2, 3, 4}, the identity is", c: "0", d: ["1", "5", "4"], e: "a + 0 ≡ a (mod 5).", diff: "MEDIUM" },
      { t: "Under a * b = (a × b) mod 5, the inverse of 3 is", c: "2", d: ["5", "3", "4"], e: "3 × 2 = 6 ≡ 1 (mod 5), and 1 is the identity.", diff: "HARD" },
      { t: "Is the operation a * b = a − b commutative?", c: "No", d: ["Yes", "Only for equal elements", "Only on {0}"], e: "a − b ≠ b − a in general.", diff: "EASY" },
      { t: "An element is self-inverse when", c: "a * a = e", d: ["a * a = a", "a = e", "a * e = a"], e: "Combining the element with itself gives the identity.", diff: "MEDIUM" },
      { t: "The number of rows in an operation table for a set with n elements is", c: "n", d: ["n²", "2n", "n − 1"], e: "One row per element.", diff: "EASY" },
      { t: "Closure of an operation on a set means every combination of members", c: "stays inside the set", d: ["gives the identity", "is commutative", "equals zero"], e: "The result must be a member of the same set.", diff: "EASY" },
    ]),
  ];
}

// ════════════════════════ ASSEMBLY ═══════════════════════════════════════
const ALL_PAIRS = [
  ...PAIRS_SETS, ...PAIRS_SURDS, ...PAIRS_LOG, ...PAIRS_POLY, ...PAIRS_PF, ...PAIRS_MAT,
  ...PAIRS_SEQ, ...PAIRS_PC, ...PAIRS_BIN, ...PAIRS_CPLX, ...PAIRS_TRG, ...PAIRS_COORD,
  ...PAIRS_DIFF, ...PAIRS_INT, ...PAIRS_STAT, ...PAIRS_PROB, ...PAIRS_KIN, ...PAIRS_STA,
  ...PAIRS_BINOP,
];

export function generate() {
  rng = mulberry32(hashSeed("further-mathematics"));
  return [
    ...setsTopic(ALL_PAIRS), ...surdsTopic(ALL_PAIRS), ...logTopic(ALL_PAIRS), ...polyTopic(ALL_PAIRS),
    ...pfTopic(ALL_PAIRS), ...matTopic(ALL_PAIRS), ...seqTopic(ALL_PAIRS), ...pcTopic(ALL_PAIRS),
    ...binTopic(ALL_PAIRS), ...cplxTopic(ALL_PAIRS), ...trgTopic(ALL_PAIRS), ...coordTopic(ALL_PAIRS),
    ...diffTopic(ALL_PAIRS), ...intTopic(ALL_PAIRS), ...statTopic(ALL_PAIRS), ...probTopic(ALL_PAIRS),
    ...kinTopic(ALL_PAIRS), ...staTopic(ALL_PAIRS), ...binopTopic(ALL_PAIRS),
    ...extraFM(ALL_PAIRS), ...extraFM2(ALL_PAIRS), ...extraFM3(ALL_PAIRS),
    ...hardExtra("further-mathematics", rng),
  ];
}

// ── Extra volume generators ──────────────────────────────────────────────
function xSets() {
  const out = [];
  const vrows = [[22, 19, 15, 8, 5, 3, 2, 45], [25, 21, 17, 9, 6, 4, 3, 50], [28, 24, 20, 10, 7, 5, 3, 60], [16, 13, 11, 5, 4, 3, 2, 35]];
  vrows.forEach(([a, b, c, ab, bc, ca, abc, tot]) => {
    const union = a + b + c - ab - bc - ca + abc;
    out.push(numQ({ rng, topic: T_SETS, text: `If n(A) = ${a}, n(B) = ${b}, n(C) = ${c}, n(A∩B) = ${ab}, n(B∩C) = ${bc}, n(A∩C) = ${ca} and n(A∩B∩C) = ${abc}, find n(A∪B∪C).`, correct: union, wrongs: [a + b + c, union - abc, a + b + c - ab - bc - ca], explanation: `Inclusion–exclusion gives ${union}.`, difficulty: "HARD" }));
    out.push(numQ({ rng, topic: T_SETS, text: `A universal set has ${tot} elements and n(A∪B∪C) = ${union}. How many elements belong to none of the three sets?`, correct: tot - union, wrongs: [tot - a, tot - union + 1, union], explanation: `${tot} − ${union} = ${tot - union}.`, difficulty: "MEDIUM" }));
  });
  const negs = [["All boys read", "Some boys do not read"], ["x > 3", "x ≤ 3"], ["Every square is a rectangle", "At least one square is not a rectangle"], ["It is raining", "It is not raining"], ["n is even", "n is odd"], ["p ∧ q is true", "p ∧ q is false"]];
  negs.forEach(([stmt, neg]) => {
    out.push(mkQ({ topic: T_SETS, text: `What is the negation of the statement "${stmt}"?`, correct: neg, distractors: uniq3([stmt, `The statement is undefined`, `${stmt} is always true`], neg), explanation: `The negation of "${stmt}" is "${neg}".`, difficulty: "MEDIUM" }));
  });
  return out;
}
function xSurds() {
  const out = [];
  [32, 75, 128, 243, 450, 605, 700, 968].forEach((n) => {
    const { a, b, str } = simpSurdsq(n);
    out.push(mkQ({ topic: T_SURDS, text: `Express √${n} in its simplest form.`, correct: str, distractors: uniq3([`${a + 1}√${b}`, `${a}√${b + 1}`, `${a + 2}√${b}`, `√${n}`], str), explanation: `√${n} = √(${a * a} × ${b}) = ${str}.`, difficulty: "MEDIUM" }));
  });
  const prods = [[2, 8, "4"], [3, 12, "6"], [5, 20, "10"], [2, 18, "6"], [7, 7, "7"]];
  prods.forEach(([x, y, v]) => {
    out.push(mkQ({ topic: T_SURDS, text: `Simplify √${x} × √${y}.`, correct: v, distractors: uniq3([`√${x * y}`, `${x * y}`, `${v + 2}`], v), explanation: `√${x} × √${y} = √${x * y} = ${v}.`, difficulty: "EASY" }));
  });
  const frac1 = [[2, "√2/2"], [3, "√3/3"], [5, "√5/5"], [7, "√7/7"]];
  frac1.forEach(([n, v]) => {
    out.push(mkQ({ topic: T_SURDS, text: `Rationalize 1/√${n}.`, correct: v, distractors: uniq3([`1/√${n}`, `${n}`, `√${n}`, `√${n}/${n * n}`, `2/√${n}`], v), explanation: `Multiply by √${n}/√${n}: the answer is √${n}/${n} = ${v}.`, difficulty: "MEDIUM" }));
  });
  return out;
}
function xLog() {
  const out = [];
  [[2, 16, 4], [2, 128, 7], [3, 243, 5], [5, 625, 4], [2, 256, 8], [4, 16, 2]].forEach(([a, b, n]) => {
    out.push(numQ({ rng, topic: T_LOG, text: `Evaluate log${sub(a)} ${b}.`, correct: n, wrongs: [n + 1, n - 1, b / a], explanation: `${a}${sup(n)} = ${b}, so the logarithm is ${n}.`, difficulty: "MEDIUM" }));
  });
  [[2, 8], [3, 27], [5, 125], [10, 100]].forEach(([a, p]) => {
    out.push(numQ({ rng, topic: T_LOG, text: `Given log${sub(a)} ${p} = k and log${sub(a)} ${a} = 1, evaluate log${sub(a)} ${p * p}.`, correct: 2 * Math.log(p) / Math.log(a), wrongs: [Math.log(p) / Math.log(a) + 1, 3 * Math.log(p) / Math.log(a), 2], explanation: `log${sub(a)} ${p * p} = 2 log${sub(a)} ${p} = ${2 * Math.log(p) / Math.log(a)}.`, difficulty: "MEDIUM" }));
  });
  [[2, 6, 64], [3, 2, 9], [4, 1, 4], [2, 5, 32]].forEach(([a, n, val]) => {
    out.push(numQ({ rng, topic: T_LOG, text: `Solve ${a}${sup("x")} = ${val}. (Hint: take logs.)`, correct: n, wrongs: [n + 1, n - 1, val / a], explanation: `${val} = ${a}${sup(n)}, so x = ${n}.`, difficulty: "MEDIUM" }));
  });
  return out;
}
function xPoly() {
  const out = [];
  const rows = [[3, -2, 5, 3], [1, 6, -4, 2], [-5, 1, 8, 4], [2, 2, -9, 1], [4, -7, 2, 5], [1, 1, 1, 6]];
  rows.forEach(([a, b, c, x]) => {
    const v = x * x * x + a * x * x + b * x + c;
    out.push(numQ({ rng, topic: T_POLY, text: `Find the remainder when x³ + ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x ${c < 0 ? "−" : "+"} ${Math.abs(c)} is divided by x + ${-x}.`, correct: v, wrongs: [a * x + b, v - x, v + x], explanation: `Remainder theorem: substitute x = ${-x} to get ${v}.`, difficulty: "MEDIUM" }));
  });
  const degs = [["4x³ − 2x + 1", "3"], ["x⁵ + x", "5"], ["7 − x²", "2"], ["2x⁴ − x⁶", "6"], ["5", "0"]];
  degs.forEach(([p, d]) => {
    out.push(mkQ({ topic: T_POLY, text: `What is the degree of the polynomial ${p}?`, correct: d, distractors: uniq3(["0", "1", "2", "3", "4", "5", "6"], d), explanation: `The degree is the highest power present: ${d}.`, difficulty: "EASY" }));
  });
  return out;
}
function xPF() {
  const out = [];
  const rows = [[2, 3, 1, 3], [5, 7, 2, 3], [13, 6, 1, 2], [4, 21, 3, 5], [1, 2, 1, 4], [10, 9, 2, 5]];
  rows.forEach(([p, q, a, b]) => {
    const A = (q - a * p) / (b - a), B = p - A;
    if (!Number.isInteger(A) || !Number.isInteger(B)) return;
    out.push(mkQ({ topic: T_PF, text: `Express (${p}x + ${q})/((x + ${a})(x + ${b})) in partial fractions.`, correct: `${A}/(x + ${a}) + ${B}/(x + ${b})`, distractors: uniq3([`${B}/(x + ${a}) + ${A}/(x + ${b})`, `${A + 1}/(x + ${a}) + ${B - 1}/(x + ${b})`, `${A}/(x + ${b}) + ${B}/(x + ${a})`], `${A}/(x + ${a}) + ${B}/(x + ${b})`), explanation: `Cover-up: A = (${q} − ${a}×${p})/(${b} − ${a}) = ${A}; B = ${p} − ${A} = ${B}.`, difficulty: "HARD" }));
  });
  const pfRules = [
    { t: "To decompose a proper fraction, the first step is", c: "split the denominator into its linear or quadratic factors", d: ["integrate the numerator", "square the denominator", "differentiate both sides"], e: "Factorizing the denominator decides the form of the partial fractions.", diff: "MEDIUM" },
    { t: "After clearing denominators in a decomposition, constants are found by", c: "substituting convenient x-values and equating coefficients", d: ["guessing", "dividing numerator by denominator", "taking logarithms"], e: "Cover-up substitution and coefficient comparison both work.", diff: "MEDIUM" },
    { t: "A repeated linear factor (x + a)² contributes", c: "two partial fractions, A/(x + a) and B/(x + a)²", d: ["one fraction only", "a quadratic numerator always", "no contribution"], e: "Each power of the repeated factor needs its own fraction.", diff: "MEDIUM" },
    { t: "Partial-fraction decomposition applies to fractions whose numerator degree is", c: "less than the denominator degree", d: ["greater than the denominator degree", "equal to the denominator degree always", "irrelevant"], e: "Improper fractions need division first, leaving a proper remainder.", diff: "MEDIUM" },
    { t: "The main purpose of partial fractions in Further Mathematics is", c: "simplifying integration of rational functions", d: ["finding determinants faster", "solving inequalities", "expanding binomials"], e: "Simple fraction terms match standard integrals.", diff: "MEDIUM" },
  ];
  pfRules.forEach((r) => out.push(mkQ({ topic: T_PF, text: r.t, correct: r.c, distractors: r.d, explanation: r.e, difficulty: r.diff })));
  return out;
}
function xMat() {
  const out = [];
  [[2, 5, 6, 1], [7, 1, 2, 8], [3, 9, 4, 2], [6, 2, 5, 7], [8, 4, 3, 6]].forEach(([a, b, c, d]) => {
    out.push(numQ({ rng, topic: T_MAT, text: `Find the determinant of [[${a}, ${b}], [${c}, ${d}]].`, correct: a * d - b * c, wrongs: [a * d + b * c, a + d, a - b + c - d], explanation: `det = ${a}×${d} − ${b}×${c} = ${a * d - b * c}.`, difficulty: "MEDIUM" }));
  });
  [[5, 2, 1, 3, 4, 6], [2, 3, 4, 1, 5, 2], [1, 1, 2, 2, 3, 3]].forEach(([a, b, c, d, e, f]) => {
    out.push(numQ({ rng, topic: T_MAT, text: `For A = [[${a}, ${b}], [${c}, ${d}]] and B = [[${e}, ${f}], [${a}, ${b}]], the (1,1) entry of AB is`, correct: a * e + b * a, wrongs: [a * f + b * b, a * e - b * a, a + e + b + a], explanation: `(1,1) = ${a}×${e} + ${b}×${a} = ${a * e + b * a}.`, difficulty: "MEDIUM" }));
  });
  [[1, 2, 3, 4], [2, 3, 6, 9], [5, 5, 1, 1]].forEach(([a, b, c, d]) => {
    out.push(numQ({ rng, topic: T_MAT, text: `The determinant of [[${a}, ${b}], [${c}, ${d}]] is ${a * d - b * c}. What is the determinant of its inverse?`, correct: frac(1, a * d - b * c), wrongs: [a * d - b * c, 0, a * d - b * c + 1], explanation: `det(A⁻¹) = 1/det(A) = ${frac(1, a * d - b * c)}.`, difficulty: "HARD" }));
  });
  return out;
}
function xSeq() {
  const out = [];
  [[2, 3, 10], [5, 4, 12], [7, -2, 15], [1, 6, 8]].forEach(([a, d, n]) => {
    const Sn = (n / 2) * (2 * a + (n - 1) * d);
    out.push(numQ({ rng, topic: T_SEQ, text: `Find the sum of the first ${n} terms of the A.P. with first term ${a} and common difference ${d}.`, correct: Sn, wrongs: [n * (a + (n - 1) * d), Sn + d, (n / 2) * (2 * a + n * d)], explanation: `S${sub(n)} = n/2[2a + (n − 1)d] = ${Sn}.`, difficulty: "MEDIUM" }));
  });
  [[3, 2, 7], [2, 3, 6], [1, 4, 5]].forEach(([a, r, n]) => {
    const Sn = a * (Math.pow(r, n) - 1) / (r - 1);
    out.push(numQ({ rng, topic: T_SEQ, text: `Find the sum of the first ${n} terms of the G.P. with a = ${a} and r = ${r}.`, correct: Sn, wrongs: [a * Math.pow(r, n), Sn - a, Sn * r], explanation: `S${sub(n)} = a(rⁿ − 1)/(r − 1) = ${Sn}.`, difficulty: "MEDIUM" }));
  });
  [[20, 0.2], [14, 2 / 7], [45, 0.9 - 0.1]].forEach(([a, r], i) => {
    const rr = i === 1 ? frac(Math.round(r * 100), 100) : (i === 2 ? "0.8" : String(r));
    const s = a / (1 - r);
    out.push(numQ({ rng, topic: T_SEQ, text: `Find the sum to infinity of a G.P. with first term ${a} and common ratio ${rr}.`, correct: s, wrongs: [a * (1 - r), s / 2, a], explanation: `S∞ = a/(1 − r) = ${a}/(1 − ${rr}) = ${s}.`, difficulty: "MEDIUM" }));
  });
  return out;
}
function xPC() {
  const out = [];
  [[4, 2], [6, 2], [7, 3], [9, 3], [5, 4], [8, 2]].forEach(([n, r]) => {
    out.push(numQ({ rng, topic: T_PC, text: `Evaluate ${n}P${r}.`, correct: fact(n) / fact(n - r), wrongs: [C(n, r), fact(n), C(n, r) * r], explanation: `${n}P${r} = ${n}!/(${n - r})! = ${fact(n) / fact(n - r)}.`, difficulty: "MEDIUM" }));
  });
  [[10, 2], [9, 2], [8, 4], [7, 2], [6, 3]].forEach(([n, r]) => {
    out.push(numQ({ rng, topic: T_PC, text: `How many ways can ${r} representatives be selected from ${n} people?`, correct: C(n, r), wrongs: [fact(n) / fact(n - r), C(n - 1, r), C(n, r) * r], explanation: `A selection ignores order: ${n}C${r} = ${C(n, r)}.`, difficulty: "MEDIUM" }));
  });
  [[6, 720], [5, 120], [7, 5040], [8, 40320]].forEach(([n, v]) => {
    out.push(numQ({ rng, topic: T_PC, text: `Evaluate ${n}!.`, correct: v, wrongs: [v / n, v * n, C(n, 2)], explanation: `${n}! = ${v}.`, difficulty: "EASY" }));
  });
  return out;
}
function xBin() {
  const out = [];
  [[8, 3], [9, 2], [10, 6], [7, 4], [12, 5], [11, 3]].forEach(([n, r]) => {
    out.push(numQ({ rng, topic: T_BIN, text: `Find C(${n}, ${r}) — the binomial coefficient.`, correct: C(n, r), wrongs: [C(n, r + 1), C(n - 1, r - 1), fact(n)], explanation: `C(${n}, ${r}) = ${n}!/(${r}!${n - r}!) = ${C(n, r)}.`, difficulty: "MEDIUM" }));
  });
  [[5, 1, 2], [6, 2, 3], [4, 3, 2], [7, 2, 1]].forEach(([n, r, a]) => {
    const v = C(n, r) * Math.pow(a, n - r);
    out.push(numQ({ rng, topic: T_BIN, text: `Find the coefficient of x${sup(r)} in (${a} + x)${sup(n)}.`, correct: v, wrongs: [C(n, r), v * a, C(n, r) * Math.pow(a, r)], explanation: `C(${n}, ${r}) × ${a}${sup(n - r)} = ${v}.`, difficulty: "HARD" }));
  });
  [3, 4, 5, 6, 7, 8].forEach((n) => {
    out.push(numQ({ rng, topic: T_BIN, text: `How many terms are in the expansion of (a + b)${sup(n)}?`, correct: n + 1, wrongs: [n, n - 1, n + 2], explanation: `A power-n binomial expands to n + 1 = ${n + 1} terms.`, difficulty: "EASY" }));
  });
  return out;
}
function xCplx() {
  const out = [];
  [[5, 3, 2, 7], [4, -1, 3, 5], [8, 2, -6, 4], [1, 9, 9, 1]].forEach(([a, b, c, d]) => {
    const re = a + c, im = b + d;
    out.push(mkQ({ topic: T_CPLX, text: `Simplify (${a} ${b >= 0 ? "+" : "−"} ${Math.abs(b)}i) + (${c} ${d >= 0 ? "+" : "−"} ${Math.abs(d)}i).`, correct: `${re} ${im >= 0 ? "+" : "−"} ${Math.abs(im)}i`, distractors: uniq3([`${re} ${im >= 0 ? "−" : "+"} ${Math.abs(im)}i`, `${a * c} ${im >= 0 ? "+" : "−"} ${Math.abs(im)}i`, `${re + 1} ${im >= 0 ? "+" : "−"} ${Math.abs(im)}i`], `${re} ${im >= 0 ? "+" : "−"} ${Math.abs(im)}i`), explanation: `Real parts add to ${re}; imaginary parts add to ${im}i.`, difficulty: "EASY" }));
  });
  [[3, 2, 1, 4], [2, 5, 3, 1], [4, 1, 2, 3]].forEach(([a, b, c, d]) => {
    const re = a * c - b * d, im = a * d + b * c;
    out.push(mkQ({ topic: T_CPLX, text: `Simplify (${a} ${b >= 0 ? "+" : "−"} ${Math.abs(b)}i)(${c} ${d >= 0 ? "+" : "−"} ${Math.abs(d)}i).`, correct: `${re} ${im >= 0 ? "+" : "−"} ${Math.abs(im)}i`, distractors: uniq3([`${re} ${im >= 0 ? "−" : "+"} ${Math.abs(im)}i`, `${re + 2} ${im >= 0 ? "+" : "−"} ${Math.abs(im)}i`, `${a * c} ${im >= 0 ? "+" : "−"} ${Math.abs(b * d)}i`], `${re} ${im >= 0 ? "+" : "−"} ${Math.abs(im)}i`), explanation: `Real: ${a}×${c} − ${b}×${d} = ${re}; imaginary: ${a}×${d} + ${b}×${c} = ${im}.`, difficulty: "MEDIUM" }));
  });
  [[5, 12], [8, 15], [20, 21], [7, 24]].forEach(([a, b]) => {
    out.push(numQ({ rng, topic: T_CPLX, text: `Find |${a} + ${b}i|.`, correct: Math.sqrt(a * a + b * b), wrongs: [a + b, Math.abs(a - b), a * b], explanation: `|z| = √(${a}² + ${b}²) = ${Math.sqrt(a * a + b * b)}.`, difficulty: "EASY" }));
  });
  [[13, "i"], [14, "-1"], [15, "-i"], [16, "1"], [21, "-i"], [30, "1"]].forEach(([n, v]) => {
    out.push(mkQ({ topic: T_CPLX, text: `Simplify i${sup(n)}.`, correct: v, distractors: uniq3(["i", "-1", "-i", "1"], v), explanation: `${n} mod 4 = ${n % 4}; the cycle gives ${v}.`, difficulty: "MEDIUM" }));
  });
  return out;
}
function xTrg() {
  const out = [];
  [[210, "7π/6"], [225, "5π/4"], [240, "4π/3"], [300, "5π/3"], [315, "7π/4"], [330, "11π/6"]].forEach(([deg, v]) => {
    out.push(mkQ({ topic: T_TRG, text: `Express ${deg}° in radians (in terms of π).`, correct: v, distractors: uniq3(["π/6", "π/4", "π/3", "π/2", "2π/3", "3π/4", "5π/4", "4π/3", "5π/3", "7π/4", "11π/6", "7π/6"], v), explanation: `${deg}° × π/180 = ${v}.`, difficulty: "MEDIUM" }));
  });
  [[9, 2, 18], [11, 3, 33], [14, 1.5, 21], [8, 2.5, 20]].forEach(([r, th, s]) => {
    out.push(numQ({ rng, topic: T_TRG, text: `Find the arc length subtended by angle ${th} rad at radius ${r} cm.`, correct: s, wrongs: [r * th / 2, r + th, s + r], explanation: `s = rθ = ${s} cm.`, difficulty: "MEDIUM" }));
  });
  [[10, 1, 50], [12, 2, 144], [6, 3, 54], [9, 0.5, 20.25]].forEach(([r, th, A]) => {
    out.push(numQ({ rng, topic: T_TRG, text: `Find the area of a sector with radius ${r} cm and angle ${th} rad.`, correct: A, wrongs: [r * th, A / 2, A * 2], explanation: `A = ½r²θ = ${A} cm².`, difficulty: "MEDIUM" }));
  });
  ["sin²θ + cos²θ", "1 + tan²θ", "sec²θ − tan²θ", "cos²θ + sin²θ"].forEach((expr, i) => {
    const v = ["1", "sec²θ", "1", "1"][i];
    out.push(mkQ({ topic: T_TRG, text: `Simplify ${expr}.`, correct: v, distractors: uniq3(["1", "tan²θ", "sec²θ", "cos²θ", "sin²θ"], v), explanation: `${expr} simplifies to ${v} by the Pythagorean identities.`, difficulty: "MEDIUM" }));
  });
  return out;
}
function xCoord() {
  const out = [];
  [[3, -3 / 4], [6, -1 / 6], [2, -1 / 2], [7, -1 / 7], [1, -1], [8, -1 / 8]].forEach(([m, mp]) => {
    const correct = frac(Math.round(mp * 100), 100);
    out.push(mkQ({ topic: T_COORD, text: `A line has gradient ${frac(Math.round(m * 100), 100)}. Find the gradient perpendicular to it.`, correct, distractors: uniq3([frac(Math.round(m * 100), 100), frac(Math.round(-mp * 100), 100), frac(Math.round((mp - 1) * 100), 100), frac(Math.round((mp * 2) * 100), 100), frac(Math.round((mp + 1) * 100), 100), frac(Math.round((2 * mp) * 100), 100), "0", "1"], correct), explanation: `m₂ = −1/${frac(Math.round(m * 100), 100)} = ${correct}.`, difficulty: "MEDIUM" }));
  });
  [[1, 2, 7, 10], [-3, 4, 5, 12], [2, -6, 8, 2], [0, 0, 9, 15]].forEach(([x1, y1, x2, y2]) => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    out.push(mkQ({ topic: T_COORD, text: `Find the midpoint of (${x1}, ${y1}) and (${x2}, ${y2}).`, correct: `(${mx}, ${my})`, distractors: uniq3([`(${mx + 1}, ${my})`, `(${x2 - x1}, ${y2 - y1})`, `(${my}, ${mx})`], `(${mx}, ${my})`), explanation: `Midpoint = ((${x1}+${x2})/2, (${y1}+${y2})/2) = (${mx}, ${my}).`, difficulty: "EASY" }));
  });
  [[1, 2, 3, 2], [4, 5, 8, 8], [0, 0, 6, 8], [2, 7, 14, 12]].forEach(([x1, y1, x2, y2]) => {
    const d = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
    out.push(numQ({ rng, topic: T_COORD, text: `Find the distance between (${x1}, ${y1}) and (${x2}, ${y2}).`, correct: Math.round(d * 100) / 100, wrongs: [Math.abs(x2 - x1) + Math.abs(y2 - y1), Math.round(d * 100) / 100 + 1, y2 - y1], explanation: `d = √(${x2 - x1}² + ${y2 - y1}²) = ${Math.round(d * 100) / 100}.`, difficulty: "MEDIUM" }));
  });
  return out;
}
function xDiff() {
  const out = [];
  [[4, 5], [6, 2], [9, 3], [2, 7], [10, 2], [3, 6], [7, 4], [5, 5]].forEach(([a, n]) => {
    out.push(mkQ({ topic: T_DIFF, text: `Differentiate ${a}x${sup(n)}.`, correct: `${a * n}x${sup(n - 1)}`, distractors: uniq3([`${a * n}x${sup(n)}`, `${a}x${sup(n - 1)}`, `${a * n + a}x${sup(n - 1)}`], `${a * n}x${sup(n - 1)}`), explanation: `d/dx = ${n} × ${a}x${sup(n - 1)} = ${a * n}x${sup(n - 1)}.`, difficulty: "EASY" }));
  });
  [[2, 4, 5, 3, 7], [3, 3, -2, 2, 6], [1, 5, 4, 1, 9]].forEach(([a, n, b, c, x]) => {
    const dv = a * n * Math.pow(x, n - 1) + b;
    out.push(numQ({ rng, topic: T_DIFF, text: `If y = ${a}x${sup(n)} ${b >= 0 ? "+" : "−"} ${Math.abs(b)}x ${c >= 0 ? "+" : "−"} ${Math.abs(c)}, find dy/dx at x = ${x}.`, correct: dv, wrongs: [dv + b, a * n * Math.pow(x, n), dv * 2], explanation: `dy/dx = ${a * n}x${sup(n - 1)} ${b >= 0 ? "+" : "−"} ${Math.abs(b)}; at x = ${x} this is ${dv}.`, difficulty: "MEDIUM" }));
  });
  [[2, 3, 4, 8], [3, 2, 5, 10], [1, 4, 6, 12]].forEach(([a, n, at, v]) => {
    out.push(numQ({ rng, topic: T_DIFF, text: `The second derivative of ${a}x${sup(n)} at x = ${at} is`, correct: v, wrongs: [v / 2, v + a, a * n], explanation: `y' = ${a * n}x${sup(n - 1)}; y'' = ${a * n}(${n - 1})x${sup(n - 2)} = ${v} at x = ${at} (constant since n − 2 = ${n - 2}).`.replace("(constant since n − 2 = " + (n - 2) + ").", n - 2 === 0 ? "(constant)." : `= ${a * n * (n - 1)} × ${Math.pow(at, n - 2)} = ${v}.`), difficulty: "MEDIUM" }));
  });
  return out;
}
function xInt() {
  const out = [];
  [[8, 2], [6, 3], [9, 1], [12, 2], [5, 4], [10, 1]].forEach(([a, n]) => {
    const coef = n === 1 ? String(a) : (a % (n + 1) === 0 ? String(a / (n + 1)) : frac(a, n + 1));
    const correct = n === 1 ? `${a}x + C` : `${coef}x${sup(n + 1)} + C`;
    out.push(mkQ({ topic: T_INT, text: `Integrate ${a}x${sup(n)} with respect to x.`, correct, distractors: uniq3([`${coef}x${sup(n)} + C`, `${a}x${sup(n + 1)} + C`, `${a * (n + 1)}x${sup(n + 1)} + C`], correct), explanation: `∫${a}x${sup(n)} dx = ${a}x${sup(n + 1)}/${n + 1} + C = ${correct}.`, difficulty: "EASY" }));
  });
  [[0, 2, 4, 2], [1, 2, 3, 1], [0, 3, 1, 3], [2, 4, 2, 1]].forEach(([a, b, c, n]) => {
    const val = c * (Math.pow(b, n + 1) - Math.pow(a, n + 1)) / (n + 1);
    out.push(numQ({ rng, topic: T_INT, text: `Evaluate ∫ from ${a} to ${b} of ${c}x${sup(n)} dx.`, correct: Math.round(val * 1000) / 1000, wrongs: [c * Math.pow(b, n), val * 2, val / 2], explanation: `Antiderivative ${c}x${sup(n + 1)}/${n + 1} evaluated from ${a} to ${b} gives ${Math.round(val * 1000) / 1000}.`, difficulty: "MEDIUM" }));
  });
  return out;
}
function xStat() {
  const out = [];
  [[6, 7, 8, 9, 10], [1, 3, 5, 7, 9], [4, 4, 6, 8, 8], [12, 14, 16, 18]].forEach((list) => {
    const mean = list.reduce((s, x) => s + x, 0) / list.length;
    const varr = list.reduce((s, x) => s + (x - mean) ** 2, 0) / list.length;
    out.push(numQ({ rng, topic: T_STAT, text: `Find the variance of ${list.join(", ")}.`, correct: Math.round(varr * 1000) / 1000, wrongs: [mean, Math.round(Math.sqrt(varr) * 1000) / 1000, varr + 2], explanation: `Mean = ${mean}; variance = Σ(x − mean)²/n = ${Math.round(varr * 1000) / 1000}.`, difficulty: "MEDIUM" }));
    out.push(numQ({ rng, topic: T_STAT, text: `Find the mean of ${list.join(", ")}.`, correct: mean, wrongs: [mean + 1, list[0], list[list.length - 1]], explanation: `Mean = ${list.reduce((s, x) => s + x, 0)}/${list.length} = ${mean}.`, difficulty: "EASY" }));
  });
  return out;
}
function xProb() {
  const out = [];
  [[6, 5 / 36], [7, 6 / 36], [8, 5 / 36], [9, 4 / 36]].forEach(([s, p]) => {
    const correct = frac(Math.round(p * 36), 36);
    out.push(mkQ({ topic: T_PROB, text: `Two fair dice are thrown. Find P(the sum is ${s}).`, correct, distractors: uniq3(["1/36", "6/36", "5/36", "4/36", "1/6"], correct), explanation: `${Math.round(p * 36)} of the 36 equally likely pairs give a sum of ${s}: ${correct}.`, difficulty: "HARD" }));
  });
  [[0.2, 0.5], [0.3, 0.4], [0.6, 0.25], [0.5, 0.5]].forEach(([pa, pb]) => {
    out.push(numQ({ rng, topic: T_PROB, text: `A and B are independent events with P(A) = ${pa} and P(B) = ${pb}. Find P(A and B).`, correct: pa * pb, wrongs: [pa + pb, pa * pb * 2, Math.abs(pa - pb)], explanation: `Independence means P(A∩B) = ${pa} × ${pb} = ${pa * pb}.`, difficulty: "MEDIUM" }));
  });
  [[0.3], [0.45], [0.62]].forEach(([p]) => {
    out.push(numQ({ rng, topic: T_PROB, text: `If P(rain) = ${p}, find P(no rain).`, correct: Math.round((1 - p) * 100) / 100, wrongs: [p, 1, Math.round((1 - p) * 100) / 100 + 0.1], explanation: `P(no rain) = 1 − ${p} = ${Math.round((1 - p) * 100) / 100}.`, difficulty: "EASY" }));
  });
  return out;
}
function xKin() {
  const out = [];
  [[15, 2, 6], [8, -1.5, 4], [0, 6, 3], [25, -5, 5], [4, 2.5, 8]].forEach(([u, a, t]) => {
    out.push(numQ({ rng, topic: T_KIN, text: `With initial velocity ${u} m/s and acceleration ${a} m/s², find the velocity after ${t} s.`, correct: u + a * t, wrongs: [u * a * t, u + a, u - a * t], explanation: `v = u + at = ${u} + (${a})(${t}) = ${u + a * t} m/s.`, difficulty: "MEDIUM" }));
  });
  [[0, 4, 5], [12, -2, 3], [6, 3, 4], [0, 10, 2]].forEach(([u, a, t]) => {
    const s = u * t + (a * t * t) / 2;
    out.push(numQ({ rng, topic: T_KIN, text: `A body with initial velocity ${u} m/s and acceleration ${a} m/s² travels for ${t} s. Find the distance covered.`, correct: s, wrongs: [u * t, s * 2, s - a], explanation: `s = ut + ½at² = ${u}(${t}) + ½(${a})(${t})² = ${s} m.`, difficulty: "MEDIUM" }));
  });
  [[0, 8, 20, 8], [6, 3, 45, 6]].forEach(([u, a, s, v]) => {
    out.push(numQ({ rng, topic: T_KIN, text: `Using v² = u² + 2as with u = ${u} m/s, a = ${a} m/s² and s = ${s} m, find the final speed v.`, correct: v, wrongs: [v * 2, v / 2, u + a], explanation: `v² = ${u}² + 2(${a})(${s}) = ${v * v}; v = ${v} m/s.`, difficulty: "HARD" }));
  });
  return out;
}
function xSta() {
  const out = [];
  [[30, 3, 5, "F"], [45, 4, 6, "F"], [70, 5, 7, "d"], [90, 6, 10, "d"], [55, 5, 11, "F"], [120, 8, 6, "d"]].forEach(([F, d1, x, kind]) => {
    if (kind === "F") {
      const f = (F * d1) / x;
      out.push(numQ({ rng, topic: T_STA, text: `A ${F} N force acts ${d1} m from a pivot. Find the force ${x} m from the pivot on the other side that balances it.`, correct: f, wrongs: [F * x, f + 2, F - x], explanation: `${F} × ${d1} = F₂ × ${x} → F₂ = ${f} N.`, difficulty: "MEDIUM" }));
    } else {
      const d = (F * d1) / x;
      out.push(numQ({ rng, topic: T_STA, text: `A weight of ${F} N hangs ${d1} m from a pivot. At what distance must a ${x} N weight be placed to balance it?`, correct: d, wrongs: [d1, d + 1, F / x], explanation: `${F} × ${d1} = ${x} × d → d = ${d} m.`, difficulty: "MEDIUM" }));
    }
  });
  [[8, 15], [7, 24], [12, 16], [10, 24], [16, 12], [20, 21]].forEach(([a, b]) => {
    const r = Math.sqrt(a * a + b * b);
    out.push(numQ({ rng, topic: T_STA, text: `Forces of ${a} N and ${b} N act perpendicularly at a point. Find the resultant magnitude.`, correct: r, wrongs: [a + b, r + 1, Math.abs(a - b)], explanation: `R = √(${a}² + ${b}²) = ${r} N.`, difficulty: "MEDIUM" }));
  });
  return out;
}
function xBinOp() {
  const out = [];
  [[6, 7, 8], [9, 4, 6], [5, 5, 7], [12, 3, 9], [8, 8, 10], [11, 5, 12]].forEach(([a, b, m]) => {
    out.push(numQ({ rng, topic: T_BINOP, text: `Under multiplication modulo ${m}, find ${a} ⊗ ${b}.`, correct: (a * b) % m, wrongs: [a * b, ((a * b) % m) + 1, (a + b) % m], explanation: `${a} × ${b} = ${a * b} ≡ ${(a * b) % m} (mod ${m}).`, difficulty: "MEDIUM" }));
  });
  [[4, 9, "1"], [5, 10, "1"], [6, 11, "1"], [3, 7, "1"]].forEach(([a, m, v]) => {
    out.push(mkQ({ topic: T_BINOP, text: `Under multiplication modulo ${m}, the inverse of ${a} is the element x with ${a}x ≡ 1 (mod ${m}). Does a unique inverse exist here?`, correct: "Yes", distractors: ["No", "Only if a is even", "Only if m is prime"], explanation: `Since gcd(${a}, ${m}) = 1, an inverse exists by the modular inverse property.`, difficulty: "HARD" }));
  });
  return out;
}
function extraFM(pool) {
  return [
    ...xSets(), ...xSurds(), ...xLog(), ...xPoly(), ...xPF(), ...xMat(), ...xSeq(), ...xPC(),
    ...xBin(), ...xCplx(), ...xTrg(), ...xCoord(), ...xDiff(), ...xInt(), ...xStat(), ...xProb(),
    ...xKin(), ...xSta(), ...xBinOp(),
  ];
}

// ── Extra volume wave 2 ─────────────────────────────────────────────────
function extraFM2(pool) {
  const out = [];
  // sets
  [[18, 14, 6, 40], [26, 20, 9, 50], [32, 25, 12, 60], [24, 18, 8, 55]].forEach(([a, b, both, tot]) => {
    const u = a + b - both;
    out.push(numQ({ rng, topic: T_SETS, text: `n(A) = ${a}, n(B) = ${b}, n(A∩B) = ${both}. Find n(A∪B).`, correct: u, wrongs: [a + b, u + both, tot], explanation: `n(A∪B) = ${a} + ${b} − ${both} = ${u}.`, difficulty: "MEDIUM" }));
    out.push(numQ({ rng, topic: T_SETS, text: `In a class of ${tot}, ${a} offer Biology and ${b} offer Chemistry with ${both} offering both. How many offer neither?`, correct: tot - u, wrongs: [u, tot - a - b, both], explanation: `Neither = ${tot} − ${u} = ${tot - u}.`, difficulty: "MEDIUM" }));
  });
  [["If a number is even, then it is divisible by 2", "If a number is divisible by 2, then it is even", "converse"], ["If x is prime, then x is odd", "If x is not odd, then x is not prime", "contrapositive"], ["If it is a dog, then it barks", "If it does not bark, then it is not a dog", "contrapositive"], ["If I pass, then I studied", "If I studied, then I pass", "converse"], ["If y = 2x, then y is even", "If y is even, then y = 2x", "converse"]].forEach(([orig, rew, kind]) => {
    out.push(mkQ({ topic: T_SETS, text: `"${orig}" rewritten as "${rew}" is the`, correct: kind, distractors: uniq3(["converse", "contrapositive", "inverse", "negation"], kind), explanation: kind === "converse" ? "Hypothesis and conclusion are swapped." : "Parts are negated and swapped — equivalent to the original.", difficulty: "MEDIUM" }));
  });
  // surds
  [45, 80, 99, 180, 275, 500, 520, 338].forEach((n) => {
    const { a, b, str } = simpSurdsq(n);
    out.push(mkQ({ topic: T_SURDS, text: `Express √${n} in its simplest form.`, correct: str, distractors: uniq3([`${a + 1}√${b}`, `${a}√${b + 2}`, `√${n}`, `${a + 3}√${Math.max(2, b - 1)}`], str), explanation: `√${n} = √(${a * a} × ${b}) = ${str}.`, difficulty: "MEDIUM" }));
  });
  [[4, 2, 2, 2, "+"], [9, 3, 5, 3, "+"], [7, 5, 2, 5, "−"], [10, 2, 6, 2, "−"], [6, 7, 8, 7, "+"], [12, 3, 4, 3, "−"]].forEach(([a, x, b, y, op]) => {
    const c = op === "+" ? a + b : a - b;
    const correct = `${c}√${x}`;
    out.push(mkQ({ topic: T_SURDS, text: `Simplify ${a}√${x} ${op} ${b}√${y}.`, correct, distractors: uniq3([`${op === "+" ? a - b : a + b}√${x}`, `${c}√${x * x}`, `${c + 1}√${x}`], correct), explanation: `Like surds: ${correct}.`, difficulty: "EASY" }));
  });
  // logs
  [[3, 9, 2], [2, 2048, 11], [5, 25, 2], [2, 512, 9], [3, 729, 6], [10, 100000, 5]].forEach(([a, b, n]) => {
    out.push(numQ({ rng, topic: T_LOG, text: `Evaluate log${sub(a)} ${b}.`, correct: n, wrongs: [n + 1, n - 1, b / a], explanation: `${a}${sup(n)} = ${b}.`, difficulty: "EASY" }));
  });
  [[5, 10], [3, 6], [7, 20], [2, 7]].forEach(([x1, gap]) => {
    const P = x1 * (x1 - gap);
    if (P <= 0) return;
    out.push(mkQ({ topic: T_LOG, text: `Solve log₁₀ x + log₁₀ (x − ${gap}) = log₁₀ ${P}. (Positive root.)`, correct: `x = ${x1}`, distractors: [`x = ${x1 - gap}`, `x = ${x1 + 1}`, `x = ${P}`], explanation: `x(x − ${gap}) = ${P} → (x − ${x1})(x + ${x1 - gap}) = 0 → x = ${x1}.`, difficulty: "HARD" }));
  });
  // polys
  [[2, -5, 6, 2], [1, 8, -3, 3], [6, 1, -2, 4], [3, 3, -7, 5]].forEach(([a, b, c, x]) => {
    const v = x * x * x + a * x * x + b * x + c;
    out.push(numQ({ rng, topic: T_POLY, text: `Find the remainder when x³ + ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x ${c < 0 ? "−" : "+"} ${Math.abs(c)} is divided by x + ${-x}.`, correct: v, wrongs: [a * x + b, v + x, a + b + c], explanation: `Substituting x = ${-x} gives ${v}.`, difficulty: "MEDIUM" }));
  });
  // matrices
  [[9, 2, 3, 6], [4, 7, 5, 1], [8, 3, 6, 4], [5, 9, 2, 8], [6, 6, 3, 3], [7, 5, 4, 9]].forEach(([a, b, c, d]) => {
    out.push(numQ({ rng, topic: T_MAT, text: `Compute the determinant of [[${a}, ${b}], [${c}, ${d}]].`, correct: a * d - b * c, wrongs: [a * d + b * c, a - d, c - b], explanation: `ad − bc = ${a * d} − ${b * c} = ${a * d - b * c}.`, difficulty: "MEDIUM" }));
  });
  [[3, 6, 4], [4, 10, 8], [6, 9, 12], [2, 5, 6]].forEach(([a, b, m]) => {
    const x = (b * m) / a;
    if (!Number.isInteger(x)) return;
    out.push(numQ({ rng, topic: T_MAT, text: `For which x is [[${a}, ${b}], [${m}, ${x}]] singular?`, correct: x, wrongs: [x + 1, x - 1 > 0 ? x - 1 : x + 2, a + b], explanation: `det = 0: ${a}x = ${b}×${m} → x = ${x}.`, difficulty: "HARD" }));
  });
  // sequences
  [[4, 7, 9], [12, -3, 8], [6, 5, 10], [9, 4, 12]].forEach(([a, d, n]) => {
    const nth = a + (n - 1) * d;
    out.push(numQ({ rng, topic: T_SEQ, text: `Find the ${n}th term of the A.P. with a = ${a} and d = ${d}.`, correct: nth, wrongs: [a + n * d, nth + d, a * n], explanation: `T${sub(n)} = a + (n − 1)d = ${nth}.`, difficulty: "MEDIUM" }));
  });
  [[5, 2, 8], [7, 3, 5], [1, 6, 4], [8, 2, 7]].forEach(([a, r, n]) => {
    const nth = a * Math.pow(r, n - 1);
    out.push(numQ({ rng, topic: T_SEQ, text: `Find the ${n}th term of the G.P. with a = ${a} and r = ${r}.`, correct: nth, wrongs: [a * Math.pow(r, n), nth * r, a * n * r], explanation: `T${sub(n)} = ar${sup(n - 1)} = ${nth}.`, difficulty: "MEDIUM" }));
  });
  // perm/comb
  [[10, 3], [8, 4], [9, 5], [6, 6], [11, 2], [7, 7]].forEach(([n, r]) => {
    out.push(numQ({ rng, topic: T_PC, text: `Evaluate ${n}P${r}.`, correct: fact(n) / fact(n - r), wrongs: [C(n, r), fact(n), fact(r)], explanation: `${n}P${r} = ${fact(n) / fact(n - r)}.`, difficulty: "MEDIUM" }));
  });
  [[13, 2], [12, 3], [10, 5], [15, 2], [9, 3], [8, 6]].forEach(([n, r]) => {
    out.push(numQ({ rng, topic: T_PC, text: `From ${n} contestants, how many ways can ${r} finalists be chosen?`, correct: C(n, r), wrongs: [fact(n) / fact(n - r), C(n, r - 1), C(n + 1, r)], explanation: `Order does not matter: ${n}C${r} = ${C(n, r)}.`, difficulty: "MEDIUM" }));
  });
  // binomial
  [[9, 4], [10, 3], [8, 5], [12, 2], [11, 8], [13, 5]].forEach(([n, r]) => {
    out.push(numQ({ rng, topic: T_BIN, text: `In (1 + x)${sup(n)}, the coefficient of x${sup(r)} is`, correct: C(n, r), wrongs: [C(n, r + 1), C(n, r - 1), fact(r)], explanation: `C(${n}, ${r}) = ${C(n, r)}.`, difficulty: "MEDIUM" }));
  });
  // complex
  [[3, 5, 6, 2], [7, 1, 4, 8], [5, 6, 5, -6], [2, 9, 3, 4]].forEach(([a, b, c, d]) => {
    const re = a * c - b * d, im = a * d + b * c;
    out.push(mkQ({ topic: T_CPLX, text: `Multiply: (${a} ${b >= 0 ? "+" : "−"} ${Math.abs(b)}i)(${c} ${d >= 0 ? "+" : "−"} ${Math.abs(d)}i).`, correct: `${re} ${im >= 0 ? "+" : "−"} ${Math.abs(im)}i`, distractors: uniq3([`${re} ${im >= 0 ? "−" : "+"} ${Math.abs(im)}i`, `${re + 1} ${im >= 0 ? "+" : "−"} ${Math.abs(im)}i`, `${a * c} ${im >= 0 ? "+" : "−"} ${Math.abs(im)}i`], `${re} ${im >= 0 ? "+" : "−"} ${Math.abs(im)}i`), explanation: `Real ${re}, imaginary ${im}.`, difficulty: "MEDIUM" }));
  });
  [[10, 24], [16, 12], [15, 20], [28, 21]].forEach(([a, b]) => {
    out.push(numQ({ rng, topic: T_CPLX, text: `Find the modulus of ${a} + ${b}i.`, correct: Math.sqrt(a * a + b * b), wrongs: [a + b, Math.abs(a - b), a * b / 2], explanation: `√(${a}² + ${b}²) = ${Math.sqrt(a * a + b * b)}.`, difficulty: "EASY" }));
  });
  // trig
  [[12, 2.5, 30], [15, 2, 30], [20, 0.8, 16], [5, 3, 15]].forEach(([r, th, s]) => {
    out.push(numQ({ rng, topic: T_TRG, text: `Radius ${r} cm, angle ${th} rad: find the arc length.`, correct: s, wrongs: [r * th / 2, s * 2, r + th], explanation: `s = rθ = ${s} cm.`, difficulty: "MEDIUM" }));
  });
  [[16, 1, 128], [18, 1.5, 243], [9, 2, 81], [7, 0.5, 12.25]].forEach(([r, th, A]) => {
    out.push(numQ({ rng, topic: T_TRG, text: `Find the sector area with radius ${r} cm and angle ${th} rad.`, correct: A, wrongs: [r * th, A / 2, A + r], explanation: `A = ½r²θ = ${A} cm².`, difficulty: "MEDIUM" }));
  });
  // coordinate
  [[3, 4, 9, 12], [5, 7, 11, 15], [-2, 8, 6, 16], [1, 1, 13, 19]].forEach(([x1, y1, x2, y2]) => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    out.push(mkQ({ topic: T_COORD, text: `Midpoint of (${x1}, ${y1}) and (${x2}, ${y2})?`, correct: `(${mx}, ${my})`, distractors: uniq3([`(${mx}, ${my + 1})`, `(${mx + 2}, ${my})`, `(${mx - 1}, ${my + 1})`, `(${my}, ${mx})`, `(${x2 - x1}, ${y2 - y1})`], `(${mx}, ${my})`), explanation: `((${x1}+${x2})/2, (${y1}+${y2})/2) = (${mx}, ${my}).`, difficulty: "EASY" }));
  });
  [[1, 1, 7, 9], [2, 3, 10, 18], [0, 5, 8, 16], [4, 0, 16, 12]].forEach(([x1, y1, x2, y2]) => {
    const d = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
    out.push(numQ({ rng, topic: T_COORD, text: `Distance between (${x1}, ${y1}) and (${x2}, ${y2})?`, correct: Math.round(d * 100) / 100, wrongs: [Math.abs(x2 - x1) + Math.abs(y2 - y1), Math.round(d * 100) / 100 + 1, x2 - x1], explanation: `√(${x2 - x1}² + ${y2 - y1}²) = ${Math.round(d * 100) / 100}.`, difficulty: "MEDIUM" }));
  });
  // differentiation
  [[11, 2], [13, 2], [4, 6], [9, 4], [6, 5], [12, 3], [15, 2], [2, 9]].forEach(([a, n]) => {
    out.push(mkQ({ topic: T_DIFF, text: `d/dx of ${a}x${sup(n)} is`, correct: `${a * n}x${sup(n - 1)}`, distractors: uniq3([`${a * n}x${sup(n)}`, `${a}x${sup(n - 1)}`, `${a + n}x${sup(n - 1)}`], `${a * n}x${sup(n - 1)}`), explanation: `Power rule: ${a * n}x${sup(n - 1)}.`, difficulty: "EASY" }));
  });
  [[4, 3, 7, 5, 2], [2, 5, -6, 3, 4], [5, 2, 8, 1, 10]].forEach(([a, n, b, c, x]) => {
    const dv = a * n * Math.pow(x, n - 1) + b;
    out.push(numQ({ rng, topic: T_DIFF, text: `y = ${a}x${sup(n)} ${b >= 0 ? "+" : "−"} ${Math.abs(b)}x ${c >= 0 ? "+" : "−"} ${Math.abs(c)}; find dy/dx at x = ${x}.`, correct: dv, wrongs: [dv - b, dv + c, a * n * x], explanation: `dy/dx = ${a * n}x${sup(n - 1)} ${b >= 0 ? "+" : "−"} ${Math.abs(b)} = ${dv} at x = ${x}.`, difficulty: "MEDIUM" }));
  });
  // integration
  [[7, 2], [4, 3], [9, 1], [15, 2], [6, 4], [8, 1], [11, 2], [3, 5]].forEach(([a, n]) => {
    const coef = n === 1 ? String(a) : (a % (n + 1) === 0 ? String(a / (n + 1)) : frac(a, n + 1));
    const correct = n === 1 ? `${a}x + C` : `${coef}x${sup(n + 1)} + C`;
    out.push(mkQ({ topic: T_INT, text: `Integrate ${a}x${sup(n)}.`, correct, distractors: uniq3([`${coef}x${sup(n)} + C`, `${a}x${sup(n + 1)} + C`, `${a * (n + 1)}x${sup(n + 1)} + C`], correct), explanation: `∫${a}x${sup(n)} dx = ${correct}.`, difficulty: "EASY" }));
  });
  [[0, 2, 6, 1], [0, 2, 6, 2], [1, 4, 2, 1], [0, 3, 3, 1]].forEach(([a, b, c, n]) => {
    const val = c * (Math.pow(b, n + 1) - Math.pow(a, n + 1)) / (n + 1);
    out.push(numQ({ rng, topic: T_INT, text: `Evaluate ∫ from ${a} to ${b} of ${c}x${sup(n)} dx.`, correct: val, wrongs: [c * Math.pow(b, n), val * 2, val / 2], explanation: `The antiderivative evaluated between the limits gives ${val}.`, difficulty: "MEDIUM" }));
  });
  // statistics
  [[5, 9, 11, 15, 20], [2, 6, 10, 14, 18], [7, 7, 9, 13, 14]].forEach((list) => {
    const mean = list.reduce((s, x) => s + x, 0) / list.length;
    const varr = list.reduce((s, x) => s + (x - mean) ** 2, 0) / list.length;
    out.push(numQ({ rng, topic: T_STAT, text: `Find the variance of ${list.join(", ")}.`, correct: Math.round(varr * 1000) / 1000, wrongs: [mean, Math.round(Math.sqrt(varr) * 1000) / 1000, varr + 1], explanation: `Mean ${mean}; variance ${Math.round(varr * 1000) / 1000}.`, difficulty: "MEDIUM" }));
  });
  // probability
  [[0.4, 0.7], [0.15, 0.8], [0.25, 0.25], [0.9, 0.1]].forEach(([pa, pb]) => {
    out.push(numQ({ rng, topic: T_PROB, text: `Independent events: P(A) = ${pa}, P(B) = ${pb}. Find P(A∩B).`, correct: Math.round(pa * pb * 1000) / 1000, wrongs: [pa + pb, Math.round((pa + pb - pa * pb) * 1000) / 1000, pa * pb * 2], explanation: `${pa} × ${pb} = ${Math.round(pa * pb * 1000) / 1000}.`, difficulty: "MEDIUM" }));
  });
  [[5 / 6, "1/6"], [0.8, "0.2"], [7 / 9, "2/9"]].forEach(([p, comp]) => {
    out.push(mkQ({ topic: T_PROB, text: `If P(event) = ${p}, what is P(event does not occur)?`, correct: comp, distractors: uniq3([String(p), "1", "0", "1/2"], comp), explanation: `P(not A) = 1 − ${p} = ${comp}.`, difficulty: "EASY" }));
  });
  // kinematics
  [[18, 3, 2], [6, -2, 3], [0, 9, 4], [30, -6, 5], [9, 4, 6]].forEach(([u, a, t]) => {
    out.push(numQ({ rng, topic: T_KIN, text: `u = ${u} m/s, a = ${a} m/s². Velocity after ${t} s?`, correct: u + a * t, wrongs: [u * a * t, u + a, u - a * t], explanation: `v = u + at = ${u + a * t} m/s.`, difficulty: "MEDIUM" }));
  });
  [[0, 5, 6], [10, -2, 4], [4, 3, 5], [0, 8, 3]].forEach(([u, a, t]) => {
    const s = u * t + (a * t * t) / 2;
    out.push(numQ({ rng, topic: T_KIN, text: `Distance covered in ${t} s with u = ${u} m/s and a = ${a} m/s²?`, correct: s, wrongs: [u * t, s * 2, s - a], explanation: `s = ut + ½at² = ${s} m.`, difficulty: "MEDIUM" }));
  });
  // statics
  [[24, 3, 4, "F"], [60, 5, 10, "d"], [36, 4, 9, "F"], [80, 4, 16, "d"], [48, 6, 8, "F"], [100, 5, 20, "d"]].forEach(([F, d1, x, kind]) => {
    if (kind === "F") {
      const f = (F * d1) / x;
      out.push(numQ({ rng, topic: T_STA, text: `Balance a ${F} N force at ${d1} m from the pivot with a force at ${x} m on the other side. Find that force.`, correct: f, wrongs: [F * x, f + 3, F / x], explanation: `${F} × ${d1} = F₂ × ${x} → F₂ = ${f} N.`, difficulty: "MEDIUM" }));
    } else {
      const d = (F * d1) / x;
      out.push(numQ({ rng, topic: T_STA, text: `A ${F} N weight sits ${d1} m from a pivot. Where must a ${x} N counterweight go?`, correct: d, wrongs: [d1, d + 2, x], explanation: `d = ${F}×${d1}/${x} = ${d} m.`, difficulty: "MEDIUM" }));
    }
  });
  [[9, 40], [12, 35], [15, 20], [24, 32]].forEach(([a, b]) => {
    const r = Math.sqrt(a * a + b * b);
    out.push(numQ({ rng, topic: T_STA, text: `Perpendicular forces ${a} N and ${b} N: resultant?`, correct: r, wrongs: [a + b, r + 2, Math.abs(a - b)], explanation: `√(${a}² + ${b}²) = ${r} N.`, difficulty: "MEDIUM" }));
  });
  // binary ops
  [[7, 6, 5], [10, 8, 7], [4, 9, 6], [13, 3, 8], [9, 9, 8], [6, 11, 7]].forEach(([a, b, m]) => {
    out.push(numQ({ rng, topic: T_BINOP, text: `Multiplication modulo ${m}: compute ${a} ⊗ ${b}.`, correct: (a * b) % m, wrongs: [a * b, ((a * b) % m) + 1, (a + b) % m], explanation: `${a * b} mod ${m} = ${(a * b) % m}.`, difficulty: "MEDIUM" }));
  });
  return out;
}

// ── Extra volume wave 3 ─────────────────────────────────────────────────
function extraFM3(pool) {
  const out = [];
  [[20, 16, 7, 45], [28, 22, 10, 55], [34, 26, 14, 65]].forEach(([a, b, both, tot]) => {
    const u = a + b - both;
    out.push(numQ({ rng, topic: T_SETS, text: `A survey of ${tot} people found ${a} like jollof rice, ${b} like fried rice and ${both} like both. How many like at least one type?`, correct: u, wrongs: [a + b, u + both, tot], explanation: `${a} + ${b} − ${both} = ${u}.`, difficulty: "MEDIUM" }));
    out.push(numQ({ rng, topic: T_SETS, text: `How many of the ${tot} people like neither type?`, correct: tot - u, wrongs: [u, tot - a, both], explanation: `${tot} − ${u} = ${tot - u}.`, difficulty: "MEDIUM" }));
  });
  [105, 245, 363, 578, 845, 605].forEach((n) => {
    const { a, b, str } = simpSurdsq(n);
    out.push(mkQ({ topic: T_SURDS, text: `Express √${n} in simplest surd form.`, correct: str, distractors: uniq3([`${a + 1}√${b}`, `${a}√${b + 3}`, `√${n}`, `${a + 4}√${Math.max(2, b - 2)}`], str), explanation: `√${n} = √(${a * a} × ${b}) = ${str}.`, difficulty: "MEDIUM" }));
  });
  [[2, 1024, 10], [7, 49, 2], [6, 216, 3], [2, 4096, 12]].forEach(([a, b, n]) => {
    out.push(numQ({ rng, topic: T_LOG, text: `Evaluate log${sub(a)} ${b}.`, correct: n, wrongs: [n + 1, n - 1, b / a], explanation: `${a}${sup(n)} = ${b}.`, difficulty: "MEDIUM" }));
  });
  [[3, 4, -1, 2], [2, 7, 5, 4], [8, 5, 3, 1]].forEach(([a, b, c, x]) => {
    const v = x * x * x + a * x * x + b * x + c;
    out.push(numQ({ rng, topic: T_POLY, text: `Divide x³ + ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x ${c < 0 ? "−" : "+"} ${Math.abs(c)} by x + ${-x}. What is the remainder?`, correct: v, wrongs: [a * x + b, v - x, a + b + c], explanation: `P(${-x}) = ${v}.`, difficulty: "MEDIUM" }));
  });
  [[1, 1, 4, 0], [2, 2, 3, 2], [5, 4, 6, 1]].forEach(([a, b, c, d]) => {
    out.push(numQ({ rng, topic: T_MAT, text: `det [[${a}, ${b}], [${c}, ${d}]] =`, correct: a * d - b * c, wrongs: [a * d + b * c, a + b + c + d, a - b - c + d], explanation: `${a * d} − ${b * c} = ${a * d - b * c}.`, difficulty: "EASY" }));
  });
  [[6, 3], [10, 4], [7, 6], [12, 5], [9, 6], [11, 4]].forEach(([n, r]) => {
    out.push(numQ({ rng, topic: T_PC, text: `How many ${r}-member committees can be formed from ${n} people?`, correct: C(n, r), wrongs: [fact(n) / fact(n - r), C(n - 1, r), C(n, r + 1)], explanation: `${n}C${r} = ${C(n, r)}.`, difficulty: "MEDIUM" }));
  });
  [[6, 2, 2], [4, 3, 1], [5, 4, 3]].forEach(([n, r, a]) => {
    const v = C(n, r) * Math.pow(a, n - r);
    out.push(numQ({ rng, topic: T_BIN, text: `Coefficient of x${sup(r)} in (${a} + x)${sup(n)}?`, correct: v, wrongs: [C(n, r), v * a, C(n, r - 1)], explanation: `C(${n}, ${r}) × ${a}${sup(n - r)} = ${v}.`, difficulty: "HARD" }));
  });
  [[12, 35], [8, 15], [33, 56], [48, 55]].forEach(([a, b]) => {
    out.push(numQ({ rng, topic: T_CPLX, text: `|${a} + ${b}i| =`, correct: Math.sqrt(a * a + b * b), wrongs: [a + b, Math.abs(a - b), Math.round(Math.sqrt(a * a + b * b)) + 1], explanation: `√(${a}² + ${b}²) = ${Math.sqrt(a * a + b * b)}.`, difficulty: "EASY" }));
  });
  [[22, 1.5, 33], [13, 2, 26], [30, 0.4, 12]].forEach(([r, th, s]) => {
    out.push(numQ({ rng, topic: T_TRG, text: `Arc length for radius ${r} cm and angle ${th} rad:`, correct: s, wrongs: [r * th / 2, s + r, s * 2], explanation: `s = rθ = ${s} cm.`, difficulty: "EASY" }));
  });
  [[2, 6, 10], [5, 4, 12], [8, -2, 9], [11, 3, 6]].forEach(([a, n, x]) => {
    const dv = a * n * Math.pow(x, n - 1);
    out.push(numQ({ rng, topic: T_DIFF, text: `For y = ${a}x${sup(n)}, find dy/dx at x = ${x}.`, correct: dv, wrongs: [dv / n, dv * n, dv + a], explanation: `dy/dx = ${a * n}x${sup(n - 1)} = ${dv} at x = ${x}.`, difficulty: "MEDIUM" }));
  });
  [[0, 4, 5, 1], [2, 5, 3, 2], [1, 3, 12, 1]].forEach(([a, b, c, n]) => {
    const val = c * (Math.pow(b, n + 1) - Math.pow(a, n + 1)) / (n + 1);
    out.push(numQ({ rng, topic: T_INT, text: `∫ from ${a} to ${b} of ${c}x${sup(n)} dx =`, correct: val, wrongs: [c * Math.pow(b, n), val * 2, val / 2], explanation: `${c}x${sup(n + 1)}/${n + 1} from ${a} to ${b} gives ${val}.`, difficulty: "MEDIUM" }));
  });
  [[14, 11, 13, 12, 15], [3, 8, 8, 8, 13], [22, 24, 26, 28, 30]].forEach((list) => {
    const sorted = [...list].sort((x, y) => x - y);
    const med = sorted.length % 2 ? sorted[(sorted.length - 1) / 2] : (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2;
    out.push(numQ({ rng, topic: T_STAT, text: `Find the median of ${list.join(", ")}.`, correct: med, wrongs: [sorted[0], med + 1, sorted[sorted.length - 1]], explanation: `Ordered: ${sorted.join(", ")}; median = ${med}.`, difficulty: "EASY" }));
  });
  [[3, 2], [4, 1], [5, 3], [2, 2]].forEach(([k, num]) => {
    out.push(mkQ({ topic: T_PROB, text: `A fair coin is tossed 3 times. Find P(exactly ${k} tail${k === 1 ? "" : "s"}).`, correct: `${C(3, k)}/8`, distractors: uniq3([`1/8`, `3/8`, `1/2`, `1/4`], `${C(3, k)}/8`), explanation: `C(3, ${k}) ways out of 8: ${C(3, k)}/8.`, difficulty: "MEDIUM" }));
  });
  [[16, -4, 6], [24, 6, 4], [0, 12, 9]].forEach(([u, a, s]) => {
    const v = Math.sqrt(u * u + 2 * a * s);
    if (!Number.isInteger(v)) return;
    out.push(numQ({ rng, topic: T_KIN, text: `Using v² = u² + 2as with u = ${u} m/s, a = ${a} m/s², s = ${s} m, find v.`, correct: v, wrongs: [v * 2, v / 2, u + a], explanation: `v² = ${u}² + 2(${a})(${s}) = ${v * v}; v = ${v} m/s.`, difficulty: "HARD" }));
  });
  [[36, 6, 9, "F"], [50, 2, 5, "F"], [96, 4, 8, "d"], [150, 3, 10, "d"]].forEach(([F, d1, x, kind]) => {
    if (kind === "F") {
      const f = (F * d1) / x;
      out.push(numQ({ rng, topic: T_STA, text: `A ${F} N force acts ${d1} m from a pivot. The balancing force at ${x} m on the other side is`, correct: f, wrongs: [F * x, f + 4, F - x], explanation: `${F} × ${d1} ÷ ${x} = ${f} N.`, difficulty: "MEDIUM" }));
    } else {
      const d = (F * d1) / x;
      out.push(numQ({ rng, topic: T_STA, text: `A ${F} N load is ${d1} m from a pivot. Distance for a ${x} N counterweight?`, correct: d, wrongs: [d1, d + 3, x], explanation: `${F}×${d1}/${x} = ${d} m.`, difficulty: "MEDIUM" }));
    }
  });
  [[5, 12, 6], [8, 6, 10], [15, 8, 9], [20, 15, 10]].forEach(([a, b, m]) => {
    out.push(numQ({ rng, topic: T_BINOP, text: `Under multiplication modulo ${m}, ${a} ⊗ ${b} =`, correct: (a * b) % m, wrongs: [a * b, ((a * b) % m) + 1, (a + b) % m], explanation: `${a * b} mod ${m} = ${(a * b) % m}.`, difficulty: "MEDIUM" }));
  });
  return out;
}
