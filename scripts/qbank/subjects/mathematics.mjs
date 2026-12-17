// Mathematics — WAEC/NECO-standard question bank (Oke Ogun Practice)
// Deterministic: all randomness via seeded rng; every computed answer is
// calculated in code from parameters (never hardcoded).
import { mulberry32, hashSeed, mkQ, numQ, pairQuestions, pick } from "../engine.mjs";
import { hardExtra } from "../hard-extra.mjs";

export const slug = "mathematics";

let rng = mulberry32(hashSeed("mathematics"));

const T_NUM = "Number and Numeration";
const T_MOD = "Modular Arithmetic";
const T_IDX = "Indices and Logarithms";
const T_SET = "Sets";
const T_VAR = "Variation";
const T_POLY = "Polynomials and Factorization";
const T_LEQ = "Linear and Quadratic Equations";
const T_INEQ = "Inequalities";
const T_SEQ = "Sequences and Series";
const T_SOF = "Subject of Formula and Substitution";
const T_WORD = "Word Problems and Algebraic Reasoning";
const T_ANG = "Angles and Polygons";
const T_CIR = "Circle Geometry";
const T_LOC = "Constructions and Loci";
const T_MEN = "Mensuration";
const T_TRG = "Trigonometry";
const T_COORD = "Coordinate Geometry";
const T_STAT = "Statistics";
const T_PROB = "Probability";
const T_BINOP = "Binary Operations";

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
// b^(p/q) as an integer when it is exact, else null
function bfrac(b, p, q) {
  const root = Math.round(Math.pow(b, p / q));
  return ipow(root, q) === ipow(b, p) ? root : null;
}
const log10int = (x) => { const L = Math.log10(x); const r = Math.round(L); return Math.abs(L - r) < 1e-9 ? r : null; };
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

// ════════════════════════ 1. NUMBER AND NUMERATION ══════════════════════
const PAIRS_NUM = [
  ["Prime number", "a whole number greater than one with exactly two factors, itself and one"],
  ["Rational number", "a number that can be written as a ratio of two integers"],
  ["LCM", "the smallest positive number that two given numbers can each divide exactly"],
  ["HCF", "the largest number that divides two given numbers exactly"],
  ["Standard form", "the notation in which a number is written as a number between one and ten multiplied by a power of ten"],
  ["Significant figures", "the meaningful digits of a number starting from the first non-zero digit"],
  ["Real numbers", "the set of all rational and irrational numbers"],
  ["Recurring decimal", "a decimal in which one or more digits repeat forever"],
];
function gBase10toB() {
  const rows = [[45, 3], [60, 4], [37, 5], [52, 6], [89, 7], [70, 8], [100, 5], [55, 6], [66, 7], [84, 9], [120, 6], [90, 8], [130, 7], [75, 4], [98, 5], [150, 8], [200, 6], [49, 5], [63, 4], [110, 9], [240, 5], [175, 6], [95, 8], [210, 7], [145, 9]];
  return rows.map(([n, b]) => {
    const correct = n.toString(b);
    const wrongs = uniq3([n.toString(b + 1), n.toString(b + 2), n.toString(b - 1), n.toString(b + 3)], correct);
    return mkQ({
      topic: T_NUM,
      text: `Convert ${n} in base ten to base ${b}.`,
      correct, distractors: wrongs,
      explanation: `Divide ${n} repeatedly by ${b} and read the remainders upwards: ${n} in base ${b} is ${correct}.`,
      difficulty: "MEDIUM",
    });
  });
}
function gBaseBto10() {
  const rows = [["1011", 2], ["1101", 2], ["10101", 2], ["11110", 2], ["234", 5], ["403", 5], ["152", 6], ["315", 6], ["126", 7], ["240", 7], ["172", 8], ["305", 8], ["214", 5], ["432", 6], ["1002", 3], ["2211", 3], ["1234", 5], ["3012", 4], ["2041", 6], ["1503", 7]];
  return rows.map(([s, b]) => {
    const correct = parseInt(s, b);
    return numQ({
      rng, topic: T_NUM,
      text: `Convert ${s}${sub(b)} to a number in base ten.`,
      correct,
      wrongs: [parseInt(s, b + 1), parseInt(s, b - 1), parseInt([...s].reverse().join(""), b), correct + Math.pow(b, s.length - 1)],
      explanation: `Each digit is multiplied by a power of ${b}: ${[...s].reverse().map((d, i) => `${d}×${b}^${i}`).join(" + ")} = ${correct}.`,
      difficulty: "MEDIUM",
    });
  });
}
function gLCMHCF() {
  const rows = [[12, 18], [8, 20], [14, 21], [9, 15], [16, 24], [10, 25], [18, 27], [12, 30], [15, 20], [22, 33], [6, 9], [28, 42]];
  return rows.map(([a, b], i) => {
    const g = gcd(a, b), l = (a * b) / g;
    if (i % 2 === 0) {
      return numQ({ rng, topic: T_NUM, text: `Find the lowest common multiple (LCM) of ${a} and ${b}.`, correct: l, wrongs: [a * b, a + b, Math.abs(a - b), l * 2], explanation: `${a} = ${[...primeFactors(a)].join(" × ")} and ${b} = ${[...primeFactors(b)].join(" × ")}; LCM takes each prime the greater number of times = ${l}.`, difficulty: "EASY" });
    }
    return numQ({ rng, topic: T_NUM, text: `Find the highest common factor (HCF) of ${a} and ${b}.`, correct: g, wrongs: [l, a + b, Math.abs(a - b), g * 2], explanation: `The largest number dividing both ${a} and ${b} exactly is ${g} (common prime factors taken once).`, difficulty: "EASY" });
  });
}
function primeFactors(n) {
  const f = [];
  for (let p = 2; n > 1; p++) while (n % p === 0) { f.push(p); n /= p; }
  return f;
}
function gPctChange() {
  const rows = [[40, 50], [80, 100], [25, 30], [200, 250], [60, 45], [150, 120], [500, 600], [90, 108], [320, 240], [45, 54], [70, 84], [60, 51], [180, 216], [90, 63], [140, 168]];
  return rows.map(([o, nw]) => {
    const pct = ((nw - o) / o) * 100;
    const up = pct >= 0;
    return numQ({
      rng, topic: T_NUM,
      text: `A price changes from ₦${o} to ₦${nw}. Find the percentage ${up ? "increase" : "decrease"}.`,
      correct: Math.abs(pct), wrongs: [Math.abs(nw - o), (Math.abs(nw - o) / nw) * 100, Math.abs(pct) * 2],
      explanation: `Change = ${nw} − ${o} = ${nw - o}. Percentage = ${nw - o}/${o} × 100 = ${Math.abs(pct)}% ${up ? "increase" : "decrease"}.`,
      difficulty: "EASY",
    });
  });
}
function gRatio() {
  const rows = [[6000, 2, 3], [10000, 3, 2], [4500, 1, 2], [8400, 3, 4], [5000, 2, 5], [7200, 4, 5], [3600, 1, 3], [9000, 2, 7], [5600, 3, 5], [6300, 4, 3], [2800, 2, 9], [10500, 5, 2]];
  return rows.map(([tot, a, b]) => {
    const share = (tot * a) / (a + b);
    return numQ({
      rng, topic: T_NUM,
      text: `₦${tot.toLocaleString()} is shared between Ada and Bola in the ratio ${a} : ${b}. How much does Ada receive?`,
      correct: share, wrongs: [(tot * b) / (a + b), tot / 2, (tot * a) / (b - a || 1)],
      explanation: `Total parts = ${a} + ${b} = ${a + b}. Ada's share = ${a}/${a + b} × ${tot} = ₦${share.toLocaleString()}.`,
      difficulty: "EASY",
    });
  });
}
function gInterest() {
  const si = [[8000, 5, 3], [12000, 4, 2], [15000, 6, 4], [20000, 3, 5], [5000, 8, 2], [25000, 2, 6]].map(([P, r, t]) => {
    const SI = (P * r * t) / 100;
    return numQ({ rng, topic: T_NUM, text: `Find the simple interest on ₦${P.toLocaleString()} for ${t} years at ${r}% per annum.`, correct: SI, wrongs: [(P * r) / 100, (P * r * t) / 10, P * r * t, SI + P / 10], explanation: `Simple interest I = PRT/100 = ${P} × ${r} × ${t}/100 = ₦${SI.toLocaleString()}.`, difficulty: "MEDIUM" });
  });
  const ci = [[20000, 10], [10000, 20], [50000, 10], [40000, 5], [8000, 25], [25000, 4]].map(([P, r]) => {
    const A = Math.round(P * Math.pow(1 + r / 100, 2)), CI = A - P;
    return numQ({ rng, topic: T_NUM, text: `Find the compound interest on ₦${P.toLocaleString()} for 2 years at ${r}% per annum.`, correct: CI, wrongs: [(P * r * 2) / 100, A, CI / 2, P * r / 100 * 3], explanation: `Amount A = P(1 + r/100)² = ${P}(1.${String(r).padStart(2, "0")})² = ₦${A.toLocaleString()}; CI = A − P = ₦${CI.toLocaleString()}.`, difficulty: "HARD" });
  });
  return [...si, ...ci];
}
function gProfitLoss() {
  const rows = [[250, 300], [400, 500], [800, 720], [1500, 1800], [650, 585], [2000, 2300], [90, 108], [1250, 1000], [300, 360], [850, 680], [1200, 1500], [475, 570]];
  return rows.map(([cp, sp]) => {
    const pct = ((sp - cp) / cp) * 100;
    const up = pct >= 0;
    return numQ({
      rng, topic: T_NUM,
      text: `An article bought for ₦${cp.toLocaleString()} is sold for ₦${sp.toLocaleString()}. Find the percentage ${up ? "profit" : "loss"}.`,
      correct: Math.abs(pct), wrongs: [Math.abs(sp - cp), (Math.abs(sp - cp) / sp) * 100, Math.abs(pct) + 10],
      explanation: `${up ? "Profit" : "Loss"} = ₦${Math.abs(sp - cp)}. Percentage ${up ? "profit" : "loss"} = ${Math.abs(sp - cp)}/${cp} × 100 = ${Math.abs(pct)}%.`,
      difficulty: "EASY",
    });
  });
}
function gStdForm() {
  const rows = [[456000, "4.56", 5], [2300, "2.3", 3], [78000, "7.8", 4], [905000, "9.05", 5], [1250000, "1.25", 6], [60300, "6.03", 4], [0.0045, "4.5", -3], [0.00087, "8.7", -4], [0.0905, "9.05", -2], [31000, "3.1", 4], [5200, "5.2", 3], [0.0062, "6.2", -3], [712000, "7.12", 5], [0.31, "3.1", -1]];
  return rows.map(([num, m, e]) => {
    const correct = `${m} × 10${sup(e)}`;
    return mkQ({
      topic: T_NUM, text: `Express ${num} in standard form.`, correct,
      distractors: [`${m} × 10${sup(e + 1)}`, `${m} × 10${sup(e - 1)}`, `${m}0 × 10${sup(e - 1)}`],
      explanation: `Standard form is A × 10ⁿ with 1 ≤ A < 10: move the point ${Math.abs(e)} place${Math.abs(e) === 1 ? "" : "s"} ${e > 0 ? "left" : "right"} to get ${correct}.`,
      difficulty: "EASY",
    });
  });
}
function numTopic(pool) {
  return [
    ...gBase10toB(), ...gBaseBto10(), ...gLCMHCF(), ...gPctChange(), ...gRatio(),
    ...gInterest(), ...gProfitLoss(), ...gStdForm(),
    ...PQ(T_NUM, PAIRS_NUM, pool),
    ...HQ(T_NUM, [
      { t: "Which of these numbers is prime?", c: "37", d: ["33", "39", "51"], e: "37 has no factors besides 1 and itself; 33 = 3×11, 39 = 3×13, 51 = 3×17.", diff: "EASY" },
      { t: "Express 0.72 as a fraction in its lowest terms.", c: "18/25", d: ["72/100", "9/13", "36/50"], e: "0.72 = 72/100 = 18/25 after dividing numerator and denominator by 4.", diff: "EASY" },
      { t: "Convert 10110₂ to a number in base ten.", c: "22", d: ["18", "26", "20"], e: "1×16 + 0×8 + 1×4 + 1×2 + 0×1 = 22.", diff: "EASY" },
      { t: "What is the place value of 7 in 4 372?", c: "Tens", d: ["Hundreds", "Units", "Thousands"], e: "In 4 372 the digit 7 occupies the tens place.", diff: "EASY" },
      { t: "Correct 5.847 to two decimal places.", c: "5.85", d: ["5.84", "5.8", "5.9"], e: "The third decimal digit is 7, so the second digit rounds up: 5.85.", diff: "EASY" },
      { t: "Write 3/8 as a decimal.", c: "0.375", d: ["0.38", "0.35", "0.365"], e: "3 ÷ 8 = 0.375 exactly.", diff: "EASY" },
      { t: "Add 1011₂ and 111₂ giving the answer in base two.", c: "10010₂", d: ["1110₂", "10011₂", "11010₂"], e: "1011₂ = 11 and 111₂ = 7; 11 + 7 = 18 = 10010₂.", diff: "MEDIUM" },
      { t: "How many significant figures are in 0.004050?", c: "3", d: ["6", "4", "2"], e: "Leading zeros are not significant; 4, 5 and the final 0 are significant — 3 significant figures.", diff: "MEDIUM" },
    ]),
  ];
}

// ════════════════════════ 2. MODULAR ARITHMETIC ═════════════════════════
const PAIRS_MOD = [
  ["Modulo", "the divisor after which only the remainder is kept in arithmetic"],
  ["Congruence", "the relation between numbers that leave the same remainder when divided by a modulus"],
  ["Modular arithmetic", "arithmetic carried out on remainders after division by a fixed modulus"],
  ["Addition modulo m", "adding two numbers and replacing the result by its remainder on division by m"],
  ["Multiplication modulo m", "multiplying two numbers and keeping only the remainder modulo m"],
  ["Equivalence class", "the set of all integers leaving the same remainder modulo m"],
];
function gMod() {
  const rows = [[7, 6, 12, "×"], [9, 8, 11, "+"], [5, 7, 9, "×"], [8, 9, 13, "+"], [6, 5, 8, "×"], [10, 7, 12, "+"], [4, 9, 7, "×"], [11, 6, 15, "+"], [9, 9, 10, "×"], [12, 8, 14, "+"], [5, 4, 9, "×"], [8, 7, 10, "+"], [6, 7, 8, "×"], [9, 5, 12, "+"], [11, 4, 13, "×"], [10, 9, 11, "+"]];
  return rows.map(([a, b, m, op]) => {
    const raw = op === "×" ? a * b : a + b;
    const correct = raw % m;
    return numQ({
      rng, topic: T_MOD,
      text: `Evaluate ${a} ${op} ${b} (modulo ${m}).`,
      correct, wrongs: [raw, (raw + 1) % m || raw % m + 1, (a * b) % m, (a + b) % m, correct + 1],
      explanation: `${a} ${op} ${b} = ${raw}; ${raw} ÷ ${m} gives remainder ${correct}, so the answer is ${correct} (mod ${m}).`,
      difficulty: "EASY",
    });
  });
}
function gModSolve() {
  const rows = [[3, 1, 5], [2, 1, 7], [4, 2, 6], [3, 2, 7], [5, 3, 8], [4, 3, 9], [2, 0, 5], [3, 0, 6], [3, 4, 7], [5, 1, 6], [4, 1, 9]];
  return rows.map(([a, b, m]) => {
    let x = null;
    for (let i = 1; i < m; i++) if ((a * i) % m === b) { x = i; break; }
    if (x === null) return null;
    return numQ({
      rng, topic: T_MOD,
      text: `Solve ${a}x ≡ ${b} (mod ${m}).`,
      correct: x, wrongs: [x + m, x + 1, x - 1 >= 0 ? x - 1 : x + 2, b],
      explanation: `Testing values, ${a} × ${x} = ${a * x} and ${a * x} mod ${m} = ${b}; hence x ≡ ${x} (mod ${m}).`,
      difficulty: "MEDIUM",
    });
  }).filter(Boolean);
}
function modTopic(pool) {
  return [
    ...gMod(), ...gModSolve(),
    ...PQ(T_MOD, PAIRS_MOD, pool),
    ...HQ(T_MOD, [
      { t: "Construct a modulo 4 addition table for 0, 1, 2, 3. What is 3 + 3 in this table?", c: "2", d: ["0", "6", "1"], e: "3 + 3 = 6; 6 mod 4 = 2, so 3 + 3 ≡ 2 (mod 4).", diff: "MEDIUM" },
      { t: "If 15 ≡ n (mod 6), find the least positive value of n.", c: "3", d: ["2", "4", "9"], e: "15 = 2×6 + 3, so the remainder is 3.", diff: "EASY" },
      { t: "Find the value of n if 5 ≡ 23 (mod n) where n is greater than 6.", c: "9", d: ["6", "7", "8"], e: "23 − 5 = 18, so n must divide 18; divisors greater than 6 are 9 and 18, and n = 9 gives 23 mod 9 = 5.", diff: "HARD" },
      { t: "Simplify (7 + 5) mod 9.", c: "3", d: ["12", "2", "4"], e: "7 + 5 = 12; 12 mod 9 = 3.", diff: "EASY" },
      { t: "Which operation is closed in modulo 5 on the set {0, 1, 2, 3, 4}?", c: "Addition and multiplication", d: ["Addition only", "Multiplication only", "Neither operation"], e: "Every sum or product mod 5 is again one of 0-4, so both operations are closed.", diff: "MEDIUM" },
      { t: "Find 4 × 7 (mod 10).", c: "8", d: ["28", "6", "7"], e: "4 × 7 = 28; 28 mod 10 = 8.", diff: "EASY" },
      { t: "If a ≡ 4 (mod 7) and b ≡ 5 (mod 7), find (a × b) mod 7.", c: "6", d: ["20", "2", "5"], e: "4 × 5 = 20; 20 mod 7 = 6.", diff: "MEDIUM" },
      { t: "Solve 2x ≡ 4 (mod 10).", c: "x = 2 or x = 7", d: ["x = 2 only", "x = 5 only", "x = 2 or x = 5"], e: "2×2 = 4 and 2×7 = 14 ≡ 4 (mod 10); both x = 2 and x = 7 work.", diff: "HARD" },
    ]),
  ];
}

// ════════════════════════ 3. INDICES AND LOGARITHMS ═════════════════════
const PAIRS_IDX = [
  ["Index (power)", "the small raised number showing how many times a base multiplies itself"],
  ["Base", "the number that is repeatedly multiplied in an index expression"],
  ["Logarithm", "the power to which a fixed base must be raised to give a number"],
  ["Laws of indices", "the rules for multiplying, dividing and raising powers with the same base"],
  ["Characteristic", "the whole-number part of a logarithm"],
  ["Mantissa", "the decimal part of a logarithm"],
];
function gIdx() {
  const rows = [[27, 2, 3], [8, 2, 3], [16, 3, 4], [25, 3, 2], [4, 5, 2], [9, 3, 2], [125, 2, 3], [64, 2, 6], [8, 4, 3], [32, 2, 5], [81, 3, 4], [216, 2, 3], [36, 3, 2], [49, 3, 2], [1000, 2, 3], [243, 2, 5]];
  return rows.map(([b, p, q]) => {
    const v = bfrac(b, p, q);
    if (v === null) return null;
    return numQ({
      rng, topic: T_IDX,
      text: `Evaluate ${b}${sup(frac(p, q))}.`,
      correct: v, wrongs: [bfrac(b, q, p), v * b, v / b, b * p],
      explanation: `${b}${sup(frac(p, q))} = (root ${sup("q")}) of ${b} raised to ${sup(p)}: the ${q === 2 ? "square" : q === 3 ? "cube" : "q"}-root of ${b} is ${Math.round(Math.pow(b, 1 / q))}, and ${Math.round(Math.pow(b, 1 / q))}${sup(p)} = ${v}.`,
      difficulty: "MEDIUM",
    });
  }).filter(Boolean);
}
function gIdxSimplify() {
  const rows = [
    ["2⁻³", "1/8", [8, "-8", "1/6"], "A negative index means a reciprocal: 2⁻³ = 1/2³ = 1/8."],
    ["3⁻²", "1/9", [9, "-9", "1/6"], "3⁻² = 1/3² = 1/9."],
    ["5⁰ × 5²", "25", ["125", "5", "10"], "5⁰ = 1, so 5⁰ × 5² = 5² = 25."],
    ["(3²)³", "729", ["81", "243", "36"], "A power of a power multiplies: (3²)³ = 3⁶ = 729."],
    ["2⁵ ÷ 2³", "4", ["2", "16", "8"], "Division subtracts indices: 2⁵⁻³ = 2² = 4."],
    ["10⁻² × 10⁵", "1000", ["100", "10⁻¹⁰", "10"], "Adding indices: 10⁻²⁺⁵ = 10³ = 1000."],
    ["(2/3)⁻²", "9/4", ["4/9", "-9/4", "6/4"], "Flip the fraction for a negative index: (3/2)² = 9/4."],
    ["27^(1/3) + 16^(1/4)", "5", ["7", "3", "4"], "27^(1/3) = 3 and 16^(1/4) = 2, so the sum is 5."],
    ["(4⁰ + 2⁰) × 3²", "18", ["9", "27", "6"], "4⁰ + 2⁰ = 2 and 3² = 9; 2 × 9 = 18."],
    ["6⁴ ÷ 6² × 6⁰", "36", ["6", "216", "1"], "6⁴⁻²⁺⁰ = 6² = 36."],
  ];
  return rows.map(([t, c, d, e]) => mkQ({ topic: T_IDX, text: `Simplify ${t.replace("^(1/3)", "¹ᐟ³").replace("^(1/4)", "¹ᐟ⁴")}.`, correct: c, distractors: d, explanation: e, difficulty: "MEDIUM" }));
}
function gLogEval() {
  const rows = [
    ["log₁₀ 1000", 3, [2, "0.3", 10], "10³ = 1000, so log₁₀ 1000 = 3."],
    ["log₁₀ 0.01", -2, [2, "-10", "0.02"], "0.01 = 10⁻², so the logarithm is −2."],
    ["log₁₀ 100000", 5, [4, 6, 50], "10⁵ = 100000."],
    ["log₁₀ 1", 0, [1, "-1", 10], "10⁰ = 1, so log₁₀ 1 = 0."],
    ["log₁₀ 2 + log₁₀ 5", 1, [10, "0.1", 7], "log 2 + log 5 = log (2 × 5) = log 10 = 1."],
    ["log₁₀ 4 + log₁₀ 25", 2, [29, 100, "1.4"], "log 4 + log 25 = log 100 = 2."],
    ["log₁₀ 8 + log₁₀ 125", 3, [133, 1000, "2.4"], "log 8 + log 125 = log 1000 = 3."],
    ["log₁₀ 0.1", -1, [1, "-10", "0.1"], "0.1 = 10⁻¹."],
    ["log₁₀ 10³", 3, ["3.0", 30, 1000], "log₁₀ 10³ = 3."],
    ["log₁₀ 400 − log₁₀ 4", 2, [100, "2.4", 396], "log 400 − log 4 = log(400/4) = log 100 = 2."],
  ];
  return rows.map(([t, c, d, e]) => mkQ({ topic: T_IDX, text: `Evaluate ${t}.`, correct: String(c), distractors: d.map(String), explanation: e, difficulty: "MEDIUM" }));
}
function gLogEq() {
  const rows = [[2, 101], [3, 1001], [1, 11], [0, 2], [4, 10001], [-1, 1.1], [5, 100001]];
  return rows.map(([c, x]) => numQ({
    rng, topic: T_IDX,
    text: `If log₁₀(x − 1) = ${c}, find x.`,
    correct: x, wrongs: [Math.pow(10, c), x + 1, x - 10],
    explanation: `log₁₀(x − 1) = ${c} means x − 1 = 10${sup(c)} = ${Math.pow(10, c)}; therefore x = ${x}.`,
    difficulty: "MEDIUM",
  }));
}
function gIdxEq() {
  const rows = [[3, 81, 4], [2, 32, 5], [5, 125, 3], [2, 64, 6], [10, 1000, 3], [4, 64, 3], [2, 128, 7], [3, 243, 5], [10, 100000, 5]];
  return rows.map(([b, v, n]) => numQ({
    rng, topic: T_IDX,
    text: `If ${b}${sup("x")} = ${v}, find x.`,
    correct: n, wrongs: [n + 1, n - 1, v / b],
    explanation: `${v} = ${b}${sup(n)}, so x = ${n}.`,
    difficulty: "EASY",
  }));
}
function idxTopic(pool) {
  return [
    ...gIdx(), ...gIdxSimplify(), ...gLogEval(), ...gLogEq(), ...gIdxEq(),
    ...PQ(T_IDX, PAIRS_IDX, pool),
    ...HQ(T_IDX, [
      { t: "Simplify (2x²)³.", c: "8x⁶", d: ["2x⁶", "6x⁵", "8x⁵"], e: "Cube both factors: 2³ = 8 and (x²)³ = x⁶, giving 8x⁶.", diff: "MEDIUM" },
      { t: "Simplify 12a³b² ÷ 4ab.", c: "3a²b", d: ["8a²b", "3a⁴b³", "3ab²"], e: "Divide coefficients (12/4 = 3) and subtract indices: a³⁻¹ = a², b²⁻¹ = b.", diff: "MEDIUM" },
      { t: "Given log₁₀ 2 = 0.3010, find log₁₀ 8.", c: "0.9030", d: ["0.6020", "1.2040", "0.3010"], e: "log 8 = log 2³ = 3 log 2 = 3 × 0.3010 = 0.9030.", diff: "MEDIUM" },
      { t: "Given log₁₀ 3 = 0.4771, find log₁₀ 9.", c: "0.9542", d: ["0.4771", "1.4313", "0.9090"], e: "log 9 = log 3² = 2 × 0.4771 = 0.9542.", diff: "MEDIUM" },
      { t: "Express log₁₀ 45 in terms of log₁₀ 3 and log₁₀ 5.", c: "2log₁₀ 3 + log₁₀ 5", d: ["log₁₀ 3 + log₁₀ 5", "3log₁₀ 5", "2log₁₀ 5 + log₁₀ 3"], e: "45 = 9 × 5 = 3² × 5, so log 45 = 2log 3 + log 5.", diff: "HARD" },
      { t: "If 2ⁿ = 1/64, find n.", c: "-6", d: ["6", "-3", "-32"], e: "1/64 = 2⁻⁶, so n = −6.", diff: "MEDIUM" },
      { t: "Solve 3²ˣ = 27.", c: "1.5", d: ["3", "2", "9"], e: "27 = 3³, so 2x = 3 and x = 1.5.", diff: "HARD" },
      { t: "The characteristic of log₁₀ 56.7 is", c: "1", d: ["2", "0", "-1"], e: "56.7 lies between 10¹ and 10², so the characteristic is 1.", diff: "MEDIUM" },
    ]),
  ];
}

// ════════════════════════ 4. SETS ═══════════════════════════════════════
const PAIRS_SET = [
  ["Union of sets", "the set of elements belonging to any of the sets involved"],
  ["Intersection of sets", "the set of elements common to all the sets involved"],
  ["Complement of a set", "the set of elements in the universal set that are not members of the given set"],
  ["Universal set", "the set containing all the elements under consideration"],
  ["Disjoint sets", "sets with no elements in common"],
  ["Cardinality", "the number of elements in a set"],
  ["Subset", "a set whose members all belong to another set"],
  ["Venn diagram", "a picture of sets as overlapping closed curves used to count elements"],
];
function gVenn2() {
  const rows = [[25, 20, 8, 50], [30, 25, 10, 60], [40, 35, 15, 70], [22, 18, 6, 45], [35, 28, 12, 55], [45, 30, 20, 80], [26, 19, 7, 50], [33, 27, 9, 60], [28, 22, 9, 55], [38, 26, 14, 65], [48, 36, 18, 75], [20, 16, 5, 40], [42, 34, 16, 85], [24, 30, 11, 60]];
  const kinds = ["union", "onlyA", "neither", "exactlyOne", "onlyB"];
  return rows.map(([a, b, both, tot], i) => {
    const kind = kinds[i % kinds.length];
    if (kind === "union") {
      const u = a + b - both;
      return numQ({ rng, topic: T_SET, text: `In a class of students, ${a} study Physics, ${b} study Chemistry and ${both} study both subjects. How many study at least one of the two subjects?`, correct: u, wrongs: [a + b, a + b + both, u - both], explanation: `n(P ∪ C) = n(P) + n(C) − n(P ∩ C) = ${a} + ${b} − ${both} = ${u}.`, difficulty: "MEDIUM" });
    }
    if (kind === "onlyA") {
      const only = a - both;
      return numQ({ rng, topic: T_SET, text: `${a} candidates sat for Mathematics, ${b} for Further Mathematics and ${both} sat for both. How many sat for Mathematics only?`, correct: only, wrongs: [a, a + b, a + both], explanation: `Mathematics only = n(M) − n(M ∩ F) = ${a} − ${both} = ${only}.`, difficulty: "EASY" });
    }
    if (kind === "neither") {
      const u = a + b - both, neither = tot - u;
      return numQ({ rng, topic: T_SET, text: `A survey of ${tot} students found ${a} drink tea, ${b} drink coffee and ${both} drink both. How many drink neither?`, correct: neither, wrongs: [tot - a - b, u, both], explanation: `Tea or coffee = ${a} + ${b} − ${both} = ${u}; neither = ${tot} − ${u} = ${neither}.`, difficulty: "MEDIUM" });
    }
    if (kind === "exactlyOne") {
      const one = a + b - 2 * both;
      return numQ({ rng, topic: T_SET, text: `In a group, ${a} play football, ${b} play basketball and ${both} play both games. How many play exactly one of the games?`, correct: one, wrongs: [a + b - both, a + b, one + both], explanation: `Exactly one = (${a} − ${both}) + (${b} − ${both}) = ${a - both} + ${b - both} = ${one}.`, difficulty: "MEDIUM" });
    }
    const onlyB = b - both;
    return numQ({ rng, topic: T_SET, text: `${a} traders sell yam, ${b} sell rice and ${both} sell both. How many sell rice only?`, correct: onlyB, wrongs: [b, a + b - both, b + both], explanation: `Rice only = ${b} − ${both} = ${onlyB}.`, difficulty: "EASY" });
  });
}
function gVenn3() {
  const rows = [
    [15, 12, 10, 5, 4, 3, 2, 30, "all three"],
    [20, 18, 14, 6, 5, 4, 3, 40, "exactly two"],
    [12, 10, 9, 4, 3, 2, 1, 25, "exactly one"],
    [17, 14, 11, 5, 4, 3, 2, 32, "none of the three"],
    [14, 11, 8, 4, 3, 2, 1, 28, "exactly one"],
    [18, 15, 12, 6, 4, 3, 2, 36, "all three"],
  ];
  return rows.map(([a, b, c, ab, bc, ca, abc, tot, kind]) => {
    const union = a + b + c - ab - bc - ca + abc;
    if (kind === "all three") {
      return numQ({ rng, topic: T_SET, text: `In a survey, ${a} read Punch, ${b} read Tribune, ${c} read Guardian; ${ab} read Punch or Tribune is not needed, but ${ab} read both Punch and Tribune, ${bc} read both Tribune and Guardian, ${ca} read both Guardian and Punch, and ${tot} read at least one paper. How many read all three?`.replace(" is not needed,", ""), correct: abc, wrongs: [abc + 1, abc - 1, ab], explanation: `n(P ∪ T ∪ G) = ${a} + ${b} + ${c} − ${ab} − ${bc} − ${ca} + x = ${tot}, so x = ${abc}.`, difficulty: "HARD" });
    }
    if (kind === "exactly two") {
      const two = ab + bc + ca - 3 * abc;
      return numQ({ rng, topic: T_SET, text: `Of ${tot} shoppers, ${a} buy bread, ${b} buy milk, ${c} buy eggs; ${ab} buy bread or milk is not needed, ${ab} buy bread and milk, ${bc} buy milk and eggs, ${ca} buy eggs and bread, and ${abc} buy all three. How many buy exactly two items?`.replace(" or milk is not needed,", ""), correct: two, wrongs: [ab + bc + ca, two + abc, two + 1], explanation: `Exactly two = (${ab} − ${abc}) + (${bc} − ${abc}) + (${ca} − ${abc}) = ${two}.`, difficulty: "HARD" });
    }
    if (kind === "exactly one") {
      const one = union - (ab + bc + ca) + 2 * abc;
      return numQ({ rng, topic: T_SET, text: `${tot} visitors were asked about parks they visited: ${a} visited Yankari, ${b} visited Obudu, ${c} visited Oguta; ${ab} visited Yankari and Obudu, ${bc} Obudu and Oguta, ${ca} Oguta and Yankari, and ${abc} visited all three. How many visited exactly one park?`, correct: one, wrongs: [union, one + abc, a + b + c], explanation: `Exactly one = (${a} − ${ab} − ${ca} + ${abc}) + (${b} − ${ab} − ${bc} + ${abc}) + (${c} − ${bc} − ${ca} + ${abc}) = ${one}.`, difficulty: "HARD" });
    }
    const none = tot - union;
    return numQ({ rng, topic: T_SET, text: `Of ${tot} tourists, ${a} visited Abuja, ${b} visited Calabar, ${c} visited Jos; ${ab} visited Abuja and Calabar, ${bc} Calabar and Jos, ${ca} Jos and Abuja, and ${abc} visited all three. How many visited none of the three cities?`, correct: none, wrongs: [tot - a - b - c + ab + bc + ca, union, none + abc], explanation: `Union = ${a} + ${b} + ${c} − ${ab} − ${bc} − ${ca} + ${abc} = ${union}; none = ${tot} − ${union} = ${none}.`, difficulty: "HARD" });
  });
}
function setTopic(pool) {
  return [
    ...gVenn2(), ...gVenn3(),
    ...PQ(T_SET, PAIRS_SET, pool),
    ...HQ(T_SET, [
      { t: "If P = {2, 4, 6, 8} and Q = {4, 8, 12}, find P ∩ Q.", c: "{4, 8}", d: ["{2, 4, 6, 8, 12}", "{2, 6, 12}", "{}"], e: "The intersection holds the common elements 4 and 8.", diff: "EASY" },
      { t: "If U = {1,...,10} and A = {2, 4, 6, 8, 10}, find A′.", c: "{1, 3, 5, 7, 9}", d: ["{2, 4, 6, 8, 10}", "{}", "{1, 2, 3}"], e: "A′ collects every element of U not in A — the odd numbers.", diff: "EASY" },
      { t: "How many subsets does a set with 3 elements have?", c: "8", d: ["6", "9", "7"], e: "The number of subsets is 2³ = 8.", diff: "MEDIUM" },
      { t: "If n(A) = 12, n(B) = 17 and n(A ∪ B) = 21, find n(A ∩ B).", c: "8", d: ["5", "29", "9"], e: "n(A ∩ B) = 12 + 17 − 21 = 8.", diff: "EASY" },
      { t: "Two sets A and B satisfy n(A) = n(B) = 10 and n(A ∪ B) = 18. How many elements are in neither, if the universal set has 25 elements?", c: "7", d: ["2", "15", "5"], e: "n(A ∩ B) = 10 + 10 − 18 = 2; outside the union lie 25 − 18 = 7 elements.", diff: "MEDIUM" },
      { t: "Which statement is true for disjoint sets A or B?", c: "n(A ∩ B) = 0", d: ["n(A ∪ B) = 0", "n(A) = n(B)", "A ⊂ B"], e: "Disjoint sets share no element, so their intersection is empty.", diff: "EASY" },
    ]),
  ];
}

// ════════════════════════ 5. VARIATION ══════════════════════════════════
const PAIRS_VAR = [
  ["Direct variation", "a relationship in which one quantity increases as the other increases in the same ratio"],
  ["Inverse variation", "a relationship in which one quantity increases as the other decreases"],
  ["Joint variation", "a relationship in which one quantity varies directly as two or more quantities together"],
  ["Partial variation", "a relationship made up of a fixed part and a part that varies with the other quantity"],
  ["Constant of variation", "the fixed number linking the variables in a variation"],
  ["Proportionality symbol", "the symbol ∝ used to show that two quantities vary"],
];
function gVar() {
  const rows = [
    ["direct", 6, 2, 5, null, null], ["direct", 15, 3, 7, null, null], ["direct", 40, 8, 6, null, null], ["direct", 21, 7, 4, null, null],
    ["direct", 18, 6, 4, null, null], ["direct", 35, 7, 9, null, null],
    ["inverse", 12, 3, 4, null, null], ["inverse", 20, 5, 2, null, null], ["inverse", 18, 6, 9, null, null], ["inverse", 30, 5, 3, null, null],
    ["inverse", 24, 4, 6, null, null], ["inverse", 36, 9, 2, null, null],
    ["joint", 24, 2, 3, 4, 6], ["joint", 36, 3, 2, 4, 9], ["joint", 40, 4, 5, 2, 8], ["joint", 48, 6, 2, 3, 4],
    ["joint", 30, 5, 3, 2, 6], ["joint", 42, 7, 3, 2, 9],
  ];
  return rows.map(([kind, a, b, c, z1, z2]) => {
    if (kind === "direct") {
      const k = a / b, y = k * c;
      return numQ({ rng, topic: T_VAR, text: `y varies directly as x, and y = ${a} when x = ${b}. Find y when x = ${c}.`, correct: y, wrongs: [a + c, k, a * c / b], explanation: `y = kx, so k = ${a}/${b} = ${k}. When x = ${c}, y = ${k} × ${c} = ${y}.`, difficulty: "MEDIUM" });
    }
    if (kind === "inverse") {
      const k = a * b, y = k / c;
      return numQ({ rng, topic: T_VAR, text: `y varies inversely as x, and y = ${a} when x = ${b}. Find y when x = ${c}.`, correct: y, wrongs: [k, a * c / b, y * 2], explanation: `y = k/x gives k = ${a} × ${b} = ${k}. When x = ${c}, y = ${k}/${c} = ${y}.`, difficulty: "MEDIUM" });
    }
    const k = (a * z1) / b, y = (k * c) / z2;
    return numQ({ rng, topic: T_VAR, text: `y varies directly as x and inversely as z. y = ${a} when x = ${b} and z = ${z1}. Find y when x = ${c} and z = ${z2}.`, correct: y, wrongs: [(a * c) / z2, k, y * z2], explanation: `y = kx/z; k = ${a} × ${z1}/${b} = ${k}. Then y = ${k} × ${c}/${z2} = ${y}.`, difficulty: "HARD" });
  });
}
function varTopic(pool) {
  return [
    ...gVar(),
    ...PQ(T_VAR, PAIRS_VAR, pool),
    ...HQ(T_VAR, [
      { t: "If y varies directly as the square of x and y = 18 when x = 3, find y when x = 5.", c: "50", d: ["30", "45", "54"], e: "y = kx²; k = 18/9 = 2. When x = 5, y = 2 × 25 = 50.", diff: "MEDIUM" },
      { t: "If y ∝ 1/x² and y = 4 when x = 3, find y when x = 6.", c: "1", d: ["2", "8", "16"], e: "k = y x² = 4 × 9 = 36; when x = 6, y = 36/36 = 1.", diff: "MEDIUM" },
      { t: "z varies jointly as x and y. If z = 36 when x = 3 and y = 4, find z when x = 5 and y = 6.", c: "90", d: ["60", "72", "120"], e: "z = kxy; k = 36/12 = 3. Then z = 3 × 5 × 6 = 90.", diff: "MEDIUM" },
      { t: "A worker earns a fixed ₦4 000 plus ₦500 per day. Which equation models earnings E after d days?", c: "E = 4000 + 500d", d: ["E = 500d", "E = 4000d + 500", "E = 4500d"], e: "A fixed part plus a part varying with d gives partial variation: E = 4000 + 500d.", diff: "EASY" },
      { t: "The time t for a journey varies inversely as the speed v. If t = 6 hours at 50 km/h, find t at 30 km/h.", c: "10 hours", d: ["3.6 hours", "8 hours", "12 hours"], e: "k = tv = 300; at 30 km/h, t = 300/30 = 10 hours.", diff: "MEDIUM" },
      { t: "If p is inversely proportional to q and p = 8 when q = 3, what is p when q = 12?", c: "2", d: ["4", "32", "6"], e: "k = pq = 24; p = 24/12 = 2.", diff: "EASY" },
    ]),
  ];
}

// ════════════════════════ 6. POLYNOMIALS AND FACTORIZATION ═══════════════
const PAIRS_POLY = [
  ["Factorization", "writing an expression as a product of simpler expressions"],
  ["Root of an equation", "a value of the unknown that makes the equation true"],
  ["Remainder theorem", "the rule that the remainder when a polynomial is divided by x − a equals the value of the polynomial at a"],
  ["Factor theorem", "the rule that x − a is a factor of a polynomial exactly when the polynomial vanishes at a"],
  ["Quadratic expression", "a polynomial of degree two in one variable"],
  ["Difference of two squares", "the identity a² − b² = (a + b)(a − b)"],
];
function gQuadFact() {
  const rows = [[2, 3], [1, 6], [2, 5], [3, 4], [1, 12], [2, 6], [3, 5], [4, 5], [1, 8], [2, 4], [-2, 5], [-3, 4], [-1, 6], [-2, 3], [5, 6], [-4, -3]];
  return rows.map(([r1, r2]) => {
    const b = -(r1 + r2), c = r1 * r2;
    const term = (v) => v === 0 ? "" : (v > 0 ? " + " : " − ") + Math.abs(v);
    const expr = `x²${term(b)}${c < 0 ? " − " + Math.abs(c) : " + " + c}`;
    const correct = `(x ${r1 > 0 ? "−" : "+"} ${Math.abs(r1)})(x ${r2 > 0 ? "−" : "+"} ${Math.abs(r2)})`;
    const cands = [`(x ${r1 > 0 ? "+" : "−"} ${Math.abs(r1)})(x ${r2 > 0 ? "+" : "−"} ${Math.abs(r2)})`, `(x ${r2 > 0 ? "−" : "+"} ${Math.abs(r2)})(x ${r1 > 0 ? "+" : "−"} ${Math.abs(r1)})`, `(x − ${Math.abs(r1 + r2)})(x + ${Math.abs(c)})`, `(x − ${r1})(x − ${r1 + 1})`];
    return mkQ({ topic: T_POLY, text: `Factorize ${expr}.`, correct, distractors: uniq3(cands, correct), explanation: `Two numbers whose product is ${c} and sum is ${-b} are ${r1} and ${r2}, so ${expr} = ${correct}.`, difficulty: "MEDIUM" });
  });
}
function gRemainder() {
  const rows = [[2, -3, 1, 4], [1, 5, -2, 3], [3, -1, 2, 5], [-2, 4, 1, 6], [2, 2, -3, 4], [5, -6, 1, 2], [1, -2, 3, 3], [4, 1, -5, 2], [-3, 2, 7, 5]];
  return rows.map(([a, b, c, x]) => {
    const v = x * x * x + a * x * x + b * x + c;
    return numQ({
      rng, topic: T_POLY,
      text: `Find the remainder when x³ + ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x ${c < 0 ? "−" : "+"} ${Math.abs(c)} is divided by x − ${x}.`,
      correct: v, wrongs: [a * x + b, v - x, v + x, a + b + c],
      explanation: `By the remainder theorem, substitute x = ${x}: ${x}³ + ${a}(${x})² ${b < 0 ? "−" : "+"} ${Math.abs(b)}(${x}) ${c < 0 ? "−" : "+"} ${Math.abs(c)} = ${v}.`,
      difficulty: "MEDIUM",
    });
  });
}
function polyTopic(pool) {
  return [
    ...gQuadFact(), ...gRemainder(),
    ...PQ(T_POLY, PAIRS_POLY, pool),
    ...HQ(T_POLY, [
      { t: "Factorize 4x² − 25.", c: "(2x + 5)(2x − 5)", d: ["(4x + 5)(x − 5)", "(2x − 5)²", "(2x + 25)(2x − 1)"], e: "Difference of two squares: (2x)² − 5² = (2x + 5)(2x − 5).", diff: "EASY" },
      { t: "Factorize 3x² + 5x − 2.", c: "(3x − 1)(x + 2)", d: ["(3x + 1)(x − 2)", "(3x + 2)(x − 1)", "(3x − 2)(x + 1)"], e: "3x² + 5x − 2 = (3x − 1)(x + 2): expand to check 6x² term pairs to 5x.", diff: "MEDIUM" },
      { t: "Factorize ax + ay − bx − by.", c: "(a − b)(x + y)", d: ["(a + b)(x − y)", "(a − y)(x − b)", "(a + x)(b + y)"], e: "Group: a(x + y) − b(x + y) = (a − b)(x + y).", diff: "MEDIUM" },
      { t: "If x − 2 is a factor of x³ − 3x² + kx − 4, find k.", c: "0", d: ["-4", "4", "2"], e: "Substituting x = 2: 8 − 12 + 2k − 4 = 0, so 2k = 0 and k = 0.", diff: "HARD" },
      { t: "The expression 9x² − 12x + 4 is a", c: "Perfect square", d: ["Difference of two squares", "Sum of two cubes", "Prime polynomial"], e: "9x² − 12x + 4 = (3x − 2)², a perfect square trinomial.", diff: "MEDIUM" },
      { t: "Factorize m² − n² + m + n.", c: "(m + n)(m − n + 1)", d: ["(m − n)(m + n + 1)", "(m + 1)(n − 1)", "(m − n)(m + n − 1)"], e: "Group: (m² − n²) + (m + n) = (m + n)(m − n) + (m + n) = (m + n)(m − n + 1).", diff: "HARD" },
    ]),
  ];
}
// @@CHUNK2@@

// ════════════════════════ 7. LINEAR AND QUADRATIC EQUATIONS ═════════════
const PAIRS_LEQ = [
  ["Linear equation", "an equation in which the highest power of the unknown is one"],
  ["Quadratic equation", "an equation of the form ax² + bx + c = 0 with a not zero"],
  ["Roots of a quadratic", "the two values of x that satisfy a quadratic equation"],
  ["Discriminant", "the quantity b² − 4ac which decides the nature of the roots of a quadratic"],
  ["Simultaneous equations", "a pair of equations solved together for the same unknowns"],
  ["Substitution method", "solving simultaneous equations by replacing one variable using the other equation"],
];
function gLin() {
  const rows = [[2, 3, 11], [3, 4, 19], [5, 7, 32], [4, -3, 13], [6, 5, 41], [2, -7, 5], [8, 3, 35], [3, 9, 0], [7, -5, 16], [10, 6, 46], [9, 4, 40], [12, -5, 43], [6, 11, 47], [5, 12, 57]];
  return rows.map(([a, b, c]) => {
    const x = (c - b) / a;
    if (!Number.isInteger(x)) return null;
    const bterm = b === 0 ? "" : b > 0 ? ` + ${b}` : ` − ${Math.abs(b)}`;
    return numQ({
      rng, topic: T_LEQ,
      text: `Solve for x: ${a}x${bterm} = ${c}.`,
      correct: x, wrongs: [c / a, (c + b) / a, x + 1, c - b],
      explanation: `${a}x = ${c} ${b > 0 ? "−" : "+"} ${Math.abs(b)} = ${c - b}; x = ${c - b}/${a} = ${x}.`,
      difficulty: "EASY",
    });
  }).filter(Boolean);
}
function gQuadSolve() {
  const rows = [[2, 3], [1, 5], [2, 4], [3, 5], [1, 8], [2, 6], [4, 5], [3, 7], [5, 6], [1, 9], [3, 8], [2, 7]];
  return rows.map(([r1, r2]) => {
    const s = r1 + r2, p = r1 * r2;
    const correct = `x = ${r1} or x = ${r2}`;
    const expr = `x² − ${s}x + ${p} = 0`;
    return mkQ({
      topic: T_LEQ, text: `Solve ${expr}.`, correct,
      distractors: [`x = ${-r1} or x = ${-r2}`, `x = ${r1} or x = ${-r2}`, `x = ${-r1} or x = ${r2}`],
      explanation: `Factorize: (x − ${r1})(x − ${r2}) = 0, so x = ${r1} or x = ${r2}.`,
      difficulty: "MEDIUM",
    });
  });
}
function gQuadFm() {
  const rows = [[1, -7, 12, 3, 4], [1, -2, -15, 5, -3], [2, -7, 3, 3, 0.5], [1, -9, 20, 4, 5], [1, -5, 6, 2, 3], [1, 1, -12, 3, -4], [1, -11, 24, 8, 3], [2, -11, 12, 4, 1.5], [1, -13, 36, 9, 4], [1, -1, -20, 5, -4]];
  return rows.map(([a, b, c, r1, r2]) => {
    const correct = `x = ${r1} or x = ${r2}`;
    const bs = b > 0 ? ` + ${b}` : ` − ${Math.abs(b)}`;
    const cs = c > 0 ? ` + ${c}` : ` − ${Math.abs(c)}`;
    return mkQ({
      topic: T_LEQ, text: `Solve using the quadratic formula: ${a}x²${bs}x${cs} = 0.`, correct,
      distractors: [`x = ${-r1} or x = ${-r2}`, `x = ${r1 + 1} or x = ${r2 - 1}`, `x = ${-r1} or x = ${r2}`],
      explanation: `x = (−b ± √(b² − 4ac))/2a = (${b < 0 ? "" + Math.abs(b) : "−" + b} ± √${Math.pow(b, 2) - 4 * a * c})/${2 * a}; the roots are ${r1} and ${r2}.`,
      difficulty: "HARD",
    });
  });
}
function leqTopic(pool) {
  return [
    ...gLin(), ...gQuadSolve(), ...gQuadFm(),
    ...PQ(T_LEQ, PAIRS_LEQ, pool),
    ...HQ(T_LEQ, [
      { t: "Solve simultaneously: x + y = 9 and x − y = 3.", c: "x = 6, y = 3", d: ["x = 3, y = 6", "x = 5, y = 4", "x = 7, y = 2"], e: "Adding the equations gives 2x = 12, so x = 6 and y = 3.", diff: "EASY" },
      { t: "Solve simultaneously: 2x + y = 11 and x − y = 1.", c: "x = 4, y = 3", d: ["x = 3, y = 5", "x = 5, y = 1", "x = 4, y = 4"], e: "Add: 3x = 12 → x = 4; then y = 11 − 8 = 3.", diff: "EASY" },
      { t: "The roots of a quadratic equation are 3 and −5. Which equation has these roots?", c: "x² + 2x − 15 = 0", d: ["x² − 2x − 15 = 0", "x² − 8x + 15 = 0", "x² + 8x + 15 = 0"], e: "Sum = −2, product = −15; the equation is x² − (sum)x + product = x² + 2x − 15 = 0.", diff: "MEDIUM" },
      { t: "If the sum of the roots of 2x² − 6x + k = 0 is 3, find k for which the product of the roots is also 3.", c: "6", d: ["3", "9", "4.5"], e: "Product of roots = c/a = k/2; setting k/2 = 3 gives k = 6 (sum = −b/a = 3 already).", diff: "HARD" },
      { t: "Use elimination to solve: 3x + 2y = 16 and 3x − y = 1.", c: "x = 2, y = 5", d: ["x = 5, y = 2", "x = 1, y = 6.5", "x = 3, y = 3.5"], e: "Subtracting kills x: 3y = 15 → y = 5; then 3x = 16 − 10 = 6 → x = 2.", diff: "MEDIUM" },
      { t: "For what value of k does x² + kx + 9 = 0 have equal roots?", c: "6 or −6", d: ["9 only", "3 only", "6 only"], e: "Equal roots need b² − 4ac = 0: k² = 36, so k = ±6.", diff: "HARD" },
      { t: "Solve x² = 49.", c: "x = 7 or x = −7", d: ["x = 7 only", "x = 24.5", "x = −7 only"], e: "Taking square roots gives x = ±7 — both roots are valid.", diff: "EASY" },
    ]),
  ];
}

// ════════════════════════ 8. INEQUALITIES ═══════════════════════════════
const PAIRS_INEQ = [
  ["Inequality", "a mathematical statement comparing two expressions with less than, greater than or equality signs"],
  ["Solution set", "the set of all values that make an inequality true"],
  ["Closed interval", "an interval whose end values are included in the solution"],
  ["Open interval", "an interval whose end values are excluded from the solution"],
  ["Absolute value", "the distance of a number from zero, written |x|"],
  ["Number line", "a straight line used to display solution sets of inequalities"],
];
function gIneq() {
  const rows = [[3, 6, 15, "<"], [2, -4, 10, "≤"], [5, 10, 40, ">"], [4, 8, 28, "≥"], [2, 6, 14, "<"], [6, -6, 24, "≤"], [3, 9, 21, ">"], [5, -5, 20, "≥"], [7, 14, 42, "<"], [8, -8, 32, "≤"], [4, 12, 44, ">"], [9, -9, 45, "≥"], [6, 6, 36, "<"], [3, -12, 15, "≥"]];
  return rows.map(([a, b, c, dir]) => {
    const v = (c - b) / a;
    const flip = { "<": ">", ">": "<", "≤": "≥", "≥": "≤" };
    const correct = `x ${dir} ${v}`;
    const bterm = b === 0 ? "" : b > 0 ? ` + ${b}` : ` − ${Math.abs(b)}`;
    return mkQ({
      topic: T_INEQ, text: `Solve: ${a}x${bterm} ${dir} ${c}.`, correct,
      distractors: [`x ${dir} ${v + 1}`, `x ${flip[dir]} ${v}`, `x ${flip[dir]} ${v + 1}`],
      explanation: `${a}x ${dir} ${c} ${b > 0 ? "−" : "+"} ${Math.abs(b)} = ${c - b}; dividing by the positive number ${a} keeps the sign: x ${dir} ${v}.`,
      difficulty: "MEDIUM",
    });
  });
}
function gAbs() {
  const rows = [[3, 2], [5, 3], [4, 1], [6, 2], [2, 4], [7, 3], [8, 4], [9, 2], [10, 3], [1, 5]];
  return rows.map(([a, b]) => {
    const correct = `${a - b} ≤ x ≤ ${a + b}`;
    return mkQ({
      topic: T_INEQ, text: `Solve |x − ${a}| ≤ ${b}.`, correct,
      distractors: [`${a + b} ≤ x ≤ ${a - b}`, `x ≤ ${a + b}`, `${a - b} ≤ x ≤ ${a + b + 1}`],
      explanation: `|x − ${a}| ≤ ${b} means −${b} ≤ x − ${a} ≤ ${b}, so ${a - b} ≤ x ≤ ${a + b}.`,
      difficulty: "MEDIUM",
    });
  });
}
function ineqTopic(pool) {
  return [
    ...gIneq(), ...gAbs(),
    ...PQ(T_INEQ, PAIRS_INEQ, pool),
    ...HQ(T_INEQ, [
      { t: "If 3 − 2x > 9, find the solution set.", c: "x < −3", d: ["x > −3", "x < 3", "x > 3"], e: "−2x > 6; dividing by −2 flips the sign, giving x < −3.", diff: "MEDIUM" },
      { t: "Which values satisfy −2 ≤ x < 4?", c: "−1, 0, 3", d: ["−2, 4", "4", "−3, 0"], e: "The interval includes −2 but excludes 4; −1, 0 and 3 all lie inside.", diff: "EASY" },
      { t: "Solve |2x − 4| = 10.", c: "x = 7 or x = −3", d: ["x = 7 only", "x = −7 or x = 3", "x = 5 or x = −5"], e: "2x − 4 = ±10 gives x = 7 or x = −3.", diff: "MEDIUM" },
      { t: "The perimeter of a square must be at most 36 cm. What inequality describes the side s?", c: "4s ≤ 36", d: ["4s ≥ 36", "s² ≤ 36", "4s < 36"], e: "Perimeter 4s at most 36 means 4s ≤ 36 (s ≤ 9).", diff: "EASY" },
      { t: "Solve the pair: x + 2 > 5 and x − 1 < 4.", c: "3 < x < 5", d: ["x > 3", "x < 5", "3 ≤ x ≤ 5"], e: "First gives x > 3, second gives x < 5; together 3 < x < 5.", diff: "MEDIUM" },
      { t: "Given that 5 < 2x + 1 ≤ 11, find the range of x.", c: "2 < x ≤ 5", d: ["2 ≤ x < 5", "2 < x < 5", "3 < x ≤ 5"], e: "Subtract 1: 4 < 2x ≤ 10; divide by 2: 2 < x ≤ 5.", diff: "MEDIUM" },
    ]),
  ];
}

// ════════════════════════ 9. SEQUENCES AND SERIES ════════════════════════
const PAIRS_SEQ = [
  ["Common difference", "the fixed number added to each term to get the next in an arithmetic progression"],
  ["Common ratio", "the fixed number multiplying each term to get the next in a geometric progression"],
  ["Arithmetic progression", "a sequence in which consecutive terms differ by a constant"],
  ["Geometric progression", "a sequence in which each term is a constant multiple of the previous one"],
  ["Sum to infinity", "the limiting sum of a geometric series whose ratio lies between −1 and 1"],
  ["Arithmetic mean", "the average of two numbers found by adding them and dividing by two"],
  ["Geometric mean", "the middle term of three consecutive terms of a geometric progression"],
  ["nth term", "the general term of a sequence written in terms of its position n"],
];
function gAP() {
  const rows = [[3, 4, 10], [5, 3, 12], [7, 5, 15], [2, 6, 20], [10, -2, 9], [1, 7, 11], [4, 9, 8], [8, -3, 12], [6, 5, 14], [9, -4, 10], [2, 8, 15], [11, 3, 9]];
  return rows.map(([a, d, n], i) => {
    const nth = a + (n - 1) * d;
    const Sn = (n / 2) * (2 * a + (n - 1) * d);
    if (i % 2 === 0) {
      return numQ({ rng, topic: T_SEQ, text: `Find the ${n}th term of the arithmetic progression ${a}, ${a + d}, ${a + 2 * d}, …`, correct: nth, wrongs: [a + n * d, nth + d, a * n], explanation: `T${sub(n)} = a + (n − 1)d = ${a} + (${n} − 1)(${d}) = ${nth}.`, difficulty: "EASY" });
    }
    return numQ({ rng, topic: T_SEQ, text: `Find the sum of the first ${n} terms of the A.P. with first term ${a} and common difference ${d}.`, correct: Sn, wrongs: [n * nth, Sn + nth, (n / 2) * (2 * a + n * d)], explanation: `S${sub(n)} = n/2[2a + (n − 1)d] = ${n}/2 × (${2 * a} + ${n - 1} × ${d}) = ${Sn}.`, difficulty: "MEDIUM" });
  });
}
function gGP() {
  const rows = [[3, 2, 6], [2, 3, 5], [5, 2, 6], [4, 3, 4], [1, 4, 5], [6, 2, 5], [2, 5, 4], [3, 3, 4], [4, 2, 7], [7, 2, 5], [1, 5, 4], [8, 2, 6]];
  return rows.map(([a, r, n], i) => {
    const nth = a * Math.pow(r, n - 1);
    const Sn = a * (Math.pow(r, n) - 1) / (r - 1);
    if (i % 2 === 0) {
      return numQ({ rng, topic: T_SEQ, text: `Find the ${n}th term of the geometric progression ${a}, ${a * r}, ${a * r * r}, …`, correct: nth, wrongs: [a * Math.pow(r, n), nth * r, a * n * r], explanation: `T${sub(n)} = ar${sup(n - 1)} = ${a} × ${r}${sup(n - 1)} = ${nth}.`, difficulty: "EASY" });
    }
    return numQ({ rng, topic: T_SEQ, text: `Find the sum of the first ${n} terms of the G.P. with first term ${a} and common ratio ${r}.`, correct: Sn, wrongs: [Sn - nth, Sn + a, a * Math.pow(r, n)], explanation: `S${sub(n)} = a(rⁿ − 1)/(r − 1) = ${a}(${r}${sup(n)} − 1)/${r - 1} = ${Sn}.`, difficulty: "MEDIUM" });
  });
}
function gGPInf() {
  const rows = [[8, 0.5], [9, 1 / 3], [12, 0.25], [10, 0.2], [27, 2 / 3], [16, 0.75], [15, 0.4], [6, 5 / 6], [32, 0.5]];
  return rows.map(([a, r]) => {
    const s = a / (1 - r);
    const rr = Math.abs(r - Math.round(r)) < 1e-9 ? String(r) : frac(Math.round(r * 100), 100);
    const t1 = Math.round(a * r * 100) / 100, t2 = Math.round(a * r * r * 100) / 100;
    return numQ({
      rng, topic: T_SEQ,
      text: `Find the sum to infinity of the geometric series ${a} + ${t1} + ${t2} + …`,
      correct: s, wrongs: [a * r, s / 2, a / r],
      explanation: `S∞ = a/(1 − r) = ${a}/(1 − ${rr}) = ${s}.`,
      difficulty: "MEDIUM",
    });
  });
}
function seqTopic(pool) {
  return [
    ...gAP(), ...gGP(), ...gGPInf(),
    ...PQ(T_SEQ, PAIRS_SEQ, pool),
    ...HQ(T_SEQ, [
      { t: "Find the 10th term of the A.P. 6, 11, 16, …", c: "51", d: ["56", "46", "61"], e: "a = 6, d = 5: T₁₀ = 6 + 9 × 5 = 51.", diff: "EASY" },
      { t: "The 4th term of an A.P. is 13 and the 8th term is 25. Find the common difference.", c: "3", d: ["4", "2", "6"], e: "8th − 4th = 4d = 12, so d = 3.", diff: "MEDIUM" },
      { t: "Insert 2 arithmetic means between 4 and 16.", c: "8 and 12", d: ["7 and 13", "6 and 14", "8 and 10"], e: "The step is (16 − 4)/3 = 4, giving 8 and 12.", diff: "MEDIUM" },
      { t: "Find the geometric mean of 4 and 25.", c: "10", d: ["14.5", "29", "100"], e: "√(4 × 25) = √100 = 10.", diff: "EASY" },
      { t: "The sum of the first n natural numbers is 210. Find n.", c: "20", d: ["21", "19", "14"], e: "n(n + 1)/2 = 210 → n(n + 1) = 420 = 20 × 21, so n = 20.", diff: "HARD" },
      { t: "The third term of a G.P. is 18 and the sixth term is 486. Find the first term.", c: "2", d: ["6", "3", "9"], e: "r³ = 486/18 = 27, so r = 3; a = 18/3² = 2.", diff: "HARD" },
      { t: "A G.P. has first term 5 and sum to infinity 20. Find the common ratio.", c: "0.75", d: ["0.8", "0.25", "4"], e: "S∞ = a/(1 − r) = 20 → 1 − r = 5/20 = 0.25 → r = 0.75.", diff: "MEDIUM" },
      { t: "Which term of the A.P. 5, 9, 13, … is 85?", c: "21st", d: ["20th", "22nd", "19th"], e: "5 + (n − 1)4 = 85 → (n − 1)4 = 80 → n = 21.", diff: "MEDIUM" },
    ]),
  ];
}

// ════════════════════════ 10. SUBJECT OF FORMULA AND SUBSTITUTION ════════
const PAIRS_SOF = [
  ["Subject of a formula", "the single variable isolated on one side of an equation"],
  ["Substitution", "replacing a variable by its given value and evaluating"],
  ["Changing the subject", "rearranging a formula so that a different variable stands alone"],
  ["Inverse operations", "operations that undo each other, used when rearranging formulas"],
  ["Evaluate", "to work out the numerical value of an expression"],
];
function gSubst() {
  const rows = [
    ["v = u + at", "u", 10, 2, 4, null, "final velocity"],
    ["A = ½bh", "b", 12, 5, null, null, "area of the triangle"],
    ["I = PRT/100", "I", 8000, 5, 3, null, "the interest"],
    ["s = ut + ½at²", "s", 6, 2, 3, null, "the distance"],
    ["V = lwh", "V", 5, 4, 3, null, "the volume"],
    ["E = mc²", "E", 2, null, null, 3, "the energy"],
    ["P = 2(l + w)", "P", 8, 5, null, null, "the perimeter"],
    ["v² = u² + 2as", "v", 4, 3, 5, null, "the final speed"],
  ];
  return rows.map(([f, unk, a, b, c, d]) => {
    if (f === "v = u + at") { const v = a + b * c; return numQ({ rng, topic: T_SOF, text: `If v = u + at, u = ${a}, a = ${b} and t = ${c}, find v.`, correct: v, wrongs: [a + b + c, a * b * c, v - b], explanation: `v = ${a} + ${b} × ${c} = ${a} + ${b * c} = ${v}.`, difficulty: "EASY" }); }
    if (f === "A = ½bh") { const A = (a * b) / 2; return numQ({ rng, topic: T_SOF, text: `If A = ½bh with b = ${a} and h = ${b}, find A.`, correct: A, wrongs: [a * b, A + 1, A * 2], explanation: `A = ½ × ${a} × ${b} = ${A}.`, difficulty: "EASY" }); }
    if (f === "I = PRT/100") { const I = (a * b * c) / 100; return numQ({ rng, topic: T_SOF, text: `If I = PRT/100 with P = ${a}, R = ${b} and T = ${c}, find I.`, correct: I, wrongs: [a * b * c, I * 10, I / 10], explanation: `I = ${a} × ${b} × ${c}/100 = ${I}.`, difficulty: "EASY" }); }
    if (f === "s = ut + ½at²") { const s = a * b + (c * c) / 2; return numQ({ rng, topic: T_SOF, text: `If s = ut + ½at² with u = ${a}, t = ${b} and a = ${c}, find s.`, correct: s, wrongs: [a * b + c, s - c, a + b + c], explanation: `s = ${a}×${b} + ½ × ${c} × ${b}² = ${a * b} + ${c * c / 2} = ${s}.`, difficulty: "MEDIUM" }); }
    if (f === "V = lwh") { const V = a * b * c; return numQ({ rng, topic: T_SOF, text: `If V = lwh with l = ${a}, w = ${b}, h = ${c}, find V.`, correct: V, wrongs: [a + b + c, V / 2, a * b], explanation: `V = ${a} × ${b} × ${c} = ${V}.`, difficulty: "EASY" }); }
    if (f === "E = mc²") { const E = a * d * d; return numQ({ rng, topic: T_SOF, text: `If E = mc² with m = ${a} and c = ${d}, find E.`, correct: E, wrongs: [a * d, E * 2, E / d], explanation: `E = ${a} × ${d}² = ${E}.`, difficulty: "EASY" }); }
    if (f === "P = 2(l + w)") { const P = 2 * (a + b); return numQ({ rng, topic: T_SOF, text: `If P = 2(l + w) with l = ${a} and w = ${b}, find P.`, correct: P, wrongs: [a + b, 2 * a + b, P / 2], explanation: `P = 2 × (${a} + ${b}) = ${P}.`, difficulty: "EASY" }); }
    const v = Math.sqrt(a * a + 2 * b * c); return numQ({ rng, topic: T_SOF, text: `If v² = u² + 2as with u = ${a}, a = ${b} and s = ${c}, find v (v > 0).`, correct: v, wrongs: [a + b * c, v + 1, v - 1], explanation: `v² = ${a}² + 2 × ${b} × ${c} = ${a * a} + ${2 * b * c} = ${v * v}; v = √${v * v} = ${v}.`, difficulty: "MEDIUM" });
  });
}
function gSubjOfF() {
  const rows = [
    ["y = 3x − 2", "x", "x = (y + 2)/3", ["x = (y − 2)/3", "x = 3y + 2", "x = y/3 + 2"], "Add 2 to both sides then divide by 3: x = (y + 2)/3."],
    ["p = 2πr", "r", "r = p/2π", ["r = 2πp", "r = p − 2π", "r = πp/2"], "Divide both sides by 2π."],
    ["A = πr²", "r", "r = √(A/π)", ["r = A/π", "r = (A/π)²", "r = √(π/A)"], "Divide by π then take the positive square root."],
    ["t = √(2s/g)", "s", "s = gt²/2", ["s = 2g/t²", "s = t²/2g", "s = g/t²"], "Square both sides: t² = 2s/g; multiply by g and halve: s = gt²/2."],
    ["c = 5(F − 32)/9", "F", "F = 9c/5 + 32", ["F = 5c/9 + 32", "F = 9c/5 − 32", "F = (9c + 32)/5"], "Multiply by 9/5 and add 32."],
    ["y = mx + c", "x", "x = (y − c)/m", ["x = (y + c)/m", "x = my − c", "x = y/m + c"], "Subtract c then divide by m."],
    ["V = ⅓πr²h", "h", "h = 3V/πr²", ["h = V/(3πr²)", "h = 3πr²/V", "h = 3Vr²/π"], "Multiply by 3, then divide by πr²."],
    ["T = 2π√(l/g)", "g", "g = 4π²l/T²", ["g = 2πl/T", "g = 4π²lT²", "g = l/T²"], "Divide by 2π, square both sides: T²/4π² = l/g; invert: g = 4π²l/T²."],
    ["1/f = 1/u + 1/v", "v", "v = fu/(f − u)", ["v = (f − u)/fu", "v = fu/(f + u)", "v = f + u"], "Rearranging 1/v = 1/f − 1/u = (u − f)/fu gives v = fu/(f − u)."],
    ["m = (y₂ − y₁)/(x₂ − x₁)", "y₂", "y₂ = m(x₂ − x₁) + y₁", ["y₂ = mx₂ − x₁ + y₁", "y₂ = mx₁ + y₁", "y₂ = (x₂ − x₁)/m + y₁"], "Multiply both sides by (x₂ − x₁) and add y₁."],
  ];
  return rows.map(([f, target, c, d, e]) => mkQ({ topic: T_SOF, text: `Make ${target} the subject of the formula ${f}.`, correct: c, distractors: d, explanation: e, difficulty: "MEDIUM" }));
}
function sofTopic(pool) {
  return [
    ...gSubst(), ...gSubjOfF(),
    ...PQ(T_SOF, PAIRS_SOF, pool),
    ...HQ(T_SOF, [
      { t: "If a = 3, b = −2 and c = 5, evaluate a² + b² − c.", c: "8", d: ["-8", "2", "18"], e: "9 + 4 − 5 = 8.", diff: "EASY" },
      { t: "If x = −2, evaluate 3x³ − 2x + 1.", c: "-19", d: ["21", "-21", "17"], e: "3(−8) − 2(−2) + 1 = −24 + 4 + 1 = −19.", diff: "MEDIUM" },
      { t: "Make r the subject of V = ⁴⁄₃πr³.", c: "r = ∛(3V/4π)", d: ["r = √(3V/4π)", "r = 3V/4π", "r = (4π/3V)³"], e: "Multiply by 3/4π and take the cube root.", diff: "MEDIUM" },
      { t: "Make u the subject of v² = u² + 2as.", c: "u = √(v² − 2as)", d: ["u = √(v² + 2as)", "u = v² − 2as", "u = (v² − 2as)²"], e: "Subtract 2as and take the square root.", diff: "MEDIUM" },
      { t: "If y = 2x² − 3x + 1, find y when x = −1.", c: "6", d: ["0", "4", "-2"], e: "2(1) − 3(−1) + 1 = 2 + 3 + 1 = 6.", diff: "EASY" },
    ]),
  ];
}

// ════════════════════════ 11. WORD PROBLEMS AND ALGEBRAIC REASONING ══════
const PAIRS_WORD = [
  ["Variable", "a letter standing for an unknown number in an expression or equation"],
  ["Constant", "a fixed number that does not change in a relationship"],
  ["Linear model", "a straight-line relationship of the form y = mx + c"],
  ["Rate", "a comparison of two quantities with different units"],
  ["Mixture problem", "a problem combining two ingredients with different unit prices or strengths"],
  ["Simultaneous conditions", "two or more conditions that must both hold for the same unknowns"],
];
function gAge() {
  const rows = [[3, 12, 2, "father"], [4, 8, 2, "son"], [5, 12, 3, "father"], [7, 12, 3, "son"], [3, 6, 2, "father"], [4, 10, 3, "father"]];
  return rows.map(([m, y, r2v, who]) => {
    const s = (y * (r2v - 1)) / (m - r2v);
    const f = m * s;
    const isFather = who === "father";
    return numQ({
      rng, topic: T_WORD,
      text: `A father is ${m} times as old as his son. In ${y} years, the father will be ${r2v} times as old as the son. Find the son's present age.`,
      correct: s, wrongs: [f, s + y, s - y > 0 ? s - y : s + 1],
      explanation: `Let the son be x: father = ${m}x. In ${y} years: ${m}x + ${y} = ${r2v}(x + ${y}) → ${m - r2v}x = ${y}(${r2v} − 1) = ${y * (r2v - 1)} → x = ${s} (father is ${f}).`,
      difficulty: "HARD",
    });
  });
}
function gSpeed() {
  const rows = [[240, 4, "d,t"], [360, 6, "d,t"], [150, 2.5, "d,t"], [90, 1.5, "d,t"], [80, 4, "v,d"], [65, 3, "v,d"], [45, 2.5, "v,d"]];
  return rows.map(([a, b, kind]) => {
    if (kind === "d,t") {
      const v = a / b;
      return numQ({ rng, topic: T_WORD, text: `A car covers ${a} km in ${b} hours. Find its average speed.`, correct: v, wrongs: [a * b, a - b, v * 2], explanation: `Speed = distance/time = ${a}/${b} = ${v} km/h.`, difficulty: "EASY" });
    }
    const d = a * b;
    return numQ({ rng, topic: T_WORD, text: `A bus travels at ${a} km/h for ${b} hours. How far does it go?`, correct: d, wrongs: [a / b, a + b, d + a], explanation: `Distance = speed × time = ${a} × ${b} = ${d} km.`, difficulty: "EASY" });
  });
}
function gWork() {
  const rows = [[2, 2], [3, 6], [4, 12], [2, 6], [6, 12], [3, 3], [4, 4], [12, 4]];
  return rows.map(([a, b]) => {
    const t = (a * b) / (a + b);
    const ts = Number.isInteger(t) ? String(t) : frac(a * b, a + b);
    const wrongs = uniq3([a + b, t * 2, (a + b) / 2, Math.max(a, b), Math.min(a, b) * 2, t + 1, t + 2, a + b + 1, t + 0.5], Number.isInteger(t) ? String(t) : ts)
      .map((w) => `${w} hours`);
    return mkQ({
      topic: T_WORD,
      text: `Ayo can paint a room in ${a} hours and Bola can paint the same room in ${b} hours. Working together, how long will they take?`,
      correct: `${ts} hours`,
      distractors: wrongs,
      explanation: `Combined rate = 1/${a} + 1/${b} = ${frac(a + b, a * b)} of the room per hour, so the time is ${ts} hours.`,
      difficulty: "HARD",
    });
  });
}
function gMix() {
  const rows = [[10, 400, 30, 600], [20, 300, 30, 700], [8, 500, 12, 300], [15, 450, 25, 250], [40, 200, 10, 600], [12, 350, 18, 550]];
  return rows.map(([x, a, y, b]) => {
    const per = (a * x + b * y) / (x + y);
    return numQ({
      rng, topic: T_WORD,
      text: `A trader mixes ${x} kg of tea costing ₦${a} per kg with ${y} kg costing ₦${b} per kg. Find the cost per kg of the mixture.`,
      correct: per, wrongs: [(a + b) / 2, a * x + b * y, per + 10],
      explanation: `Total cost = ${x}×${a} + ${y}×${b} = ₦${a * x + b * y}. Cost per kg = ${a * x + b * y}/${x + y} = ₦${per}.`,
      difficulty: "HARD",
    });
  });
}
function wordTopic(pool) {
  return [
    ...gAge(), ...gSpeed(), ...gWork(), ...gMix(),
    ...PQ(T_WORD, PAIRS_WORD, pool),
    ...HQ(T_WORD, [
      { t: "The sum of two numbers is 45 and their difference is 9. Find the larger number.", c: "27", d: ["18", "36", "25"], e: "x + y = 45, x − y = 9; 2x = 54 → x = 27.", diff: "EASY" },
      { t: "Three times a number added to 7 gives 25. Find the number.", c: "6", d: ["9", "5", "7"], e: "3x + 7 = 25 → 3x = 18 → x = 6.", diff: "EASY" },
      { t: "Tickets cost ₦500 for adults and ₦300 for children. If 8 tickets cost ₦3 400, how many adult tickets were bought?", c: "5", d: ["3", "6", "4"], e: "a + c = 8, 500a + 300c = 3400 → 200a = 1000 → a = 5.", diff: "MEDIUM" },
      { t: "A number is doubled and 5 is added. The result is 33. Find the number.", c: "14", d: ["19", "7", "28"], e: "2x + 5 = 33 → 2x = 28 → x = 14.", diff: "EASY" },
      { t: "If 4 machines fill 800 bottles in 5 hours, how many bottles will 6 machines fill in 2 hours at the same rate?", c: "480", d: ["960", "400", "600"], e: "Per machine-hour: 800/(4×5) = 40. Then 6 × 2 × 40 = 480.", diff: "HARD" },
      { t: "Ola is y years old and her brother is 4 years older. Write an expression for their total age now.", c: "2y + 4", d: ["2y + 7", "y + 4", "2y + 11"], e: "Ola is y and her brother is y + 4, so together they are 2y + 4.", diff: "MEDIUM" },
      { t: "A pen costs ₦x and a book costs ₦(2x + 100). If together they cost ₦700, find x.", c: "200", d: ["300", "250", "150"], e: "x + 2x + 100 = 700 → 3x = 600 → x = 200.", diff: "MEDIUM" },
      { t: "The denominator of a fraction is 4 more than the numerator. If the fraction equals 1/2, find the numerator.", c: "4", d: ["2", "6", "3"], e: "x/(x + 4) = 1/2 → 2x = x + 4 → x = 4.", diff: "MEDIUM" },
    ]),
  ];
}

// ════════════════════════ 12. ANGLES AND POLYGONS ════════════════════════
const PAIRS_ANG = [
  ["Complementary angles", "two angles whose sum is ninety degrees"],
  ["Supplementary angles", "two angles whose sum is one hundred and eighty degrees"],
  ["Vertically opposite angles", "equal angles formed opposite each other where two straight lines cross"],
  ["Interior angles of a polygon", "the angles inside a polygon formed at its vertices"],
  ["Exterior angle of a polygon", "the angle between one side of a polygon and the extension of the next side"],
  ["Regular polygon", "a polygon with all sides and all angles equal"],
  ["Corresponding angles", "equal angles in matching positions on parallel lines cut by a transversal"],
  ["Co-interior angles", "angles on the same side of a transversal inside parallel lines, adding to one hundred and eighty degrees"],
];
function gPoly() {
  const rows = [3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24];
  return rows.map((n, i) => {
    const sum = (n - 2) * 180;
    const each = sum / n;
    const ext = 360 / n;
    const kind = i % 3;
    if (kind === 0) {
      return numQ({ rng, topic: T_ANG, text: `Find the sum of the interior angles of a regular ${n}-sided polygon.`, correct: sum, wrongs: [n * 180, sum - 180, sum + 180], explanation: `Sum = (n − 2) × 180° = ${n - 2} × 180° = ${sum}°.`, difficulty: "EASY" });
    }
    if (kind === 1) {
      return numQ({ rng, topic: T_ANG, text: `Each interior angle of a regular ${n}-sided polygon is`, correct: each, wrongs: [360 / n, each + 10, sum / (n + 1)], explanation: `Each interior angle = (n − 2)180°/n = ${sum}/${n} = ${each}°.`, difficulty: "MEDIUM" });
    }
    return numQ({ rng, topic: T_ANG, text: `Find each exterior angle of a regular ${n}-sided polygon.`, correct: ext, wrongs: [180 / n, ext + 5, each], explanation: `Exterior angles sum to 360°, so each is 360/${n} = ${ext}°.`, difficulty: "EASY" });
  });
}
function angTopic(pool) {
  return [
    ...gPoly(),
    ...PQ(T_ANG, PAIRS_ANG, pool),
    ...HQ(T_ANG, [
      { t: "Two angles are complementary. If one is 37°, find the other.", c: "53°", d: ["63°", "143°", "47°"], e: "Complementary angles add to 90°: 90 − 37 = 53°.", diff: "EASY" },
      { t: "Two angles are supplementary. If one is 118°, find the other.", c: "62°", d: ["72°", "52°", "242°"], e: "180 − 118 = 62°.", diff: "EASY" },
      { t: "In a triangle, two angles are 48° and 65°. Find the third angle.", c: "67°", d: ["77°", "57°", "113°"], e: "Angles of a triangle sum to 180°: 180 − 48 − 65 = 67°.", diff: "EASY" },
      { t: "Two parallel lines are cut by a transversal. If one co-interior angle is 105°, find the other.", c: "75°", d: ["105°", "85°", "255°"], e: "Co-interior angles sum to 180°: 180 − 105 = 75°.", diff: "EASY" },
      { t: "The exterior angle of a triangle equals the", c: "sum of the two opposite interior angles", d: ["adjacent interior angle", "angle at the centre", "supplement of the nearest side"], e: "This is the exterior angle theorem.", diff: "MEDIUM" },
      { t: "How many sides has a regular polygon whose interior angle is 160°?", c: "18", d: ["20", "16", "9"], e: "Exterior = 180 − 160 = 20°; n = 360/20 = 18.", diff: "MEDIUM" },
      { t: "Each angle of a regular hexagon is", c: "120°", d: ["135°", "108°", "90°"], e: "(6 − 2) × 180/6 = 120°.", diff: "EASY" },
    ]),
  ];
}

// ════════════════════════ 13. CIRCLE GEOMETRY ════════════════════════════
const PAIRS_CIR = [
  ["Chord", "a straight line joining two points on a circle"],
  ["Arc", "any part of the circumference of a circle"],
  ["Sector", "the region between two radii and the arc they cut off"],
  ["Segment", "the region between a chord and the arc it cuts off"],
  ["Tangent", "a straight line touching the circle at exactly one point"],
  ["Cyclic quadrilateral", "a four-sided figure whose vertices all lie on a circle"],
  ["Radius", "the distance from the centre of a circle to any point on it"],
  ["Circumference", "the distance round the circle"],
];
function gSector() {
  const rows = [[7, 90], [14, 45], [21, 60], [7, 120], [14, 90], [21, 120], [7, 240], [14, 180], [28, 45], [21, 270]];
  return rows.map(([r, deg], i) => {
    const use227 = r % 7 === 0;
    const PI = use227 ? 22 / 7 : 3.142;
    const area = (deg / 360) * PI * r * r;
    const arc = (deg / 360) * 2 * PI * r;
    const areaR = Math.round(area * 100) / 100, arcR = Math.round(arc * 100) / 100;
    const piNote = use227 ? " (π = 22/7)" : " (π = 3.142)";
    if (i % 2 === 0) {
      return numQ({ rng, topic: T_CIR, text: `Find the area of a sector of a circle of radius ${r} cm with angle ${deg}°${piNote}.`, correct: areaR, wrongs: [arcR, areaR / 2, (deg / 360) * 2 * PI * r * r], explanation: `Area = θ/360 × πr² = ${deg}/360 × ${use227 ? "22/7" : "3.142"} × ${r}² = ${areaR} cm².`, difficulty: "MEDIUM" });
    }
    return numQ({ rng, topic: T_CIR, text: `An arc of a circle of radius ${r} cm subtends an angle of ${deg}° at the centre. Find the length of the arc${piNote}.`, correct: arcR, wrongs: [areaR, arcR / 2, (deg / 360) * PI * r], explanation: `Arc = θ/360 × 2πr = ${deg}/360 × 2 × ${use227 ? "22/7" : "3.142"} × ${r} = ${arcR} cm.`, difficulty: "MEDIUM" });
  });
}
function gChord() {
  const rows = [[5, 8], [13, 24], [10, 16], [25, 30], [15, 18], [17, 16]];
  return rows.map(([r, c]) => {
    const half = c / 2;
    const d = Math.sqrt(r * r - half * half);
    return numQ({
      rng, topic: T_CIR,
      text: `A chord of length ${c} cm is drawn in a circle of radius ${r} cm. Find its distance from the centre.`,
      correct: d, wrongs: [r - half, d + 1, half],
      explanation: `The perpendicular from the centre bisects the chord: d = √(${r}² − ${half}²) = √${r * r - half * half} = ${d} cm.`,
      difficulty: "HARD",
    });
  });
}
function cirTopic(pool) {
  return [
    ...gSector(), ...gChord(),
    ...PQ(T_CIR, PAIRS_CIR, pool),
    ...HQ(T_CIR, [
      { t: "The angle subtended by an arc at the centre of a circle is twice the angle it subtends", c: "at any point on the remaining part of the circumference", d: ["at any point outside the circle", "at the centre of the circle", "on a tangent to the circle"], e: "This is the angle at centre theorem.", diff: "MEDIUM" },
      { t: "Angles in the same segment of a circle are", c: "equal", d: ["supplementary", "complementary", "perpendicular"], e: "Same-segment angles standing on the same arc are equal.", diff: "EASY" },
      { t: "The opposite angles of a cyclic quadrilateral are", c: "supplementary", d: ["equal", "complementary", "vertically opposite"], e: "They add to 180°.", diff: "EASY" },
      { t: "The angle in a semicircle is", c: "90°", d: ["60°", "45°", "180°"], e: "An angle standing on a diameter is a right angle.", diff: "EASY" },
      { t: "A tangent to a circle is ______ to the radius at the point of contact.", c: "perpendicular", d: ["parallel", "equal", "inclined at 60°"], e: "Tangent ⊥ radius at the point of contact.", diff: "EASY" },
      { t: "Two tangents drawn from an external point to a circle are", c: "equal in length", d: ["perpendicular to each other", "parallel", "of unequal length"], e: "Tangents from the same external point are equal.", diff: "MEDIUM" },
      { t: "In circle theorems, the angle between a tangent and a chord through the point of contact equals", c: "the angle in the alternate segment", d: ["the angle at the centre", "90°", "the angle on the opposite chord"], e: "This is the alternate segment theorem.", diff: "HARD" },
      { t: "Find the circumference of a circle of radius 14 cm (π = 22/7).", c: "88 cm", d: ["44 cm", "616 cm", "84 cm"], e: "C = 2πr = 2 × 22/7 × 14 = 88 cm.", diff: "EASY" },
    ]),
  ];
}

// ════════════════════════ 14. CONSTRUCTIONS AND LOCI ═════════════════════
const PAIRS_LOC = [
  ["Perpendicular bisector", "the line cutting a segment at right angles through its midpoint"],
  ["Angle bisector", "the line dividing an angle into two equal parts"],
  ["Locus", "the set of all points satisfying a given condition"],
  ["Circle as a locus", "the path of points a fixed distance from a given point"],
  ["Equidistant from two points", "the locus is the perpendicular bisector of the segment joining them"],
  ["Equidistant from two intersecting lines", "the locus is the pair of angle bisectors"],
  ["Equidistant from parallel lines", "the locus is the line running parallel to the two lines and midway between them"],
  ["Constructing 60°", "two arcs of equal radius from the ends of a base segment"],
  ["Inscribed circle", "the circle inside a polygon touching every side, centred at the angle bisectors' meeting point"],
  ["Circumscribed circle", "the circle through all vertices of a polygon, centred at the perpendicular bisectors' meeting point"],
];
function locTopic(pool) {
  return [
    ...PQ(T_LOC, PAIRS_LOC, pool),
    ...HQ(T_LOC, [
      { t: "The locus of a point equidistant from two fixed points A or B is", c: "the perpendicular bisector of AB", d: ["a circle through A", "a line parallel to AB", "the bisector of angle 90°"], e: "All points equidistant from two fixed points lie on the perpendicular bisector of the segment joining them.", diff: "EASY" },
      { t: "The locus of points 4 cm from a fixed point P is", c: "a circle of radius 4 cm centred at P", d: ["a square of side 4 cm", "a sphere of diameter 4 cm", "a line 4 cm from P"], e: "A fixed distance from a point traces a circle (in the plane).", diff: "EASY" },
      { t: "The locus of a point equidistant from two parallel lines is", c: "the midline running parallel to the two lines", d: ["a perpendicular transversal", "a circle between them", "one of the lines"], e: "Points midway between two parallels form the parallel line halfway between.", diff: "EASY" },
      { t: "To construct an angle of 90° at a point on a line, one may", c: "construct the perpendicular to the line at that point", d: ["bisect a 60° angle twice", "draw two equal arcs from the ends", "copy an angle of 45° and double it"], e: "A perpendicular to a line at a point gives exactly 90°.", diff: "EASY" },
      { t: "The locus of points inside a rectangle equidistant from its four sides is", c: "the intersection of its angle bisectors, its centre", d: ["its perimeter", "its diagonals", "empty"], e: "Equidistant from all four sides is the centre of the inscribed circle.", diff: "MEDIUM" },
      { t: "The locus of points 5 cm from a straight line l is", c: "two lines parallel to l, one on each side, 5 cm away", d: ["one line 5 cm from l", "a circle of radius 5 cm", "a perpendicular line"], e: "In the plane, points at a fixed distance from a line form two parallels.", diff: "MEDIUM" },
      { t: "Which instrument pair is essential for constructing angle bisectors?", c: "Compass and ruler", d: ["Protractor only", "Set square only", "Divider and pencil only"], e: "WAEC constructions use a ruler and a pair of compasses (no protractor).", diff: "EASY" },
      { t: "The perpendicular bisectors of the sides of a triangle meet at a point that is", c: "equidistant from the three vertices", d: ["equidistant from the three sides", "the centroid", "inside the triangle always"], e: "That point is the circumcentre, centre of the circumscribed circle.", diff: "MEDIUM" },
      { t: "The angle bisectors of a triangle meet at the point", c: "equidistant from the three sides", d: ["equidistant from the vertices", "where medians meet", "where altitudes meet"], e: "The incentre is equidistant from all sides — centre of the inscribed circle.", diff: "MEDIUM" },
      { t: "To bisect a given line segment AB of length 8 cm, arcs of radius r are drawn from A or B. A suitable r is", c: "5 cm", d: ["2 cm", "8 cm exactly only", "12 cm"], e: "Any radius over half the segment (over 4 cm, e.g. 5 cm) lets the arcs cross on both sides.", diff: "MEDIUM" },
    ]),
  ];
}

// ════════════════════════ 15. MENSURATION ════════════════════════════════
const PAIRS_MEN = [
  ["Perimeter", "the total distance round the boundary of a plane figure"],
  ["Area", "the measure of the surface a plane figure covers"],
  ["Volume", "the space a solid occupies, in cubic units"],
  ["Curved surface area", "the area of the curved surface of a solid, excluding flat faces"],
  ["Prism", "a solid with two identical parallel polygon faces joined by rectangular faces"],
  ["Cross-section", "the flat face cut across a solid parallel to its end face"],
];
function gPyth() {
  const rows = [[3, 4], [6, 8], [5, 12], [8, 15], [7, 24], [9, 12], [12, 16], [10, 24], [20, 21], [9, 40]];
  return rows.map(([a, b]) => {
    const c = Math.sqrt(a * a + b * b);
    return numQ({
      rng, topic: T_MEN,
      text: `The two perpendicular sides of a right-angled triangle are ${a} cm and ${b} cm. Find the hypotenuse.`,
      correct: c, wrongs: [a + b, c * 2, Math.abs(a - b)],
      explanation: `By Pythagoras: c² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${a * a + b * b}; c = √${a * a + b * b} = ${c} cm.`,
      difficulty: "EASY",
    });
  });
}
function gArea() {
  const rows = [
    ["trap", 10, 6, 8], ["tri", 12, 9, 0], ["circ", 14, 0, 0], ["rect", 12, 9, 0], ["para", 15, 8, 0], ["trap", 14, 10, 7], ["circ", 21, 0, 0], ["tri", 16, 11, 0],
  ];
  return rows.map(([shape, a, b, h], i) => {
    if (shape === "trap") {
      const A = ((a + b) / 2) * h;
      return numQ({ rng, topic: T_MEN, text: `Find the area of a trapezium with parallel sides ${a} cm and ${b} cm and height ${h} cm.`, correct: A, wrongs: [(a + b) * h, (a + b) / 2, A - h], explanation: `Area = ½(a + b)h = ½ × (${a} + ${b}) × ${h} = ${A} cm².`, difficulty: "MEDIUM" });
    }
    if (shape === "tri") return numQ({ rng, topic: T_MEN, text: `Find the area of a triangle with base ${a} cm and height ${b} cm.`, correct: (a * b) / 2, wrongs: [a * b, (a + b) / 2, (a * b) / 4], explanation: `Area = ½ × base × height = ½ × ${a} × ${b} = ${(a * b) / 2} cm².`, difficulty: "EASY" });
    if (shape === "circ") { const A = Math.round((22 / 7) * a * a); return numQ({ rng, topic: T_MEN, text: `Find the area of a circle of radius ${a} cm (π = 22/7).`, correct: A, wrongs: [Math.round((22 / 7) * 2 * a), Math.round((22 / 7) * a), A * 2], explanation: `Area = πr² = 22/7 × ${a}² = ${A} cm².`, difficulty: "EASY" }); }
    if (shape === "rect") return numQ({ rng, topic: T_MEN, text: `Find the area of a rectangle ${a} cm by ${b} cm.`, correct: a * b, wrongs: [2 * (a + b), a + b, (a * b) / 2], explanation: `Area = length × breadth = ${a} × ${b} = ${a * b} cm².`, difficulty: "EASY" });
    return numQ({ rng, topic: T_MEN, text: `Find the area of a parallelogram with base ${a} cm and perpendicular height ${b} cm.`, correct: a * b, wrongs: [a + b, (a * b) / 2, 2 * (a + b)], explanation: `Area = base × height = ${a} × ${b} = ${a * b} cm².`, difficulty: "EASY" });
  });
}
function gVol() {
  const rows = [
    ["cyl", 7, 10], ["cone", 7, 12], ["sph", 21, 0], ["cub", 5, 4, 3], ["cyl", 14, 8], ["cone", 14, 9], ["sph", 10.5, 0], ["cub", 6, 5, 4],
  ];
  return rows.map(([shape, a, b, c], i) => {
    if (shape === "cyl") { const V = Math.round((22 / 7) * a * a * b); return numQ({ rng, topic: T_MEN, text: `Find the volume of a closed cylinder of radius ${a} cm and height ${b} cm (π = 22/7).`, correct: V, wrongs: [Math.round((22 / 7) * a * b), Math.round((22 / 7) * a * a * b * 2 / 3), V - (22 / 7) * a], explanation: `V = πr²h = 22/7 × ${a}² × ${b} = ${V} cm³.`, difficulty: "MEDIUM" }); }
    if (shape === "cone") { const V = Math.round(((22 / 7) * a * a * b) / 3); return numQ({ rng, topic: T_MEN, text: `Find the volume of a cone of radius ${a} cm and vertical height ${b} cm (π = 22/7).`, correct: V, wrongs: [Math.round((22 / 7) * a * a * b), V * 3, V / 2], explanation: `V = ⅓πr²h = ⅓ × 22/7 × ${a}² × ${b} = ${V} cm³.`, difficulty: "MEDIUM" }); }
    if (shape === "sph") { const V = Math.round((4 / 3) * (22 / 7) * a * a * a); return numQ({ rng, topic: T_MEN, text: `Find the volume of a sphere of radius ${a} cm (π = 22/7).`, correct: V, wrongs: [Math.round((22 / 7) * a * a * a), Math.round(4 * (22 / 7) * a * a), V / 2], explanation: `V = ⁴⁄₃πr³ = ⁴⁄₃ × 22/7 × ${a}³ = ${V} cm³.`, difficulty: "MEDIUM" }); }
    return numQ({ rng, topic: T_MEN, text: `Find the volume of a cuboid ${a} cm by ${b} cm by ${c} cm.`, correct: a * b * c, wrongs: [2 * (a * b + b * c + a * c), a + b + c, (a * b * c) / 2], explanation: `V = lwh = ${a} × ${b} × ${c} = ${a * b * c} cm³.`, difficulty: "EASY" });
  });
}
function menTopic(pool) {
  return [
    ...gPyth(), ...gArea(), ...gVol(),
    ...PQ(T_MEN, PAIRS_MEN, pool),
    ...HQ(T_MEN, [
      { t: "The total surface area of a closed cylinder of radius r and height h is", c: "2πr² + 2πrh", d: ["πr² + 2πrh", "2πrh", "2πr(r + h) only for open cylinders"], e: "Two circular ends (2πr²) plus the curved surface (2πrh).", diff: "MEDIUM" },
      { t: "The slant height of a cone of radius 6 cm and vertical height 8 cm is", c: "10 cm", d: ["14 cm", "2 cm", "9 cm"], e: "l = √(r² + h²) = √(36 + 64) = 10 cm.", diff: "MEDIUM" },
      { t: "A cylinder and a cone have equal radii and heights. The cone's volume is", c: "one-third of the cylinder's", d: ["equal to the cylinder's", "double the cylinder's", "two-thirds of the cylinder's"], e: "V(cone) = ⅓πr²h = ⅓ V(cylinder).", diff: "EASY" },
      { t: "The perimeter of a semicircle of radius 7 cm (π = 22/7) is", c: "36 cm", d: ["44 cm", "22 cm", "28 cm"], e: "Half circumference (22) plus diameter (14) = 36 cm.", diff: "MEDIUM" },
      { t: "The area of a ring (annulus) with outer radius 10 cm and inner radius 6 cm (π = 22/7) is", c: "402.29 cm²", d: ["314.29 cm²", "88 cm²", "512 cm²"], e: "π(10² − 6²) = 22/7 × 64 = 402.29 cm² approx.", diff: "HARD" },
      { t: "A cube has a total surface area of 96 cm². Find its volume.", c: "64 cm³", d: ["216 cm³", "8 cm³", "512 cm³"], e: "6a² = 96 → a = 4; V = 4³ = 64 cm³.", diff: "MEDIUM" },
    ]),
  ];
}

// ════════════════════════ 16. TRIGONOMETRY ═══════════════════════════════
const PAIRS_TRG = [
  ["Sine ratio", "in a right triangle, the side opposite an angle divided by the hypotenuse"],
  ["Cosine ratio", "in a right triangle, the side adjacent to an angle divided by the hypotenuse"],
  ["Tangent ratio", "in a right triangle, the side opposite an angle divided by the side adjacent to it"],
  ["Angle of elevation", "the angle above the horizontal from an observer looking up at an object"],
  ["Angle of depression", "the angle below the horizontal from an observer looking down at an object"],
  ["Bearing", "the direction of one point from another measured clockwise from north in three digits"],
];
function gSoh() {
  const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 12, 15]];
  const asks = ["sin", "cos", "tan"];
  return triples.map(([o, adj, hyp], i) => {
    const ask = asks[i % 3];
    if (ask === "sin") {
      const c = frac(o, hyp);
      return mkQ({ topic: T_TRG, text: `In right triangle with opposite side ${o} and hypotenuse ${hyp}, what is sin θ (θ opposite the side ${o})?`, correct: c, distractors: [frac(adj, hyp), frac(hyp, o), frac(o, adj)], explanation: `sin θ = opposite/hypotenuse = ${o}/${hyp}${frac(o, hyp) !== `${o}/${hyp}` ? ` = ${c}` : ""}.`, difficulty: "EASY" });
    }
    if (ask === "cos") {
      const c = frac(adj, hyp);
      return mkQ({ topic: T_TRG, text: `In right triangle with adjacent side ${adj} and hypotenuse ${hyp}, what is cos θ?`, correct: c, distractors: [frac(o, hyp), frac(hyp, adj), frac(adj, o)], explanation: `cos θ = adjacent/hypotenuse = ${adj}/${hyp} = ${c}.`, difficulty: "EASY" });
    }
    const c = frac(o, adj);
    return mkQ({ topic: T_TRG, text: `In right triangle with opposite side ${o} and adjacent side ${adj}, what is tan θ?`, correct: c, distractors: [frac(adj, o), frac(o, hyp), frac(hyp, o)], explanation: `tan θ = opposite/adjacent = ${o}/${adj} = ${c}.`, difficulty: "EASY" });
  });
}
function gExactTrig() {
  const rows = [
    ["sin 30°", "1/2", ["√3/2", "1", "1/√2"], "sin 30° = 1/2."],
    ["cos 60°", "1/2", ["√3/2", "1/√2", "√3"], "cos 60° = 1/2."],
    ["tan 45°", "1", ["1/2", "√3", "0"], "tan 45° = 1."],
    ["sin 90°", "1", ["0", "1/2", "1/√2"], "sin 90° = 1."],
    ["cos 0°", "1", ["0", "1/2", "undefined"], "cos 0° = 1."],
    ["tan 60°", "√3", ["1/√3", "1", "1/2"], "tan 60° = √3."],
    ["cos 30°", "√3/2", ["1/2", "1/√2", "√3"], "cos 30° = √3/2."],
    ["tan 30°", "1/√3", ["√3", "1/2", "1"], "tan 30° = 1/√3."],
    ["sin 45°", "1/√2", ["1/2", "√3/2", "1"], "sin 45° = 1/√2 (√2/2)."],
    ["cos 45°", "1/√2", ["√3/2", "1/2", "1"], "cos 45° = 1/√2 (√2/2)."],
  ];
  return rows.map(([t, c, d, e]) => mkQ({ topic: T_TRG, text: `Write down the exact value of ${t}.`, correct: c, distractors: d, explanation: e, difficulty: "EASY" }));
}
function gElev() {
  const rows = [[45, "h"], [45, "d"], [45, "h"], [45, "d"], [45, "h"], [45, "d"]];
  return rows.map(([ang, kind], i) => {
    const dist = 40 + i * 5;
    if (kind === "h") {
      return numQ({ rng, topic: T_TRG, text: `From a point on level ground ${dist} m from the foot of a vertical tower, the angle of elevation of the top is ${ang}°. Find the height of the tower.`, correct: dist, wrongs: [dist * 2, dist / 2, dist + 10], explanation: `tan ${ang}° = height/${dist}; tan 45° = 1, so height = ${dist} m.`, difficulty: "MEDIUM" });
    }
    return numQ({ rng, topic: T_TRG, text: `A vertical mast is ${dist} m tall. From a point on level ground, the angle of elevation of its top is ${ang}°. How far is the point from the foot of the mast?`, correct: dist, wrongs: [dist * 2, dist / 2, dist + 5], explanation: `tan ${ang}° = ${dist}/distance; tan 45° = 1, so distance = ${dist} m.`, difficulty: "MEDIUM" });
  });
}
function gBearing() {
  const rows = [60, 120, 40, 310, 250, 155, 205, 75];
  return rows.map((b) => {
    const back = b >= 180 ? b - 180 : b + 180;
    const correct = String(back).padStart(3, "0") + "°";
    return mkQ({
      topic: T_TRG,
      text: `The bearing of Q from P is ${String(b).padStart(3, "0")}°. Find the bearing of P from Q.`,
      correct,
      distractors: uniq3([360 - b, b, (back + 180) % 360, back + 10 <= 359 ? back + 10 : back - 10, back > 10 ? back - 10 : back + 20], back).map((w) => String(w).padStart(3, "0") + "°"),
      explanation: `The back bearing differs by 180°: ${b >= 180 ? b + " − 180 = " + back : b + " + 180 = " + back}, written ${correct}.`,
      difficulty: "MEDIUM",
    });
  });
}
function gSinRule() {
  const rows = [[10, 30, 90], [12, 30, 150], [8, 90, 30], [6, 30, 90], [14, 30, 90], [9, 150, 90], [16, 30, 150], [20, 90, 30]];
  const sin = { 30: 0.5, 90: 1, 150: 0.5 };
  return rows.map(([a, A, B]) => {
    const b = Math.round((a * sin[B]) / sin[A]);
    return numQ({
      rng, topic: T_TRG,
      text: `In triangle ABC, a = ${a}, angle A = ${A}° and angle B = ${B}°. Find side b.`,
      correct: b, wrongs: [b * 2, b / 2 || a, a],
      explanation: `By the sine rule b/sin B = a/sin A: b = ${a} × sin ${B}°/sin ${A}° = ${a} × ${sin[B]}/${sin[A]} = ${b}.`,
      difficulty: "MEDIUM",
    });
  });
}
function gCosRule() {
  const rows = [[5, 8, 60, 7], [3, 8, 60, 7], [8, 15, 60, 13], [7, 15, 60, 13], [3, 5, 120, 7], [7, 8, 120, 13], [5, 16, 120, 19], [11, 24, 120, 31]];
  return rows.map(([a, b, C, c]) => numQ({
    rng, topic: T_TRG,
    text: `In triangle ABC, a = ${a}, b = ${b} and angle C = ${C}°. Find side c.`,
    correct: c, wrongs: [Math.sqrt(a * a + b * b), c + 2, c - 1 > 0 ? c - 1 : c + 1],
    explanation: `c² = a² + b² − 2ab cos C = ${a}² + ${b}² − 2(${a})(${b})cos ${C}° = ${c * c}; c = ${c}.`,
    difficulty: "HARD",
  }));
}
function trgTopic(pool) {
  return [
    ...gSoh(), ...gExactTrig(), ...gElev(), ...gBearing(), ...gSinRule(), ...gCosRule(),
    ...PQ(T_TRG, PAIRS_TRG, pool),
    ...HQ(T_TRG, [
      { t: "Find the area of triangle ABC where a = 6, b = 8 and the included angle C = 30°.", c: "12", d: ["24", "48", "6"], e: "Area = ½ab sin C = ½ × 6 × 8 × sin 30° = 24 × 0.5 = 12.", diff: "MEDIUM" },
      { t: "A boat sails from P on a bearing of 040° to Q. What is the bearing of P from Q?", c: "220°", d: ["140°", "040°", "320°"], e: "Back bearing = 040° + 180° = 220°.", diff: "EASY" },
      { t: "If sin θ = 3/5 where θ is acute, find cos θ.", c: "4/5", d: ["3/4", "5/3", "5/4"], e: "The triangle is 3-4-5: cos θ = adjacent/hypotenuse = 4/5.", diff: "MEDIUM" },
      { t: "A ship is 30 m from the base of a vertical cliff. The angle of elevation of the top of the cliff from the ship is 60°. Find the height of the cliff.", c: "30√3 m", d: ["30 m", "15 m", "60 m"], e: "tan 60° = height/30, so height = 30 tan 60° = 30√3 ≈ 51.96 m.", diff: "MEDIUM" },
      { t: "Simplify sin 30° × cos 60° + sin²45°.", c: "3/4", d: ["1", "1/2", "1/4"], e: "sin 30° × cos 60° = (1/2)(1/2) = 1/4; sin²45° = (1/√2)² = 1/2; total = 3/4.", diff: "MEDIUM" },
    ]),
  ];
}

// ════════════════════════ 17. COORDINATE GEOMETRY ════════════════════════
const PAIRS_COORD = [
  ["Gradient", "the steepness of a line, the change in y divided by the change in x"],
  ["Midpoint", "the point halfway between two given points"],
  ["Distance formula", "the rule d = √((x₂ − x₁)² + (y₂ − y₁)²) for the gap between two points"],
  ["X-axis", "the horizontal axis of the coordinate plane"],
  ["Y-intercept", "the value c where the line y = mx + c crosses the y-axis"],
  ["Collinear points", "points lying on the same straight line"],
];
function gDist() {
  const rows = [[0, 0, 3, 4], [1, 2, 4, 6], [2, 3, 14, 12], [-1, 2, 3, 5], [4, 6, 7, 10], [0, 0, 5, 12], [6, 1, 3, -3], [-2, -3, 1, 1]];
  return rows.map(([x1, y1, x2, y2]) => {
    const dx = x2 - x1, dy = y2 - y1;
    const d = Math.sqrt(dx * dx + dy * dy);
    return numQ({
      rng, topic: T_COORD,
      text: `Find the distance between the points (${x1}, ${y1}) and (${x2}, ${y2}).`,
      correct: d, wrongs: [dx + dy, d * 2, Math.abs(dx - dy)],
      explanation: `d = √((Δx)² + (Δy)²) = √(${dx}² + ${dy}²) = √${dx * dx + dy * dy} = ${d}.`,
      difficulty: "EASY",
    });
  });
}
function gMid() {
  const rows = [[2, 3, 6, 11], [-1, 4, 7, -2], [0, 0, 8, 6], [5, -3, 9, 5], [2, 8, 4, 10], [-4, -2, 2, 6]];
  return rows.map(([x1, y1, x2, y2]) => {
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    return mkQ({
      topic: T_COORD,
      text: `Find the midpoint of the line joining (${x1}, ${y1}) and (${x2}, ${y2}).`,
      correct: `(${mx}, ${my})`,
      distractors: [`(${x2 - x1}, ${y2 - y1})`, `(${my}, ${mx})`, `(${mx + 1}, ${my})`],
      explanation: `Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2) = ((${x1} + ${x2})/2, (${y1} + ${y2})/2) = (${mx}, ${my}).`,
      difficulty: "EASY",
    });
  });
}
function gGrad() {
  const rows = [[1, 2, 3, 8], [0, 5, 4, 13], [2, 7, 6, 19], [1, 1, 5, 13], [3, 4, 7, 8], [-2, 3, 2, 11], [0, 0, 6, 9], [4, 10, 8, 2]];
  return rows.map(([x1, y1, x2, y2]) => {
    const m = (y2 - y1) / (x2 - x1);
    return numQ({
      rng, topic: T_COORD,
      text: `Find the gradient of the line joining (${x1}, ${y1}) and (${x2}, ${y2}).`,
      correct: m, wrongs: [(x2 - x1) / (y2 - y1), m + 1, y2 - y1],
      explanation: `Gradient = (y₂ − y₁)/(x₂ − x₁) = (${y2} − ${y1})/(${x2} − ${x1}) = ${y2 - y1}/${x2 - x1} = ${m}.`,
      difficulty: "EASY",
    });
  });
}
function gLineEq() {
  const rows = [[1, 3, 2], [2, 5, 3], [0, 7, -2], [3, 4, 1], [-2, 1, 2], [4, -3, 2], [1, 1, 4], [5, 2, -1]];
  return rows.map(([x1, y1, m]) => {
    const c = y1 - m * x1;
    const correct = `y = ${m}x ${c >= 0 ? "+" : "−"} ${Math.abs(c)}`;
    return mkQ({
      topic: T_COORD,
      text: `Find the equation of the line with gradient ${m} passing through the point (${x1}, ${y1}).`,
      correct,
      distractors: [`y = ${m}x ${c >= 0 ? "−" : "+"} ${Math.abs(c)}`, `y = ${m + 1}x ${c >= 0 ? "+" : "−"} ${Math.abs(c)}`, `y = ${m}x ${c >= 0 ? "+" : "−"} ${Math.abs(c) + 1}`],
      explanation: `y − ${y1} = ${m}(x − ${x1}) → y = ${m}x ${c >= 0 ? "+" : "−"} ${Math.abs(c)} (since c = ${y1} − ${m} × ${x1} = ${c}).`,
      difficulty: "MEDIUM",
    });
  });
}
function coordTopic(pool) {
  return [
    ...gDist(), ...gMid(), ...gGrad(), ...gLineEq(),
    ...PQ(T_COORD, PAIRS_COORD, pool),
    ...HQ(T_COORD, [
      { t: "The gradient of the line 2y = 6x + 4 is", c: "3", d: ["6", "2", "4"], e: "Divide by 2: y = 3x + 2, so the gradient is 3.", diff: "EASY" },
      { t: "Two lines are perpendicular if the product of their gradients is", c: "−1", d: ["1", "0", "2"], e: "Perpendicular lines satisfy m₁m₂ = −1.", diff: "EASY" },
      { t: "The line y = mx + c passes through (0, 5) with gradient 3. Find c.", c: "5", d: ["3", "15", "0"], e: "At x = 0, y = c, so c = 5.", diff: "EASY" },
      { t: "Which points are collinear: A(1, 2), B(2, 4), C(4, 8)?", c: "All three", d: ["A or B only", "B or C only", "None"], e: "Each step doubles the coordinates (gradient 2 throughout), so all lie on y = 2x.", diff: "MEDIUM" },
      { t: "The distance of the point (3, 4) from the origin is", c: "5", d: ["7", "1", "25"], e: "√(9 + 16) = √25 = 5.", diff: "EASY" },
      { t: "The midpoint of A(2, 5) or B(6, 9) — the midpoint of AB is", c: "(4, 7)", d: ["(2, 2)", "(8, 14)", "(3, 4.5)"], e: "((2 + 6)/2, (5 + 9)/2) = (4, 7).", diff: "EASY" },
    ]),
  ];
}

// ════════════════════════ 18. STATISTICS ═════════════════════════════════
const PAIRS_STAT = [
  ["Mean", "the sum of values divided by how many values there are"],
  ["Median", "the middle value when data is arranged in order"],
  ["Mode", "the value that occurs most frequently"],
  ["Range", "the difference between the largest and smallest values"],
  ["Frequency table", "a table showing how many times each value occurs"],
  ["Pie chart", "a circle graph divided into sectors showing proportions"],
  ["Bar chart", "a graph using bars of equal width to show frequencies"],
  ["Class interval", "a range of values grouping data in a grouped frequency table"],
];
function gStats() {
  const rows = [
    [[3, 5, 7, 9, 11], "mean"], [[2, 4, 4, 6, 9], "mode"], [[10, 15, 20, 25, 30], "median"], [[1, 2, 3, 4, 5, 6, 7], "mean"],
    [[4, 4, 4, 8, 10], "mode"], [[5, 7, 7, 7, 14], "median"], [[12, 15, 19, 24, 30], "range"], [[8, 3, 12, 5, 7], "range"],
    [[6, 6, 9, 12, 12, 15], "median"], [[20, 30, 40, 50], "mean"],
  ];
  return rows.map(([list, kind]) => {
    const sorted = [...list].sort((a, b) => a - b);
    const sum = list.reduce((s, x) => s + x, 0);
    if (kind === "mean") {
      const m = sum / list.length;
      return numQ({ rng, topic: T_STAT, text: `Find the mean of the numbers ${list.join(", ")}.`, correct: m, wrongs: [sorted[2], m + 1, sum], explanation: `Mean = sum/count = ${sum}/${list.length} = ${m}.`, difficulty: "EASY" });
    }
    if (kind === "median") {
      const mid = sorted.length % 2 ? sorted[(sorted.length - 1) / 2] : (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2;
      return numQ({ rng, topic: T_STAT, text: `Find the median of ${list.join(", ")}.`, correct: mid, wrongs: [sorted[0], sorted[sorted.length - 1], mid + 1], explanation: `Ordered: ${sorted.join(", ")}. The middle value is ${mid}.`, difficulty: "EASY" });
    }
    if (kind === "mode") {
      const counts = {};
      list.forEach((x) => { counts[x] = (counts[x] ?? 0) + 1; });
      const mode = Number(Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0]);
      return numQ({ rng, topic: T_STAT, text: `Find the mode of ${list.join(", ")}.`, correct: mode, wrongs: [mode + 1, sorted[0], sum / list.length], explanation: `The value ${mode} appears most often (${counts[mode]} times), so it is the mode.`, difficulty: "EASY" });
    }
    const range = sorted[sorted.length - 1] - sorted[0];
    return numQ({ rng, topic: T_STAT, text: `Find the range of ${list.join(", ")}.`, correct: range, wrongs: [sorted[sorted.length - 1], range + 1, sorted[0]], explanation: `Range = largest − smallest = ${sorted[sorted.length - 1]} − ${sorted[0]} = ${range}.`, difficulty: "EASY" });
  });
}
function gFreq() {
  const rows = [[[1, 2, 3, 4], [2, 3, 3, 2], 2.5], [[2, 4, 6, 8], [3, 2, 2, 3], 5], [[5, 6, 7, 8], [4, 2, 2, 4], 6.5], [[10, 20, 30], [2, 3, 5], 23], [[2, 4, 6], [1, 4, 5], 4.8], [[4, 8, 12], [3, 2, 5], 8.8]];
  return rows.map(([vals, freqs, mean]) => {
    const table = vals.map((v, i) => `${v} (${freqs[i]} times)`).join(", ");
    const fx = vals.map((v, i) => v * freqs[i]);
    const sumF = freqs.reduce((s, x) => s + x, 0);
    const sumFx = fx.reduce((s, x) => s + x, 0);
    return numQ({
      rng, topic: T_STAT,
      text: `The values ${table} were recorded. Calculate the mean.`,
      correct: mean, wrongs: [sumFx / vals.length, mean + 0.5, sumF],
      explanation: `Σfx = ${vals.map((v, i) => `${v}×${freqs[i]}`).join(" + ")} = ${sumFx}; Σf = ${sumF}. Mean = ${sumFx}/${sumF} = ${mean}.`,
      difficulty: "MEDIUM",
    });
  });
}
function gPie() {
  const rows = [[5, 40], [8, 48], [15, 90], [10, 36], [7, 56], [30, 180]];
  return rows.map(([v, tot]) => {
    const ang = (v / tot) * 360;
    return numQ({
      rng, topic: T_STAT,
      text: `In a pie chart, a category with value ${v} comes from a total of ${tot}. What angle should its sector have?`,
      correct: ang, wrongs: [ang / 2, ang + 30, (v / tot) * 100],
      explanation: `Angle = v/total × 360° = ${v}/${tot} × 360° = ${ang}°.`,
      difficulty: "EASY",
    });
  });
}
function statTopic(pool) {
  return [
    ...gStats(), ...gFreq(), ...gPie(),
    ...PQ(T_STAT, PAIRS_STAT, pool),
    ...HQ(T_STAT, [
      { t: "In a pie chart of 360 students, one sector is 90°. How many students does it represent?", c: "90", d: ["45", "120", "180"], e: "90/360 = 1/4; 1/4 × 360 = 90 students.", diff: "EASY" },
      { t: "The median of 7, 3, 9, 1, 5 is", c: "5", d: ["7", "9", "1"], e: "Ordered: 1, 3, 5, 7, 9 — the middle value is 5.", diff: "EASY" },
      { t: "Which average is most affected by one extremely large value?", c: "The mean", d: ["The median", "The mode", "The range"], e: "The mean uses every value, so outliers pull it strongly.", diff: "EASY" },
      { t: "In a grouped table, the modal class is the class with the", c: "highest frequency", d: ["widest interval", "smallest values", "highest values"], e: "The modal class contains the most observations.", diff: "EASY" },
      { t: "The mean of five numbers is 12. If four of them are 8, 10, 12 and 14, find the fifth.", c: "16", d: ["12", "14", "18"], e: "Total = 5 × 12 = 60; 8 + 10 + 12 + 14 = 44; fifth = 60 − 44 = 16.", diff: "MEDIUM" },
      { t: "A bar chart shows 4 subjects with frequencies 10, 15, 5 and 20. The total frequency is", c: "50", d: ["40", "45", "55"], e: "10 + 15 + 5 + 20 = 50.", diff: "EASY" },
      { t: "The range of 21, 34, 8, 19, 27 is", c: "26", d: ["34", "19", "42"], e: "34 − 8 = 26.", diff: "EASY" },
    ]),
  ];
}

// ════════════════════════ 19. PROBABILITY ════════════════════════════════
const PAIRS_PROB = [
  ["Probability", "the chance of an event happening, between zero and one"],
  ["Outcome", "a possible result of an experiment"],
  ["Sample space", "the set of all possible outcomes of an experiment"],
  ["Mutually exclusive events", "events that cannot happen at the same time"],
  ["Independent events", "events where one happening does not affect the other"],
  ["Certain event", "an event with probability one"],
];
function gDie() {
  const rows = [[3, "even"], [2, "greater than 4"], [3, "prime"], [2, "at most 2"], [2, "a multiple of 3"], [5, "not a 5"], [1, "exactly 5"], [3, "odd"]];
  return rows.map(([fav, desc]) => {
    const correct = frac(fav, 6);
    return mkQ({
      topic: T_PROB,
      text: `A fair die is thrown once. What is the probability of getting ${desc === "not a 5" ? "a number other than 5" : desc === "greater than 4" ? "a number greater than 4" : desc === "at most 2" ? "a number at most 2" : desc === "a multiple of 3" ? "a multiple of 3" : desc === "exactly 5" ? "a 5" : `a number that is ${desc}`}?`,
      correct,
      distractors: uniq3([frac(fav + 1, 6), frac(fav + 2, 6), frac(6 - fav, 6), frac(fav, 12), frac(fav, 3)], correct),
      explanation: `There are ${fav} favourable outcomes out of 6 equally likely outcomes: P = ${fav}/6 = ${correct}.`,
      difficulty: "EASY",
    });
  });
}
function gBalls() {
  const rows = [[3, 2, "red"], [4, 6, "bothred"], [5, 3, "redwhite"], [2, 6, "atleast"], [6, 4, "red"], [3, 5, "bothred"], [4, 4, "atleast"]];
  return rows.map(([r, w, ask]) => {
    const n = r + w;
    if (ask === "red") {
      const correct = frac(r, n);
      return mkQ({ topic: T_PROB, text: `A bag contains ${r} red and ${w} white balls. One ball is drawn at random. What is the probability it is red?`, correct, distractors: [frac(w, n), frac(r, 2), frac(r, n + 1)], explanation: `P(red) = ${r}/${n} = ${correct}.`, difficulty: "EASY" });
    }
    if (ask === "bothred") {
      const correct = frac(r * (r - 1), n * (n - 1));
      return mkQ({ topic: T_PROB, text: `A bag contains ${r} red and ${w} white balls. Two balls are drawn one after the other without replacement. What is the probability that both are red?`, correct, distractors: [frac(r, n), frac(r * r, n * n), frac(w * (w - 1), n * (n - 1))], explanation: `P(first red) = ${r}/${n}; P(second red) = ${r - 1}/${n - 1}; together = ${r}/${n} × ${r - 1}/${n - 1} = ${correct}.`, difficulty: "HARD" });
    }
    if (ask === "redwhite") {
      const correct = frac(2 * r * w, n * (n - 1));
      return mkQ({ topic: T_PROB, text: `A bag contains ${r} red and ${w} white balls. Two balls are drawn without replacement. What is the probability of one red and one white (in any order)?`, correct, distractors: [frac(r * w, n * (n - 1)), frac(r, w), frac(1, 2)], explanation: `P(red then white) = ${r}/${n} × ${w}/${n - 1}; P(white then red) = ${w}/${n} × ${r}/${n - 1}; sum = 2 × ${r} × ${w}/${n}(${n - 1}) = ${correct}.`, difficulty: "HARD" });
    }
    const correct = frac(n * (n - 1) - w * (w - 1), n * (n - 1));
    return mkQ({ topic: T_PROB, text: `A bag contains ${r} red and ${w} white balls. Two balls are drawn without replacement. What is the probability of at least one red?`, correct, distractors: uniq3([frac(r, n), frac(r * (r - 1), n * (n - 1)), frac(2 * r * w, n * (n - 1)), frac(w, n), frac(1, 2), frac(3, 4)], correct), explanation: `P(no red) = ${w}/${n} × ${w - 1}/${n - 1} = ${frac(w * (w - 1), n * (n - 1))}; at least one red = 1 − ${frac(w * (w - 1), n * (n - 1))} = ${correct}.`, difficulty: "HARD" });
  });
}
function gCoins() {
  const rows = [
    [2, "two heads", "1/4", ["1/2", "3/4", "1/8"], "P(HH) = 1/2 × 1/2 = 1/4."],
    [2, "exactly one head", "1/2", ["1/4", "3/4", "1/8"], "Two of the four outcomes (HT, TH) have exactly one head: 2/4 = 1/2."],
    [2, "at least one head", "3/4", ["1/2", "1/4", "2/4"], "Only TT fails: 1 − 1/4 = 3/4."],
    [3, "three heads", "1/8", ["1/4", "3/8", "1/2"], "P(HHH) = (1/2)³ = 1/8."],
    [3, "at least one tail", "7/8", ["1/8", "3/4", "1/2"], "Only HHH has no tail: 1 − 1/8 = 7/8."],
    [3, "exactly two heads", "3/8", ["1/8", "1/2", "5/8"], "HHT, HTH, THH — three of eight outcomes: 3/8."],
  ];
  return rows.map(([n, ev, c, d, e]) => mkQ({ topic: T_PROB, text: `${n} fair coin${n > 1 ? "s are" : " is"} tossed. Find the probability of ${ev}.`, correct: c, distractors: d, explanation: e, difficulty: "MEDIUM" }));
}
function probTopic(pool) {
  return [
    ...gDie(), ...gBalls(), ...gCoins(),
    ...PQ(T_PROB, PAIRS_PROB, pool),
    ...HQ(T_PROB, [
      { t: "A card is drawn from a pack of 52. Find the probability that it is a king.", c: "1/13", d: ["1/52", "1/4", "4/13"], e: "There are 4 kings: 4/52 = 1/13.", diff: "EASY" },
      { t: "A card is drawn from a pack of 52. Find the probability that it is a spade.", c: "1/4", d: ["1/13", "1/52", "1/2"], e: "13 spades out of 52: 13/52 = 1/4.", diff: "EASY" },
      { t: "The probability of rain is 0.3. The probability of no rain is", c: "0.7", d: ["0.3", "1", "0.03"], e: "P(no rain) = 1 − 0.3 = 0.7.", diff: "EASY" },
      { t: "Two fair dice are thrown. Find P(total = 7).", c: "1/6", d: ["1/12", "1/9", "7/36"], e: "Six combinations give 7 out of 36 outcomes: 6/36 = 1/6.", diff: "MEDIUM" },
      { t: "Events A or B are mutually exclusive with P(A) = 0.4, P(B) = 0.25. Find P(A or B).", c: "0.65", d: ["0.1", "0.15", "0.6"], e: "For mutually exclusive events P(A ∪ B) = P(A) + P(B) = 0.65.", diff: "MEDIUM" },
      { t: "A and B are independent with P(A) = 0.5 and P(B) = 0.4. Find P(A and B).", c: "0.2", d: ["0.9", "0.1", "0.45"], e: "For independent events P(A ∩ B) = P(A) × P(B) = 0.5 × 0.4 = 0.2.", diff: "MEDIUM" },
      { t: "A number is chosen at random from 1 to 20. Find the probability that it is a multiple of 4.", c: "1/5", d: ["1/4", "1/10", "4/20 = 1/5... pick this one"], e: "Multiples of 4: 4, 8, 12, 16, 20 — five of twenty: 5/20 = 1/5.", diff: "EASY" },
    ]),
  ];
}

// ════════════════════════ 20. BINARY OPERATIONS ══════════════════════════
const PAIRS_BINOP = [
  ["Binary operation", "a rule combining two elements of a set to give another element of the same set"],
  ["Identity element", "the element e such that combining it with any element leaves that element unchanged"],
  ["Commutative property", "the property that a * b = b * a for every pair of elements"],
  ["Associative property", "the property that (a * b) * c = a * (b * c) for all elements"],
  ["Closure", "the property that combining any two elements of a set gives a member of the same set"],
];
function gBinOp() {
  const rows = [[2, 3, 1, 4, 5], [3, 1, 2, 6, 7], [1, 2, 0, 8, 9], [2, 2, 5, 3, 4], [4, 1, 3, 2, 6], [3, 3, -2, 5, 2], [2, 1, 4, 7, 8], [1, 1, 6, 9, 5]];
  return rows.map(([x, y, c, a, b]) => {
    const v = a * x + b * y + c;
    return numQ({
      rng, topic: T_BINOP,
      text: `A binary operation ⊙ is defined on real numbers by a ⊙ b = ${x}a ${y >= 0 ? "+" : "−"} ${Math.abs(y)}b ${c >= 0 ? "+" : "−"} ${Math.abs(c)}. Find 4 ⊙ 5 with a = ${a}, b = ${b} (that is, evaluate ${a} ⊙ ${b}).`,
      correct: v, wrongs: [a + b, a * b, v + x + y],
      explanation: `${a} ⊙ ${b} = ${x}(${a}) ${y >= 0 ? "+" : "−"} ${Math.abs(y)}(${b}) ${c >= 0 ? "+" : "−"} ${Math.abs(c)} = ${a * x} ${y >= 0 ? "+" : "−"} ${Math.abs(b * y)} ${c >= 0 ? "+" : "−"} ${Math.abs(c)} = ${v}.`,
      difficulty: "MEDIUM",
    });
  });
}
function binopTopic(pool) {
  return [
    ...gBinOp(),
    ...PQ(T_BINOP, PAIRS_BINOP, pool),
    ...HQ(T_BINOP, [
      { t: "The operation a * b = a + b − ab is defined on real numbers. Find the identity element.", c: "0", d: ["1", "-1", "2"], e: "a * e = a + e − ae = a → e(1 − a) = 0 for all a, so e = 0.", diff: "MEDIUM" },
      { t: "For the operation a * b = a + b + 1, the identity element is", c: "-1", d: ["0", "1", "2"], e: "a * e = a + e + 1 = a → e = −1.", diff: "MEDIUM" },
      { t: "For a * b = ab on real numbers, the identity element is", c: "1", d: ["0", "-1", "a"], e: "a × 1 = a, so e = 1.", diff: "EASY" },
      { t: "The operation a * b = a + b is", c: "Both commutative and associative", d: ["Commutative only", "Associative only", "Neither"], e: "Addition is both commutative and associative.", diff: "EASY" },
      { t: "Is a * b = ax + by + c (with x ≠ y) commutative?", c: "No", d: ["Yes", "Only when c = 0", "Only when x = y = 1"], e: "a * b − b * a = ax + by − bx − ay = (x − y)(a − b), which is not zero unless x = y or a = b.", diff: "HARD" },
      { t: "If a * b = a + b − 2, the identity element is", c: "2", d: ["0", "-2", "1"], e: "a * e = a + e − 2 = a → e = 2.", diff: "MEDIUM" },
      { t: "For the operation ⊙ defined by a ⊙ b = a² + b², evaluate 3 ⊙ 4.", c: "25", d: ["7", "12", "49"], e: "3² + 4² = 9 + 16 = 25.", diff: "EASY" },
      { t: "The set {1, 2, 3} under multiplication modulo 4 — the product 3 × 3 (mod 4) is", c: "1", d: ["9", "3", "0"], e: "9 mod 4 = 1, which stays in the set, showing closure here.", diff: "MEDIUM" },
    ]),
  ];
}

// ════════════════════════ ASSEMBLY ═══════════════════════════════════════
const PAIRS_LOCX = [
  ["Two-column proof", "a deductive argument written in statements and reasons side by side"],
  ["Net of a solid", "the flat shape folded to make the solid"],
];
const PAIRS_BINX = [
  ["Row of an operation table", "the set of results obtained by combining a fixed element with every element of the set"],
  ["Inverse of an element", "the element that combines with a given element to give the identity element"],
];
const ALL_PAIRS = [
  ...PAIRS_NUM, ...PAIRS_MOD, ...PAIRS_IDX, ...PAIRS_SET, ...PAIRS_VAR, ...PAIRS_POLY,
  ...PAIRS_LEQ, ...PAIRS_INEQ, ...PAIRS_SEQ, ...PAIRS_SOF, ...PAIRS_WORD, ...PAIRS_ANG,
  ...PAIRS_CIR, ...PAIRS_LOC, ...PAIRS_MEN, ...PAIRS_TRG, ...PAIRS_COORD, ...PAIRS_STAT,
  ...PAIRS_PROB, ...PAIRS_BINOP, ...PAIRS_LOCX, ...PAIRS_BINX,
];

// ── Extra volume generators (topics needing wider coverage) ──────────────
function xNum() {
  const out = [];
  const rows1 = [[640, "6.4", 2], [0.00052, "5.2", -4], [88, "8.8", 1], [3050000, "3.05", 6], [0.74, "7.4", -1]];
  rows1.forEach(([num, m, e]) => {
    out.push(mkQ({ topic: T_NUM, text: `Express ${num} in standard form.`, correct: `${m} × 10${sup(e)}`, distractors: [`${m} × 10${sup(e + 1)}`, `${m} × 10${sup(e - 1)}`, `${m}0 × 10${sup(e - 1)}`], explanation: `Move the decimal point ${Math.abs(e)} places ${e > 0 ? "left" : "right"} to get ${m} × 10${sup(e)}.`, difficulty: "EASY" }));
  });
  const rows2 = [[36, 60], [55, 88], [75, 45], [110, 88], [200, 160]];
  rows2.forEach(([o, nw]) => {
    const pct = Math.abs(((nw - o) / o) * 100);
    const up = nw > o;
    out.push(numQ({ rng, topic: T_NUM, text: `A quantity changes from ${o} to ${nw}. Find the percentage ${up ? "increase" : "decrease"}.`, correct: pct, wrongs: [Math.abs(nw - o), (Math.abs(nw - o) / nw) * 100, pct * 2], explanation: `Change = ${nw - o}; percentage = ${nw - o}/${o} × 100 = ${pct}% ${up ? "increase" : "decrease"}.`, difficulty: "EASY" }));
  });
  const rows3 = [[8100, 2, 5], [14400, 3, 4], [5000, 4, 3], [18000, 2, 3], [2500, 8, 2]];
  rows3.forEach(([P, r, t]) => {
    const SI = (P * r * t) / 100;
    out.push(numQ({ rng, topic: T_NUM, text: `Find the simple interest on ₦${P.toLocaleString()} for ${t} years at ${r}% per annum.`, correct: SI, wrongs: [(P * r) / 100, P * r * t, SI + 100], explanation: `I = PRT/100 = ${P} × ${r} × ${t}/100 = ₦${SI.toLocaleString()}.`, difficulty: "MEDIUM" }));
  });
  return out;
}
function xMod() {
  const rows = [[7, 8, 10, "×"], [6, 6, 9, "+"], [8, 5, 7, "×"], [12, 5, 13, "+"], [9, 6, 8, "×"], [11, 3, 12, "+"], [5, 9, 6, "×"], [10, 11, 12, "+"]];
  return rows.map(([a, b, m, op]) => {
    const raw = op === "×" ? a * b : a + b;
    const correct = raw % m;
    return numQ({ rng, topic: T_MOD, text: `Evaluate ${a} ${op} ${b} (modulo ${m}).`, correct, wrongs: [raw, correct + 1, correct + 2 > m ? 0 : correct + 2, (a + b) % m], explanation: `${a} ${op} ${b} = ${raw}; the remainder on dividing by ${m} is ${correct}.`, difficulty: "EASY" });
  });
}
function xIdx() {
  const rows = [[144, 3, 2], [343, 2, 3], [100, 3, 2], [32, 3, 5], [64, 4, 6], [729, 2, 3], [16, 5, 4], [128, 4, 7]];
  return rows.map(([b, p, q]) => {
    const v = bfrac(b, p, q);
    if (v === null) return null;
    return numQ({ rng, topic: T_IDX, text: `Evaluate ${b}${sup(frac(p, q))}.`, correct: v, wrongs: [v * 2, v / 2, b], explanation: `The ${q}th root of ${b} is ${Math.round(Math.pow(b, 1 / q))}; raised to ${p} gives ${v}.`, difficulty: "MEDIUM" });
  }).filter(Boolean);
}
function xSets() {
  const rows = [[26, 20, 8, 55], [36, 28, 13, 70], [44, 32, 17, 80], [23, 17, 6, 42], [31, 24, 10, 58], [48, 40, 22, 90]];
  return rows.map(([a, b, both, tot], i) => {
    const u = a + b - both;
    if (i % 2 === 0) {
      return numQ({ rng, topic: T_SET, text: `A survey found ${a} students read novels, ${b} read poems and ${both} read both. How many read at least one type?`, correct: u, wrongs: [a + b, u + both, tot], explanation: `n(N ∪ P) = ${a} + ${b} − ${both} = ${u}.`, difficulty: "MEDIUM" });
    }
    const neither = tot - u;
    return numQ({ rng, topic: T_SET, text: `Of ${tot} shoppers, ${a} buy garri, ${b} buy rice and ${both} buy both. How many buy neither?`, correct: neither, wrongs: [u, both, tot - a], explanation: `At least one = ${u}; neither = ${tot} − ${u} = ${neither}.`, difficulty: "MEDIUM" });
  });
}
function xVar() {
  const rows = [["direct", 24, 8, 9], ["direct", 45, 9, 6], ["inverse", 16, 8, 4], ["inverse", 45, 9, 5], ["inverse", 48, 8, 12]];
  return rows.map(([kind, a, b, c]) => {
    if (kind === "direct") {
      const k = a / b, y = k * c;
      return numQ({ rng, topic: T_VAR, text: `y varies directly as x, and y = ${a} when x = ${b}. Find y when x = ${c}.`, correct: y, wrongs: [a + c, k, y + 2], explanation: `k = ${a}/${b} = ${k}; y = ${k} × ${c} = ${y}.`, difficulty: "MEDIUM" });
    }
    const k = a * b, y = k / c;
    return numQ({ rng, topic: T_VAR, text: `y varies inversely as x, and y = ${a} when x = ${b}. Find y when x = ${c}.`, correct: y, wrongs: [k, y * 2, a + c], explanation: `k = ${a} × ${b} = ${k}; y = ${k}/${c} = ${y}.`, difficulty: "MEDIUM" });
  });
}
function xLeq() {
  const out = [];
  const quadRows = [[6, 7], [1, 10], [2, 9], [4, 7]];
  quadRows.forEach(([r1, r2]) => {
    const s = r1 + r2, p = r1 * r2;
    out.push(mkQ({ topic: T_LEQ, text: `Solve x² − ${s}x + ${p} = 0.`, correct: `x = ${r1} or x = ${r2}`, distractors: [`x = ${-r1} or x = ${-r2}`, `x = ${r1} or x = ${-r2}`, `x = ${-r1} or x = ${r2}`], explanation: `(x − ${r1})(x − ${r2}) = 0 gives the roots ${r1} and ${r2}.`, difficulty: "MEDIUM" }));
  });
  const linRows = [[14, 6, 48], [11, -4, 29], [13, 5, 57], [8, 9, 49]];
  linRows.forEach(([a, b, c]) => {
    const x = (c - b) / a;
    const bterm = b > 0 ? ` + ${b}` : ` − ${Math.abs(b)}`;
    out.push(numQ({ rng, topic: T_LEQ, text: `Solve for x: ${a}x${bterm} = ${c}.`, correct: x, wrongs: [c / a, (c + b) / a, x + 1], explanation: `${a}x = ${c - b}; x = ${c - b}/${a} = ${x}.`, difficulty: "EASY" }));
  });
  return out;
}
function xIneq() {
  const rows = [[2, 8, 20, "<"], [5, -15, 10, "≥"], [9, 9, 36, ">"], [4, -12, 20, "≤"], [6, 18, 48, "<"]];
  return rows.map(([a, b, c, dir]) => {
    const v = (c - b) / a;
    const flip = { "<": ">", ">": "<", "≤": "≥", "≥": "≤" };
    const bterm = b > 0 ? ` + ${b}` : ` − ${Math.abs(b)}`;
    return mkQ({ topic: T_INEQ, text: `Solve: ${a}x${bterm} ${dir} ${c}.`, correct: `x ${dir} ${v}`, distractors: [`x ${dir} ${v + 1}`, `x ${flip[dir]} ${v}`, `x ${flip[dir]} ${v + 1}`], explanation: `${a}x ${dir} ${c - b}; dividing by ${a} keeps the sign: x ${dir} ${v}.`, difficulty: "MEDIUM" });
  });
}
function xSeq() {
  const out = [];
  const apRows = [[12, -5, 8], [7, 8, 10], [20, -3, 12], [5, 11, 9]];
  apRows.forEach(([a, d, n], i) => {
    const nth = a + (n - 1) * d;
    if (i % 2 === 0) {
      out.push(numQ({ rng, topic: T_SEQ, text: `Find the ${n}th term of the A.P. with first term ${a} and common difference ${d}.`, correct: nth, wrongs: [a + n * d, nth + d, a * n], explanation: `T${sub(n)} = a + (n − 1)d = ${a} + ${n - 1} × ${d} = ${nth}.`, difficulty: "MEDIUM" }));
    } else {
      const Sn = (n / 2) * (2 * a + (n - 1) * d);
      out.push(numQ({ rng, topic: T_SEQ, text: `Find the sum of the first ${n} terms of the A.P. with first term ${a} and common difference ${d}.`, correct: Sn, wrongs: [Sn + nth, n * a, Sn - d], explanation: `S${sub(n)} = n/2[2a + (n − 1)d] = ${Sn}.`, difficulty: "MEDIUM" }));
    }
  });
  const gpRows = [[5, 3, 5], [9, 2, 6]];
  gpRows.forEach(([a, r, n]) => {
    const nth = a * Math.pow(r, n - 1);
    out.push(numQ({ rng, topic: T_SEQ, text: `Find the ${n}th term of the G.P. with first term ${a} and common ratio ${r}.`, correct: nth, wrongs: [a * Math.pow(r, n), nth * r, a + n * r], explanation: `T${sub(n)} = ar${sup(n - 1)} = ${nth}.`, difficulty: "MEDIUM" }));
  });
  return out;
}
function xSof() {
  const out = [];
  const rows = [["y = 5(x − 3)", "x", "x = y/5 + 3", ["x = y/5 − 3", "x = 5y + 3", "x = (y + 3)/5"], "Divide both sides by 5, then add 3."], ["T = k√l", "l", "l = T²/k²", ["l = T/k", "l = (k/T)²", "l = k²T²"], "Divide by k, then square both sides."], ["C = 2πr", "r", "r = C/2π", ["r = 2πC", "r = C − 2π", "r = πC/2"], "Divide both sides by 2π."], ["A = ½(a + b)h", "h", "h = 2A/(a + b)", ["h = A(a + b)/2", "h = 2A(a + b)", "h = A/2(a + b)"], "Multiply both sides by 2, then divide by (a + b)."]];
  rows.forEach(([f, target, c, d, e]) => out.push(mkQ({ topic: T_SOF, text: `Make ${target} the subject of the formula ${f}.`, correct: c, distractors: d, explanation: e, difficulty: "MEDIUM" })));
  const subs = [["A = πr² (π = 22/7)", 7, "area", (r) => (22 / 7) * r * r], ["P = 4s", 13, "perimeter", (s) => 4 * s], ["V = a³", 4, "volume", (a) => a * a * a], ["y = kx² with k = 3", 5, "y", (x) => 3 * x * x]];
  subs.forEach(([f, v, what, fn]) => {
    const ans = fn(v);
    out.push(numQ({ rng, topic: T_SOF, text: `If ${f.replace(" (π = 22/7)", "")} and the relevant value is ${v}, calculate ${what}${f.includes("π") ? " (π = 22/7)" : ""}.`, correct: ans, wrongs: [ans / 2, ans * 2, ans + v], explanation: `Substituting ${v}: ${what} = ${ans}.`, difficulty: "EASY" }));
  });
  return out;
}
function xWord() {
  const out = [];
  const rows = [[4, 300, 600, 1200], [5, 400, 700, 3500], [6, 250, 500, 900]];
  rows.forEach(([n, pa, pb, total]) => {
    const pens = n * pa;
    const books = (total - pens) / pb;
    out.push(numQ({ rng, topic: T_WORD, text: `${n} pens cost ₦${pens.toLocaleString()} and some books at ₦${pb} each were bought with the remaining ₦${(total - pens).toLocaleString()} of a ₦${total.toLocaleString()} budget. How many books were bought?`, correct: books, wrongs: [books + 1, books - 1, n], explanation: `Pens take ₦${pens}; remaining ₦${total - pens} ÷ ₦${pb} = ${books} books.`, difficulty: "MEDIUM" }));
  });
  return out;
}
function xAng() {
  const rows = [7, 11, 13, 14, 15, 30];
  return rows.map((n, i) => {
    const sum = (n - 2) * 180, each = sum / n, ext = 360 / n;
    const kind = i % 3;
    if (kind === 0) return numQ({ rng, topic: T_ANG, text: `Find the sum of the interior angles of a polygon with ${n} sides.`, correct: sum, wrongs: [n * 180, sum + 180, sum - 180], explanation: `(n − 2) × 180° = ${n - 2} × 180° = ${sum}°.`, difficulty: "MEDIUM" });
    if (kind === 1) return numQ({ rng, topic: T_ANG, text: `Each exterior angle of a regular polygon with ${n} sides is`, correct: ext, wrongs: [180 / n, ext + 2, each], explanation: `360°/${n} = ${ext}°.`, difficulty: "MEDIUM" });
    return numQ({ rng, topic: T_ANG, text: `Each interior angle of a regular ${n}-sided polygon is`, correct: each, wrongs: [each + 2, ext, each - 2], explanation: `(n − 2)180°/n = ${each}°.`, difficulty: "MEDIUM" });
  });
}
function xCir() {
  const rows = [[7, 60], [14, 270], [21, 90], [28, 180]];
  return rows.map(([r, deg], i) => {
    const area = Math.round((deg / 360) * (22 / 7) * r * r * 100) / 100;
    const arc = Math.round((deg / 360) * 2 * (22 / 7) * r * 100) / 100;
    if (i % 2 === 0) return numQ({ rng, topic: T_CIR, text: `Find the area of a sector of radius ${r} cm and angle ${deg}° (π = 22/7).`, correct: area, wrongs: [arc, area / 2, area * 2], explanation: `Area = θ/360 × πr² = ${area} cm².`, difficulty: "MEDIUM" });
    return numQ({ rng, topic: T_CIR, text: `An arc of radius ${r} cm subtends ${deg}° at the centre. Find the arc length (π = 22/7).`, correct: arc, wrongs: [area, arc * 2, arc / 2], explanation: `Arc = θ/360 × 2πr = ${arc} cm.`, difficulty: "MEDIUM" });
  });
}
function xLoc(pool) {
  const extra = [["Locus in three dimensions", "the corresponding surface, such as a sphere around a point"], ["Bisecting a segment", "constructing the line through its midpoint at right angles"]];
  const out = PQ(T_LOC, extra, pool);
  out.push(...HQ(T_LOC, [
    { t: "In constructing a triangle ABC with AB = 8 cm, BC = 6 cm and AC = 5 cm, a good first step is", c: "draw AB = 8 cm as the base", d: ["draw AC vertically", "bisect angle C first", "draw the circumcircle"], e: "Drawing a base side first lets arcs from its ends cut off the other vertices.", diff: "EASY" },
    { t: "The locus of points at distance 2 cm from the centre of a circle of radius 5 cm is", c: "a concentric circle of radius 2 cm", d: ["a chord of length 2 cm", "a diameter", "two tangents"], e: "Fixed distance from a point traces a circle around it.", diff: "MEDIUM" },
    { t: "Which construction verifies that two lines are perpendicular?", c: "Bisecting the angle between them and checking it forms two 90° halves", d: ["Measuring with a protractor only", "Drawing any arc between them", "Counting grid squares"], e: "An angle bisected twice from 180° gives 45°, but bisecting the angle at their meeting forms two equal angles — perpendicular lines form 90°.", diff: "MEDIUM" },
    { t: "The nets of a closed cube consist of", c: "six equal squares joined edge to edge", d: ["four rectangles and two circles", "three pairs of rectangles only", "two triangles and three rectangles"], e: "A cube folds from six identical squares.", diff: "EASY" },
  ]));
  return out;
}
function xMen() {
  const out = [];
  const cyl = [[21, 8], [14, 15], [7, 14]];
  cyl.forEach(([r, h]) => {
    const V = Math.round((22 / 7) * r * r * h);
    out.push(numQ({ rng, topic: T_MEN, text: `Find the volume of a cylinder of radius ${r} cm and height ${h} cm (π = 22/7).`, correct: V, wrongs: [Math.round((22 / 7) * r * h), V / 2, V + 100], explanation: `V = πr²h = 22/7 × ${r}² × ${h} = ${V} cm³.`, difficulty: "MEDIUM" }));
  });
  const pyth = [[16, 30], [33, 56], [11, 60]];
  pyth.forEach(([a, b]) => {
    const c = Math.sqrt(a * a + b * b);
    out.push(numQ({ rng, topic: T_MEN, text: `Find the hypotenuse of a right triangle with legs ${a} cm and ${b} cm.`, correct: c, wrongs: [a + b, c + 1, c - 1], explanation: `c² = ${a}² + ${b}² = ${a * a + b * b}; c = ${c} cm.`, difficulty: "MEDIUM" }));
  });
  return out;
}
function xCoord() {
  const rows = [[2, 2, 10, 8], [-3, 1, 3, 9], [0, 7, 8, 1], [4, 4, 12, 16]];
  return rows.map(([x1, y1, x2, y2], i) => {
    const dx = x2 - x1, dy = y2 - y1;
    const d = Math.sqrt(dx * dx + dy * dy);
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    if (i % 2 === 0) {
      return numQ({ rng, topic: T_COORD, text: `Find the distance between (${x1}, ${y1}) and (${x2}, ${y2}).`, correct: d, wrongs: [dx + dy, d + 1, dy], explanation: `d = √(${dx}² + ${dy}²) = √${dx * dx + dy * dy} = ${d}.`, difficulty: "EASY" });
    }
    return mkQ({ topic: T_COORD, text: `Find the midpoint of (${x1}, ${y1}) and (${x2}, ${y2}).`, correct: `(${mx}, ${my})`, distractors: [`(${mx + 1}, ${my})`, `(${my}, ${mx})`, `(${x2 - x1}, ${y2 - y1})`], explanation: `Midpoint = ((${x1} + ${x2})/2, (${y1} + ${y2})/2) = (${mx}, ${my}).`, difficulty: "EASY" });
  });
}
function xStat() {
  const out = [];
  const lists = [[4, 7, 7, 9, 13], [11, 13, 15, 17, 19], [2, 8, 8, 8, 14], [21, 22, 23, 24, 25, 26]];
  lists.forEach((list, i) => {
    const sorted = [...list].sort((a, b) => a - b);
    const sum = list.reduce((s, x) => s + x, 0);
    const kind = i % 2 === 0 ? "mean" : "median";
    if (kind === "mean") {
      out.push(numQ({ rng, topic: T_STAT, text: `Find the mean of ${list.join(", ")}.`, correct: sum / list.length, wrongs: [sorted[2], sum, sum / list.length + 1], explanation: `Mean = ${sum}/${list.length} = ${sum / list.length}.`, difficulty: "EASY" }));
    } else {
      const n = sorted.length;
      const med = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
      out.push(numQ({ rng, topic: T_STAT, text: `Find the median of ${list.join(", ")}.`, correct: med, wrongs: [sorted[0], med + 1, sorted[n - 1]], explanation: `Ordered: ${sorted.join(", ")}; the middle value is ${med}.`, difficulty: "EASY" }));
    }
  });
  const pies = [[9, 60], [35, 140], [5, 50], [18, 45]];
  pies.forEach(([v, tot]) => {
    const ang = (v / tot) * 360;
    out.push(numQ({ rng, topic: T_STAT, text: `In a pie chart of a total of ${tot} items, a category of ${v} items gets an angle of`, correct: ang, wrongs: [ang / 2, ang + 20, (v / tot) * 100], explanation: `${v}/${tot} × 360° = ${ang}°.`, difficulty: "EASY" }));
  });
  return out;
}
function xProb() {
  const out = [];
  const rows = [[7, 3, "red"], [4, 5, "bothred"], [8, 1, "atleast"]];
  rows.forEach(([r, w, ask]) => {
    const n = r + w;
    if (ask === "red") {
      out.push(mkQ({ topic: T_PROB, text: `A bag holds ${r} red and ${w} white balls. One ball is picked at random. Find the probability that it is red.`, correct: frac(r, n), distractors: [frac(w, n), frac(r, 2), frac(1, n)], explanation: `P = ${r}/${n} = ${frac(r, n)}.`, difficulty: "EASY" }));
    } else if (ask === "bothred") {
      out.push(mkQ({ topic: T_PROB, text: `A bag holds ${r} red and ${w} white balls. Two balls are drawn without replacement. Find P(both red).`, correct: frac(r * (r - 1), n * (n - 1)), distractors: [frac(r, n), frac(r * r, n * n), frac(1, 2)], explanation: `${r}/${n} × ${r - 1}/${n - 1} = ${frac(r * (r - 1), n * (n - 1))}.`, difficulty: "HARD" }));
    } else {
      const c = frac(n * (n - 1) - w * (w - 1), n * (n - 1));
      out.push(mkQ({ topic: T_PROB, text: `A bag holds ${r} red and ${w} white balls. Two balls are drawn without replacement. Find P(at least one red).`, correct: c, distractors: [frac(r, n), frac(1, 2), frac(3, 4)], explanation: `1 − P(no red) = 1 − ${frac(w * (w - 1), n * (n - 1))} = ${c}.`, difficulty: "HARD" }));
    }
  });
  return out;
}
function xBinOp(pool) {
  const out = PQ(T_BINOP, PAIRS_BINX, pool);
  out.push(...HQ(T_BINOP, [
    { t: "For a * b = 3a + 3b, is there an identity element?", c: "No", d: ["Yes, 0", "Yes, 1", "Yes, 3"], e: "3e + 3b = b cannot hold for every b, so no identity exists.", diff: "HARD" },
    { t: "Evaluate 5 ⊙ 2 where a ⊙ b = a² + b².", c: "29", d: ["25", "10", "7"], e: "5² + 2² = 25 + 4 = 29.", diff: "EASY" },
    { t: "The expression a² + b² − 2ab simplifies to", c: "(a − b)²", d: ["(a + b)²", "a² − b²", "2ab"], e: "a² + b² − 2ab = (a − b)².", diff: "MEDIUM" },
    { t: "If a * b = a + b, the solution of x * 5 = 12 is", c: "7", d: ["5", "12", "17"], e: "x + 5 = 12 gives x = 7.", diff: "EASY" },
    { t: "If a * b = a + 2b, find 3 * 4.", c: "11", d: ["10", "12", "14"], e: "3 + 2 × 4 = 11.", diff: "EASY" },
    { t: "An operation table whose first row reads 1 2 3 for inputs 1, 2, 3 shows that the identity element is", c: "1", d: ["3", "2", "There is none"], e: "Combining 1 with any element returns that element unchanged, so e = 1.", diff: "HARD" },
    { t: "For the operation a ⊙ b = a² + b², the value of (2 ⊙ 3) ⊙ 1 is", c: "170", d: ["26", "13", "36"], e: "2 ⊙ 3 = 4 + 9 = 13; then 13 ⊙ 1 = 169 + 1 = 170.", diff: "HARD" },
    { t: "The operation ⊙ defined by a ⊙ b = a + b − ab has identity 0. The inverse of 3 under ⊙ is", c: "3/2", d: ["-3", "1/3", "0"], e: "The inverse b must satisfy 3 + b − 3b = 0, so 3 − 2b = 0 and b = 3/2.", diff: "HARD" },
  ]));
  return out;
}
function extraAll(pool) {
  const extraHQ = [
    ...HQ(T_LOC, [
      { t: "The locus of points equidistant from the three sides of a triangle is", c: "the incentre, where the angle bisectors meet", d: ["the centroid", "the circumcentre", "the orthocentre"], e: "Angle bisectors are equidistant from sides; their meeting point is the incentre.", diff: "MEDIUM" },
      { t: "To construct a 75° angle, one can construct 90° and 60° and then", c: "bisect the 30° angle formed between them and add the halves to the 60°", d: ["double the 60°", "trisect the 90°", "add the two constructed angles directly"], e: "90° and 60° adjacent share a 30° gap; bisecting it gives 15°, and 60° + 15° = 75°.", diff: "HARD" },
    ]),
    ...HQ(T_BINOP, [
      { t: "The operation ⊙ on real numbers is given by a ⊙ b = a + b − 1. The identity element is", c: "1", d: ["0", "-1", "2"], e: "a ⊙ e = a + e − 1 = a gives e = 1.", diff: "MEDIUM" },
      { t: "Under the operation a ⊙ b = a + b − 1, the inverse of 4 is", c: "-2", d: ["-4", "2", "4"], e: "4 ⊙ b = 4 + b − 1 = 1 (the identity) gives b = −2.", diff: "HARD" },
    ]),
  ];
  return [
    ...xNum(), ...xMod(), ...xIdx(), ...xSets(), ...xVar(), ...xLeq(), ...xIneq(), ...xSeq(),
    ...xSof(), ...xWord(), ...xAng(), ...xCir(), ...xLoc(pool), ...xMen(), ...xCoord(),
    ...xStat(), ...xProb(), ...xBinOp(pool),
    ...extraHQ,
  ];
}

export function generate() {
  rng = mulberry32(hashSeed("mathematics"));
  return [
    ...numTopic(ALL_PAIRS), ...modTopic(ALL_PAIRS), ...idxTopic(ALL_PAIRS), ...setTopic(ALL_PAIRS),
    ...varTopic(ALL_PAIRS), ...polyTopic(ALL_PAIRS), ...leqTopic(ALL_PAIRS), ...ineqTopic(ALL_PAIRS),
    ...seqTopic(ALL_PAIRS), ...sofTopic(ALL_PAIRS), ...wordTopic(ALL_PAIRS), ...angTopic(ALL_PAIRS),
    ...cirTopic(ALL_PAIRS), ...locTopic(ALL_PAIRS), ...menTopic(ALL_PAIRS), ...trgTopic(ALL_PAIRS),
    ...coordTopic(ALL_PAIRS), ...statTopic(ALL_PAIRS), ...probTopic(ALL_PAIRS), ...binopTopic(ALL_PAIRS),
    ...extraAll(ALL_PAIRS),
    ...hardExtra("mathematics", rng),
  ];
}
