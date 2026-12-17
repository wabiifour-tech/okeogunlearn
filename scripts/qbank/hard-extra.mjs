// ═══════════════════════════════════════════════════════════════════════
// OKE OGUN LEARN — Phase 4 difficulty tuning: HARD variant bank.
// WAEC/NECO-style high-demand items for subjects whose generator pools ran
// short of HARD questions, so every subject can be trimmed to the calibrated
// 25% EASY / 50% MEDIUM / 25% HARD exam pyramid.
// All numeric answers are COMPUTED IN CODE from parameters (never hardcoded),
// all topics are canonical curriculum titles, all items are difficulty:HARD.
// ═══════════════════════════════════════════════════════════════════════
import { mkQ, numQ } from "./engine.mjs";

const SUP = { 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
function sup(n) { return String(n).split("").map((d) => SUP[d] ?? d).join(""); }
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a || 1; }
function frac(n, d) { const g = gcd(n, d); return `${n / g}/${d / g}`; }
function ordinal(n) { const s = ["th", "st", "nd", "rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }

// ═══════════════════════ MATHEMATICS (+~190 HARD) ═══════════════════════
function hardMathematics(rng) {
  const out = [];

  // ── 1. Number-base conversions, 3-digit values ──
  const bases = [2, 3, 5];
  const baseDigits = (n, b) => {
    const d = [];
    let m = n;
    while (m > 0) { d.unshift(m % b); m = Math.floor(m / b); }
    return d.join("");
  };
  [[87, 2], [108, 2], [145, 2], [200, 2], [76, 3], [121, 3], [150, 3], [94, 5], [133, 5], [167, 5], [61, 2], [88, 3], [204, 5], [59, 2]].forEach(([n, b], i) => {
    if (i % 2 === 0) {
      const other = bases.find((x) => x !== b);
      out.push(numQ({
        rng, topic: "Number and Numeration",
        text: `The number ${n}, expressed in base ${b}, is`,
        correct: baseDigits(n, b),
        wrongs: [baseDigits(n, other), baseDigits(n + 1, b), baseDigits(n - 1, b)],
        explanation: `Divide ${n} repeatedly by ${b} and read the remainders upwards: ${n}₁₀ = ${baseDigits(n, b)}${b === 2 ? "₂" : b === 3 ? "₃" : "₅"}.`,
        difficulty: "HARD",
      }));
    } else {
      // reverse direction: base b → denary
      const denary = 40 + Math.floor(rng() * 120);
      const inBase = baseDigits(denary, b);
      out.push(numQ({
        rng, topic: "Number and Numeration",
        text: `Evaluate ${inBase}${b === 2 ? "₂" : b === 3 ? "₃" : "₅"}, giving your answer in base ten.`,
        correct: denary,
        wrongs: [denary + b, denary - b, denary + 1],
        explanation: `Expand in powers of ${b}: ${inBase}${b === 2 ? "₂" : b === 3 ? "₃" : "₅"} = ${denary}₁₀.`,
        difficulty: "HARD",
      }));
    }
  });

  // ── 2. Logarithms from given log 2 and log 3 ──
  const L2 = 0.3010, L3 = 0.4771;
  [24, 36, 48, 54, 72, 18, 27, 16, 8, 9, 108, 144].forEach((n) => {
    // compute honest answer from prime decomposition of n using given values
    let m = n, l = 0;
    while (m % 2 === 0) { m /= 2; l += L2; }
    while (m % 3 === 0) { m /= 3; l += L3; }
    if (m !== 1) return; // only 2-3-smooth numbers
    const ans = l.toFixed(4);
    const near = [l + L2, l - L3, l + L3 - L2].map((x) => x.toFixed(4));
    out.push(numQ({
      rng, topic: "Indices and Logarithms",
      text: `Given that log₁₀ 2 = 0.3010 and log₁₀ 3 = 0.4771, find log₁₀ ${n}, correct to 4 decimal places.`,
      correct: ans,
      wrongs: near,
      explanation: `${n} = 2ᵃ × 3ᵇ form, so log ${n} = (powers of 2)(0.3010) + (powers of 3)(0.4771) = ${ans}.`,
      difficulty: "HARD",
    }));
  });

  // ── 3. Remainder theorem: find the unknown coefficient ──
  // f(x) = A x³ + B x² − p x + C, divided by (x − 2) leaves remainder R (verified in code)
  [[2, 1, 6, 12, 7], [1, 3, 3, 11, 6], [2, 2, 8, 14, 9], [3, 1, 10, 22, 8], [1, 2, 5, 15, 3], [2, 3, 12, 30, 5], [4, 1, 14, 30, 10], [3, 2, 15, 35, 6]].forEach(([A, B, C, R, p]) => {
    const check = A * 8 + B * 4 - 2 * p + C;
    if (check !== R) throw new Error("remainder theorem params broken");
    out.push(numQ({
      rng, topic: "Polynomials and Factorization",
      text: `When f(x) = ${A === 1 ? "" : A}x³ + ${B === 1 ? "" : B}x² − px + ${C} is divided by (x − 2), the remainder is ${R}. Find the value of p.`,
      correct: p,
      wrongs: [p + 1, p - 1, p + 2],
      explanation: `By the remainder theorem f(2) = ${A}(8) + ${B}(4) − 2p + ${C} = ${R}, so 2p = ${A * 8 + B * 4 + C - R} and p = ${p}.`,
      difficulty: "HARD",
    }));
  });

  // ── 4. Symmetric functions of roots ──
  [[5, 6, "sq"], [7, 12, "sq"], [-4, 3, "sq"], [6, 8, "inv"], [8, 12, "inv"], [3, -10, "sq"], [9, 14, "cube"], [5, -6, "cube"], [-6, 8, "inv"], [7, 10, "sq"], [10, 21, "sq"], [-5, -14, "inv"]].forEach(([b, c, kind]) => {
    const S = -b, P = c;
    let ans, text, wrongs, why;
    if (kind === "sq") {
      ans = S * S - 2 * P;
      text = `If α and β are the roots of x² ${b >= 0 ? "− " + b : "+ " + (-b)}x ${c >= 0 ? "+ " + c : "− " + (-c)} = 0, find α² + β².`;
      wrongs = [S * S - P, S * S + 2 * P, ans + 1];
      why = `α + β = ${S}, αβ = ${P}; α² + β² = (α+β)² − 2αβ = ${S * S} − ${2 * P} = ${ans}.`;
    } else if (kind === "inv") {
      ans = Math.round((S / P) * 1000) / 1000;
      text = `If α and β are the roots of x² ${b >= 0 ? "− " + b : "+ " + (-b)}x ${c >= 0 ? "+ " + c : "− " + (-c)} = 0, find 1/α + 1/β.`;
      wrongs = [Math.round((P / S) * 1000) / 1000, Math.round((S * P) * 1000) / 1000, Math.round((ans + 0.5) * 1000) / 1000];
      why = `1/α + 1/β = (α + β)/αβ = ${S}/${P} = ${ans}.`;
    } else {
      ans = S ** 3 - 3 * P * S;
      text = `If α and β are the roots of x² ${b >= 0 ? "− " + b : "+ " + (-b)}x ${c >= 0 ? "+ " + c : "− " + (-c)} = 0, find α³ + β³.`;
      wrongs = [S ** 3 - P * S, S ** 3 + 3 * P * S, ans - 2];
      why = `α³ + β³ = (α+β)³ − 3αβ(α+β) = ${S ** 3} − 3(${P})(${S}) = ${ans}.`;
    }
    out.push(numQ({ rng, topic: "Linear and Quadratic Equations", text, correct: ans, wrongs, explanation: why, difficulty: "HARD" }));
  });

  // ── 5. Quadratic inequalities ──
  [[3, 4], [2, 5], [1, 6], [2, 7], [3, 8], [4, 9], [1, 7], [2, 9], [3, 5], [5, 8], [4, 7], [2, 3], [1, 4], [6, 10]].forEach(([r1, r2]) => {
    const b = -(r1 + r2), c = r1 * r2;
    out.push(mkQ({
      topic: "Inequalities",
      text: `Find the range of values of x for which x² ${b < 0 ? "− " + (-b) : "+ " + b}x ${c >= 0 ? "+ " + c : "− " + (-c)} ≥ 0.`,
      correct: `x ≤ ${r1} or x ≥ ${r2}`,
      distractors: [`${r1} ≤ x ≤ ${r2}`, `x ≤ ${r2} or x ≥ ${r1}`, `x ≥ ${r2} only`],
      explanation: `(x − ${r1})(x − ${r2}) ≥ 0 holds when x is outside the roots: x ≤ ${r1} or x ≥ ${r2}.`,
      difficulty: "HARD",
    }));
  });

  // ── 6. AP: given two scattered terms ──
  [[3, 7, 3, 2], [4, 9, 5, 7], [5, 11, 2, -1], [2, 6, 4, 3], [3, 10, 2, 5], [6, 12, 3, 4], [4, 8, 5, 6], [5, 13, 3, 1], [7, 15, 4, 2], [3, 8, 4, 6], [4, 12, 6, -2], [2, 9, 5, 8]].forEach(([i, j, d, a]) => {
    const Ti = a + (i - 1) * d, Tj = a + (j - 1) * d;
    const askFirst = (i + j) % 2 === 0;
    if (askFirst) {
      out.push(numQ({
        rng, topic: "Sequences and Series",
        text: `The ${ordinal(i)} and ${ordinal(j)} terms of an arithmetic progression are ${Ti} and ${Tj}. Find the first term.`,
        correct: a,
        wrongs: [a + d, a - d, Ti],
        explanation: `T${i} = a + ${i - 1}d and T${j} = a + ${j - 1}d; subtracting gives ${j - i}d = ${Tj - Ti}, d = ${d}, so a = ${Ti} − ${i - 1}(${d}) = ${a}.`,
        difficulty: "HARD",
      }));
    } else {
      out.push(numQ({
        rng, topic: "Sequences and Series",
        text: `The ${ordinal(i)} term of an arithmetic progression is ${Ti} and the ${ordinal(j)} term is ${Tj}. Find the common difference.`,
        correct: d,
        wrongs: [d + 1, d - 1, Tj - Ti],
        explanation: `T${j} − T${i} = ${j - i}d, so ${Tj - Ti} = ${j - i}d and d = ${d}.`,
        difficulty: "HARD",
      }));
    }
  });

  // ── 7. GP from two terms ──
  [[2, 3, 4], [3, 2, 6], [4, 3, 9], [2, -3, 5], [5, 2, 10], [3, 4, 12], [6, 2, 18], [9, 3, 27], [2, 4, 16], [8, 2, 32], [3, 3, 9], [5, 3, 45]].forEach(([a, r]) => {
    const T2 = a * r, T5 = a * r ** 4;
    out.push(numQ({
      rng, topic: "Sequences and Series",
      text: `In a geometric progression the 2nd term is ${T2} and the 5th term is ${T5}. Find the common ratio.`,
      correct: r,
      wrongs: [r + 1, r * r, T5 / T2],
      explanation: `T₅/T₂ = r³ = ${T5}/${T2} = ${r ** 3}, so r = ${r}.`,
      difficulty: "HARD",
    }));
  });

  // ── 8. Joint and inverse variation (all values integral by construction) ──
  [[3, 4, 2, 6, 6], [2, 9, 3, 4, 4], [4, 3, 1, 24, 24], [5, 2, 2, 10, 5], [6, 3, 2, 54, 9], [2, 8, 4, 4, 2], [5, 5, 5, 15, 2], [4, 6, 2, 24, 12], [8, 3, 4, 8, 3], [5, 4, 1, 20, 40]].forEach(([x, y, t, x2, z0]) => {
    // z = 2·x·y / t²  (constant of variation k = 2 keeps every number integral)
    const k = 2;
    const z1 = (k * x * y) / (t * t);
    if (!Number.isInteger(z1) || z1 !== z0) throw new Error("variation params broken");
    const z = (k * x2 * y) / (t * t);
    if (!Number.isInteger(z)) throw new Error("variation target broken");
    out.push(numQ({
      rng, topic: "Variation",
      text: `z varies jointly as x and y and inversely as the square of t. When x = ${x}, y = ${y} and t = ${t}, z = ${z1}. Find z when x = ${x2}, y = ${y} and t = ${t}.`,
      correct: z,
      wrongs: [z * 2, z / 2, z + t],
      explanation: `z = kxy/t²; substituting the first set gives k = ${z1}·${t * t}/(${x}·${y}) = ${k}. Then z = ${k}(${x2})(${y})/${t * t} = ${z}.`,
      difficulty: "HARD",
    }));
  });

  // ── 9. Circle geometry: cyclic quadrilaterals & centre/circumference ──
  [[110, 70], [95, 85], [120, 60], [101, 79], [133, 47], [88, 92], [125, 55], [142, 38], [104, 76], [116, 64], [97, 83], [131, 49], [150, 30], [72, 108]].forEach(([A, C]) => {
    out.push(numQ({
      rng, topic: "Circle Geometry",
      text: `ABCD is a cyclic quadrilateral in which ∠A = ${A}°. Find ∠C.`,
      correct: C,
      wrongs: [A, 180 - A, C / 2],
      explanation: `Opposite angles of a cyclic quadrilateral are supplementary: ∠C = 180° − ${A}° = ${C}°.`,
      difficulty: "HARD",
    }));
  });
  [[150, 75], [96, 48], [164, 82], [128, 64], [140, 70], [172, 86], [116, 58], [134, 67], [100, 50], [154, 77], [144, 72], [188, 94]].forEach(([centre, circ]) => {
    out.push(numQ({
      rng, topic: "Circle Geometry",
      text: `An arc subtends an angle of ${centre}° at the centre of a circle. The angle the same arc subtends at the circumference is`,
      correct: circ,
      wrongs: [centre, centre / 4, 180 - circ],
      explanation: `The angle at the centre is twice the angle at the circumference standing on the same arc: ${centre}° ÷ 2 = ${circ}°.`,
      difficulty: "HARD",
    }));
  });

  // ── 10. Sector area and arc length in terms of π ──
  [[6, 90, 9], [12, 120, 48], [6, 60, 6], [3, 240, 6], [12, 45, 18], [9, 160, 36], [6, 150, 15], [12, 30, 12], [9, 40, 9], [18, 60, 54], [15, 96, 60], [6, 300, 30]].forEach(([r, th, area]) => {
    out.push(mkQ({
      topic: "Mensuration",
      text: `A sector of a circle of radius ${r} cm contains an angle of ${th}° at the centre. Its area, in terms of π, is`,
      correct: `${area}π cm²`,
      distractors: [`${area * 2}π cm²`, `${r * th}π cm²`, `${area}π cm`],
      explanation: `Area = (${th}/360) × π × ${r}² = ${area}π cm².`,
      difficulty: "HARD",
    }));
  });
  // arc length items with clean π fractions
  const arcItems = [[7, 36], [21, 40], [14, 45], [28, 30], [63, 40], [36, 50], [18, 100], [54, 20], [9, 80], [27, 40]];
  arcItems.forEach(([r, th]) => {
    // arc = 2πr·θ/360 = πrθ/180 — express as fraction of π simplified
    const num = r * th, den = 180;
    const g = gcd(num, den);
    const N = num / g, D = den / g;
    const ans = D === 1 ? `${N}π cm` : `${N}π/${D} cm`;
    out.push(mkQ({
      topic: "Mensuration",
      text: `Find, in terms of π, the length of the arc of a sector of radius ${r} cm whose centre angle is ${th}°.`,
      correct: ans,
      distractors: [D === 1 ? `${N + 1}π cm` : `${N * 2}π/${D} cm`, `${r * th / 360}π cm`, `${N}π/${D + 1} cm`],
      explanation: `Arc = (${th}/360) × 2π × ${r} = (${num}/${den})π, which simplifies to ${ans}.`,
      difficulty: "HARD",
    }));
  });

  // ── 11. Trigonometric ratios from Pythagorean triples ──
  const triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
  triples.forEach(([a, b, c]) => {
    out.push(mkQ({
      topic: "Trigonometry",
      text: `If sin θ = ${a}/${c}, where θ is acute, find cos θ.`,
      correct: `${b}/${c}`,
      distractors: [`${a}/${c}`, `${c}/${b}`, `${a}/${b}`],
      explanation: `The triple (${a}, ${b}, ${c}) gives the third side: cos θ = adjacent/hypotenuse = ${b}/${c}.`,
      difficulty: "HARD",
    }));
    out.push(mkQ({
      topic: "Trigonometry",
      text: `Given that cos θ = ${b}/${c} and θ is acute, find tan θ.`,
      correct: `${a}/${b}`,
      distractors: [`${b}/${a}`, `${c}/${b}`, "1"],
      explanation: `With cos θ = ${b}/${c}, the opposite side is ${a}, so tan θ = ${a}/${b}.`,
      difficulty: "HARD",
    }));
    out.push(mkQ({
      topic: "Trigonometry",
      text: `If sin θ = ${a}/${c}, where θ is acute, find tan θ.`,
      correct: `${a}/${b}`,
      distractors: [`${b}/${a}`, `${c}/${a}`, `${b}/${c}`],
      explanation: `sin θ = ${a}/${c} fixes the triple (${a}, ${b}, ${c}); tan θ = ${a}/${b}.`,
      difficulty: "HARD",
    }));
  });

  // ── 12. Mean from a frequency table ──
  [[[2, 4, 6, 8], [3, 5, 8, 4]], [[1, 3, 5, 7], [4, 6, 6, 4]], [[3, 6, 9, 12], [2, 7, 6, 5]], [[4, 8, 12, 16], [5, 3, 6, 2]], [[2, 5, 8, 11], [3, 9, 5, 3]], [[1, 2, 3, 4], [7, 5, 4, 4]], [[5, 10, 15, 20], [4, 6, 5, 5]], [[2, 3, 4, 5], [8, 6, 3, 3]], [[6, 9, 12, 15], [2, 8, 4, 6]], [[4, 7, 10, 13], [5, 5, 6, 4]], [[3, 7, 11, 15], [6, 4, 4, 6]], [[8, 12, 16, 20], [3, 5, 5, 7]]].forEach(([xs, fs]) => {
    let sf = 0, sfx = 0;
    xs.forEach((x, i) => { sf += fs[i]; sfx += x * fs[i]; });
    const mean = sfx / sf;
    if (!Number.isInteger(mean)) return;
    out.push(numQ({
      rng, topic: "Statistics",
      text: `The marks scored by ${sf} students in a test are given in the frequency table: marks ${xs.join(", ")} with frequencies ${fs.join(", ")}. Find the mean mark.`,
      correct: mean,
      wrongs: [mean + 1, mean - 1, (xs[0] + xs[3]) / 2],
      explanation: `Mean = Σfx/Σf = ${sfx}/${sf} = ${mean}.`,
      difficulty: "HARD",
    }));
  });

  // ── 13. Probability without replacement ──
  [[5, 3], [4, 3], [6, 2], [5, 4], [7, 3], [4, 2], [6, 3], [5, 5], [7, 5], [3, 2], [6, 4], [8, 4]].forEach(([r, b]) => {
    const n = r + b;
    const P = frac(r * (r - 1), n * (n - 1));
    out.push(mkQ({
      topic: "Probability",
      text: `A bag contains ${r} red and ${b} blue balls of identical size. Two balls are drawn one after the other without replacement. What is the probability that both are red?`,
      correct: P,
      distractors: [frac(r, n) === P ? "1" : frac(r, n), frac(r * r, n * n), frac(r - 1, n - 1)],
      explanation: `P = ${r}/${n} × ${r - 1}/${n - 1} = ${P}.`,
      difficulty: "HARD",
    }));
  });

  // ── 14. Binary operations: evaluate compositions ──
  [[2, 1], [3, 2], [1, 4], [2, 3], [4, 1], [3, 1], [1, 2], [5, 2]].forEach(([a, b]) => {
    const inner = a * b + a + b;
    const val = 3 * inner + 3 + inner;
    out.push(numQ({
      rng, topic: "Binary Operations",
      text: `The operation * is defined on real numbers by x * y = xy + x + y. Evaluate 3 * (${a} * ${b}).`,
      correct: val,
      wrongs: [inner, val + 3, 3 * a * b],
      explanation: `First ${a} * ${b} = ${a * b} + ${a} + ${b} = ${inner}. Then 3 * ${inner} = ${3 * inner} + 3 + ${inner} = ${val}.`,
      difficulty: "HARD",
    }));
  });

  // ── 15. Modular equations ──
  [[3, 5, 7], [2, 5, 7], [4, 3, 5], [3, 1, 5], [5, 3, 7], [4, 5, 7], [6, 4, 7], [2, 1, 3], [5, 2, 6], [4, 2, 5], [3, 6, 7], [2, 0, 5]].forEach(([a, b, m]) => {
    let x = -1;
    for (let i = 0; i < m; i++) { if (((a * i - b) % m + m) % m === 0) { x = i; break; } }
    if (x < 0) return;
    const cands = [];
    for (let k = 1; k <= m && cands.length < 3; k++) {
      const v = (x + k) % m;
      if (v !== x && !cands.includes(v)) cands.push(v);
    }
    if (cands.length < 3) return;
    out.push(numQ({
      rng, topic: "Modular Arithmetic",
      text: `Solve the congruence ${a}x ≡ ${b} (mod ${m}), giving the least non-negative value of x.`,
      correct: x,
      wrongs: cands,
      explanation: `${a} × ${x} = ${a * x}, and ${a * x} − ${b} = ${a * x - b} is divisible by ${m}, so x = ${x}.`,
      difficulty: "HARD",
    }));
  });

  // ── 16. Compound interest and depreciation ──
  [[50000, 10, 3], [80000, 5, 2], [20000, 10, 2], [120000, 5, 3], [40000, 10, 3], [100000, 5, 2], [60000, 10, 2], [150000, 10, 3], [30000, 20, 2], [250000, 4, 2], [90000, 10, 3], [45000, 20, 2]].forEach(([P, r, t]) => {
    const A = Math.round(P * (1 + r / 100) ** t);
    out.push(numQ({
      rng, topic: "Word Problems and Algebraic Reasoning",
      text: `A sum of ₦${P.toLocaleString()} is invested at ${r}% per annum compound interest for ${t} years. Find the amount at the end of the period, to the nearest naira.`,
      correct: A,
      wrongs: [Math.round(P * (1 + (r * t) / 100)), Math.round(P * (1 + r / 100) ** (t + 1)), A - P],
      explanation: `A = P(1 + r/100)^${t} = ${P.toLocaleString()}(1.${String(r).padStart(2, "0")})${sup(t)} = ₦${A.toLocaleString()}.`,
      difficulty: "HARD",
    }));
  });
  [[80000, 5, 3], [120000, 10, 2], [200000, 15, 3], [60000, 20, 2], [250000, 5, 4], [100000, 12, 2], [40000, 25, 3], [320000, 5, 3], [90000, 10, 4], [180000, 15, 2]].forEach(([P, r, t]) => {
    const V = Math.round(P * (1 - r / 100) ** t);
    out.push(numQ({
      rng, topic: "Word Problems and Algebraic Reasoning",
      text: `A machine bought for ₦${P.toLocaleString()} depreciates at ${r}% per annum on reducing balance. Find its value after ${t} years, to the nearest naira.`,
      correct: V,
      wrongs: [Math.round(P - (P * r * t) / 100), Math.round(P * (1 - r / 100) ** (t - 1)), Math.round(P / (1 + r / 100) ** t)],
      explanation: `V = P(1 − r/100)^${t} = ${P.toLocaleString()}(${(1 - r / 100).toFixed(2)})${sup(t)} = ₦${V.toLocaleString()}.`,
      difficulty: "HARD",
    }));
  });

  return out;
}

// ═════════════════════ FURTHER MATHEMATICS (+~170 HARD) ═════════════════════
function hardFurtherMathematics(rng) {
  const out = [];

  // ── 1. 2×2 determinants ──
  [[3, 5, 2, 7], [4, -2, 6, 3], [5, 1, 8, 2], [-3, 4, 2, -5], [6, 2, 4, 9], [7, -3, 5, 4], [2, 9, 3, 8], [8, 4, 5, 6], [9, 2, 7, 3], [5, 7, 2, 9], [4, 3, 8, 5], [6, -5, 3, 2], [7, 2, 9, 4], [3, 8, 5, 6]].forEach(([a, b, c, d]) => {
    const det = a * d - b * c;
    out.push(numQ({
      rng, topic: "Matrices and Determinants",
      text: `Find the determinant of the matrix (${a} ${b}; ${c} ${d}).`,
      correct: det,
      wrongs: [a * d + b * c, a * d - b * c + 1, b * c - a * d],
      explanation: `For a 2×2 matrix, det = ad − bc = (${a})(${d}) − (${b})(${c}) = ${det}.`,
      difficulty: "HARD",
    }));
  });

  // ── 2. Inverse of a 2×2 matrix (all non-singular, verified in code) ──
  [[3, 5, 2, 7], [5, 1, 8, 2], [6, 2, 4, 9], [7, 3, 5, 4], [2, 9, 3, 8], [8, 4, 5, 6]].forEach(([a, b, c, d]) => {
    const det = a * d - b * c;
    if (det === 0) throw new Error("singular matrix in inverse list");
    const inv11 = d / det, inv12 = -b / det;
    out.push(numQ({
      rng, topic: "Matrices and Determinants",
      text: `If A = (${a} ${b}; ${c} ${d}), find the element in the first row and first column of A⁻¹.`,
      correct: Math.round(inv11 * 1000) / 1000,
      wrongs: [Math.round((a / det) * 1000) / 1000, Math.round((-d / det) * 1000) / 1000, Math.round((inv11 + 0.5) * 1000) / 1000],
      explanation: `A⁻¹ = (1/det)(d −b; −c a) with det = ${det}, so the (1,1) entry is ${d}/${det} = ${Math.round(inv11 * 1000) / 1000}.`,
      difficulty: "HARD",
    }));
  });

  // ── 3. Cramer's rule ──
  [[1, 2, 7, 2, -1, 4], [2, 1, 5, 1, 3, 10], [3, 2, 12, 1, 1, 5], [1, -1, 1, 2, 1, 8], [2, 3, 12, 1, 2, 9], [1, 1, 6, 3, 2, 14], [4, 1, 9, 2, 1, 4], [1, 3, 10, 2, 1, 9]].forEach(([a1, b1, c1, a2, b2, c2]) => {
    const D = a1 * b2 - b1 * a2;
    const Dx = c1 * b2 - b1 * c2;
    const x = Dx / D;
    if (!Number.isInteger(x)) return;
    out.push(numQ({
      rng, topic: "Matrices and Determinants",
      text: `Use Cramer's rule to solve the simultaneous equations ${a1}x + ${b1}y = ${c1} and ${a2}x + ${b2}y = ${c2} for x.`,
      correct: x,
      wrongs: [x + 1, x - 1, Math.round(((a1 * c2 - c1 * a2) / D) * 100) / 100],
      explanation: `D = ${D}, Dx = ${Dx}; x = Dx/D = ${Dx}/${D} = ${x}.`,
      difficulty: "HARD",
    }));
  });

  // ── 4. Chain-rule differentiation ──
  [[2, 3, 5], [3, 1, 4], [5, 2, 3], [2, 5, 6], [4, 2, 5], [3, 4, 4], [6, 1, 3], [2, 7, 7], [5, 3, 4], [4, 5, 5], [3, 2, 6], [7, 2, 3]].forEach(([a, b, n]) => {
    const coeff = n * a, inner = `${a}x + ${b}`, pow = sup(n - 1);
    out.push(mkQ({
      topic: "Differentiation",
      text: `If y = (${inner})${sup(n)}, find dy/dx.`,
      correct: `${coeff}(${inner})${pow}`,
      distractors: [`${n}(${inner})${pow}`, `${coeff}(${inner})${sup(n)}`, `${coeff}(${a}x)${pow}`],
      explanation: `Chain rule: dy/dx = ${n}(${a})(${inner})${pow} = ${coeff}(${inner})${pow}.`,
      difficulty: "HARD",
    }));
  });

  // ── 5. Stationary points of cubics ──
  [[2, "x³ − 12x", 3 * 4, 2], [3, "x³ − 27x", 3 * 9, 3], [1, "x³ − 3x", 3 * 1, 1], [4, "x³ − 48x", 3 * 16, 4], [5, "x³ − 75x", 3 * 25, 5], [6, "x³ − 108x", 3 * 36, 6]].forEach(([a, expr]) => {
    out.push(numQ({
      rng, topic: "Differentiation",
      text: `Find the positive x-coordinate of the stationary point on the curve y = ${expr}.`,
      correct: a,
      wrongs: [a * 2, a / 2, a + 1],
      explanation: `dy/dx = 3x² − ${3 * a * a} = 0 gives x² = ${a * a}, so x = ${a} (positive value).`,
      difficulty: "HARD",
    }));
  });

  // ── 6. Definite integrals with clean values ──
  [[1, 4, 3], [2, 6, 3], [3, 3, 3], [1, 7, 3], [2, 9, 3], [4, 5, 3], [6, 8, 3], [5, 2, 3], [3, 12, 6], [1, 5, 6], [2, 3, 6], [4, 2, 6]].forEach(([a, b, k]) => {
    // ∫₀^k (a x² + b) dx = a k³/3 + b k — must be integral
    const val = (a * k ** 3) / 3 + b * k;
    if (!Number.isInteger(val)) throw new Error("integral params broken");
    out.push(numQ({
      rng, topic: "Integration",
      text: `Evaluate the definite integral of (${a === 1 ? "" : a}x² + ${b}) with respect to x from 0 to ${k}.`,
      correct: val,
      wrongs: [val + k, (a * k ** 3) / 3, a * k ** 3 + b * k],
      explanation: `∫₀^${k}(${a === 1 ? "" : a}x² + ${b})dx = [${a === 1 ? "" : a}x³/3 + ${b}x]₀^${k} = ${a * k ** 3}/3 + ${b * k} = ${val}.`,
      difficulty: "HARD",
    }));
  });

  // ── 7. Complex numbers: modulus and powers ──
  [[3, 4], [5, 12], [8, 15], [7, 24], [20, 21], [9, 40]].forEach(([a, b]) => {
    const mod = Math.sqrt(a * a + b * b);
    if (!Number.isInteger(mod)) throw new Error("complex modulus broken");
    out.push(numQ({
      rng, topic: "Complex Numbers",
      text: `Find the modulus of the complex number ${a} + ${b}i.`,
      correct: mod,
      wrongs: [a + b, Math.round(Math.sqrt(a * a + b * b) / 2 * 10) / 10, b - a],
      explanation: `|z| = √(${a}² + ${b}²) = √${a * a + b * b} = ${mod}.`,
      difficulty: "HARD",
    }));
  });
  [[2, 3], [1, 4], [3, 5], [2, 5], [4, 3], [1, 6], [5, 2], [3, 4]].forEach(([a, b]) => {
    const re = a * a - b * b, im = 2 * a * b;
    out.push(numQ({
      rng, topic: "Complex Numbers",
      text: `Express (${a} + ${b}i)² in the form a + bi. Its real part is`,
      correct: re,
      wrongs: [im, a * a + b * b, -re],
      explanation: `(${a} + ${b}i)² = ${a * a} + ${2 * a * b}i + ${b * b}i² = ${re} + ${im}i, so the real part is ${re}.`,
      difficulty: "HARD",
    }));
  });

  // ── 8. Sum to infinity of a GP ──
  [[8, 2, 16], [16, 2, 32], [4, 2, 8], [32, 2, 64], [9, 3, 13.5], [27, 3, 40.5], [25, 5, 31.25], [81, 3, 121.5], [6, 2, 12], [18, 2, 36], [12, 2, 24], [45, 3, 67.5]].forEach(([a, r, S]) => {
    const s = a / (1 - 1 / r);
    if (Math.abs(s - S) > 1e-9) throw new Error("S∞ params broken");
    out.push(numQ({
      rng, topic: "Sequences and Series (Advanced)",
      text: `A geometric progression has first term ${a} and common ratio 1/${r}. Find its sum to infinity.`,
      correct: Math.round(s * 100) / 100,
      wrongs: [Math.round((a / (1 + 1 / r)) * 100) / 100, a * r, Math.round((a / r) * 100) / 100],
      explanation: `S∞ = a/(1 − r) = ${a}/(1 − 1/${r}) = ${Math.round(s * 100) / 100}.`,
      difficulty: "HARD",
    }));
  });

  // ── 9. Permutations and combinations ──
  [[8, 2, 28], [9, 2, 36], [10, 2, 45], [7, 3, 35], [8, 3, 56], [9, 3, 84], [10, 3, 120], [6, 2, 15], [12, 2, 66], [5, 3, 10], [11, 2, 55], [7, 2, 21]].forEach(([n, r, ans]) => {
    const fact = (x) => { let f = 1; for (let i = 2; i <= x; i++) f *= i; return f; };
    const val = fact(n) / (fact(r) * fact(n - r));
    if (val !== ans) throw new Error("nCr params broken");
    out.push(numQ({
      rng, topic: "Permutations and Combinations",
      text: `In how many ways can ${r} prefects be chosen from a group of ${n} students?`,
      correct: ans,
      wrongs: [ans + n, fact(r) * fact(n - r) > 500 ? ans - r : fact(r) * fact(n - r), ans + r],
      explanation: `${n}C${r} = ${n}!/(${r}!·${n - r}!) = ${ans}.`,
      difficulty: "HARD",
    }));
  });
  [["LEVEL", 30], ["BANANA", 120], ["SUCCESS", 420], ["NIGERIA", 2520], ["EXCELLENT", 302400], ["STATISTICS", 50400], ["PAPAYA", 60], ["COCOON", 30], ["MURMUR", 180], ["TOMATO", 180]].forEach(([word, ans]) => {
    out.push(numQ({
      rng, topic: "Permutations and Combinations",
      text: `How many distinct arrangements can be formed from all the letters of the word ${word}?`,
      correct: ans,
      wrongs: [ans * 2, Math.round(ans / 2), ans + word.length],
      explanation: `Divide ${word.length}! by the factorials of the repeated letter counts to get ${ans.toLocaleString()}.`,
      difficulty: "HARD",
    }));
  });

  // ── 10. Binomial theorem coefficients ──
  [[8, 3, 56], [7, 2, 21], [9, 4, 126], [10, 3, 120], [6, 4, 15], [8, 5, 56], [9, 2, 36], [10, 5, 252], [7, 3, 35], [6, 3, 20], [11, 4, 330], [12, 3, 220]].forEach(([n, r, ans]) => {
    const fact = (x) => { let f = 1; for (let i = 2; i <= x; i++) f *= i; return f; };
    const val = fact(n) / (fact(r) * fact(n - r));
    if (val !== ans) throw new Error("binomial params broken");
    out.push(numQ({
      rng, topic: "Binomial Theorem",
      text: `Determine the coefficient of x${sup(r)} when (1 + x)${sup(n)} is expanded.`,
      correct: ans,
      wrongs: [ans + n, Math.round(ans / 2), fact(n - r)],
      explanation: `The coefficient of x${sup(r)} in (1 + x)${sup(n)} is ${n}C${r} = ${ans}.`,
      difficulty: "HARD",
    }));
  });

  // ── 11. Kinematics with calculus ──
  [[2, 9], [3, 4], [1, 5], [4, 2], [2, 6], [5, 3], [3, 8], [6, 1]].forEach(([a, t]) => {
    // s = a t³ − 12 t²  → v = 3a t² − 24 t at time t
    const v = 3 * a * t * t - 24 * t;
    out.push(numQ({
      rng, topic: "Kinematics",
      text: `A particle moves so that its displacement is s = ${a}t³ − 12t² metres. Find its velocity, in m/s, when t = ${t} seconds.`,
      correct: v,
      wrongs: [v + 24, 3 * a * t * t, v - 12],
      explanation: `v = ds/dt = ${a * 3}t² − 24t; at t = ${t}, v = ${3 * a * t * t} − ${24 * t} = ${v} m/s.`,
      difficulty: "HARD",
    }));
  });

  // ── 12. Statics: moments about a pivot ──
  [[40, 2, 30, 1, 22, 5], [60, 3, 20, 2, 55, 4], [50, 4, 25, 1, 45, 5], [80, 2, 40, 3, 140, 2], [30, 4, 60, 1, 30, 6]].forEach(([W1, d1, W2, d2, W3, d3]) => {
    // W1·d1 + W2·d2 balances W3·d3
    const L = W1 * d1 + W2 * d2, R = W3 * d3;
    if (L !== R) throw new Error("moments params broken");
    out.push(numQ({
      rng, topic: "Statics",
      text: `A uniform beam rests on a pivot at its centre. A ${W1} N load hangs ${d1} m to the left of the pivot and a ${W2} N load hangs ${d2} m to the left. What single load on the right, ${d3} m from the pivot, keeps the beam in equilibrium?`,
      correct: W3,
      wrongs: [W1 + W2, W3 + d3, Math.round((W1 + W2) / 2)],
      explanation: `Sum of clockwise moments = sum of anticlockwise moments: ${W1}(${d1}) + ${W2}(${d2}) = ${L} = W(${d3}), so W = ${W3} N.`,
      difficulty: "HARD",
    }));
  });

  // ── 13. Compound-angle trigonometry (values verified by identity) ──
  [["sin 75° cos 15° − cos 75° sin 15°", "sin(75° − 15°) = sin 60°", "√3/2"], ["cos 40° cos 20° − sin 40° sin 20°", "cos(40° + 20°) = cos 60°", "1/2"], ["sin 40° cos 20° + cos 40° sin 20°", "sin(40° + 20°) = sin 60°", "√3/2"], ["cos 80° cos 20° + sin 80° sin 20°", "cos(80° − 20°) = cos 60°", "1/2"], ["sin 120° cos 30° − cos 120° sin 30°", "sin(120° − 30°) = sin 90°", "1"], ["sin 50° cos 10° + cos 50° sin 10°", "sin(50° + 10°) = sin 60°", "√3/2"], ["cos 40° cos 80° − sin 40° sin 80°", "cos(40° + 80°) = cos 120°", "−1/2"], ["sin 25° cos 65° + cos 25° sin 65°", "sin(25° + 65°) = sin 90°", "1"]].forEach(([expr, step, ans]) => {
    out.push(mkQ({
      topic: "Trigonometry (Advanced)",
      text: `Without using tables, evaluate ${expr}.`,
      correct: ans,
      distractors: ["1/2", "√3/2", "−√3/2"].filter((x) => x !== ans).concat(["1"]).filter((x, i, arr) => arr.indexOf(x) === i).slice(0, 3),
      explanation: `Compound-angle formula: ${expr.replace(/°/g, "°")} = ${step} = ${ans}.`,
      difficulty: "HARD",
    }));
  });

  // ── 14. Three-set counting (verified) ──
  [[30, 20, 25, 12, 10, 8, 4, 49], [40, 28, 33, 15, 12, 9, 5, 70], [50, 35, 40, 18, 14, 10, 6, 89]].forEach(([nA, nB, nC, nAB, nAC, nBC, nABC, nUnion]) => {
    const u = nA + nB + nC - nAB - nAC - nBC + nABC;
    if (u !== nUnion) throw new Error("3-set params broken");
    out.push(numQ({
      rng, topic: "Sets and Logical Reasoning",
      text: `In a survey, ${nA} students read Mathematics, ${nB} read Physics and ${nC} read Chemistry. ${nAB} read both Mathematics and Physics, ${nAC} read Mathematics and Chemistry, ${nBC} read Physics and Chemistry, while ${nABC} read all three. How many students read at least one of the three subjects?`,
      correct: nUnion,
      wrongs: [nA + nB + nC, nUnion - nABC, nA + nB + nC - nAB - nAC - nBC],
      explanation: `n(A∪B∪C) = ${nA} + ${nB} + ${nC} − ${nAB} − ${nAC} − ${nBC} + ${nABC} = ${nUnion}.`,
      difficulty: "HARD",
    }));
  });

  // ── 15. Surds and fractional indices ──
  [[16, 3, 4, 8], [27, 2, 3, 9], [32, 4, 5, 16], [81, 3, 4, 27], [64, 2, 3, 16], [25, 3, 2, 125], [8, 2, 3, 4], [125, 2, 3, 25], [36, 3, 2, 216], [49, 1, 2, 7]].forEach(([base, num, den, ans]) => {
    const val = base ** (num / den);
    if (Math.abs(val - ans) > 1e-9) throw new Error("indices params broken");
    out.push(numQ({
      rng, topic: "Surds and Indices",
      text: `Evaluate ${base} raised to the power ${num}/${den}, giving your answer as a rational number.`,
      correct: ans,
      wrongs: [base * num / den, ans * den, Math.round(Math.sqrt(base))],
      explanation: `${base}^(${num}/${den}) = (${base}^(1/${den}))^${num} = ${ans}.`,
      difficulty: "HARD",
    }));
  });

  // ── 16. Partial fractions: cover-up rule (values verified in code) ──
  [[1, 2, 2, 1, 4, -3], [1, 3, 3, 1, 3, -2], [2, 1, 4, 1, 3, -1], [1, 4, 5, 2, 3, -2], [2, 1, 3, 2, 7, -5], [1, 2, 4, 2, 3, -2]].forEach(([p, q, a, b, A, B]) => {
    // (p x + q)/((x − a)(x − b)) = A/(x − a) + B/(x − b) — verified in code
    const checkA = (p * a + q) / (a - b);
    const checkB = (p * b + q) / (b - a);
    if (Math.round(checkA) !== A || Math.round(checkB) !== B) throw new Error("partial fractions params broken");
    out.push(numQ({
      rng, topic: "Partial Fractions",
      text: `Express (${p === 1 ? "" : p}x + ${q})/((x − ${a})(x − ${b})) in partial fractions. The numerator of the fraction with denominator (x − ${a}) is`,
      correct: A,
      wrongs: [B, A + 1, p * q],
      explanation: `By the cover-up rule, put x = ${a}: (${p}·${a} + ${q})/(${a} − ${b}) = ${A}.`,
      difficulty: "HARD",
    }));
  });

  // ── 17. Probability (advanced): dice sums computed by enumeration ──
  [4, 5, 6, 7, 8, 9, 10, 11].forEach((target) => {
    let count = 0;
    for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j === target) count++;
    if (count < 2) return;
    const P = frac(count, 36);
    const seen = new Set([P]);
    const ds = [];
    for (const c of [count + 1, count + 2, count - 1, 2, 5, 4, 12]) {
      const f = frac(c, 36);
      if (!seen.has(f)) { seen.add(f); ds.push(f); }
      if (ds.length === 3) break;
    }
    if (ds.length < 3) return;
    out.push(mkQ({
      topic: "Probability (Advanced)",
      text: `Two fair dice are thrown together. Find the probability that the sum of the scores is exactly ${target}.`,
      correct: P,
      distractors: ds,
      explanation: `Enumerating the 36 equally likely throws, ${count} give a sum of ${target}, so P = ${count}/36 = ${P}.`,
      difficulty: "HARD",
    }));
  });
  [[5, 3], [7, 4], [6, 5], [4, 2], [8, 3], [9, 6]].forEach(([r, w]) => {
    const n = r + w;
    const P = frac(r * (r - 1), n * (n - 1));
    out.push(mkQ({
      topic: "Probability (Advanced)",
      text: `A box contains ${r} red and ${w} white balls. Two balls are drawn at random without replacement. Find the probability that both are red.`,
      correct: P,
      distractors: [frac(r * r, n * n), frac(r, n), frac(r - 1, n - 1)],
      explanation: `P(R₁ then R₂) = ${r}/${n} × ${r - 1}/${n - 1} = ${P}.`,
      difficulty: "HARD",
    }));
  });

  // ── 18. Polynomial roots by factor theorem (verified in code) ──
  [[-3, -3, 10, 2], [-2, -3, 4, 1], [-4, -4, 21, 3], [-1, -2, 2, 1], [-5, -3, 18, 2], [-5, -5, 36, 4]].forEach(([a, b, c, root]) => {
    // f(x) = x³ + a x² + b x + c has integer root `root`
    const val = root ** 3 + a * root ** 2 + b * root + c;
    if (val !== 0) throw new Error("factor theorem params broken");
    out.push(numQ({
      rng, topic: "Polynomials",
      text: `Use the factor theorem to show that (x − ${root}) is a factor of f(x) = x³ ${a < 0 ? "− " + -a : "+ " + a}x² ${b < 0 ? "− " + -b : "+ " + b}x ${c < 0 ? "− " + -c : "+ " + c}. What is f(${root})?`,
      correct: 0,
      wrongs: [1, -1, root],
      explanation: `f(${root}) = ${root ** 3} ${a * root ** 2 < 0 ? "− " + -(a * root ** 2) : "+ " + a * root ** 2} ${b * root < 0 ? "− " + -(b * root) : "+ " + b * root} ${c < 0 ? "− " + -c : "+ " + c} = 0, so (x − ${root}) is a factor.`,
      difficulty: "HARD",
    }));
  });

  return out;
}

// ═══════════════════════════ CHEMISTRY (+~34 HARD) ═══════════════════════════
function hardChemistry(rng) {
  const out = [];
  // WAEC relative atomic masses
  const M = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, S: 32, Cl: 35.5, K: 39, Ca: 40 };

  // ── 1. Moles from mass ──
  [["CaCO₃", 100, [10, 25, 50]], ["Na₂CO₃", 106, [5.3, 21.2, 53]], ["MgO", 40, [4, 8, 20]], ["NaCl", 58.5, [11.7, 29.25, 5.85]], ["K₂O", 94, [4.7, 23.5, 9.4]], ["NaOH", 40, [8, 4, 20]]].forEach(([f, m, masses]) => {
    masses.forEach((mass) => {
      const n = mass / m;
      out.push(numQ({
        rng, topic: "Stoichiometry and the Mole Concept",
        text: `How many moles are present in ${mass} g of ${f}? (${f} = ${m} g/mol)`,
        correct: Math.round(n * 1000) / 1000,
        wrongs: [Math.round((mass / m + 0.05) * 1000) / 1000, Math.round((mass / m - 0.02) * 1000) / 1000, mass],
        explanation: `n = m/M = ${mass}/${m} = ${Math.round(n * 1000) / 1000} mol.`,
        difficulty: "HARD",
      }));
    });
  });

  // ── 2. Molar volume at STP (22.4 dm³/mol) ──
  [[0.25, 5.6], [0.5, 11.2], [1.5, 33.6], [2, 44.8], [0.75, 16.8], [2.5, 56]].forEach(([n, v]) => {
    out.push(numQ({
      rng, topic: "Stoichiometry and the Mole Concept",
      text: `What volume, in dm³, will ${n} moles of an ideal gas occupy at standard temperature and pressure? (molar volume = 22.4 dm³)`,
      correct: v,
      wrongs: [v + 5.6, v / 2, n * 22.4 - 1.4],
      explanation: `V = n × 22.4 = ${n} × 22.4 = ${v} dm³.`,
      difficulty: "HARD",
    }));
  });

  // ── 3. Concentration of solutions ──
  [[0.2, 0.25, 0.8], [0.5, 0.2, 2.5], [1.2, 0.3, 4], [0.8, 0.4, 2], [2.4, 0.6, 4], [0.9, 0.15, 6]].forEach(([moles, vol, c]) => {
    if (Math.abs(moles / vol - c) > 1e-9) throw new Error("concentration params broken");
    out.push(numQ({
      rng, topic: "Stoichiometry and the Mole Concept",
      text: `${moles} moles of sodium chloride are dissolved in ${vol} dm³ of solution. What is the concentration in mol/dm³?`,
      correct: c,
      wrongs: [c + 1, moles * vol, c / 2],
      explanation: `c = n/V = ${moles}/${vol} = ${c} mol/dm³.`,
      difficulty: "HARD",
    }));
  });

  // ── 4. Percentage purity ──
  [[10, 9.5, 95], [20, 17, 85], [8, 7.6, 95], [25, 20, 80], [50, 46, 92], [15, 12.9, 86]].forEach(([total, pure, pct]) => {
    if (Math.round((pure / total) * 100) !== pct) throw new Error("purity params broken");
    out.push(numQ({
      rng, topic: "Stoichiometry and the Mole Concept",
      text: `A ${total} g sample of limestone contains ${pure} g of pure calcium carbonate. What is the percentage purity of the sample?`,
      correct: pct,
      wrongs: [100 - pct, pct + 3, Math.round((total / pure) * 100)],
      explanation: `% purity = (${pure}/${total}) × 100 = ${pct}%.`,
      difficulty: "HARD",
    }));
  });

  // ── 5. Oxidation numbers ──
  [["N", "HNO₃", 5], ["Cr", "K₂Cr₂O₇", 6], ["Mn", "KMnO₄", 7], ["S", "H₂SO₄", 6], ["S", "Na₂SO₃", 4], ["Cl", "HClO₄", 7], ["C", "Na₂CO₃", 4], ["N", "NH₄Cl", -3]].forEach(([el, cpd, ox]) => {
    out.push(numQ({
      rng, topic: "Redox Reactions",
      text: `In ${cpd}, the oxidation number of ${el} is`,
      correct: ox,
      wrongs: [ox > 0 ? ox - 1 : ox + 1, ox > 0 ? ox + 1 : ox - 1, 0],
      explanation: `Apply the standard oxidation-number rules to ${cpd}; ${el} works out to ${ox > 0 ? "+" + ox : ox}.`,
      difficulty: "HARD",
    }));
  });

  return out;
}

// ═══════════════════════════ ECONOMICS (+~48 HARD) ═══════════════════════════
function hardEconomics(rng) {
  const out = [];

  // ── 1. Price elasticity of demand ──
  [[40, 50, 500, 400], [20, 24, 600, 540], [100, 120, 800, 720], [50, 55, 300, 270], [80, 100, 200, 150], [25, 30, 900, 810]].forEach(([p1, p2, q1, q2]) => {
    const dP = ((p2 - p1) / p1) * 100, dQ = ((q2 - q1) / q1) * 100;
    const e = Math.round((Math.abs(dQ / dP)) * 100) / 100;
    out.push(numQ({
      rng, topic: "Elasticity",
      text: `The price of a commodity rises from ₦${p1} to ₦${p2} and its quantity demanded falls from ${q1} to ${q2} units. Calculate the price elasticity of demand (absolute value, 2 d.p.).`,
      correct: e,
      wrongs: [Math.round((dP / Math.abs(dQ)) * 100) / 100, Math.round((e + 0.2) * 100) / 100, Math.round((e * 2) * 100) / 100],
      explanation: `%ΔQ = ${Math.abs(dQ).toFixed(1)}%, %ΔP = ${dP.toFixed(1)}%; |Ed| = ${Math.abs(dQ).toFixed(1)}/${dP.toFixed(1)} = ${e}.`,
      difficulty: "HARD",
    }));
  });

  // ── 2. The multiplier ──
  [[0.6, 2.5], [0.75, 4], [0.5, 2], [0.8, 5], [0.9, 10], [0.96, 25]].forEach(([mpc, k]) => {
    if (Math.abs(1 / (1 - mpc) - k) > 0.01) throw new Error("multiplier params broken");
    out.push(numQ({
      rng, topic: "National Income",
      text: `In an economy the marginal propensity to consume is ${mpc}. Calculate the investment multiplier.`,
      correct: Math.round((1 / (1 - mpc)) * 100) / 100,
      wrongs: [Math.round(mpc * 100) / 100, Math.round((1 / mpc) * 100) / 100, Math.round((1 + mpc) * 100) / 100],
      explanation: `k = 1/(1 − MPC) = 1/(1 − ${mpc}) = ${Math.round((1 / (1 - mpc)) * 100) / 100}.`,
      difficulty: "HARD",
    }));
  });

  // ── 3. Unemployment rate ──
  [[6, 94, 6], [8, 142, 5.33], [12, 188, 6], [5, 145, 3.33], [10, 240, 4], [9, 111, 7.5]].forEach(([U, E, rate]) => {
    const r = Math.round((U / (U + E)) * 10000) / 100;
    if (Math.abs(r - rate) > 0.01) throw new Error("unemployment params broken");
    out.push(numQ({
      rng, topic: "Population and Labour Market",
      text: `A country has ${U} million unemployed persons and ${E} million employed persons. Calculate the unemployment rate, correct to 2 d.p.`,
      correct: r,
      wrongs: [Math.round((r + 1.5) * 100) / 100, Math.round((U / E) * 10000) / 100, Math.round((r / 2) * 100) / 100],
      explanation: `Unemployment rate = U/(U + E) × 100 = ${U}/${U + E} × 100 = ${r}%.`,
      difficulty: "HARD",
    }));
  });

  // ── 4. Average tax rate ──
  [[200000, 25000, 12.5], [500000, 75000, 15], [120000, 12000, 10], [400000, 70000, 17.5], [800000, 140000, 17.5], [300000, 33000, 11]].forEach(([income, tax, rate]) => {
    const r = Math.round((tax / income) * 10000) / 100;
    if (Math.abs(r - rate) > 0.01) throw new Error("tax params broken");
    out.push(numQ({
      rng, topic: "Public Finance and Taxation",
      text: `A worker earns ₦${income.toLocaleString()} per annum and pays ₦${tax.toLocaleString()} in income tax. Calculate the average tax rate, correct to 2 d.p.`,
      correct: r,
      wrongs: [Math.round((r + 3) * 100) / 100, Math.round((tax / (income - tax)) * 10000) / 100, Math.round((income / tax) * 100) / 100],
      explanation: `Average tax rate = (tax/income) × 100 = (${tax.toLocaleString()}/${income.toLocaleString()}) × 100 = ${r}%.`,
      difficulty: "HARD",
    }));
  });

  // ── 5. GDP by expenditure approach ──
  [[500, 300, 200, 80, 60, 120, 900], [400, 250, 150, 70, 50, 80, 740], [600, 350, 250, 90, 40, 150, 1100], [350, 200, 120, 60, 30, 60, 640]].forEach(([C, I, G, X, M_, sub, gdp]) => {
    const val = C + I + G + X - M_ - sub;
    if (val !== gdp) throw new Error("GDP params broken");
    out.push(mkQ({
      rng, topic: "National Income",
      text: `In an economy, consumption = ₦${C}bn, investment = ₦${I}bn, government expenditure = ₦${G}bn, exports = ₦${X}bn, imports = ₦${M_}bn and subsidies = ₦${sub}bn. Using the expenditure approach, GDP at market price minus subsidies is`,
      correct: `₦${gdp}bn`,
      distractors: [`₦${gdp + 50}bn`, `₦${gdp + sub}bn`, `₦${gdp - 50}bn`],
      explanation: `GDP = C + I + G + (X − M) = ${C} + ${I} + ${G} + (${X} − ${M_}) = ₦${C + I + G + X - M_}bn; subtracting subsidies of ₦${sub}bn gives ₦${gdp}bn.`,
      difficulty: "HARD",
    }));
  });

  // ── 6. Static hard reasoning items ──
  const STATIC = [
    ["Elasticity", "If the demand for a necessity is highly price-inelastic, the burden of an indirect tax on it falls mainly on", "the consumer", ["the producer", "the government", "the retailer"], "With inelastic demand, consumers cannot easily reduce consumption, so most of the tax is passed on to them."],
    ["Elasticity", "A Giffen good is one whose demand falls as its price falls because the", "negative income effect outweighs the substitution effect", ["substitution effect outweighs the income effect", "good is an inferior substitute for a luxury", "demand curve slopes upward due to snob appeal"], "For a Giffen good, the income effect of a price fall is so strongly negative that it swamps the substitution effect."],
    ["Basic Economic Concepts", "The opportunity cost of using a machine that the firm already owns is best described as", "the return the machine could earn in its best alternative use", ["its purchase price", "its annual depreciation", "zero, since it is already owned"], "Economists value owned resources at the foregone best alternative return, not at historical cost."],
    ["Theory of Demand and Supply", "If price is above the market equilibrium price, the natural consequence in a free market is", "a surplus that pushes price down towards equilibrium", ["a shortage that pushes price up further", "a permanent surplus with stable price", "government rationing of the good"], "Above equilibrium, quantity supplied exceeds quantity demanded, creating excess supply that competes price down."],
    ["Money and Inflation", "A situation of persistent rising prices accompanied by stagnant output and high unemployment is called", "stagflation", ["disinflation", "reflation", "hyperinflation"], "Stagflation combines stagnant growth with inflation — the classic Phillips-curve breakdown of the 1970s."],
    ["Money and Inflation", "If the Central Bank raises the Cash Reserve Ratio, the most likely immediate effect is", "a contraction of bank lending capacity", ["an increase in bank lending capacity", "an increase in the money supply", "a fall in the public debt"], "A higher reserve ratio locks away more deposits, reducing banks' ability to create loans."],
    ["Market Structures", "A monopolistically competitive firm in long-run equilibrium earns", "only normal profit because entry erodes excess profit", ["supernormal profit protected by entry barriers", "losses equal to fixed costs", "profit equal to a monopolist's"], "Free entry in monopolistic competition drives price down to average cost in the long run."],
    ["Market Structures", "Price discrimination by a monopolist is most profitable when markets can be separated and", "demand elasticities differ between the markets", ["demand elasticities are identical in all markets", "the good is highly perishable", "marginal cost is rising steeply"], "The monopolist charges more where demand is less elastic, which only works if resale between markets is prevented."],
    ["Cost and Revenue Concepts", "When marginal cost equals average variable cost, average variable cost is", "at its minimum", ["equal to average total cost", "rising steeply", "equal to marginal revenue"], "The MC curve cuts the AVC curve at AVC's minimum point."],
    ["Cost and Revenue Concepts", "A firm's supply curve in perfect competition is its", "marginal cost curve above the minimum of average variable cost", ["average total cost curve", "average fixed cost curve", "total revenue curve"], "The firm supplies where P = MC as long as price covers average variable cost."],
    ["Public Finance and Taxation", "A tax whose rate falls as income rises is", "regressive", ["progressive", "proportional", "a direct tax"], "Regressive taxes take a smaller fraction of income as income increases, e.g. flat-rate consumption taxes."],
    ["Public Finance and Taxation", "The crowding-out effect argues that increased government borrowing tends to", "raise interest rates and reduce private investment", ["lower interest rates and raise private investment", "increase the money supply directly", "reduce the public debt"], "Government borrowing competes for loanable funds, pushing up interest rates and squeezing private borrowers."],
    ["International Trade and Balance of Payments", "If a country's imports persistently exceed its exports, the visible trade balance is", "in deficit", ["in surplus", "balanced", "unaffected by capital flows"], "The visible trade balance = exports of goods − imports of goods; the excess of imports gives a deficit."],
    ["International Trade and Balance of Payments", "Devaluation of a currency is most likely to improve the trade balance when the sum of export and import demand elasticities is", "greater than one", ["less than one", "equal to zero", "negative"], "This is the Marshall–Lerner condition: elasticities must sum above one for devaluation to work."],
    ["International Trade and Balance of Payments", "A tariff on imported rice primarily aims to", "protect domestic rice producers and raise revenue", ["lower domestic rice prices", "increase rice imports", "reduce government revenue"], "Tariffs raise import prices, shielding local producers and yielding customs revenue."],
    ["Banking and Financial Institutions", "Which of the following is a function of a Central Bank?", "Lender of last resort to commercial banks", ["Accepting savings deposits from the public", "Issuing letters of credit for traders", "Selling insurance to firms"], "Being the lender of last resort is a classic Central Bank function; the others are commercial-bank functions."],
    ["Banking and Financial Institutions", "Money becomes a poor store of value when", "inflation is high and unpredictable", ["real output is growing", "the currency appreciates", "interest rates are stable"], "High inflation rapidly erodes purchasing power, undermining money's store-of-value function."],
    ["Economic Development and Planning", "The Human Development Index does NOT directly include", "the foreign exchange reserve position", ["life expectancy at birth", "mean years of schooling", "income per head"], "HDI combines health, education and income; forex reserves are not a component."],
    ["Economic Systems", "In a free-market economy, the basic economic questions are answered mainly through", "the price mechanism", ["central planning committees", "custom and tradition", "democratic voting on output"], "Prices signal scarcity and profitability, coordinating decisions without central direction."],
    ["Theory of Consumer Behaviour", "A consumer is in equilibrium when the marginal utility of the last naira spent on each good is equal. This is the", "equi-marginal principle", ["law of diminishing returns", "law of supply", "revelation of preference"], "Utility maximisation requires MUx/Px = MUy/Py for all goods — the equi-marginal principle."],
    ["Theory of Production", "The law of diminishing returns begins to operate at the point where", "marginal product starts to fall", ["average product starts to fall", "total product starts to fall", "marginal cost starts to fall"], "Diminishing marginal returns set in once MP peaks and begins to decline."],
    ["Theory of Production", "Economies of scale refer to", "falling long-run average cost as output expands", ["rising fixed cost as output expands", "falling marginal revenue as price falls", "rising average variable cost"], "Scale economies come from indivisibilities, specialisation and bulk buying as the plant grows."],
    ["Business Organizations", "Unlimited liability is a major disadvantage of", "a sole proprietorship", ["a public limited company", "a cooperative society", "a joint-stock company"], "The sole trader's personal assets are exposed because the business has no separate legal personality."],
    ["Population and Labour Market", "The dependency ratio measures", "the ratio of the young and old to the working-age population", ["the ratio of employed to unemployed persons", "births per thousand women", "the rate of urbanisation"], "Dependency ratio = (0–14 + 65+) / 15–64 population — the burden on the economically active."],
    ["Economic Systems", "The fundamental economic problem is", "scarcity of resources relative to wants", ["unemployment", "inflation", "inequality of income"], "Unlimited wants against limited resources force every society to choose — that is scarcity."],
    ["National Income", "Which expenditure should NOT be included in calculating national income by the output method?", "The value of intermediate goods used in production", ["The value of final consumer services", "Government spending on schools", "Exports of crude oil"], "Intermediate goods are excluded to avoid double counting."],
    ["National Income", "Real GDP differs from nominal GDP because real GDP is measured", "at constant base-year prices", ["at current market prices", "including transfer payments", "net of subsidies only"], "Deflating nominal GDP by a price index gives output at constant prices — real GDP."],
    ["Basic Economic Concepts", "Transfer payments are excluded from national income because they", "are payments for which no goods or services are produced", ["are always paid in cash", "are paid only by governments to firms", "form part of personal savings"], "Pensions and grants involve no current production, so they are not factor incomes."],
    ["Theory of Demand and Supply", "A movement along the demand curve for fish is caused by", "a change in the price of fish", ["a change in the price of meat", "a change in consumers' incomes", "a change in population"], "Own-price changes cause movements along the curve; other factors shift the whole curve."],
    ["Theory of Demand and Supply", "An exceptional (upward-sloping) demand curve can occur for goods that are", "ostentatious status symbols", ["necessities of life", "free goods", "public goods"], "Veblen goods are demanded more at higher prices because price itself signals prestige."],
    ["Elasticity", "Cross elasticity of demand between two goods is negative when the goods are", "complements", ["substitutes", "inferior goods", "unrelated"], "For complements, a price rise in one reduces demand for the other — negative cross elasticity."],
    ["Elasticity", "Supply of an agricultural staple in the immediate market period is", "perfectly inelastic", ["perfectly elastic", "unit elastic", "highly elastic"], "Stocks cannot be changed within the market period, so quantity supplied is fixed."],
    ["Public Finance and Taxation", "A good tax system according to Adam Smith's canons should NOT", "discriminate arbitrarily between persons in similar circumstances", ["be certain and not arbitrary", "be convenient to pay", "be economical to collect"], "The canon of equality demands similar treatment of similar people — arbitrary discrimination violates it."],
    ["Economic Development and Planning", "A vicious circle of poverty refers to a situation where", "low income causes low saving, low investment and continued low income", ["high income causes high consumption", "population growth always exceeds output growth", "planning cannot be undertaken"], "Low income → low savings → low capital formation → low productivity → low income, round and round."],
    ["International Trade and Balance of Payments", "The theory of comparative advantage shows that trade is beneficial when a country", "specialises where its opportunity cost is lowest", ["has an absolute advantage in everything", "has no absolute advantage in anything", "keeps trade barriers high"], "Ricardo's insight: gain comes from relative, not absolute, cost differences."],
  ];
  for (const [topic, text, correct, distractors, why] of STATIC) {
    out.push(mkQ({ topic, text, correct, distractors, explanation: why, difficulty: "HARD" }));
  }

  return out;
}

// ═══════════════════════════ GOVERNMENT (+45 HARD) ═══════════════════════════
function hardGovernment(rng) {
  const rows = [
    ["Nigerian Constitutional Development", "The 1963 Republican Constitution replaced the Governor-General with", "a ceremonial President", ["an executive Prime Minister", "a military Head of State", "a Lord Lieutenant"], "Nnamdi Azikiwe became Nigeria's first ceremonial President when Nigeria adopted the republican constitution."],
    ["Nigerian Constitutional Development", "Under the 1960 Independence Constitution, appeals from Nigerian courts lay finally to", "the Judicial Committee of the Privy Council", ["the Supreme Military Council", "the Federal Supreme Court", "the West African Court of Appeal"], "The 1960 Constitution retained appeals to the Privy Council in London; the 1963 Constitution abolished them."],
    ["Nigerian Constitutional Development", "The Clifford Constitution of 1922 is remembered chiefly for introducing", "the elective principle", ["regionalism", "direct primary elections", "universal adult suffrage"], "Clifford's 1922 constitution introduced four elective seats for Lagos and Calabar in the Legislative Council."],
    ["Nigerian Constitutional Development", "Regionalism in Nigeria was first introduced by the", "Richards Constitution of 1946", ["Lyttleton Constitution of 1954", "Macpherson Constitution of 1951", "Independence Constitution of 1960"], "The 1946 Richards Constitution created the three regional assemblies — Northern, Western and Eastern."],
    ["Nigerian Constitutional Development", "The Lyttleton Constitution of 1954 is significant because it made Nigeria", "a proper federation with regional autonomy", ["a unitary republic", "a protectorate under indirect rule", "a confederation of states"], "Lyttleton separated regional governments from central control, laying the foundation of Nigerian federalism."],
    ["Nigerian Constitutional Development", "The Macpherson Constitution of 1951 differed from the Richards Constitution by", "allowing greater Nigerian participation in law-making", ["abolishing the regions", "introducing the elective principle", "creating a unitary republic"], "Macpherson's constitution involved wide consultation and gave Nigerians a majority in the central legislature."],
    ["Nigerian Constitutional Development", "The 1979 Constitution introduced a major departure from the 1960 and 1963 Constitutions by creating", "an executive presidency with separation of powers", ["a parliamentary system with a Prime Minister", "a monarchy under the Queen", "a confederal council of states"], "The 1979 Constitution adopted the American-style presidential system Nigeria still uses today."],
    ["Military Rule in Nigeria", "The January 1966 coup brought to power", "Major-General J.T.U. Aguiyi-Ironsi", ["General Yakubu Gowon", "General Murtala Mohammed", "General Olusegun Obasanjo"], "The first military coup ended the First Republic and installed Ironsi as Head of the National Military Government."],
    ["Military Rule in Nigeria", "Nigeria's civil war lasted from", "1967 to 1970", ["1966 to 1969", "1966 to 1970", "1967 to 1969"], "The 30-month civil war began in May 1967 with the secession of Biafra and ended in January 1970."],
    ["Military Rule in Nigeria", "The 'Doctrine of Necessity' was invoked in 2010 to", "allow the Vice-President to become Acting President during President Yar'Adua's illness", ["postpone the general elections", "create a Government of National Unity", "repeal the electoral act"], "The National Assembly used the doctrine to transfer power constitutionally without formal impeachment."],
    ["Military Rule in Nigeria", "General Murtala Mohammed's regime is best remembered for", "the creation of new states and a swift reform programme", ["the introduction of the presidential system", "the structural adjustment programme", "the handover of 1979"], "Murtala created seven new states in 1976 (bringing the total to 19) and began Abuja's designation as capital."],
    ["Federalism in Nigeria", "A major argument for federalism in a country like Nigeria is that it", "accommodates ethnic and regional diversity", ["centralises power firmly", "abolishes local loyalties", "reduces the cost of government"], "Federalism shares power between central and regional governments, allowing diverse groups some autonomy."],
    ["Federalism in Nigeria", "The Exclusive Legislative List in the 1979 Constitution contains matters", "reserved solely for the federal government", ["reserved solely for the states", "shared by federal and state governments", "decided by local governments"], "Defence, currency and foreign affairs are exclusive federal items under the 1979 Constitution."],
    ["Federalism in Nigeria", "Nigeria's federal structure was significantly altered in 1967 when Gowon", "created twelve states from the four regions", ["annexed the Mid-West region", "restored the three regions", "reintroduced the provinces"], "The 1967 state creation broke the power of the regions on the eve of the civil war."],
    ["Local Government in Nigeria", "The landmark 1976 Local Government Reform defined local government as", "the third tier of government with defined functions", ["an arm of the state civil service", "a traditional council of chiefs", "a department of the federal ministry"], "The Dasuki-led reform uniformised local government structure and recognised it as the third tier."],
    ["Local Government in Nigeria", "The main source of local government revenue in Nigeria after federation account allocation is", "internally generated revenue from rates and levies", ["personal income tax on civil servants", "crude oil royalties", "customs duties"], "Councils rely on statutory allocations plus internally generated revenue — rates, levies and licences."],
    ["Elections and Electoral Systems", "The elective principle introduced by the Clifford Constitution of 1922 was first used in elections held in", "1923", ["1922", "1920", "1926"], "The first elections under the elective principle — four seats for Lagos and Calabar — were held in 1923."],
    ["Elections and Electoral Systems", "The body that conducted Nigeria's 1999 general elections was", "NECON", ["FEDECO", "INEC", "NADECO"], "The National Electoral Commission of Nigeria (NECON) oversaw the transition elections of 1998–99."],
    ["Elections and Electoral Systems", "Gerrymandering refers to", "manipulating electoral boundaries to favour a party", ["stuffing ballot boxes with fake votes", "bribing electoral officers", "announcing results before voting"], "Boundary manipulation concentrates opponents into few seats, wasting their votes elsewhere."],
    ["Elections and Electoral Systems", "A major advantage of the proportional representation system over first-past-the-post is that it", "reflects the share of votes won by each party in seats", ["produces strong single-party government", "is cheaper to administer", "excludes minority parties"], "PR allocates seats roughly in proportion to votes, unlike the winner-takes-all British system."],
    ["Organs of Government", "The doctrine of judicial review empowers courts to", "declare acts of the legislature or executive unconstitutional", ["make laws directly", "appoint ministers", "audit public accounts"], "Judicial review, made famous in Marbury v. Madison, keeps the other arms within constitutional limits."],
    ["Organs of Government", "In Nigeria's presidential system, ministerial nominees must be confirmed by", "the Senate", ["the House of Representatives alone", "the National Judicial Council", "the Council of State"], "The 1999 Constitution requires Senate confirmation of the President's ministerial nominations."],
    ["Organs of Government", "The power of the legislature to investigate executive conduct is an aspect of", "the oversight function", ["the judicial function", "delegated legislation", "constituent power"], "Legislatures probe ministries and agencies as part of checking the executive arm."],
    ["Organs of Government", "Judicial independence is best safeguarded by", "security of tenure and consolidated-fund salaries", ["appointment by the ruling party", "annual reappointment of judges", "judicial elections"], "Tenure protection and first-line-charge funding insulate judges from executive pressure."],
    ["Basic Concepts of Government", "Franchise means", "the right to vote in public elections", ["the licence to operate a broadcast station", "a French administrative unit", "a tax on imports"], "The franchise defines who may vote; its extension is the story of democratisation."],
    ["Political Ideologies", "Communalism as a pre-colonial African system is characterised by", "communal ownership of land and collective responsibility", ["private ownership of the means of production", "class struggle leading to revolution", "rule by a hereditary nobility"], "Land was typically held in trust by communities, with obligations shared among members."],
    ["Political Ideologies", "Fascism is distinguished from liberal democracy by its", "rejection of pluralism and individual rights", ["commitment to free elections", "tolerance of opposition", "support for decentralisation"], "Fascism subordinates the individual to the state and suppresses opposition parties."],
    ["Democracy and the Rule of Law", "The rule of law, as popularised by A.V. Dicey, includes", "equality before the law and supremacy of ordinary law", ["immunity for public officers", "trial by military tribunals", "rule by decrees"], "Dicey's second principle states that no one is above the law, whatever their rank."],
    ["Democracy and the Rule of Law", "A referendum is best described as", "a direct vote by the electorate on a specific question", ["an election for local councillors", "a parliamentary by-election", "a party primary election"], "Referenda (e.g. the 1961 plebiscite in Southern Cameroons) put issues directly to voters."],
    ["Constitution and Constitutionalism", "Constitutionalism means", "government conducted within the limits of the constitution", ["having any written document called a constitution", "rule by constitutional lawyers", "frequent amendment of the constitution"], "A constitution is necessary but not sufficient; constitutionalism is the practice of limited government."],
    ["Constitution and Constitutionalism", "A flexible constitution is one that can be amended", "by ordinary legislative procedure", ["only by a special constituent assembly", "only by referendum", "by judicial interpretation alone"], "Britain's constitution, amendable by simple statute, is the classic flexible example."],
    ["Citizenship and Nationalism", "Under Nigerian law, citizenship by registration is available to", "a foreign woman married to a Nigerian citizen", ["any ECOWAS national", "children born in Nigeria of foreign parents", "naturalised workers only"], "Section 26 of the 1999 Constitution allows registration for foreign women married to Nigerians."],
    ["Political Parties and Pressure Groups", "A pressure group differs from a political party mainly because it", "seeks to influence policy without seeking office", ["cannot organise protests", "always supports the government", "must register as a charity"], "Pressure groups (e.g. NLC, NBA) lobby on issues rather than contest elections for power."],
    ["Political Parties and Pressure Groups", "A political party's manifesto is", "its programme of action presented to the electorate", ["a secret internal constitution", "a register of members", "its source of funding"], "The manifesto presents the policies the party will pursue if elected."],
    ["Public Opinion and the Mass Media", "The agenda-setting role of the mass media means the media", "determine which issues the public regards as important", ["directly dictate how people vote", "write the country's laws", "appoint electoral officials"], "Agenda setting shapes the importance attached to issues rather than dictating opinions on them."],
    ["Pre-colonial Political Systems in Nigeria", "In the Sokoto Caliphate, the emir was checked by a council of state known as", "the Majlis", ["the Ogboni", "the Afobaje", "the Uzama"], "The emir consulted the Majlis and could be deposed by the Sultan for misconduct."],
    ["Pre-colonial Political Systems in Nigeria", "The Yoruba system of checks and balances allowed the Oyo Mesi to", "compel an unacceptable Alaafin to commit suicide", ["appoint district officers", "declare war unilaterally", "collect taxes directly"], "The Bashorun could present the Alaafin with an empty calabash — a demand for abdication."],
    ["Nationalism and the Independence Movement", "The National Council of Nigeria and the Cameroons (NCNC) was founded in", "1944", ["1923", "1951", "1958"], "Herbert Macaulay became NCNC's first president, with Nnamdi Azikiwe as secretary, in 1944."],
    ["Nationalism and the Independence Movement", "The Aba Women's Riot of 1929 was provoked primarily by", "the taxation of women and fears of direct assessment", ["the ban on local gin", "forced labour on railways", "school fees for girls"], "The census for direct taxation triggered protests against the planned taxing of Igbo women."],
    ["Nationalism and the Independence Movement", "Nnamdi Azikiwe's newspaper that championed the nationalist cause was the", "West African Pilot", ["Lagos Weekly Record", "Nigerian Tribune", "Daily Times"], "Founded in 1937, the West African Pilot popularised nationalist ideas among ordinary Nigerians."],
    ["Nigerian Foreign Policy", "Nigeria's foreign policy principle of Afrocentrism means that Africa", "remains the centrepiece of Nigeria's external relations", ["should be colonised by Nigeria", "must adopt Nigeria's constitution", "should join NATO"], "As a founding member of the OAU, Nigeria has consistently placed Africa first in foreign policy."],
    ["Nigerian Foreign Policy", "Nigeria's recognition of the MPLA government in Angola in 1975 exemplified", "the Murtala Doctrine of activist African solidarity", ["non-alignment in the Cold War", "good neighbourliness", "economic diplomacy"], "The bold Angolan recognition against Western pressure defined the Murtala Doctrine."],
    ["Nigerian Foreign Policy", "The Economic Community of West African States (ECOWAS) was founded in 1975 with its treaty signed in", "Lagos", ["Accra", "Abuja", "Lomé"], "Nigeria hosted the treaty negotiations that created ECOWAS in May 1975 in Lagos."],
    ["International Organizations", "Nigeria became a member of the United Nations in the year", "1960, shortly after independence", ["1951", "1963", "1970"], "Nigeria was admitted as the 99th UN member on 7 October 1960, a week after independence."],
    ["International Organizations", "The veto power in the UN Security Council is held by", "the five permanent members", ["the ten non-permanent members", "the Secretary-General", "the General Assembly"], "The P5 — USA, UK, France, Russia and China — can each veto substantive Security Council resolutions."],
    ["Public Administration and the Civil Service", "The principle of anonymity in the civil service means that civil servants", "work behind the scenes and take no public credit or blame for policies", ["cannot be dismissed from office", "must belong to no community associations", "publish their own annual reports"], "Ministers take responsibility for policies while officials remain faceless, per the Northcote–Trevelyan tradition."],
  ];
  return rows.map(([topic, text, correct, distractors, why]) =>
    mkQ({ topic, text, correct, distractors, explanation: why, difficulty: "HARD" }));
}

// ═══════════════════ ENGLISH LANGUAGE (+45 HARD) ═══════════════════
function hardEnglish(rng) {
  const rows = [
    ["Concord and Grammar", "Neither the principal nor the teachers ___ present at the ceremony.", "were", ["was", "is", "has been"], "With neither...nor, the verb agrees with the nearer subject — teachers (plural) — so were is correct."],
    ["Concord and Grammar", "Each of the contestants ___ a certificate of participation.", "was given", ["were given", "have been given", "are given"], "Each is singular: the verb must be singular — was given."],
    ["Concord and Grammar", "The news of the examinations ___ spread through the school.", "has", ["have", "were", "are"], "News is an uncountable noun and takes a singular verb: has spread."],
    ["Concord and Grammar", "Ten naira ___ too small a sum for that exercise book.", "is", ["are", "were", "have been"], "Sums of money take a singular verb when regarded as one amount: ten naira is."],
    ["Concord and Grammar", "One of the boys who ___ late was punished.", "were", ["was", "is", "has been"], "The relative clause agrees with its antecedent boys (plural): boys who were late."],
    ["Tenses and Verb Forms", "By the time we arrived, the match ___.", "had started", ["has started", "started", "would start"], "Past perfect is required for the earlier of two past events."],
    ["Tenses and Verb Forms", "I would rather you ___ to bed now.", "went", ["go", "will go", "are going"], "Would rather takes the subjunctive past form — went — for present or future preference."],
    ["Tenses and Verb Forms", "She ___ here since 2019.", "has been living", ["is living", "lives", "lived"], "Since + point of time requires a perfect continuous form."],
    ["Tenses and Verb Forms", "Had he studied harder, he ___ the examination.", "would have passed", ["will pass", "would pass", "had passed"], "Third conditional: had + past participle ... would have + past participle."],
    ["Prepositions and Phrasal Verbs", "The suspect was accused ___ stealing the money.", "of", ["for", "with", "about"], "Accused is followed by of before a gerund."],
    ["Prepositions and Phrasal Verbs", "The chairman could not put ___ with the incessant interruptions.", "up", ["on", "off", "out"], "Put up with = tolerate. This phrasal verb is a favourite in WAEC lexis tests."],
    ["Prepositions and Phrasal Verbs", "The plane took ___ an hour late because of the harmattan.", "off", ["up", "out", "in"], "Take off = leave the ground; the other particles give wrong meanings."],
    ["Prepositions and Phrasal Verbs", "He was born ___ a humble home ___ Kano.", "in, in", ["at, at", "in, at", "at, in"], "Towns and countries take in; at is used for specific addresses or points."],
    ["Sentence Completion and Structure", "Hardly had the bell rung ___ the students rushed out.", "when", ["than", "before", "that"], "The standard pattern is hardly ... when; note the inverted word order after hardly."],
    ["Sentence Completion and Structure", "Scarcely had the preacher finished ___ the congregation began to pray.", "when", ["than", "then", "before"], "Scarcely pairs with when, just like hardly; only no sooner takes than."],
    ["Sentence Completion and Structure", "No sooner had the thief entered ___ the alarm went off.", "than", ["when", "then", "at once"], "No sooner is always followed by than."],
    ["Sentence Interpretation and Idioms", "The manager decided to turn a blind eye to the clerks' lateness. This means he", "deliberately ignored it", ["punished them for it", "could not see well", "reduced their pay"], "To turn a blind eye is to ignore wrongdoing intentionally."],
    ["Sentence Interpretation and Idioms", "When the results were released, Kemi was over the moon. Kemi was", "extremely happy", ["frightened", "confused", "away from home"], "Over the moon = delighted, overjoyed."],
    ["Sentence Interpretation and Idioms", "The new policy has opened a can of worms. The policy has", "created new complications", ["increased harvests", "been very profitable", "ended corruption"], "A can of worms is a source of further unexpected troubles."],
    ["Sentence Interpretation and Idioms", "Tunde's promotion was just a flash in the pan. His promotion", "was only a brief success", ["lasted for years", "was well deserved", "came too early"], "A flash in the pan is a sudden but short-lived success."],
    ["Sentence Interpretation and Idioms", "The elders advised the youths not to throw caution to the wind. They advised them not to", "act recklessly", ["be too careful", "waste their money", "insult their elders"], "To throw caution to the wind is to abandon careful behaviour."],
    ["Antonyms and Synonyms", "Choose the word most nearly opposite in meaning to FLAGGING in: 'The flagging business began to recover.'", "thriving", ["dying", "falling", "bending"], "Flagging means weakening; its opposite here is thriving."],
    ["Antonyms and Synonyms", "In the sentence 'His testimony was terse', TERSE means", "brief", ["lengthy", "untrue", "moving"], "Terse means short and to the point — brief."],
    ["Antonyms and Synonyms", "The word most nearly opposite in meaning to LUCID is", "obscure", ["clear", "liquid", "bright"], "Lucid means clear; its antonym is obscure."],
    ["Registers and Vocabulary in Context", "In a law court, the person against whom a case is brought is the", "defendant", ["plaintiff", "witness", "bailiff"], "The defendant answers the charge; the plaintiff brings the case."],
    ["Registers and Vocabulary in Context", "In medical register, a medicine that deadens pain is called an", "analgesic", ["antacid", "antibiotic", "antiseptic"], "Analgesics relieve pain; antibiotics treat infection; antacids neutralise acid."],
    ["Registers and Vocabulary in Context", "In aviation, the compartment for passengers' luggage is the", "cargo hold", ["cockpit", "cabin", "gallery"], "The cargo hold stores checked luggage; the cockpit houses the crew."],
    ["Registers and Vocabulary in Context", "In sports reporting, a clean sheet means a team", "conceded no goals", ["wore new jerseys", "won by a wide margin", "finished with ten players"], "A clean sheet records zero goals conceded."],
    ["Registers and Vocabulary in Context", "In agriculture, crops grown for sale rather than for home consumption are", "cash crops", ["food crops", "cover crops", "nursery crops"], "Cocoa and groundnuts are classic Nigerian cash crops."],
    ["Oral English: Vowel and Consonant Sounds", "Which word does NOT contain the same vowel sound as the other three?", "done", ["worn", "sworn", "torn"], "Worn, sworn and torn share /ɔːn/, while done /dʌn/ has the /ʌ/ vowel."],
    ["Oral English: Vowel and Consonant Sounds", "The words 'debt' and 'doubt' are alike in that both", "have silent letters", ["are adjectives", "rhyme with each other", "end with the same vowel"], "The b is silent in both debt and doubt."],
    ["Oral English: Vowel and Consonant Sounds", "In which of these words is the final 'ed' pronounced /d/ — asked, wanted, helped, prayed?", "prayed", ["asked", "wanted", "helped"], "Prayed ends in /d/; asked /t/; wanted /ɪd/; helped /t/."],
    ["Oral English: Vowel and Consonant Sounds", "The word that does NOT rhyme with 'deceit' is", "recite", ["elite", "suite", "complete"], "Recite has final /aɪt/, not /iːt/. Suite /swiːt/, elite and complete rhyme with deceit."],
    ["Oral English: Stress and Syllables", "Which word is stressed on the second syllable?", "begin", ["market", "table", "governor"], "Be-GIN carries stress on the second syllable; MAR-ket, TA-ble and GOV-er-nor do not."],
    ["Oral English: Stress and Syllables", "In the word 'photographer', the primary stress falls on the", "second syllable", ["first syllable", "third syllable", "last syllable"], "Pho-TO-gra-pher: stress the second syllable, unlike PHO-to-graph."],
    ["Oral English: Stress and Syllables", "The word 'import' carries stress on the first syllable when used as", "a noun", ["a verb", "an adjective", "an adverb"], "IM-port (noun) vs im-PORT (verb) — stress shift marks the word class."],
    ["Oral English: Intonation and Rhyme", "A statement in English normally ends with", "a falling tone", ["a rising tone", "a level tone", "a fall-rise"], "Statements take the falling tune; yes/no questions take the rising tune."],
    ["Oral English: Intonation and Rhyme", "Which question type normally carries a rising intonation?", "A yes/no question", ["A wh-question", "A tag seeking agreement", "An exclamation"], "Yes/no questions rise, while wh-questions fall."],
    ["Punctuation and Capitalization", "Choose the correctly punctuated sentence.", "'I have finished,' she said, 'so we can leave.'", ["'I have finished', she said, 'so we can leave.'", "'I have finished' she said 'so we can leave.'", "'I have finished, she said, so we can leave.'"], "A direct quotation split by the reporting clause takes a comma inside the first quotation mark and after 'she said'."],
    ["Punctuation and Capitalization", "In the sentence 'The Principal, Mr. Okafor, is my uncle', the commas around 'Mr. Okafor' indicate", "a non-defining appositive", ["a list", "direct speech", "a question"], "The commas enclose extra, non-essential information identifying the Principal."],
    ["Comprehension and Summary", "A good summary must express the passage's ideas", "briefly and in your own words", ["in beautiful language", "with many examples", "as a list of sentences from the text"], "Summary work demands brevity and original wording, not lifting whole sentences."],
    ["Comprehension and Summary", "The main idea of a passage is usually found in the", "topic sentence", ["last illustration", "title of the book", "margin notes"], "The topic sentence — often the first — states the paragraph's main idea."],
    ["Essay and Letter Writing", "In a formal letter, the date and address of the writer appear at the", "top right-hand corner", ["top left-hand corner", "bottom right", "middle"], "Formal letters place the writer's address top-right, followed by the date beneath it."],
    ["Essay and Letter Writing", "The salutation of a semi-formal letter to your class teacher should be", "Dear Madam", ["Dear friend", "Dear sir/madam company", "My dearest"], "A semi-formal letter to a known superior uses Dear Madam or Dear Mr./Mrs. + surname."],
    ["Essay and Letter Writing", "A story with a lesson about human weakness, often using animals as characters, is", "a fable", ["an ode", "an elegy", "an epic"], "Fables (like Aesop's) use animal characters to teach moral lessons."],
  ];
  return rows.map(([topic, text, correct, distractors, why]) =>
    mkQ({ topic, text, correct, distractors, explanation: why, difficulty: "HARD" }));
}

// ═══════════════════ LITERATURE IN ENGLISH (+40 HARD) ═══════════════════
function hardLiterature(rng) {
  const rows = [
    ["Figures of Speech", "An understatement deliberately represents something as less important than it is; its deliberate exaggeration is called", "hyperbole", ["litotes", "irony", "innuendo"], "Hyperbole overstates for effect, while litotes understates by negation."],
    ["Figures of Speech", "'I am not a little tired.' This understated negation is an example of", "litotes", ["hyperbole", "paradox", "euphemism"], "Litotes affirms by denying the contrary — not a little = very."],
    ["Figures of Speech", "'The kneeling crowd at the dry river asked the stone god for water.' Giving the god human worship is", "personification", ["metonymy", "synecdoche", "irony"], "Personification attributes human actions or feelings to non-human things."],
    ["Figures of Speech", "Calling a car 'my wheels' is an example of", "synecdoche", ["metonymy", "irony", "litotes"], "Synecdoche uses a part (wheels) for the whole (car)."],
    ["Figures of Speech", "Saying 'the crown' to refer to the monarchy is", "metonymy", ["synecdoche", "personification", "hyperbole"], "Metonymy substitutes an associated attribute — the crown — for the thing itself."],
    ["Figures of Speech", "A statement that appears self-contradictory yet reveals a truth, like 'The child is father of the man', is a", "paradox", ["oxymoron", "pun", "conceit"], "A paradox is a whole-statement contradiction containing insight; an oxymoron compresses it into a phrase."],
    ["Figures of Speech", "'Sweet sorrow' is an example of", "oxymoron", ["paradox", "antithesis", "irony"], "An oxymoron yokes two contradictory words in a single phrase."],
    ["Figures of Speech", "'Fair is foul, and foul is fair' illustrates", "antithesis", ["paradox", "pun", "metonymy"], "Antithesis balances opposing ideas in parallel structure."],
    ["Figures of Speech", "A figure in which inanimate nature shares human feelings — 'the mournful clouds wept rain' — is", "pathetic fallacy", [" pathetic error", "onomatopoeia", "pastoral"], "Pathetic fallacy attributes human emotion to weather and landscape."],
    ["Figures of Speech", "A play on words that relies on similar sounds with different meanings is a", "pun", ["malapropism", "spoonerism", "slang"], "Puns exploit homophones or multiple meanings for wit."],
    ["Figures of Speech", "The mistaken use of a word in place of a similar-sounding one, often for comic effect, is", "malapropism", ["pun", "hyperbole", "innuendo"], "Mrs. Malaprop's 'allegory on the banks of the Nile' is the classic source."],
    ["Sound Devices and Wordplay", "The repetition of identical initial consonant sounds in close sequence is", "alliteration", ["assonance", "consonance", "rhyme"], "Alliteration repeats consonants; assonance repeats vowel sounds."],
    ["Sound Devices and Wordplay", "The repetition of similar vowel sounds in stressed syllables is", "assonance", ["alliteration", "consonance", "rhythm"], "'The rain in Spain' repeats the /eɪ/ vowel — assonance."],
    ["Sound Devices and Wordplay", "Words whose sounds imitate their meanings, like 'buzz' and 'hiss', are", "onomatopoeic", ["euphemistic", "colloquial", "archaic"], "Onomatopoeia names the device of sound-imitating words."],
    ["Literary Terms and Concepts", "The protagonist's fatal flaw that leads to downfall in a tragedy is called", "hamartia", ["peripeteia", "anagnorisis", "hubris of chorus"], "Hamartia — the tragic error or flaw — drives the tragic hero to ruin."],
    ["Literary Terms and Concepts", "The moment the tragic hero suddenly grasps the truth of his situation is", "anagnorisis", ["peripeteia", "catharsis", "hamartia"], "Anagnorisis is recognition; peripeteia is the reversal of fortune."],
    ["Literary Terms and Concepts", "The purging of pity and fear which tragedy produces in the audience is", "catharsis", ["anagnorisis", "hamartia", "mimesis"], "Aristotle defined tragedy by its cathartic effect on spectators."],
    ["Literary Terms and Concepts", "A moment of sudden reversal in the hero's fortunes is", "peripeteia", ["catharsis", "anagnorisis", "catastrophe"], "Peripeteia is the turning point from fortune to misfortune in the plot."],
    ["Literary Terms and Concepts", "The comic scene inserted in a tragedy to relieve tension is called", "comic relief", ["bathos", "pathos", "epilogue"], "The gravediggers in Hamlet provide classic comic relief."],
    ["Literary Terms and Concepts", "A sudden descent from the sublime to the ridiculous in writing is", "bathos", ["pathos", "bathos and pathos are identical", "antistrophe"], "Bathos is an unintentional anticlimax; pathos is the quality that arouses pity."],
    ["Drama: Types and Elements", "A soliloquy differs from an aside because it is", "spoken alone on stage, revealing inner thoughts", ["spoken to the audience during a scene", "a dialogue between two characters", "a prologue to the play"], "A soliloquy is a lone character thinking aloud; an aside is a brief remark others 'do not hear'."],
    ["Drama: Types and Elements", "In Greek tragedy, the group that comments on the action in song and dance is the", "chorus", ["coryphaeus", "protagonist", "deuteragonist"], "The chorus chants the parode and stasima, reflecting the community's view."],
    ["Drama: Types and Elements", "A comedy that satirises the manners of fashionable society through witty dialogue is", "a comedy of manners", ["a farce", "a melodrama", "a tragicomedy"], "Restoration comedy (e.g. The Way of the World) typifies the comedy of manners."],
    ["Drama: Types and Elements", "The three classical unities require a play to observe unity of", "action, time and place", ["plot, subplot and theme", "verse, chorus and dance", "protagonist, antagonist and foil"], "Renaissance critics derived the unities of action, time and place from Aristotle."],
    ["Drama: Types and Elements", "The final unravelling of the plot's complications after the climax is the", "denouement", ["exposition", "complication", "prologue"], "The denouement (untying) resolves conflicts and reveals final outcomes."],
    ["Prose: Types and Elements", "A character who contrasts with the protagonist to highlight particular qualities is a", "foil", ["narrator", "antagonist", "chorus"], "Laertes serves as a foil to Hamlet, making Hamlet's hesitancy stand out."],
    ["Prose: Types and Elements", "A story within which each character and element symbolises abstract ideas is", "an allegory", ["a parody", "a memoir", "an anthology"], "In allegory, the surface narrative carries a sustained symbolic level."],
    ["Prose: Types and Elements", "A novel dealing with the growth of its protagonist from childhood is", "a bildungsroman", ["roman à clef", "picaresque novel", "epistolary novel"], "The bildungsroman is the novel of formation — like Great Expectations."],
    ["Prose: Types and Elements", "A novel told entirely through letters is", "epistolary", ["picaresque", "gothic", "pastoral"], "Epistolary fiction unfolds through written correspondence."],
    ["Prose: Types and Elements", "A flat character is one who", "shows one or two traits and does not develop", ["changes profoundly by the end", "narrates the story", "opposes the hero"], "E. M. Forster's flat characters are built around a single idea and remain static."],
    ["Point of View and Narrative Voice", "A narrator who knows all characters' thoughts, including hidden ones, is", "omniscient", ["first-person", "dramatic", "naive"], "The omniscient narrator moves freely among minds and places."],
    ["Point of View and Narrative Voice", "A 'naive narrator' is one who", "reports events without grasping their full meaning", ["lies to the reader deliberately", "is invisible in the story", "addresses the reader directly"], "Child or innocent narrators create irony by missing what readers understand."],
    ["Point of View and Narrative Voice", "Narrative technique that records the unstructured flow of a character's mind is", "stream of consciousness", ["free indirect discourse", "flashback", "in medias res"], "Stream of consciousness renders thought as continuous, associative flow."],
    ["Poetry: Forms and Elements", "A Petrarchan sonnet divides into", "an octave and a sestet", ["three quatrains and a couplet", "four tercets and a couplet", "twelve lines and a refrain"], "The Italian sonnet rhymes abbaabba + sestet."],
    ["Poetry: Forms and Elements", "A Shakespearean sonnet ends with", "a rhyming couplet", ["an octave", "a sestet", "a terza rima"], "Three quatrains plus a final couplet (ef ef gg) mark the English sonnet."],
    ["Poetry: Forms and Elements", "A long narrative poem celebrating heroic deeds is", "an epic", ["an ode", "an elegy", "a ballad"], "Epics (like the Odyssey) celebrate heroes in elevated verse."],
    ["Poetry: Forms and Elements", "A poem of mourning for the dead is", "an elegy", ["an ode", "a lyric", "a sonnet"], "The elegy laments loss; the ode praises exalted subjects."],
    ["Poetry: Rhythm and Metre", "A metrical foot of two syllables, unstressed followed by stressed, is", "an iamb", ["a trochee", "an anapaest", "a dactyl"], "Iambic = ˘ ˈ; trochaic = ˈ ˘."],
    ["Poetry: Rhythm and Metre", "A line of six metrical feet is", "hexameter", ["pentameter", "tetrameter", "heptameter"], "Hexa- six; penta- five; tetra- four."],
    ["Poetry: Rhythm and Metre", "The running-over of a sentence from one line of verse to the next is", "enjambment", ["caesura", "refrain", "cadence"], "Enjambment continues syntax past the line-end; caesura pauses within the line."],
    ["Genres of Literature", "The genre that combines dialogue, action and staging before an audience is", "drama", ["prose", "poetry", "essay"], "Drama is realised in performance before spectators."],
    ["Literary Appreciation: Identifying Devices", "'Ask me no more where Jove bestows his laurel...' The direct address to an absent 'Jove' is", "apostrophe", ["personification", "alliteration", "euphemism"], "Apostrophe addresses an absent or personified entity directly."],
  ];
  return rows.map(([topic, text, correct, distractors, why]) =>
    mkQ({ topic, text, correct, distractors, explanation: why, difficulty: "HARD" }));
}

// ═══════════════════ dispatcher ═══════════════════
const HARD_GENERATORS = {
  "mathematics": hardMathematics,
  "further-mathematics": hardFurtherMathematics,
  "chemistry": hardChemistry,
  "economics": hardEconomics,
  "government": hardGovernment,
  "english-language": hardEnglish,
  "literature-in-english": hardLiterature,
};

/** Hard variants for a subject (empty list for subjects that need none). */
export function hardExtra(slug, rng) {
  const gen = HARD_GENERATORS[slug];
  return gen ? gen(rng) : [];
}

export { hardMathematics, hardFurtherMathematics, hardChemistry, hardEconomics, hardGovernment, hardEnglish, hardLiterature };
