// Physics — WAEC/NECO-standard question bank (Oke Ogun Practice)
// Deterministic: every question is generated from mulberry32(hashSeed("physics")).
// No Math.random anywhere: all sampling flows through the seeded rng.
// g = 10 m/s² is used throughout and is stated inside questions that need it.
// All calculation numbers are computed in code from parameter tables below.
import { mulberry32, hashSeed, pick, sampleN, mkQ, numQ, pairQuestions } from "../engine.mjs";

export const slug = "physics";

// ── canonical curriculum topic titles (scripts/qbank/curriculum.mjs) ──
const T_MEAS = "Measurement and Units";
const T_MOTION = "Motion";
const T_NEWTON = "Newton's Laws and Momentum";
const T_WEP = "Work, Energy and Power";
const T_MACH = "Machines";
const T_HEAT = "Heat Energy";
const T_GAS = "Gas Laws";
const T_WAVE = "Waves";
const T_SOUND = "Sound";
const T_MIRROR = "Light: Reflection at Plane and Curved Mirrors";
const T_LENS = "Light: Refraction and Lenses";
const T_CUR = "Electric Current and Ohm's Law";
const T_CIRC = "Electric Circuits";
const T_ELEC = "Electrical Power and Energy";
const T_MAG = "Magnetism and Electromagnetic Induction";
const T_PRESS = "Pressure and Upthrust";
const T_ELAST = "Elasticity";
const T_FIELD = "Fields, Gravitation and Space";
const T_NUC = "Radioactivity and Nuclear Physics";
const T_AC = "Simple AC Circuits";

// ── deterministic number formatting (no Math.random) ────────────────
function f(n) {
  const r = Math.round(n * 1000) / 1000;
  if (Number.isInteger(r)) return Math.abs(r) >= 10000 ? r.toLocaleString("en-US") : String(r);
  return String(r);
}
const SUPS = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
function supStr(e) { return String(e).split("").map((c) => SUPS[c]).join(""); }
function sci(n, unit = "") {
  const s = unit ? ` ${unit}` : "";
  if (n === 0) return `0${s}`;
  const e = Math.floor(Math.log10(Math.abs(n)));
  let m = Math.round((n / Math.pow(10, e)) * 100) / 100;
  let ee = e;
  if (m >= 10) { m = Math.round((m / 10) * 100) / 100; ee += 1; }
  return `${m} × 10${supStr(ee)}${s}`;
}

// ── topic builder (same pattern as the other subject banks) ─────────
function splitByDifficulty(pairs) {
  const easy = [], medium = [], hard = [];
  pairs.forEach((p, i) => {
    const k = i % 20;
    if (k < 4) easy.push(p);
    else if (k < 9) hard.push(p);
    else medium.push(p);
  });
  return { easy, medium, hard };
}
function buildTopic(rng, topic, pairs, pool, hq, calc) {
  const { easy, medium, hard } = splitByDifficulty(pairs);
  const out = [];
  out.push(...pairQuestions({ rng, topic, pairs: easy, pool, difficulty: "EASY" }));
  out.push(...pairQuestions({ rng, topic, pairs: medium, pool, difficulty: "MEDIUM" }));
  out.push(...pairQuestions({ rng, topic, pairs: hard, pool, difficulty: "HARD" }));
  for (const h of hq) {
    if (h.wrongs !== undefined) {
      out.push(numQ({ rng, topic, text: h.text, correct: h.correct, wrongs: h.wrongs, explanation: h.explanation, difficulty: h.difficulty }));
    } else {
      out.push(mkQ({ topic, text: h.text, correct: h.correct, distractors: h.distractors, explanation: h.explanation, difficulty: h.difficulty }));
    }
  }
  out.push(...calc);
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 1. Measurement and Units
// ═════════════════════════════════════════════════════════════════════
const P_MEAS = [
  ["Fundamental quantity", "a basic physical quantity that is not defined in terms of other quantities"],
  ["Derived quantity", "a physical quantity obtained by combining fundamental quantities"],
  ["SI unit", "the internationally agreed base unit used in reporting a measurement"],
  ["Dimension of a quantity", "the way a quantity relates to the fundamental quantities mass, length and time"],
  ["Vernier calliper", "an instrument that measures lengths to an accuracy of 0.1 mm"],
  ["Micrometer screw gauge", "an instrument that measures very small lengths to an accuracy of 0.01 mm"],
  ["Metre rule", "a graduated scale used for measuring lengths to an accuracy of about 1 mm"],
  ["Accuracy", "the closeness of a measurement to the true value of the quantity"],
  ["Precision", "the closeness of repeated measurements of the same quantity to one another"],
  ["Random error", "an error that varies unpredictably in size and sign when a measurement is repeated"],
  ["Zero error", "a constant error present when an instrument reads a non-zero value for a zero input"],
  ["Newton", "the SI unit of force"],
  ["Joule", "the SI unit of work and energy"],
  ["Watt", "the SI unit of power"],
  ["Pascal", "the SI unit of pressure"],
  ["Kilogram", "the SI unit of mass"],
];
const HQ_MEAS = [
  { text: "Which of the following is a fundamental quantity?", correct: "Mass", distractors: ["Force", "Velocity", "Pressure"], explanation: "Mass, length, time, temperature, electric current, amount of substance and luminous intensity are fundamental; force, velocity and pressure are derived quantities.", difficulty: "EASY" },
  { text: "The dimension of pressure is", correct: "ML⁻¹T⁻²", distractors: ["MLT⁻²", "ML²T⁻²", "ML⁻³"], explanation: "Pressure = force ÷ area = (MLT⁻²) ÷ L² = ML⁻¹T⁻².", difficulty: "HARD" },
  { text: "The smallest length that a micrometer screw gauge can measure accurately is", correct: "0.01 mm", distractors: ["0.1 mm", "1 mm", "0.001 mm"], explanation: "The micrometer screw gauge has a least count of 0.01 mm; the vernier calliper reads to 0.1 mm.", difficulty: "EASY" },
];
const MEAS_MICRO = [
  { sl: 5.5, th: 28 }, { sl: 3, th: 45 }, { sl: 7.5, th: 12 },
  { sl: 2.5, th: 60 }, { sl: 4, th: 37 }, { sl: 6.5, th: 8 },
];
const MEAS_VERN = [
  { ms: 24, vd: 6 }, { ms: 58, vd: 4 }, { ms: 137, vd: 7 },
  { ms: 43, vd: 9 }, { ms: 80, vd: 3 }, { ms: 25, vd: 5 },
];
const MEAS_CONV = [
  { s: "A road sign shows the next town is 0.045 km away", noun: "distance", v: 0.045, k: 1000, u1: "km", u2: "m", type: "metric", diff: "EASY" },
  { s: "A bag of rice has a mass of 2500 g", noun: "mass", v: 2500, k: 0.001, u1: "g", u2: "kg", type: "metric", diff: "EASY" },
  { s: "A gold ring has a mass of 0.06 kg", noun: "mass", v: 0.06, k: 1000, u1: "kg", u2: "g", type: "metric", diff: "EASY" },
  { s: "A car cruises at 72 km/h", noun: "speed", v: 72, type: "speed", diff: "MEDIUM" },
  { s: "A lorry moves at 54 km/h", noun: "speed", v: 54, type: "speed", diff: "MEDIUM" },
  { s: "A train travels at 90 km/h", noun: "speed", v: 90, type: "speed", diff: "MEDIUM" },
];
const MEAS_AV = [
  { s: "A rectangular sheet of paper measures 25 cm by 12 cm", L: 25, W: 12, kind: "area" },
  { s: "A metal tray measures 8.5 cm by 4 cm", L: 8.5, W: 4, kind: "area" },
  { s: "A match box measures 5 cm by 4 cm by 3 cm", L: 5, W: 4, H: 3, kind: "vol" },
  { s: "A rectangular tank measures 20 cm by 10 cm by 5 cm", L: 20, W: 10, H: 5, kind: "vol" },
];
const MEAS_PEND = [
  { t: 40, n: 20 }, { t: 63, n: 21 }, { t: 56, n: 14 },
];
const MEAS_FREQ = [
  { n: 300, t: 60 }, { n: 1200, t: 40 }, { n: 90, t: 6 },
];
function genMeas(rng) {
  const out = [];
  for (const r of MEAS_MICRO) {
    const rd = r.sl + r.th * 0.01;
    out.push(numQ({
      rng, topic: T_MEAS,
      text: `A micrometer screw gauge has its sleeve scale reading at ${f(r.sl)} mm, and the ${r.th}th division on the thimble coincides with the reference line. The reading is`,
      correct: `${f(rd)} mm`,
      wrongs: [`${f(r.sl)} mm`, `${f(r.sl + r.th)} mm`, `${f(r.sl + r.th * 0.1)} mm`],
      explanation: `Reading = sleeve + (thimble divisions × 0.01 mm) = ${f(r.sl)} + (${r.th} × 0.01) = ${f(rd)} mm.`,
      difficulty: "MEDIUM",
    }));
  }
  for (const r of MEAS_VERN) {
    const rd = r.ms + r.vd * 0.1;
    out.push(numQ({
      rng, topic: T_MEAS,
      text: `The main scale of a vernier calliper reads ${r.ms} mm and the ${r.vd}th vernier division coincides with a main scale mark. The reading is`,
      correct: `${f(rd)} mm`,
      wrongs: [`${f(r.ms)} mm`, `${f(r.ms + r.vd)} mm`, `${f(r.ms + r.vd * 0.01)} mm`],
      explanation: `Reading = main scale + (coinciding division × 0.1 mm) = ${r.ms} + (${r.vd} × 0.1) = ${f(rd)} mm.`,
      difficulty: "MEDIUM",
    }));
  }
  for (const r of MEAS_CONV) {
    if (r.type === "metric") {
      const a = r.v * r.k;
      out.push(numQ({
        rng, topic: T_MEAS,
        text: `${r.s}. The ${r.noun} in ${r.u2} is`,
        correct: `${f(a)} ${r.u2}`,
        wrongs: [`${f(a * 10)} ${r.u2}`, `${f(a / 10)} ${r.u2}`, `${f(a / 100)} ${r.u2}`],
        explanation: `1 ${r.u1} = ${f(r.k)} ${r.u2}, so ${f(r.v)} ${r.u1} = ${f(r.v)} × ${f(r.k)} = ${f(a)} ${r.u2}.`,
        difficulty: r.diff,
      }));
    } else {
      const a = r.v / 3.6;
      out.push(numQ({
        rng, topic: T_MEAS,
        text: `${r.s}. The ${r.noun} in m/s is`,
        correct: `${f(a)} m/s`,
        wrongs: [`${f(r.v * 3.6)} m/s`, `${f(r.v)} m/s`, `${f(r.v / 36)} m/s`],
        explanation: `1 km/h = 1 ÷ 3.6 m/s, so ${r.v} km/h = ${r.v} ÷ 3.6 = ${f(a)} m/s.`,
        difficulty: r.diff,
      }));
    }
  }
  for (const r of MEAS_AV) {
    if (r.kind === "area") {
      const A = r.L * r.W;
      out.push(numQ({
        rng, topic: T_MEAS,
        text: `${r.s}. The area of the sheet is`,
        correct: `${f(A)} cm²`,
        wrongs: [`${f(A * 2)} cm²`, `${f(r.L + r.W)} cm²`, `${f(A / 2)} cm²`],
        explanation: `Area = length × width = ${f(r.L)} × ${f(r.W)} = ${f(A)} cm².`,
        difficulty: "EASY",
      }));
    } else {
      const V = r.L * r.W * r.H;
      out.push(numQ({
        rng, topic: T_MEAS,
        text: `${r.s}. The volume of the box is`,
        correct: `${f(V)} cm³`,
        wrongs: [`${f(r.L * r.W)} cm³`, `${f(V * 2)} cm³`, `${f(r.L + r.W + r.H)} cm³`],
        explanation: `Volume = length × width × height = ${f(r.L)} × ${f(r.W)} × ${f(r.H)} = ${f(V)} cm³.`,
        difficulty: "EASY",
      }));
    }
  }
  for (const r of MEAS_PEND) {
    const T = r.t / r.n;
    out.push(numQ({
      rng, topic: T_MEAS,
      text: `A simple pendulum completes ${r.n} oscillations in ${f(r.t)} s. Its period is`,
      correct: `${f(T)} s`,
      wrongs: [`${f(r.t)} s`, `${f(r.n / r.t)} s`, `${f(r.t / 2)} s`],
      explanation: `Period T = total time ÷ number of oscillations = ${f(r.t)} ÷ ${r.n} = ${f(T)} s.`,
      difficulty: "EASY",
    }));
  }
  for (const r of MEAS_FREQ) {
    const fr = r.n / r.t;
    out.push(numQ({
      rng, topic: T_MEAS,
      text: `A body makes ${r.n} complete vibrations in ${f(r.t)} s. Its frequency is`,
      correct: `${f(fr)} Hz`,
      wrongs: [`${f(r.t / r.n)} Hz`, `${f(r.n * r.t)} Hz`, `${f(2 * fr)} Hz`],
      explanation: `Frequency = number of vibrations ÷ time = ${r.n} ÷ ${f(r.t)} = ${f(fr)} Hz.`,
      difficulty: "EASY",
    }));
  }
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 2. Motion
// ═════════════════════════════════════════════════════════════════════
const P_MOTION = [
  ["Displacement", "distance travelled in a specified direction"],
  ["Distance", "the total length of path covered by a moving body"],
  ["Speed", "the rate of change of distance with time"],
  ["Velocity", "the rate of change of displacement with time"],
  ["Acceleration", "the rate of change of velocity with time"],
  ["Uniform velocity", "motion with equal displacements in equal times, however small the time intervals"],
  ["Uniform acceleration", "motion in which the velocity changes by equal amounts in equal times"],
  ["Retardation", "a negative acceleration in which the velocity of a body decreases with time"],
  ["Free fall", "motion of a body under the influence of gravity alone"],
  ["Projectile", "a body given an initial velocity that then moves under gravity along a curved path"],
  ["Trajectory", "the curved path followed by a projectile"],
  ["Centripetal force", "the force that keeps a body moving in a circular path"],
  ["Centripetal acceleration", "the acceleration of a body moving in a circle, directed towards the centre"],
  ["Scalar quantity", "a quantity that has magnitude only"],
  ["Vector quantity", "a quantity that has both magnitude and direction"],
  ["Average speed", "the total distance travelled divided by the total time taken"],
];
const HQ_MOTION = [
  { text: "The slope (gradient) of a distance–time graph gives", correct: "Speed", distractors: ["Acceleration", "Displacement", "Force"], explanation: "On a distance–time graph, gradient = distance ÷ time, which is speed.", difficulty: "EASY" },
  { text: "The slope (gradient) of a velocity–time graph gives", correct: "Acceleration", distractors: ["Distance", "Speed", "Momentum"], explanation: "On a velocity–time graph, gradient = change in velocity ÷ time, which is acceleration.", difficulty: "EASY" },
  { text: "The area under a velocity–time graph gives", correct: "Distance covered", distractors: ["Acceleration", "Speed", "Force"], explanation: "Area under a velocity–time graph = velocity × time = distance travelled.", difficulty: "MEDIUM" },
  { text: "A body moving in a circle at constant speed has", correct: "Constant speed but changing velocity", distractors: ["Constant velocity", "Changing speed", "Zero acceleration"], explanation: "The direction changes continuously, so velocity changes even though speed is constant; the change needs a centripetal acceleration.", difficulty: "MEDIUM" },
  { text: "A ball thrown horizontally from a cliff top follows a curved path because", correct: "Its horizontal velocity is combined with a vertical acceleration due to gravity", distractors: ["Gravity acts horizontally on it", "Its horizontal velocity keeps decreasing", "Air pushes it sideways"], explanation: "The horizontal velocity stays constant while gravity accelerates the ball vertically, so the resultant path is curved (parabolic).", difficulty: "MEDIUM" },
];
const MOTION_VAT = [
  { s: "A car starting from rest", u: 0, a: 2, t: 5 },
  { s: "A cyclist moving at 4 m/s", u: 4, a: 1, t: 3 },
  { s: "A lorry moving at 10 m/s", u: 10, a: 2, t: 4 },
  { s: "A bus starting from rest", u: 0, a: 10, t: 3 },
  { s: "A jeep moving at 5 m/s", u: 5, a: 2, t: 6 },
  { s: "A car moving at 8 m/s that brakes uniformly at 2 m/s²", u: 8, a: -2, t: 3 },
];
const MOTION_S = [
  { s: "A car starting from rest", u: 0, a: 4, t: 3 },
  { s: "A train moving at 10 m/s", u: 10, a: 2, t: 4 },
  { s: "A cyclist moving at 5 m/s", u: 5, a: 2, t: 6 },
  { s: "A stone released from rest (take g = 10 m/s²)", u: 0, a: 10, t: 3 },
  { s: "A car moving at 20 m/s that brakes uniformly at 4 m/s²", u: 20, a: -4, t: 5 },
  { s: "A ball rolling at 3 m/s", u: 3, a: 2, t: 8 },
];
const MOTION_V2 = [
  { s: "A body starting from rest", u: 0, a: 3, d: 24 },
  { s: "A cart pushed from rest", u: 0, a: 2, d: 64 },
  { s: "A car moving at 8 m/s", u: 8, a: 3, d: 56 },
  { s: "A cyclist moving at 4 m/s", u: 4, a: 7, d: 40 },
  { s: "A bus moving at 10 m/s", u: 10, a: 5, d: 80 },
];
const MOTION_BRAKE = [
  { s: "A car moving at 20 m/s", u: 20, d: 4 },
  { s: "A lorry moving at 30 m/s", u: 30, d: 5 },
  { s: "A cyclist moving at 15 m/s", u: 15, d: 3 },
];
const MOTION_FALL_T = [{ h: 45 }, { h: 80 }, { h: 180 }];
const MOTION_FALL_V = [{ h: 20 }, { h: 125 }, { h: 5 }];
const MOTION_AVG = [
  { s: "A bus covers 300 km in 4 hours", d: 300, t: 4, u: "km/h" },
  { s: "A boy walks 120 m in 24 s", d: 120, t: 24, u: "m/s" },
  { s: "A swimmer covers 540 m in 90 s", d: 540, t: 90, u: "m/s" },
];
function genMotion(rng) {
  const out = [];
  for (const r of MOTION_VAT) {
    const v = r.u + r.a * r.t;
    const wrongs = r.u === 0
      ? [`${f(r.a * r.t / 2)} m/s`, "0 m/s", `${f(v + r.a)} m/s`, `${f(2 * v)} m/s`]
      : [`${f(r.u + (r.a * r.t) / 2)} m/s`, `${f(v + r.a)} m/s`, `${f(r.u + r.a)} m/s`, `${f(r.u - r.a * r.t)} m/s`];
    out.push(numQ({
      rng, topic: T_MOTION,
      text: `${r.s}. After ${r.t} s of this uniform acceleration, its final velocity is`,
      correct: `${f(v)} m/s`,
      wrongs,
      explanation: `v = u + at = ${f(r.u)} + (${r.a} × ${r.t}) = ${f(v)} m/s.`,
      difficulty: "EASY",
    }));
  }
  for (const r of MOTION_S) {
    const s = r.u * r.t + 0.5 * r.a * r.t * r.t;
    const wrongs = r.u === 0
      ? [`${f(0.5 * r.a * r.t * r.t * 2)} m`, `${f((0.5 * r.a * r.t * r.t) / 2)} m`, `${f(r.a * r.t)} m`]
      : r.a < 0
        ? [`${f(r.u * r.t)} m`, `${f((r.u + r.a * r.t) * r.t)} m`, `${f(1.5 * r.u * r.t)} m`]
        : [`${f(r.u * r.t)} m`, `${f(0.5 * r.a * r.t * r.t)} m`, `${f((r.u + r.a * r.t) * r.t)} m`];
    out.push(numQ({
      rng, topic: T_MOTION,
      text: `${r.s}. The distance covered in ${r.t} s is`,
      correct: `${f(s)} m`,
      wrongs,
      explanation: `s = ut + ½at² = (${f(r.u)} × ${r.t}) + (½ × ${r.a} × ${r.t}²) = ${f(r.u * r.t)} + ${f(0.5 * r.a * r.t * r.t)} = ${f(s)} m.`,
      difficulty: "MEDIUM",
    }));
  }
  for (const r of MOTION_V2) {
    const v = Math.sqrt(r.u * r.u + 2 * r.a * r.d);
    out.push(numQ({
      rng, topic: T_MOTION,
      text: `${r.s} accelerates uniformly at ${r.a} m/s² and covers ${r.d} m. Its final velocity is`,
      correct: `${f(v)} m/s`,
      wrongs: [`${f(2 * v)} m/s`, `${f(v / 2)} m/s`, `${f(r.u)} m/s`],
      explanation: `v² = u² + 2as = ${f(r.u)}² + (2 × ${r.a} × ${r.d}) = ${f(r.u * r.u + 2 * r.a * r.d)}, so v = √${f(r.u * r.u + 2 * r.a * r.d)} = ${f(v)} m/s.`,
      difficulty: "MEDIUM",
    }));
  }
  for (const r of MOTION_BRAKE) {
    const s = (r.u * r.u) / (2 * r.d);
    out.push(numQ({
      rng, topic: T_MOTION,
      text: `${r.s} brakes with a steady deceleration of ${r.d} m/s² until it stops. The distance it travels while braking is`,
      correct: `${f(s)} m`,
      wrongs: [`${f((r.u * r.u) / r.d)} m`, `${f((r.u * r.u) / (4 * r.d))} m`, `${f((2 * r.u * r.u) / r.d)} m`],
      explanation: `Using v² = u² + 2as with v = 0 and a = −${r.d}: s = u² ÷ (2 × ${r.d}) = ${f(r.u * r.u)} ÷ ${2 * r.d} = ${f(s)} m.`,
      difficulty: "HARD",
    }));
  }
  const fallObj = pick(rng, ["A stone", "A metal ball", "A hammer"]);
  for (const r of MOTION_FALL_T) {
    const t = Math.sqrt((2 * r.h) / 10);
    out.push(numQ({
      rng, topic: T_MOTION,
      text: `${fallObj} is dropped from rest from a height of ${r.h} m (take g = 10 m/s²). The time it takes to reach the ground is`,
      correct: `${f(t)} s`,
      wrongs: [`${f(r.h / 10)} s`, `${f(r.h / 20)} s`, `${f((2 * r.h) / 10)} s`],
      explanation: `h = ½gt², so t = √(2h ÷ g) = √((2 × ${r.h}) ÷ 10) = ${f(t)} s.`,
      difficulty: "MEDIUM",
    }));
  }
  for (const r of MOTION_FALL_V) {
    const v = Math.sqrt(20 * r.h);
    out.push(numQ({
      rng, topic: T_MOTION,
      text: `${fallObj} is dropped from rest from a height of ${r.h} m (take g = 10 m/s²). Its velocity just before hitting the ground is`,
      correct: `${f(v)} m/s`,
      wrongs: [`${f(2 * v)} m/s`, `${f(v / 2)} m/s`, `${f(10 * r.h)} m/s`],
      explanation: `v² = u² + 2gh = 0 + (2 × 10 × ${r.h}) = ${f(20 * r.h)}, so v = ${f(v)} m/s.`,
      difficulty: "MEDIUM",
    }));
  }
  for (const r of MOTION_AVG) {
    const v = r.d / r.t;
    out.push(numQ({
      rng, topic: T_MOTION,
      text: `${r.s}. The average speed, in ${r.u}, is`,
      correct: `${f(v)} ${r.u}`,
      wrongs: [`${f((2 * r.d) / r.t)} ${r.u}`, `${f(r.d / (2 * r.t))} ${r.u}`, `${f(r.t / r.d)} ${r.u}`],
      explanation: `Average speed = total distance ÷ total time = ${r.d} ÷ ${r.t} = ${f(v)} ${r.u}.`,
      difficulty: "EASY",
    }));
  }
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 3. Newton's Laws and Momentum
// ═════════════════════════════════════════════════════════════════════
const P_NEWTON = [
  ["Inertia", "the reluctance of a body to change its state of rest or of uniform motion"],
  ["Mass", "the quantity of matter in a body, which measures its inertia"],
  ["Newton's first law of motion", "a body remains at rest or continues in uniform motion unless acted upon by a net force"],
  ["Newton's second law of motion", "the rate of change of momentum of a body is proportional to the net force and takes place in the direction of the force"],
  ["Newton's third law of motion", "action and reaction are equal and opposite"],
  ["Momentum", "the product of the mass of a body and its velocity"],
  ["Impulse", "the product of a force and the time for which it acts"],
  ["Conservation of linear momentum", "the total momentum of a system before collision equals the total momentum after collision, provided no external force acts"],
  ["Elastic collision", "a collision in which both momentum and kinetic energy are conserved"],
  ["Inelastic collision", "a collision in which momentum is conserved but kinetic energy is not"],
  ["Recoil velocity", "the backward velocity a body (such as a gun) gains when it ejects mass forward"],
  ["Net force", "the single force that has the same effect as all the forces acting on a body together"],
  ["Action and reaction", "equal and opposite forces that act on two different interacting bodies"],
  ["Friction", "the force that opposes relative motion between two surfaces in contact"],
];
const HQ_NEWTON = [
  { text: "A passenger jerks forward when a moving bus stops suddenly because", correct: "The passenger's inertia tends to keep him moving", distractors: ["The seat pushes him forward", "His momentum is destroyed", "Gravity acts on him"], explanation: "By Newton's first law the passenger's body continues moving forward when the bus decelerates; inertia resists the change of motion.", difficulty: "MEDIUM" },
  { text: "Which law of motion explains the recoil of a gun when it is fired?", correct: "Newton's third law", distractors: ["Newton's first law", "Newton's second law", "Newton's law of gravitation"], explanation: "The gun pushes the bullet forward and the bullet pushes the gun backward with an equal and opposite force (third law).", difficulty: "EASY" },
  { text: "One newton is the force that", correct: "Gives a mass of 1 kg an acceleration of 1 m/s²", distractors: ["Gives a mass of 1 g an acceleration of 1 m/s²", "Moves a body through 1 m in 1 s", "Balances a mass of 1 kg"], explanation: "From F = ma, 1 N = 1 kg × 1 m/s².", difficulty: "MEDIUM" },
];
const NEWTON_FMA = [
  { m: 2, a: 4 }, { m: 5, a: 3 }, { m: 0.5, a: 10 }, { m: 20, a: 0.5 }, { m: 4, a: 2.5 },
];
const NEWTON_AFM = [
  { F: 60, m: 12 }, { F: 100, m: 8 }, { F: 36, m: 9 },
];
const NEWTON_P = [
  { s: "A 4 kg trolley moving at 3 m/s", m: 4, v: 3 },
  { s: "A 0.5 kg ball moving at 10 m/s", m: 0.5, v: 10 },
  { s: "A 2000 kg car moving at 15 m/s", m: 2000, v: 15 },
  { s: "A 60 kg runner moving at 2.5 m/s", m: 60, v: 2.5 },
  { s: "A 0.02 kg bullet moving at 300 m/s", m: 0.02, v: 300 },
];
const NEWTON_IMP = [
  { F: 12, t: 3 }, { F: 25, t: 0.2 }, { F: 50, t: 0.04 }, { F: 8, t: 1.5 },
];
const NEWTON_IMP_V = [
  { s: "A 2 kg body initially at rest is acted on by a force of 10 N for 3 s", u: 0, F: 10, t: 3, m: 2 },
  { s: "A 4 kg body moving at 2 m/s is acted on by a force of 8 N for 2 s in its direction of motion", u: 2, F: 8, t: 2, m: 4 },
  { s: "A 3 kg body initially at rest is pushed by a force of 15 N for 0.2 s", u: 0, F: 15, t: 0.2, m: 3 },
  { s: "A 2 kg body moving at 5 m/s is acted on by a force of 20 N for 0.4 s in its direction of motion", u: 5, F: 20, t: 0.4, m: 2 },
];
const NEWTON_COL = [
  { s: "A 2 kg body moving at 5 m/s overtakes and couples with a 3 kg body moving at 2 m/s in the same direction", m1: 2, u1: 5, m2: 3, u2: 2 },
  { s: "A 3 kg body moving at 4 m/s strikes and sticks to a stationary 1 kg body", m1: 3, u1: 4, m2: 1, u2: 0 },
  { s: "A 5 kg body moving at 6 m/s strikes and sticks to a stationary 3 kg body", m1: 5, u1: 6, m2: 3, u2: 0 },
  { s: "A 2 kg body moving at 6 m/s strikes and sticks to a stationary 4 kg body", m1: 2, u1: 6, m2: 4, u2: 0 },
  { s: "A 4 kg body moving at 5 m/s strikes and sticks to a stationary 6 kg body", m1: 4, u1: 5, m2: 6, u2: 0 },
  { s: "A 6 kg body moving at 5 m/s collides head-on with a 4 kg body moving at 2.5 m/s in the opposite direction and they move together", m1: 6, u1: 5, m2: 4, u2: 2.5 },
  { s: "A 4 kg gun fires a 0.02 kg bullet at 300 m/s", m1: 0.02, u1: 300, m2: 4, u2: 0, gun: true },
  { s: "A 10 kg body moving at 2 m/s strikes and sticks to a 15 kg body moving at 1 m/s in the same direction", m1: 10, u1: 2, m2: 15, u2: 1 },
];
function genNewton(rng) {
  const out = [];
  for (const r of NEWTON_FMA) {
    const F = r.m * r.a;
    out.push(numQ({
      rng, topic: T_NEWTON,
      text: `A net force acting on a ${f(r.m)} kg body gives it an acceleration of ${f(r.a)} m/s². The force is`,
      correct: `${f(F)} N`,
      wrongs: [`${f(r.m / r.a)} N`, `${f(r.a / r.m)} N`, `${f(r.m + r.a)} N`],
      explanation: `F = ma = ${f(r.m)} × ${f(r.a)} = ${f(F)} N.`,
      difficulty: "EASY",
    }));
  }
  for (const r of NEWTON_AFM) {
    const a = r.F / r.m;
    out.push(numQ({
      rng, topic: T_NEWTON,
      text: `A net force of ${r.F} N acts on a mass of ${r.m} kg. The acceleration produced is`,
      correct: `${f(a)} m/s²`,
      wrongs: [`${f(r.F * r.m)} m/s²`, `${f(r.m / r.F)} m/s²`, `${f(r.F - r.m)} m/s²`],
      explanation: `a = F ÷ m = ${r.F} ÷ ${r.m} = ${f(a)} m/s².`,
      difficulty: "EASY",
    }));
  }
  for (const r of NEWTON_P) {
    const p = r.m * r.v;
    out.push(numQ({
      rng, topic: T_NEWTON,
      text: `${r.s}. Its momentum is`,
      correct: `${f(p)} kg m/s`,
      wrongs: [`${f(r.v)} kg m/s`, `${f(r.m)} kg m/s`, `${f(2 * p)} kg m/s`],
      explanation: `p = mv = ${f(r.m)} × ${f(r.v)} = ${f(p)} kg m/s.`,
      difficulty: "EASY",
    }));
  }
  for (const r of NEWTON_IMP) {
    const J = r.F * r.t;
    out.push(numQ({
      rng, topic: T_NEWTON,
      text: `A force of ${f(r.F)} N acts on a body for ${f(r.t)} s. The impulse of the force is`,
      correct: `${f(J)} N s`,
      wrongs: [`${f(r.F / r.t)} N s`, `${f(r.t / r.F)} N s`, `${f(r.F + r.t)} N s`],
      explanation: `Impulse = F × t = ${f(r.F)} × ${f(r.t)} = ${f(J)} N s.`,
      difficulty: "EASY",
    }));
  }
  for (const r of NEWTON_IMP_V) {
    const v = r.u + (r.F * r.t) / r.m;
    out.push(numQ({
      rng, topic: T_NEWTON,
      text: `${r.s}. The final velocity of the body is`,
      correct: `${f(v)} m/s`,
      wrongs: [`${f(r.u + r.F / r.m)} m/s`, `${f(r.u + r.F * r.t)} m/s`, `${f(r.u + r.t / r.m)} m/s`],
      explanation: `Impulse FΔt = mΔv, so Δv = Ft ÷ m = (${f(r.F)} × ${f(r.t)}) ÷ ${f(r.m)} = ${f((r.F * r.t) / r.m)} m/s; v = u + Δv = ${f(r.u)} + ${f((r.F * r.t) / r.m)} = ${f(v)} m/s.`,
      difficulty: "HARD",
    }));
  }
  for (const r of NEWTON_COL) {
    const v = (r.m1 * r.u1 + r.m2 * r.u2) / (r.m1 + r.m2);
    const text = r.gun
      ? `${r.s}. The recoil velocity of the gun is`
      : `${r.s}. Their common velocity just after the collision is`;
    out.push(numQ({
      rng, topic: T_NEWTON,
      text,
      correct: `${f(v)} m/s`,
      wrongs: [`${f(2 * v)} m/s`, `${f(r.u1 + r.u2)} m/s`, `${f((r.m1 * r.u1) / r.m2)} m/s`],
      explanation: `By conservation of momentum: m₁u₁ + m₂u₂ = (m₁ + m₂)v, so v = (${f(r.m1)} × ${f(r.u1)} ${r.u2 < 0 ? "−" : "+"} ${f(r.m2)} × ${f(Math.abs(r.u2))}) ÷ ${f(r.m1 + r.m2)} = ${f(r.m1 * r.u1 + r.m2 * r.u2)} ÷ ${f(r.m1 + r.m2)} = ${f(v)} m/s.`,
      difficulty: "MEDIUM",
    }));
  }
  return out;
}

// round to 1 decimal place (kept deterministic; never uses Math.random)
function r1(n) { return Math.round(n * 10) / 10; }

// ═════════════════════════════════════════════════════════════════════
// 4. Work, Energy and Power
// ═════════════════════════════════════════════════════════════════════
const P_WEP = [
  ["Work", "the product of a force and the distance moved in the direction of the force"],
  ["Energy", "the capacity or ability to do work"],
  ["Kinetic energy", "the energy a body has because of its motion"],
  ["Potential energy", "the energy a body has because of its position or physical state"],
  ["Conservation of energy", "energy can neither be created nor destroyed, only changed from one form to another"],
  ["Power", "the rate at which work is done or energy is transferred"],
  ["Gravitational potential energy", "the energy a body has because of its height above a reference level"],
  ["Mechanical energy", "the sum of the kinetic and potential energies of a body"],
  ["Efficiency of an energy conversion", "the percentage of the input energy that comes out as useful output energy"],
  ["Kilowatt", "a unit of power equal to one thousand watts"],
  ["Horsepower", "a unit of power equal to about 746 watts"],
  ["Energy transformation", "the change of energy from one form into another"],
];
const HQ_WEP = [
  { text: "A boy carries a heavy load horizontally along a level floor. The work he does against gravity is", correct: "Zero, because his upward force is at right angles to the horizontal motion", distractors: ["Equal to the weight of the load times the distance walked", "Equal to the weight of the load only", "Equal to the frictional force on his shoes"], explanation: "Work = F × d × cos θ. With the supporting force perpendicular to the displacement, cos 90° = 0, so no work is done against gravity.", difficulty: "MEDIUM" },
  { text: "The speed of a moving body is doubled. Its kinetic energy becomes", correct: "Four times its former value", distractors: ["Twice its former value", "Half its former value", "Unchanged"], explanation: "KE = ½mv². Doubling v gives ½m(2v)² = 4 × ½mv², so the kinetic energy increases four times.", difficulty: "MEDIUM" },
  { text: "A ball thrown vertically upward loses speed as it rises because", correct: "Its kinetic energy is being changed into gravitational potential energy", distractors: ["Its mass decreases with height", "The air destroys its energy completely", "Its total mechanical energy increases"], explanation: "By conservation of energy, kinetic energy is converted to potential energy as the ball gains height; total mechanical energy stays constant.", difficulty: "MEDIUM" },
  { text: "A machine receives 500 J of energy and delivers 150 J of useful output. Its efficiency is", correct: "30%", distractors: ["70%", "45%", "35%"], explanation: "Efficiency = (useful output ÷ input) × 100 = (150 ÷ 500) × 100 = 30%.", difficulty: "MEDIUM" },
];
const WEP_FD = [
  { F: 20, d: 5 }, { F: 50, d: 4 }, { F: 250, d: 8 },
  { F: 35, d: 20 }, { F: 120, d: 2.5 }, { F: 60, d: 1.5 },
];
const WEP_FD_D = [{ W: 300, F: 15 }, { W: 480, F: 60 }];
const WEP_KE = [
  { m: 2, v: 6 }, { m: 4, v: 5 }, { m: 0.5, v: 10 }, { m: 3, v: 4 }, { m: 1000, v: 20 },
];
const WEP_KE_V = [{ KE: 160, m: 5 }, { KE: 100, m: 0.5 }];
const WEP_PE = [
  { m: 2, h: 5 }, { m: 5, h: 4 }, { m: 0.5, h: 20 }, { m: 3, h: 6 }, { m: 60, h: 10 },
];
const WEP_PE_H = [{ PE: 4500, m: 90 }, { PE: 1200, m: 6 }];
const WEP_P = [
  { W: 1000, t: 20 }, { W: 450, t: 15 }, { W: 1200, t: 4 },
];
const WEP_P_T = [{ W: 2400, P: 400 }];
const WEP_FV = [{ F: 200, v: 3 }, { F: 500, v: 12 }];
const WEP_EFF = [
  { u: 300, i: 500 }, { u: 450, i: 600 }, { u: 240, i: 800 },
];
function genWEP(rng) {
  const out = [];
  for (const r of WEP_FD) {
    const W = r.F * r.d;
    out.push(numQ({ rng, topic: T_WEP,
      text: `A force of ${f(r.F)} N pushes a crate through ${f(r.d)} m in the direction of the force. The work done by the force is`,
      correct: `${f(W)} J`,
      wrongs: [`${f(W * 2)} J`, `${f(W / 2)} J`, `${f(r.F + r.d)} J`],
      explanation: `Work = force × distance = ${f(r.F)} × ${f(r.d)} = ${f(W)} J.`,
      difficulty: "EASY" }));
  }
  for (const r of WEP_FD_D) {
    const d = r.W / r.F;
    out.push(numQ({ rng, topic: T_WEP,
      text: `A force does ${f(r.W)} J of work in moving a body in the direction of the force. If the force is ${f(r.F)} N, the distance moved is`,
      correct: `${f(d)} m`,
      wrongs: [`${f(r.W * r.F)} m`, `${f(d * 2)} m`, `${f(r1(r.F / r.W))} m`],
      explanation: `W = F × d, so d = W ÷ F = ${f(r.W)} ÷ ${f(r.F)} = ${f(d)} m.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of WEP_KE) {
    const KE = 0.5 * r.m * r.v * r.v;
    out.push(numQ({ rng, topic: T_WEP,
      text: `A body of mass ${f(r.m)} kg moves with a speed of ${f(r.v)} m/s. Its kinetic energy is`,
      correct: `${f(KE)} J`,
      wrongs: [`${f(r.m * r.v)} J`, `${f(r.m * r.v * r.v)} J`, `${f(KE * 2)} J`],
      explanation: `KE = ½mv² = ½ × ${f(r.m)} × ${f(r.v)}² = ${f(KE)} J.`,
      difficulty: "EASY" }));
  }
  for (const r of WEP_KE_V) {
    const v = Math.sqrt((2 * r.KE) / r.m);
    out.push(numQ({ rng, topic: T_WEP,
      text: `A body of mass ${f(r.m)} kg has a kinetic energy of ${f(r.KE)} J. Its speed is`,
      correct: `${f(v)} m/s`,
      wrongs: [`${f(r1(Math.sqrt(r.KE / r.m)))} m/s`, `${f(v * 2)} m/s`, `${f(v / 2)} m/s`],
      explanation: `KE = ½mv², so v = √(2KE ÷ m) = √((2 × ${f(r.KE)}) ÷ ${f(r.m)}) = ${f(v)} m/s.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of WEP_PE) {
    const PE = r.m * 10 * r.h;
    out.push(numQ({ rng, topic: T_WEP,
      text: `A body of mass ${f(r.m)} kg is lifted to a height of ${f(r.h)} m above the ground (take g = 10 m/s²). Its gravitational potential energy is`,
      correct: `${f(PE)} J`,
      wrongs: [`${f(r.m * r.h)} J`, `${f(PE * 2)} J`, `${f(PE / 2)} J`],
      explanation: `PE = mgh = ${f(r.m)} × 10 × ${f(r.h)} = ${f(PE)} J.`,
      difficulty: "EASY" }));
  }
  for (const r of WEP_PE_H) {
    const h = r.PE / (r.m * 10);
    out.push(numQ({ rng, topic: T_WEP,
      text: `A body of mass ${f(r.m)} kg has a gravitational potential energy of ${f(r.PE)} J (take g = 10 m/s²). Its height above the ground is`,
      correct: `${f(h)} m`,
      wrongs: [`${f(r.PE / r.m)} m`, `${f(h * 2)} m`, `${f(h / 2)} m`],
      explanation: `PE = mgh, so h = PE ÷ (mg) = ${f(r.PE)} ÷ (${f(r.m)} × 10) = ${f(h)} m.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of WEP_P) {
    const P = r.W / r.t;
    out.push(numQ({ rng, topic: T_WEP,
      text: `A machine does ${f(r.W)} J of work in ${f(r.t)} s. Its power is`,
      correct: `${f(P)} W`,
      wrongs: [`${f(r.W * r.t)} W`, `${f(r1(r.t / r.W))} W`, `${f(P / 2)} W`],
      explanation: `Power = work ÷ time = ${f(r.W)} ÷ ${f(r.t)} = ${f(P)} W.`,
      difficulty: "EASY" }));
  }
  for (const r of WEP_P_T) {
    const t = r.W / r.P;
    out.push(numQ({ rng, topic: T_WEP,
      text: `An engine of power ${f(r.P)} W performs ${f(r.W)} J of work. The time it takes is`,
      correct: `${f(t)} s`,
      wrongs: [`${f(r.W * r.P)} s`, `${f(r1(r.P / r.W))} s`, `${f(t * 2)} s`],
      explanation: `P = W ÷ t, so t = W ÷ P = ${f(r.W)} ÷ ${f(r.P)} = ${f(t)} s.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of WEP_FV) {
    const P = r.F * r.v;
    out.push(numQ({ rng, topic: T_WEP,
      text: `A vehicle is driven by a force of ${f(r.F)} N while moving at a steady ${f(r.v)} m/s. The power developed is`,
      correct: `${f(P)} W`,
      wrongs: [`${f(r1(r.F / r.v))} W`, `${f(P * 2)} W`, `${f(r1(r.v / r.F))} W`],
      explanation: `Power = force × velocity = ${f(r.F)} × ${f(r.v)} = ${f(P)} W.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of WEP_EFF) {
    const eff = Math.round((r.u / r.i) * 100);
    out.push(numQ({ rng, topic: T_WEP,
      text: `A machine is supplied with ${f(r.i)} J of energy and delivers ${f(r.u)} J of useful output energy. Its efficiency is`,
      correct: `${eff}%`,
      wrongs: [`${100 - eff}%`, `${f(eff / 2)}%`, `${f(eff * 2)}%`],
      explanation: `Efficiency = (useful output ÷ input) × 100 = (${f(r.u)} ÷ ${f(r.i)}) × 100 = ${eff}%.`,
      difficulty: "MEDIUM" }));
  }
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 5. Machines
// ═════════════════════════════════════════════════════════════════════
const P_MACH = [
  ["Machine", "a device that makes work easier by changing the magnitude or direction of a force"],
  ["Effort", "the force applied to a machine to overcome the load"],
  ["Load", "the force a machine overcomes or the weight it lifts"],
  ["Mechanical advantage", "the ratio of load to effort"],
  ["Velocity ratio", "the ratio of the distance moved by the effort to the distance moved by the load in the same time"],
  ["Efficiency", "the ratio of useful work output to total work input, usually expressed as a percentage"],
  ["Lever", "a rigid bar that turns about a fixed point called the fulcrum"],
  ["Fulcrum", "the fixed point about which a lever turns"],
  ["Pulley", "a grooved wheel that changes the direction of a force applied by a rope"],
  ["Block and tackle", "a system of pulleys mounted in one or more blocks and worked together with a rope"],
  ["Inclined plane", "a sloping surface used to raise a heavy load with a smaller effort"],
  ["Wheel and axle", "a machine consisting of a wheel fixed to an axle so that they turn together"],
];
const HQ_MACH = [
  { text: "The mechanical advantage of a machine is less than its velocity ratio because", correct: "Some of the input work is used in overcoming friction and moving parts of the machine", distractors: ["The load is always heavier than the effort", "Velocity ratio depends on the load", "Machines destroy part of the energy"], explanation: "Efficiency = MA ÷ VR. Friction and the weight of moving parts reduce the useful output, so MA is always less than VR.", difficulty: "HARD" },
  { text: "A single fixed pulley is used mainly to", correct: "Change the direction of the applied force", distractors: ["Multiply the applied force", "Increase the work done", "Reduce the velocity ratio to zero"], explanation: "A single fixed pulley has MA = VR = 1; its benefit is convenience — the effort can be applied downward while the load moves up.", difficulty: "EASY" },
  { text: "Which pair of quantities has the same unit?", correct: "Mechanical advantage and velocity ratio", distractors: ["Mechanical advantage and work", "Velocity ratio and power", "Efficiency and force"], explanation: "MA and VR are both ratios of similar quantities (forces or distances), so both are dimensionless with no unit.", difficulty: "MEDIUM" },
  { text: "The velocity ratio of a machine depends on", correct: "Only the geometry of its parts", distractors: ["The size of the load", "The friction in the machine", "The effort applied"], explanation: "VR is a ratio of distances moved by effort and load, fixed by the design of the machine; load and friction affect MA, not VR.", difficulty: "MEDIUM" },
];
const MACH_MA = [
  { L: 240, E: 60 }, { L: 500, E: 125 }, { L: 300, E: 50 },
  { L: 180, E: 90 }, { L: 420, E: 70 },
];
const MACH_EFFORT = [
  { L: 600, MA: 5 }, { L: 350, MA: 7 }, { L: 800, MA: 4 },
];
const MACH_VR = [
  { dE: 50, dL: 10 }, { dE: 2, dL: 0.4 }, { dE: 60, dL: 15 }, { dE: 90, dL: 30 },
];
const MACH_EFF = [
  { MA: 4, VR: 5 }, { MA: 3, VR: 4 }, { MA: 6, VR: 8 },
  { MA: 4, VR: 10 }, { MA: 9, VR: 10 },
];
const MACH_BT = [{ n: 4 }, { n: 5 }, { n: 6 }];
const MACH_IP = [
  { L: 10, h: 2 }, { L: 12, h: 3 }, { L: 15, h: 5 }, { L: 20, h: 4 },
];
const MACH_WORK = [
  { u: 2000, i: 2500 }, { u: 900, i: 1200 }, { u: 640, i: 800 },
];
function genMach(rng) {
  const out = [];
  for (const r of MACH_MA) {
    const MA = r.L / r.E;
    out.push(numQ({ rng, topic: T_MACH,
      text: `A machine lifts a load of ${f(r.L)} N using an effort of ${f(r.E)} N. Its mechanical advantage is`,
      correct: f(MA),
      wrongs: [f(r.E / r.L), f(r.L - r.E), f(r.L + r.E)],
      explanation: `MA = load ÷ effort = ${f(r.L)} ÷ ${f(r.E)} = ${f(MA)}.`,
      difficulty: "EASY" }));
  }
  for (const r of MACH_EFFORT) {
    const E = r.L / r.MA;
    out.push(numQ({ rng, topic: T_MACH,
      text: `A machine with a mechanical advantage of ${f(r.MA)} lifts a load of ${f(r.L)} N. The effort needed is`,
      correct: `${f(E)} N`,
      wrongs: [`${f(r.L * r.MA)} N`, `${f(r.L / (r.MA * r.MA))} N`, `${f(r.L - r.MA)} N`],
      explanation: `MA = load ÷ effort, so effort = load ÷ MA = ${f(r.L)} ÷ ${f(r.MA)} = ${f(E)} N.`,
      difficulty: "EASY" }));
  }
  for (const r of MACH_VR) {
    const VR = r.dE / r.dL;
    out.push(numQ({ rng, topic: T_MACH,
      text: `In a machine the effort moves through ${f(r.dE)} cm while the load moves ${f(r.dL)} cm in the same time. The velocity ratio is`,
      correct: f(VR),
      wrongs: [f(r1(r.dL / r.dE)), f(r.dE - r.dL), f(r.dE + r.dL)],
      explanation: `VR = distance moved by effort ÷ distance moved by load = ${f(r.dE)} ÷ ${f(r.dL)} = ${f(VR)}.`,
      difficulty: "EASY" }));
  }
  for (const r of MACH_EFF) {
    const eff = Math.round((r.MA / r.VR) * 100);
    out.push(numQ({ rng, topic: T_MACH,
      text: `A machine has a mechanical advantage of ${f(r.MA)} and a velocity ratio of ${f(r.VR)}. Its efficiency is`,
      correct: `${eff}%`,
      wrongs: [`${100 - eff}%`, `${f(Math.round((r.VR / r.MA) * 100))}%`, `${f(eff / 2)}%`],
      explanation: `Efficiency = (MA ÷ VR) × 100 = (${f(r.MA)} ÷ ${f(r.VR)}) × 100 = ${eff}%.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of MACH_BT) {
    out.push(numQ({ rng, topic: T_MACH,
      text: `A block and tackle system consists of ${r.n} pulleys. The velocity ratio of the system is`,
      correct: String(r.n),
      wrongs: [String(r.n - 1), String(r.n * 2), String(r.n + 3)],
      explanation: `For a block and tackle, VR equals the number of rope strands supporting the load, which is ${r.n} for a ${r.n}-pulley system.`,
      difficulty: "EASY" }));
  }
  for (const r of MACH_IP) {
    const VR = r.L / r.h;
    out.push(numQ({ rng, topic: T_MACH,
      text: `A barrel is rolled up a ramp ${f(r.L)} m long to a platform ${f(r.h)} m high. The velocity ratio of this inclined plane is`,
      correct: f(VR),
      wrongs: [f(r1(r.h / r.L)), f(r.L - r.h), f(r.L * r.h)],
      explanation: `VR of an inclined plane = length of slope ÷ height = ${f(r.L)} ÷ ${f(r.h)} = ${f(VR)}.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of MACH_WORK) {
    const eff = Math.round((r.u / r.i) * 100);
    out.push(numQ({ rng, topic: T_MACH,
      text: `A machine does ${f(r.u)} J of useful work when ${f(r.i)} J of work is done on it. Its efficiency is`,
      correct: `${eff}%`,
      wrongs: [`${100 - eff}%`, `${f(eff / 2)}%`, `${f(eff + 10)}%`],
      explanation: `Efficiency = (work output ÷ work input) × 100 = (${f(r.u)} ÷ ${f(r.i)}) × 100 = ${eff}%.`,
      difficulty: "MEDIUM" }));
  }
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 6. Heat Energy
// ═════════════════════════════════════════════════════════════════════
const P_HEAT = [
  ["Temperature", "the degree of hotness or coldness of a body"],
  ["Heat", "a form of energy that flows from a hotter body to a colder body"],
  ["Thermometer", "an instrument used to measure temperature"],
  ["Specific heat capacity", "the heat needed to raise the temperature of 1 kg of a substance by 1 K"],
  ["Specific latent heat of fusion", "the heat needed to change 1 kg of a solid to a liquid at its melting point without a temperature change"],
  ["Specific latent heat of vaporisation", "the heat needed to change 1 kg of a liquid to vapour at its boiling point without a temperature change"],
  ["Melting point", "the temperature at which a solid changes to liquid at a fixed temperature"],
  ["Boiling point", "the temperature at which a liquid changes to vapour throughout the liquid at a fixed temperature"],
  ["Conduction", "the transfer of heat through a material without movement of the material itself"],
  ["Convection", "the transfer of heat by the actual movement of the heated parts of a fluid"],
  ["Radiation", "the transfer of heat by electromagnetic waves without a material medium"],
  ["Thermal expansion", "the increase in the size of a substance when its temperature rises"],
];
const HQ_HEAT = [
  { text: "Water is used as a coolant in car radiators because it has", correct: "A high specific heat capacity", distractors: ["A high latent heat of fusion", "A low density", "A low boiling point"], explanation: "Water's high specific heat capacity lets it absorb a large amount of heat for a small rise in temperature.", difficulty: "MEDIUM" },
  { text: "A burn from steam at 100 °C is usually worse than a burn from boiling water at 100 °C because", correct: "Steam releases additional latent heat of vaporisation as it condenses on the skin", distractors: ["Steam is at a higher temperature", "Steam moves faster", "Water is a better conductor of heat"], explanation: "Steam at 100 °C releases its specific latent heat of vaporisation (about 2.26 × 10⁶ J/kg) when it condenses, in addition to the heat it carries.", difficulty: "MEDIUM" },
  { text: "The handles of cooking pots are made of wood or plastic because these materials are", correct: "Poor conductors of heat", distractors: ["Good conductors of heat", "Good radiators of heat", "Poor absorbers of radiation"], explanation: "Wood and plastic are insulators (poor conductors), so heat from the pot does not easily reach the hand.", difficulty: "EASY" },
  { text: "The lower fixed point on the Celsius scale is marked at", correct: "The temperature of pure melting ice at standard atmospheric pressure", distractors: ["The temperature of boiling water at standard atmospheric pressure", "The temperature of the human body", "Room temperature of 25 °C"], explanation: "The ice point (0 °C) is the lower fixed point and the steam point (100 °C) is the upper fixed point of the Celsius scale.", difficulty: "EASY" },
];
const HEAT_MC = [
  { s: "water", c: 4200, m: 2, dT: 10 },
  { s: "water", c: 4200, m: 0.5, dT: 20 },
  { s: "aluminium", c: 900, m: 1.5, dT: 40 },
  { s: "copper", c: 400, m: 0.2, dT: 50 },
  { s: "iron", c: 460, m: 0.5, dT: 30 },
  { s: "water", c: 4200, m: 0.2, dT: 50 },
];
const HEAT_DT = [
  { Q: 84000, m: 2, c: 4200 }, { Q: 27000, m: 1.5, c: 900 },
];
const HEAT_M = [
  { Q: 84000, c: 4200, dT: 20 }, { Q: 18000, c: 900, dT: 40 },
];
const HEAT_ML = [
  { s: "ice (specific latent heat of fusion = 336,000 J/kg)", l: 336000, m: 0.5 },
  { s: "ice (specific latent heat of fusion = 336,000 J/kg)", l: 336000, m: 0.25 },
  { s: "ice (specific latent heat of fusion = 336,000 J/kg)", l: 336000, m: 2 },
  { s: "steam condensing (specific latent heat of vaporisation = 2,260,000 J/kg)", l: 2260000, m: 0.5 },
  { s: "ice (specific latent heat of fusion = 336,000 J/kg)", l: 336000, m: 0.4 },
];
const HEAT_ML_M = [
  { Q: 168000, l: 336000 }, { Q: 1130000, l: 2260000 },
];
const HEAT_MIX = [
  { s: "0.5 kg of water at 80 °C is mixed with 0.5 kg of water at 20 °C", ans: 50, wrongs: ["30", "65", "40"] },
  { s: "2 kg of water at 60 °C is mixed with 1 kg of water at 30 °C", ans: 50, wrongs: ["45", "40", "55"] },
];
const HEAT_THERMO = [
  { lo: 8, hi: 48, x: 28, wrongs: ["58.3", "41.7", "70"] },
  { lo: 15, hi: 55, x: 35, wrongs: ["63.6", "36.4", "87.5"] },
];
function genHeat(rng) {
  const out = [];
  for (const r of HEAT_MC) {
    const Q = r.m * r.c * r.dT;
    out.push(numQ({ rng, topic: T_HEAT,
      text: `How much heat is needed to raise the temperature of ${f(r.m)} kg of ${r.s} (specific heat capacity ${f(r.c)} J/kg·K) by ${f(r.dT)} K?`,
      correct: `${f(Q)} J`,
      wrongs: [`${f(Q * 2)} J`, `${f(Q / 2)} J`, `${f(r.c * r.dT)} J`],
      explanation: `Q = mcΔθ = ${f(r.m)} × ${f(r.c)} × ${f(r.dT)} = ${f(Q)} J.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of HEAT_DT) {
    const dT = r.Q / (r.m * r.c);
    out.push(numQ({ rng, topic: T_HEAT,
      text: `${f(r.Q)} J of heat raises the temperature of ${f(r.m)} kg of a substance of specific heat capacity ${f(r.c)} J/kg·K. The temperature rise is`,
      correct: `${f(dT)} K`,
      wrongs: [`${f(dT * 2)} K`, `${f(dT / 2)} K`, `${f(r.Q / r.c)} K`],
      explanation: `Q = mcΔθ, so Δθ = Q ÷ (mc) = ${f(r.Q)} ÷ (${f(r.m)} × ${f(r.c)}) = ${f(dT)} K.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of HEAT_M) {
    const m = r.Q / (r.c * r.dT);
    out.push(numQ({ rng, topic: T_HEAT,
      text: `The temperature of a substance of specific heat capacity ${f(r.c)} J/kg·K rises by ${f(r.dT)} K when ${f(r.Q)} J of heat is supplied. The mass of the substance is`,
      correct: `${f(m)} kg`,
      wrongs: [`${f(m * 2)} kg`, `${f(m / 2)} kg`, `${f(r.Q / r.c)} kg`],
      explanation: `Q = mcΔθ, so m = Q ÷ (cΔθ) = ${f(r.Q)} ÷ (${f(r.c)} × ${f(r.dT)}) = ${f(m)} kg.`,
      difficulty: "HARD" }));
  }
  for (const r of HEAT_ML) {
    const Q = r.m * r.l;
    out.push(numQ({ rng, topic: T_HEAT,
      text: `How much heat is needed to change ${f(r.m)} kg of ${r.s} at the change-of-state temperature, with no change in temperature?`,
      correct: `${f(Q)} J`,
      wrongs: [`${f(Q * 2)} J`, `${f(Q / 2)} J`, `${f(Q * 3)} J`],
      explanation: `Q = ml = ${f(r.m)} × ${f(r.l)} = ${f(Q)} J.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of HEAT_ML_M) {
    const m = r.Q / r.l;
    out.push(numQ({ rng, topic: T_HEAT,
      text: `A change of state requires ${f(r.Q)} J of heat with no temperature change. If the specific latent heat is ${f(r.l)} J/kg, the mass changed is`,
      correct: `${f(m)} kg`,
      wrongs: [`${f(m * 2)} kg`, `${f(m / 2)} kg`, `${f(r1(r.l / 1000000))} kg`],
      explanation: `Q = ml, so m = Q ÷ l = ${f(r.Q)} ÷ ${f(r.l)} = ${f(m)} kg.`,
      difficulty: "HARD" }));
  }
  const HEAT_COMB = [
    { m: 0.5, l: 336000, dT: 10, c: 4200 },
    { m: 0.2, l: 336000, dT: 20, c: 4200 },
  ];
  for (const r of HEAT_COMB) {
    const Q = r.m * r.l + r.m * r.c * r.dT;
    out.push(numQ({ rng, topic: T_HEAT,
      text: `${f(r.m)} kg of ice at 0 °C is melted (specific latent heat of fusion ${f(r.l)} J/kg) and the water formed is warmed through ${f(r.dT)} K (specific heat capacity of water ${f(r.c)} J/kg·K). The total heat needed is`,
      correct: `${f(Q)} J`,
      wrongs: [`${f(r.m * r.l)} J`, `${f(r.m * r.c * r.dT)} J`, `${f(Q * 2)} J`],
      explanation: `Total Q = ml + mcΔθ = (${f(r.m)} × ${f(r.l)}) + (${f(r.m)} × ${f(r.c)} × ${f(r.dT)}) = ${f(r.m * r.l)} + ${f(r.m * r.c * r.dT)} = ${f(Q)} J.`,
      difficulty: "HARD" }));
  }
  const HEAT_CK = [
    { c: 27, k: 300, wrongs: ["273", "246", "327"], dir: "toK" },
    { c: 100, k: 373, wrongs: ["646", "300", "373"], dir: "toC" },
    { c: -23, k: 250, wrongs: ["296", "-23", "273"], dir: "toK" },
  ];
  for (const r of HEAT_CK) {
    if (r.dir === "toK") {
      out.push(numQ({ rng, topic: T_HEAT,
        text: `The temperature ${f(r.c)} °C expressed in kelvin is`,
        correct: `${f(r.k)} K`,
        wrongs: r.wrongs.map((w) => `${w} K`),
        explanation: `K = °C + 273 = ${f(r.c)} + 273 = ${f(r.k)} K.`,
        difficulty: "EASY" }));
    } else {
      out.push(numQ({ rng, topic: T_HEAT,
        text: `The temperature ${f(r.k)} K expressed in degrees Celsius is`,
        correct: `${f(r.c)} °C`,
        wrongs: r.wrongs.map((w) => `${w} °C`),
        explanation: `°C = K − 273 = ${f(r.k)} − 273 = ${f(r.c)} °C.`,
        difficulty: "EASY" }));
    }
  }
  for (const r of HEAT_MIX) {
    out.push(numQ({ rng, topic: T_HEAT,
      text: `${r.s}. Neglecting heat losses, the final temperature of the mixture is`,
      correct: `${f(r.ans)} °C`,
      wrongs: r.wrongs.map((w) => `${w} °C`),
      explanation: `Heat lost by the hot water equals heat gained by the cold water: m₁c(θ₁ − θ) = m₂c(θ − θ₂), which gives a final temperature of ${f(r.ans)} °C.`,
      difficulty: "HARD" }));
  }
  for (const r of HEAT_THERMO) {
    const T = ((r.x - r.lo) / (r.hi - r.lo)) * 100;
    out.push(numQ({ rng, topic: T_HEAT,
      text: `On an ungraduated mercury thermometer, the thread stands at ${f(r.lo)} cm in melting ice (0 °C) and ${f(r.hi)} cm in steam (100 °C). The temperature when the thread stands at ${f(r.x)} cm is`,
      correct: `${f(T)} °C`,
      wrongs: r.wrongs.map((w) => `${w} °C`),
      explanation: `θ = (x − x₀) ÷ (x₁₀₀ − x₀) × 100 = (${f(r.x)} − ${f(r.lo)}) ÷ (${f(r.hi)} − ${f(r.lo)}) × 100 = ${f(T)} °C.`,
      difficulty: "HARD" }));
  }
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 7. Gas Laws
// ═════════════════════════════════════════════════════════════════════
const P_GAS = [
  ["Boyle's law", "the pressure of a fixed mass of gas is inversely proportional to its volume provided the temperature is constant"],
  ["Charles' law", "the volume of a fixed mass of gas is directly proportional to its temperature in kelvin provided the pressure is constant"],
  ["Pressure law", "the pressure of a fixed mass of gas is directly proportional to its temperature in kelvin provided the volume is constant"],
  ["Gay-Lussac's law", "another name for the pressure law relating gas pressure to kelvin temperature at constant volume"],
  ["Absolute zero", "the temperature at which the volume and pressure of an ideal gas become zero"],
  ["Kelvin scale", "the temperature scale whose zero is absolute zero and whose unit is the kelvin"],
  ["Isotherm", "a curve showing the variation of gas pressure with volume at constant temperature"],
  ["Combined gas equation", "the relation P₁V₁/T₁ = P₂V₂/T₂ for a fixed mass of gas"],
  ["Ideal gas", "a gas that obeys the gas laws exactly at all temperatures and pressures"],
  ["Real gas", "a gas that deviates from ideal behaviour at high pressures and low temperatures"],
  ["Standard temperature and pressure", "the reference condition of 0 °C and 1 atmospheric pressure used for comparing gases"],
  ["Absolute temperature", "temperature measured on the kelvin scale"],
];
const HQ_GAS = [
  { text: "Temperatures in gas law calculations must be expressed in kelvin because", correct: "The gas laws give wrong results with negative temperatures, and zero kelvin is the true starting point of temperature", distractors: ["Kelvin degrees are larger than Celsius degrees", "Pressure is always measured in kelvin", "Kelvin is easier to measure"], explanation: "Volume and pressure are proportional to kelvin temperature, which starts at absolute zero; using Celsius would give wrong ratios.", difficulty: "MEDIUM" },
  { text: "A bicycle pump becomes warm as air is squeezed into a tyre because", correct: "Work done on the gas raises its temperature", distractors: ["Friction with the tyre warms the air", "The gas expands in the pump", "The sun heats the pump"], explanation: "Compressing the gas does work on it; by the gas laws this raises the temperature when heat cannot escape quickly.", difficulty: "MEDIUM" },
  { text: "When the volume of a fixed mass of gas is halved at constant temperature, its pressure", correct: "Doubles", distractors: ["Halves", "Stays the same", "Becomes four times as large"], explanation: "By Boyle's law PV = constant, so halving V doubles P at constant temperature.", difficulty: "EASY" },
  { text: "The pressure exerted by a gas on the walls of its container is due to", correct: "Collisions of the gas molecules with the walls", distractors: ["The weight of the gas molecules settling on the base", "Repulsion between gas molecules and the walls", "Capillary action of the container"], explanation: "Gas molecules in random motion strike the walls; the rate of collision and the momentum change per collision give the pressure.", difficulty: "MEDIUM" },
];
const GAS_BOYLE = [
  { P1: 100, V1: 6, V2: 3 }, { P1: 80, V1: 5, V2: 4 },
  { P1: 120, V1: 10, V2: 15 }, { P1: 90, V1: 4, V2: 2 },
  { P1: 75, V1: 12, V2: 9 }, { P1: 40, V1: 15, V2: 10 },
];
const GAS_BOYLE_V = [
  { P1: 150, V1: 2, P2: 300 }, { P1: 60, V1: 8, P2: 48 }, { P1: 200, V1: 5, P2: 250 },
];
const GAS_CHARLES = [
  { V1: 300, T1: 300, T2: 400 }, { V1: 500, T1: 250, T2: 300 },
  { V1: 200, T1: 400, T2: 200 }, { V1: 400, T1: 240, T2: 300 },
];
const GAS_CHARLES_T = [
  { V1: 600, V2: 900, T1: 300 }, { V1: 150, V2: 225, T1: 280 },
];
const GAS_PLAW = [
  { P1: 100, T1: 300, T2: 450 }, { P1: 80, T1: 240, T2: 360 },
  { P1: 60, T1: 200, T2: 300 },
];
const GAS_PLAW_T = [{ P1: 150, P2: 200, T1: 270 }];
const GAS_COMB = [
  { P1: 100, V1: 3, T1: 300, V2: 2, T2: 200 },
  { P1: 90, V1: 4, T1: 300, V2: 3, T2: 400 },
  { P1: 120, V1: 5, T1: 250, V2: 6, T2: 300 },
  { P1: 80, V1: 6, T1: 270, V2: 4, T2: 270 },
];
function genGas(rng) {
  const out = [];
  for (const r of GAS_BOYLE) {
    const P2 = (r.P1 * r.V1) / r.V2;
    out.push(numQ({ rng, topic: T_GAS,
      text: `A fixed mass of gas at a pressure of ${f(r.P1)} kPa occupies a volume of ${f(r.V1)} m³. If the volume is changed to ${f(r.V2)} m³ at constant temperature, the new pressure is`,
      correct: `${f(P2)} kPa`,
      wrongs: [`${f(r1(r.P1 * r.V2 / r.V1))} kPa`, `${f(r.P1)} kPa`, `${f(r1((r.P1 * (r.V1 + r.V2)) / r.V2))} kPa`],
      explanation: `Boyle's law: P₁V₁ = P₂V₂, so P₂ = (${f(r.P1)} × ${f(r.V1)}) ÷ ${f(r.V2)} = ${f(P2)} kPa.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of GAS_BOYLE_V) {
    const V2 = (r.P1 * r.V1) / r.P2;
    out.push(numQ({ rng, topic: T_GAS,
      text: `A gas of volume ${f(r.V1)} m³ at ${f(r.P1)} kPa is compressed until its pressure becomes ${f(r.P2)} kPa at constant temperature. Its new volume is`,
      correct: `${f(V2)} m³`,
      wrongs: [`${f(r1(r.V1 * r.P2 / r.P1))} m³`, `${f(r.V1)} m³`, `${f(r1(r.V1 * r.P1 / (r.P2 * 2)))} m³`],
      explanation: `Boyle's law: P₁V₁ = P₂V₂, so V₂ = (${f(r.P1)} × ${f(r.V1)}) ÷ ${f(r.P2)} = ${f(V2)} m³.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of GAS_CHARLES) {
    const V2 = (r.V1 * r.T2) / r.T1;
    out.push(numQ({ rng, topic: T_GAS,
      text: `A fixed mass of gas of volume ${f(r.V1)} cm³ at ${f(r.T1)} K is heated to ${f(r.T2)} K at constant pressure. Its new volume is`,
      correct: `${f(V2)} cm³`,
      wrongs: [`${f(r1(r.V1 * r.T1 / r.T2))} cm³`, `${f(r.V1)} cm³`, `${f(V2 * 2)} cm³`],
      explanation: `Charles' law: V₁/T₁ = V₂/T₂, so V₂ = (${f(r.V1)} × ${f(r.T2)}) ÷ ${f(r.T1)} = ${f(V2)} cm³.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of GAS_CHARLES_T) {
    const T2 = (r.T1 * r.V2) / r.V1;
    out.push(numQ({ rng, topic: T_GAS,
      text: `A gas of volume ${f(r.V1)} cm³ at ${f(r.T1)} K expands to ${f(r.V2)} cm³ at constant pressure. Its new temperature is`,
      correct: `${f(T2)} K`,
      wrongs: [`${f(r1(r.T1 * r.V1 / r.V2))} K`, `${f(r.T1)} K`, `${f(T2 / 2)} K`],
      explanation: `Charles' law: V₁/T₁ = V₂/T₂, so T₂ = (${f(r.T1)} × ${f(r.V2)}) ÷ ${f(r.V1)} = ${f(T2)} K.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of GAS_PLAW) {
    const P2 = (r.P1 * r.T2) / r.T1;
    out.push(numQ({ rng, topic: T_GAS,
      text: `The pressure of a fixed volume of gas is ${f(r.P1)} kPa at ${f(r.T1)} K. When it is heated to ${f(r.T2)} K at constant volume, the pressure becomes`,
      correct: `${f(P2)} kPa`,
      wrongs: [`${f(r1(r.P1 * r.T1 / r.T2))} kPa`, `${f(r.P1)} kPa`, `${f(P2 / 2)} kPa`],
      explanation: `Pressure law: P₁/T₁ = P₂/T₂, so P₂ = (${f(r.P1)} × ${f(r.T2)}) ÷ ${f(r.T1)} = ${f(P2)} kPa.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of GAS_PLAW_T) {
    const T2 = (r.T1 * r.P2) / r.P1;
    out.push(numQ({ rng, topic: T_GAS,
      text: `A gas at constant volume has a pressure of ${f(r.P1)} kPa at ${f(r.T1)} K. The temperature at which its pressure becomes ${f(r.P2)} kPa is`,
      correct: `${f(T2)} K`,
      wrongs: [`${f(r1(r.T1 * r.P1 / r.P2))} K`, `${f(r.T1)} K`, `${f(T2 / 2)} K`],
      explanation: `Pressure law: P₁/T₁ = P₂/T₂, so T₂ = (${f(r.T1)} × ${f(r.P2)}) ÷ ${f(r.P1)} = ${f(T2)} K.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of GAS_COMB) {
    const P2 = (r.P1 * r.V1 * r.T2) / (r.T1 * r.V2);
    out.push(numQ({ rng, topic: T_GAS,
      text: `A gas occupies ${f(r.V1)} m³ at a pressure of ${f(r.P1)} kPa and temperature ${f(r.T1)} K. If its volume changes to ${f(r.V2)} m³ and its temperature to ${f(r.T2)} K, the new pressure is`,
      correct: `${f(P2)} kPa`,
      wrongs: [`${f(r1(r.P1 * r.V1 / r.V2))} kPa`, `${f(r1(r.P1 * r.T2 / r.T1))} kPa`, `${f(r1(r.P1 * r.V2 * r.T1 / (r.V1 * r.T2)))} kPa`],
      explanation: `Combined gas equation: P₁V₁/T₁ = P₂V₂/T₂, so P₂ = (${f(r.P1)} × ${f(r.V1)} × ${f(r.T2)}) ÷ (${f(r.T1)} × ${f(r.V2)}) = ${f(P2)} kPa.`,
      difficulty: "HARD" }));
  }
  out.push(numQ({ rng, topic: T_GAS,
    text: `A gas occupies 300 cm³ at 27 °C (300 K). At constant pressure its volume at 127 °C (400 K) is`,
    correct: "400 cm³",
    wrongs: ["127 cm³", "267 cm³", "600 cm³"],
    explanation: "Charles' law: V₂ = V₁T₂/T₁ = (300 × 400) ÷ 300 = 400 cm³ (temperatures must first be converted to kelvin).",
    difficulty: "HARD" }));
  out.push(numQ({ rng, topic: T_GAS,
    text: `A gas occupies 600 cm³ at 27 °C (300 K). At constant pressure it is cooled to −73 °C (200 K). Its new volume is`,
    correct: "400 cm³",
    wrongs: ["200 cm³", "533 cm³", "1200 cm³"],
    explanation: "Charles' law: V₂ = V₁T₂/T₁ = (600 × 200) ÷ 300 = 400 cm³.",
    difficulty: "HARD" }));
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 8. Waves
// ═════════════════════════════════════════════════════════════════════
const P_WAVE = [
  ["Wave", "a disturbance that transfers energy from one point to another without transferring matter"],
  ["Transverse wave", "a wave in which the vibrations are perpendicular to the direction of travel"],
  ["Longitudinal wave", "a wave in which the vibrations are parallel to the direction of travel"],
  ["Amplitude", "the maximum displacement of a particle from its rest position"],
  ["Wavelength", "the distance between two successive particles vibrating in phase"],
  ["Frequency", "the number of complete oscillations made in one second"],
  ["Period", "the time taken for one complete oscillation"],
  ["Crest", "the highest point of a transverse wave"],
  ["Trough", "the lowest point of a transverse wave"],
  ["Wavefront", "a line or surface joining points of a wave that vibrate in phase"],
  ["Progressive wave", "a wave that transfers energy away from the source"],
  ["Stationary wave", "a wave formed by two identical waves travelling in opposite directions, showing nodes and antinodes"],
];
const HQ_WAVE = [
  { text: "Which of the following is a transverse wave?", correct: "Light wave", distractors: ["Sound wave", "Wave in a stretched spring along its length", "P-wave in an earthquake"], explanation: "Light and all other electromagnetic waves are transverse; sound and spring waves along the spring are longitudinal.", difficulty: "EASY" },
  { text: "A wave transfers", correct: "Energy but not matter", distractors: ["Both energy and matter", "Matter but not energy", "Neither energy nor matter"], explanation: "The particles of the medium only oscillate about fixed positions; the disturbance (energy) travels onward.", difficulty: "EASY" },
  { text: "Two points on a wave one wavelength apart vibrate", correct: "In phase, with the same displacement and motion", distractors: ["Exactly out of phase", "With a phase difference of 90°", "With different frequencies"], explanation: "Particles separated by one wavelength are at the same stage of oscillation, i.e. in phase.", difficulty: "MEDIUM" },
  { text: "The distance between two adjacent nodes of a stationary wave equals", correct: "Half the wavelength", distractors: ["One wavelength", "Twice the wavelength", "One quarter of the wavelength"], explanation: "Nodes occur every half wavelength along a stationary wave; antinodes lie midway between nodes.", difficulty: "HARD" },
];
const WAVE_VFL = [
  { f: 50, w: 6 }, { f: 5, w: 2 }, { f: 500, w: 0.6 },
  { f: 440, w: 0.75 }, { f: 2, w: 1.5 }, { f: 25, w: 12 }, { f: 10, w: 3.4 },
];
const WAVE_F = [
  { v: 340, w: 1.7 }, { v: 330, w: 0.66 }, { v: 300, w: 1.2 }, { v: 360, w: 9 },
];
const WAVE_L = [
  { v: 340, f: 170 }, { v: 330, f: 660 }, { v: 480, f: 120 }, { v: 200, f: 80 },
];
const WAVE_T = [
  { f: 50 }, { f: 5 }, { f: 1000 },
];
const WAVE_FT = [
  { t: 0.005 }, { t: 0.04 },
];
const WAVE_N = [
  { n: 250, t: 5 }, { n: 45, t: 9 }, { n: 120, t: 0.5 },
];
const WAVE_NODE = [
  { d: 0.4, v: 340 }, { d: 0.25, v: 300 },
];
function genWave(rng) {
  const out = [];
  for (const r of WAVE_VFL) {
    const v = r.f * r.w;
    out.push(numQ({ rng, topic: T_WAVE,
      text: `A wave of frequency ${f(r.f)} Hz has a wavelength of ${f(r.w)} m. The speed of the wave is`,
      correct: `${f(v)} m/s`,
      wrongs: [`${f(r1(r.f / r.w))} m/s`, `${f(r1(r.w / r.f))} m/s`, `${f(v * 2)} m/s`],
      explanation: `v = fλ = ${f(r.f)} × ${f(r.w)} = ${f(v)} m/s.`,
      difficulty: "EASY" }));
  }
  for (const r of WAVE_F) {
    const fr = r.v / r.w;
    out.push(numQ({ rng, topic: T_WAVE,
      text: `A wave travelling at ${f(r.v)} m/s has a wavelength of ${f(r.w)} m. Its frequency is`,
      correct: `${f(fr)} Hz`,
      wrongs: [`${f(r.v * r.w)} Hz`, `${f(r1(r.w / r.v))} Hz`, `${f(fr / 2)} Hz`],
      explanation: `v = fλ, so f = v ÷ λ = ${f(r.v)} ÷ ${f(r.w)} = ${f(fr)} Hz.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of WAVE_L) {
    const w = r.v / r.f;
    out.push(numQ({ rng, topic: T_WAVE,
      text: `A wave of frequency ${f(r.f)} Hz travels at ${f(r.v)} m/s. Its wavelength is`,
      correct: `${f(w)} m`,
      wrongs: [`${f(r.v * r.f)} m`, `${f(r1(r.f / r.v))} m`, `${f(w / 2)} m`],
      explanation: `v = fλ, so λ = v ÷ f = ${f(r.v)} ÷ ${f(r.f)} = ${f(w)} m.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of WAVE_T) {
    const T = 1 / r.f;
    out.push(numQ({ rng, topic: T_WAVE,
      text: `A body oscillates with a frequency of ${f(r.f)} Hz. Its period is`,
      correct: `${f(T)} s`,
      wrongs: [`${f(r.f)} s`, `${f(r1(1 / (2 * r.f)))} s`, `${f(r1(1 / (r.f * r.f)))} s`],
      explanation: `T = 1 ÷ f = 1 ÷ ${f(r.f)} = ${f(T)} s.`,
      difficulty: "EASY" }));
  }
  for (const r of WAVE_FT) {
    const fr = 1 / r.t;
    out.push(numQ({ rng, topic: T_WAVE,
      text: `The period of an oscillation is ${f(r.t)} s. Its frequency is`,
      correct: `${f(fr)} Hz`,
      wrongs: [`${f(r.t)} Hz`, `${f(fr * 2)} Hz`, `${f(r1(1 / (r.t * r.t)))} Hz`],
      explanation: `f = 1 ÷ T = 1 ÷ ${f(r.t)} = ${f(fr)} Hz.`,
      difficulty: "EASY" }));
  }
  for (const r of WAVE_N) {
    const fr = r.n / r.t;
    out.push(numQ({ rng, topic: T_WAVE,
      text: `${f(r.n)} complete waves pass a fixed point in ${f(r.t)} s. The frequency of the wave is`,
      correct: `${f(fr)} Hz`,
      wrongs: [`${f(r1(r.t / r.n))} Hz`, `${f(r.n * r.t)} Hz`, `${f(fr * 2)} Hz`],
      explanation: `Frequency = number of waves ÷ time = ${f(r.n)} ÷ ${f(r.t)} = ${f(fr)} Hz.`,
      difficulty: "EASY" }));
  }
  for (const r of WAVE_NODE) {
    const w = 2 * r.d;
    const fr = r.v / w;
    out.push(numQ({ rng, topic: T_WAVE,
      text: `The distance between two adjacent nodes of a stationary wave is ${f(r.d)} m and the wave speed is ${f(r.v)} m/s. The frequency of the wave is`,
      correct: `${f(fr)} Hz`,
      wrongs: [`${f(r1(r.v / r.d))} Hz`, `${f(r1(r.v / (4 * r.d)))} Hz`, `${f(fr * 2)} Hz`],
      explanation: `Node spacing = λ/2, so λ = 2 × ${f(r.d)} = ${f(w)} m; f = v ÷ λ = ${f(r.v)} ÷ ${f(w)} = ${f(fr)} Hz.`,
      difficulty: "HARD" }));
  }
  out.push(numQ({ rng, topic: T_WAVE,
    text: `A radio wave travels at 3 × 10⁸ m/s with a frequency of 1.5 × 10⁸ Hz. Its wavelength is`,
    correct: "2 m",
    wrongs: ["0.5 m", "4.5 × 10¹⁶ m", "1.5 m"],
    explanation: "λ = v ÷ f = (3 × 10⁸) ÷ (1.5 × 10⁸) = 2 m.",
    difficulty: "MEDIUM" }));
  out.push(numQ({ rng, topic: T_WAVE,
    text: `Green light has a frequency of about 5 × 10¹⁴ Hz and travels at 3 × 10⁸ m/s. Its wavelength is`,
    correct: `${sci(6e-7)} m`,
    wrongs: [`${sci(6e-21)} m`, `${sci(1.67e-7)} m`, `${sci(1.5e23)} m`],
    explanation: "λ = v ÷ f = (3 × 10⁸) ÷ (5 × 10¹⁴) = 6 × 10⁻⁷ m.",
    difficulty: "HARD" }));
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 9. Sound
// ═════════════════════════════════════════════════════════════════════
const P_SOUND = [
  ["Sound", "a longitudinal mechanical wave produced by vibrating bodies"],
  ["Vibration", "a complete to-and-fro movement of a body about a fixed point"],
  ["Pitch", "the property of a note that depends on its frequency"],
  ["Loudness", "the property of a note that depends on the amplitude of the vibration producing it"],
  ["Quality of a note", "the property that distinguishes two notes of the same pitch and loudness from different instruments"],
  ["Echo", "the sound heard after it has been reflected from a distant surface"],
  ["Reverberation", "the persistence of sound in an enclosure after the source has stopped"],
  ["Resonance", "the large-amplitude vibration of a body when driven at its natural frequency"],
  ["Compression", "a region of a longitudinal wave where the particles are closest together"],
  ["Rarefaction", "a region of a longitudinal wave where the particles are farthest apart"],
  ["Natural frequency", "the frequency at which a body vibrates freely when disturbed and left alone"],
  ["Forced vibration", "the vibration of a body caused by a nearby vibrating body"],
];
const HQ_SOUND = [
  { text: "An electric bell ringing inside a sealed jar cannot be heard when the air is pumped out because", correct: "Sound needs a material medium to travel through, and a vacuum has none", distractors: ["The bell stops vibrating in a vacuum", "Light cannot pass through the jar", "The bell's frequency becomes zero"], explanation: "Sound is a mechanical wave that travels by vibrating the particles of a medium; without air (in a vacuum) it cannot propagate.", difficulty: "EASY" },
  { text: "Sound travels faster in", correct: "Steel than in water, and in water than in air", distractors: ["Air than in water, and in water than in steel", "Water than in steel, and in steel than in air", "A vacuum than in any material"], explanation: "Sound speed increases with the stiffness of the medium: about 340 m/s in air, 1500 m/s in water and about 5000 m/s in steel.", difficulty: "MEDIUM" },
  { text: "Soldiers are told to break step when marching over a bridge to avoid", correct: "Resonance of the bridge structure", distractors: ["Reverberation of the drum beats", "Echoes under the bridge", "Beats between their footsteps"], explanation: "Rhythmic marching can match the bridge's natural frequency, causing resonance and dangerously large amplitude vibrations.", difficulty: "MEDIUM" },
  { text: "The frequency of vibration of a stretched string is decreased by", correct: "Increasing its length or making it looser (smaller tension)", distractors: ["Increasing the tension", "Decreasing its length", "Using a thinner string"], explanation: "A longer string or a lower tension vibrates more slowly, lowering the frequency and the pitch.", difficulty: "MEDIUM" },
];
const SOUND_ECHO = [
  { v: 340, t: 2 }, { v: 340, t: 1 }, { v: 330, t: 4 },
  { v: 350, t: 0.4 },
];
const SOUND_ECHO_T = [
  { d: 510, v: 340 }, { d: 85, v: 340 },
];
const SOUND_SONAR = [
  { t: 3, v: 1500 }, { t: 2, v: 1480 }, { t: 0.8, v: 1500 },
];
const SOUND_V = [
  { d: 680, t: 2 }, { d: 510, t: 1.5 }, { d: 1980, t: 6 },
];
const SOUND_CLOSED = [
  { v: 340, L: 0.25 }, { v: 340, L: 0.5 }, { v: 330, L: 0.33 }, { v: 330, L: 0.55 },
];
const SOUND_OPEN = [
  { v: 340, L: 0.5 }, { v: 340, L: 1 }, { v: 330, L: 0.55 },
];
const SOUND_STRING = [
  { v: 300, L: 0.5 }, { v: 320, L: 0.8 }, { v: 240, L: 1.2 },
];
function genSound(rng) {
  const out = [];
  for (const r of SOUND_ECHO) {
    const d = (r.v * r.t) / 2;
    out.push(numQ({ rng, topic: T_SOUND,
      text: `A boy claps and hears the echo from a cliff after ${f(r.t)} s (speed of sound = ${f(r.v)} m/s). The distance of the cliff from him is`,
      correct: `${f(d)} m`,
      wrongs: [`${f(r.v * r.t)} m`, `${f(r1((r.v * r.t) / 4))} m`, `${f(r.v * r.t * 2)} m`],
      explanation: `The sound travels to the cliff and back: 2d = vt, so d = (${f(r.v)} × ${f(r.t)}) ÷ 2 = ${f(d)} m.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of SOUND_ECHO_T) {
    const t = (2 * r.d) / r.v;
    out.push(numQ({ rng, topic: T_SOUND,
      text: `A man stands ${f(r.d)} m from a wall (speed of sound = ${f(r.v)} m/s). The time between his shout and hearing the echo is`,
      correct: `${f(t)} s`,
      wrongs: [`${f(r1(r.d / r.v))} s`, `${f(r1(r.d / (2 * r.v)))} s`, `${f(r1(r.v / r.d))} s`],
      explanation: `2d = vt, so t = 2d ÷ v = (2 × ${f(r.d)}) ÷ ${f(r.v)} = ${f(t)} s.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of SOUND_SONAR) {
    const d = (r.v * r.t) / 2;
    out.push(numQ({ rng, topic: T_SOUND,
      text: `A ship's sonar sends an ultrasonic pulse to the sea bed and receives the echo after ${f(r.t)} s (speed of sound in sea water = ${f(r.v)} m/s). The depth of the sea is`,
      correct: `${f(d)} m`,
      wrongs: [`${f(r.v * r.t)} m`, `${f(r1((r.v * r.t) / 4))} m`, `${f(r.v * r.t * 2)} m`],
      explanation: `The pulse travels down and back: 2d = vt, so d = (${f(r.v)} × ${f(r.t)}) ÷ 2 = ${f(d)} m.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of SOUND_V) {
    const v = r.d / r.t;
    out.push(numQ({ rng, topic: T_SOUND,
      text: `A sound travels ${f(r.d)} m in ${f(r.t)} s. The speed of sound is`,
      correct: `${f(v)} m/s`,
      wrongs: [`${f(r.d * r.t)} m/s`, `${f(r1(r.t / r.d))} m/s`, `${f(v / 2)} m/s`],
      explanation: `Speed = distance ÷ time = ${f(r.d)} ÷ ${f(r.t)} = ${f(v)} m/s.`,
      difficulty: "EASY" }));
  }
  for (const r of SOUND_CLOSED) {
    const fr = r.v / (4 * r.L);
    out.push(numQ({ rng, topic: T_SOUND,
      text: `The fundamental frequency of a closed pipe of length ${f(r.L)} m (speed of sound = ${f(r.v)} m/s) is`,
      correct: `${f(fr)} Hz`,
      wrongs: [`${f(r1(r.v / (2 * r.L)))} Hz`, `${f(r1(r.v / r.L))} Hz`, `${f(r1(r.v * r.L))} Hz`],
      explanation: `For a closed pipe f = v ÷ 4L = ${f(r.v)} ÷ (4 × ${f(r.L)}) = ${f(fr)} Hz.`,
      difficulty: "HARD" }));
  }
  for (const r of SOUND_OPEN) {
    const fr = r.v / (2 * r.L);
    out.push(numQ({ rng, topic: T_SOUND,
      text: `The fundamental frequency of an open pipe of length ${f(r.L)} m (speed of sound = ${f(r.v)} m/s) is`,
      correct: `${f(fr)} Hz`,
      wrongs: [`${f(r1(r.v / (4 * r.L)))} Hz`, `${f(r1(r.v / r.L))} Hz`, `${f(r1((2 * r.v) / r.L))} Hz`],
      explanation: `For an open pipe f = v ÷ 2L = ${f(r.v)} ÷ (2 × ${f(r.L)}) = ${f(fr)} Hz.`,
      difficulty: "HARD" }));
  }
  for (const r of SOUND_STRING) {
    const fr = r.v / (2 * r.L);
    out.push(numQ({ rng, topic: T_SOUND,
      text: `Waves travel along a stretched string of length ${f(r.L)} m at ${f(r.v)} m/s. Its fundamental frequency is`,
      correct: `${f(fr)} Hz`,
      wrongs: [`${f(r1(r.v / r.L))} Hz`, `${f(r1(r.v / (4 * r.L)))} Hz`, `${f(r1((2 * r.v) / r.L))} Hz`],
      explanation: `For a string fixed at both ends f = v ÷ 2L = ${f(r.v)} ÷ (2 × ${f(r.L)}) = ${f(fr)} Hz.`,
      difficulty: "HARD" }));
  }
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 10. Light: Reflection at Plane and Curved Mirrors
// ═════════════════════════════════════════════════════════════════════
const P_MIRROR = [
  ["Reflection of light", "the bouncing back of light rays from a surface"],
  ["Normal", "the perpendicular line drawn to a reflecting surface at the point of incidence"],
  ["Angle of incidence", "the angle between the incident ray and the normal"],
  ["Angle of reflection", "the angle between the reflected ray and the normal"],
  ["Plane mirror", "a flat mirror that forms a virtual image of the same size as the object"],
  ["Virtual image", "an image that cannot be formed on a screen"],
  ["Real image", "an image that can be formed on a screen"],
  ["Lateral inversion", "the left-and-right reversal of an image formed by a plane mirror"],
  ["Concave mirror", "a converging mirror whose reflecting surface curves inward"],
  ["Convex mirror", "a diverging mirror whose reflecting surface curves outward"],
  ["Principal focus of a concave mirror", "the point on the principal axis where rays parallel to the axis converge after reflection"],
  ["Centre of curvature", "the centre of the sphere of which the mirror is a part"],
  ["Radius of curvature", "the distance from the mirror surface to its centre of curvature"],
  ["Magnification", "the ratio of image size (or image distance) to object size (or object distance)"],
];
const HQ_MIRROR = [
  { text: "The first law of reflection states that", correct: "The incident ray, the reflected ray and the normal all lie in the same plane", distractors: ["The angle of incidence is half the angle of reflection", "Light travels in straight lines", "The image is laterally inverted"], explanation: "Law 1: incident ray, reflected ray and normal at the point of incidence lie in the same plane. Law 2: angle of incidence = angle of reflection.", difficulty: "EASY" },
  { text: "The image formed by a plane mirror is", correct: "Virtual, erect, laterally inverted and the same size as the object", distractors: ["Real, inverted and magnified", "Real, erect and diminished", "Virtual, inverted and magnified"], explanation: "A plane mirror always produces a virtual, erect, same-size, laterally inverted image as far behind the mirror as the object is in front.", difficulty: "EASY" },
  { text: "A convex mirror is preferred as a driving mirror because it", correct: "Gives a wide field of view with an erect, diminished image", distractors: ["Forms real, magnified images of oncoming cars", "Reflects more light than a concave mirror", "Reverses the direction of oncoming vehicles"], explanation: "A convex mirror diverges rays, producing erect, diminished virtual images, so many vehicles fit into the mirror's wide field of view.", difficulty: "MEDIUM" },
  { text: "When an object is placed beyond the centre of curvature of a concave mirror, the image formed is", correct: "Real, inverted and diminished, between the principal focus and the centre of curvature", distractors: ["Virtual, erect and magnified", "Real, inverted and the same size", "Virtual, erect and at the principal focus"], explanation: "For an object beyond C, the rays converge to form a real, inverted, diminished image between F and C (as in the case of objects very far away).", difficulty: "MEDIUM" },
];
const MIRROR_R = [{ R: 40 }, { R: 60 }, { R: 24 }];
const MIRROR_F = [
  { f: 10, u: 15 }, { f: 10, u: 30 }, { f: 20, u: 30 }, { f: 20, u: 60 },
  { f: 15, u: 30 }, { f: 12, u: 36 }, { f: 8, u: 24 }, { f: 25, u: 50 },
];
const MIRROR_U = [{ f: 10, v: 30 }, { f: 15, v: 30 }];
const MIRROR_M = [
  { u: 15, v: 30 }, { u: 30, v: 15 }, { u: 20, v: 60 }, { u: 40, v: 20 },
];
const MIRROR_SIZE = [
  { o: 5, m: 2 }, { o: 6, m: 0.5 },
];
function genMirror(rng) {
  const out = [];
  for (const r of MIRROR_R) {
    out.push(numQ({ rng, topic: T_MIRROR,
      text: `The radius of curvature of a spherical mirror is ${f(r.R)} cm. Its focal length is`,
      correct: `${f(r.R / 2)} cm`,
      wrongs: [`${f(r.R)} cm`, `${f(r.R * 2)} cm`, `${f(r.R / 4)} cm`],
      explanation: `f = R ÷ 2 = ${f(r.R)} ÷ 2 = ${f(r.R / 2)} cm.`,
      difficulty: "EASY" }));
  }
  for (const r of MIRROR_F) {
    const v = (r.u * r.f) / (r.u - r.f);
    out.push(numQ({ rng, topic: T_MIRROR,
      text: `An object is placed ${f(r.u)} cm from a concave mirror of focal length ${f(r.f)} cm. The distance of the real image from the mirror is`,
      correct: `${f(v)} cm`,
      wrongs: [`${f(r1((r.u * r.f) / (r.u + r.f)))} cm`, `${f(r.u - r.f)} cm`, `${f(r.u + r.f)} cm`],
      explanation: `Mirror formula: 1/f = 1/u + 1/v, so 1/v = 1/${f(r.f)} − 1/${f(r.u)} = 1/${f(v)} and v = ${f(v)} cm.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of MIRROR_U) {
    const u = (r.v * r.f) / (r.v - r.f);
    out.push(numQ({ rng, topic: T_MIRROR,
      text: `A concave mirror of focal length ${f(r.f)} cm forms a real image ${f(r.v)} cm from the mirror. The object distance is`,
      correct: `${f(u)} cm`,
      wrongs: [`${f(r1((r.v * r.f) / (r.v + r.f)))} cm`, `${f(r.v - r.f)} cm`, `${f(r.v + r.f)} cm`],
      explanation: `1/f = 1/u + 1/v, so 1/u = 1/${f(r.f)} − 1/${f(r.v)} = 1/${f(u)} and u = ${f(u)} cm.`,
      difficulty: "HARD" }));
  }
  for (const r of MIRROR_M) {
    const m = r.v / r.u;
    out.push(numQ({ rng, topic: T_MIRROR,
      text: `An object is ${f(r.u)} cm from a mirror and its real image is ${f(r.v)} cm from the mirror. The magnification of the image is`,
      correct: f(m),
      wrongs: [f(r1(r.u / r.v)), f(r.v - r.u), f(r.v + r.u)],
      explanation: `Magnification m = image distance ÷ object distance = ${f(r.v)} ÷ ${f(r.u)} = ${f(m)}.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of MIRROR_SIZE) {
    const I = r.o * r.m;
    out.push(numQ({ rng, topic: T_MIRROR,
      text: `An object ${f(r.o)} cm tall is placed before a mirror that forms an image with magnification ${f(r.m)}. The height of the image is`,
      correct: `${f(I)} cm`,
      wrongs: [`${f(r1(r.o / r.m))} cm`, `${f(I * 2)} cm`, `${f(r.o + r.m)} cm`],
      explanation: `Magnification m = image height ÷ object height, so image height = ${f(r.o)} × ${f(r.m)} = ${f(I)} cm.`,
      difficulty: "EASY" }));
  }
  out.push(numQ({ rng, topic: T_MIRROR,
    text: `An object stands 20 cm in front of a convex mirror of focal length 20 cm. The image formed is at`,
    correct: "10 cm behind the mirror (virtual)",
    wrongs: ["10 cm in front of the mirror (real)", "40 cm behind the mirror", "5 cm behind the mirror"],
    explanation: "With the real-is-positive convention f = −20 cm for a convex mirror: 1/v = 1/f − 1/u = −1/20 − 1/20 = −1/10, so v = −10 cm, i.e. 10 cm behind the mirror.",
    difficulty: "HARD" }));
  out.push(numQ({ rng, topic: T_MIRROR,
    text: `A girl stands 0.6 m from a plane mirror. The distance between the girl and her image is`,
    correct: "1.2 m",
    wrongs: ["0.6 m", "0.3 m", "2.4 m"],
    explanation: "The image is as far behind the mirror as the object is in front, so the girl-to-image distance = 0.6 + 0.6 = 1.2 m.",
    difficulty: "EASY" }));
  out.push(numQ({ rng, topic: T_MIRROR,
    text: `A boy walks toward a plane mirror at 0.5 m/s. His image approaches him at`,
    correct: "1.0 m/s",
    wrongs: ["0.5 m/s", "0.25 m/s", "2.0 m/s"],
    explanation: "The image moves toward the mirror at the same speed as the boy, so the gap closes at twice the boy's speed: 2 × 0.5 = 1.0 m/s.",
    difficulty: "MEDIUM" }));
  out.push(numQ({ rng, topic: T_MIRROR,
    text: `Two plane mirrors are inclined at 60° to each other. The number of images of an object placed between them is`,
    correct: "5",
    wrongs: ["6", "4", "3"],
    explanation: "Number of images = (360 ÷ angle) − 1 = (360 ÷ 60) − 1 = 5.",
    difficulty: "HARD" }));
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 11. Light: Refraction and Lenses
// ═════════════════════════════════════════════════════════════════════
const P_LENS = [
  ["Refraction of light", "the change in direction of light when it passes from one medium to another"],
  ["Refractive index", "the ratio of the sine of the angle of incidence to the sine of the angle of refraction"],
  ["Second law of refraction", "the incident ray, the refracted ray and the normal lie in the same plane, and sin i ÷ sin r is constant for the two media"],
  ["Critical angle", "the angle of incidence in the denser medium for which the angle of refraction is 90°"],
  ["Total internal reflection", "the complete reflection of light at a boundary when the angle of incidence in the denser medium exceeds the critical angle"],
  ["Convex lens", "a converging lens that is thicker at the centre than at the edges"],
  ["Concave lens", "a diverging lens that is thinner at the centre than at the edges"],
  ["Principal focus of a lens", "the point on the principal axis where rays parallel to the axis converge (or appear to diverge) after passing through the lens"],
  ["Apparent depth", "the depth of a liquid as seen from above, equal to the real depth divided by the refractive index"],
  ["Power of a lens", "the reciprocal of the focal length of a lens"],
  ["Dioptre", "the SI unit of lens power, equal to the power of a lens of focal length one metre"],
  ["Optical centre", "the point in a lens through which rays pass without deviation"],
];
const HQ_LENS = [
  { text: "A stick partly immersed in water appears bent because", correct: "Light from the underwater part refracts away from the normal on leaving the water", distractors: ["The stick bends at the water surface", "Water reflects the stick's image", "Light travels faster in water than in air"], explanation: "Rays from the underwater part bend (refract) at the water–air surface, so the eye sees that part apparently shifted upward.", difficulty: "MEDIUM" },
  { text: "Total internal reflection occurs only when", correct: "Light travels from a denser to a less dense medium at an angle of incidence greater than the critical angle", distractors: ["Light travels from a less dense to a denser medium at any angle", "Light is incident along the normal", "The two media have equal refractive indices"], explanation: "TIR needs travel from denser to less dense medium (e.g. glass to air) with the angle of incidence exceeding the critical angle.", difficulty: "MEDIUM" },
  { text: "An object placed at twice the focal length of a converging lens forms an image that is", correct: "Real, inverted and the same size as the object, at 2f on the other side", distractors: ["Virtual, erect and magnified", "Real, inverted and magnified, beyond 2f", "Real, erect and diminished"], explanation: "At u = 2f, v = 2f and magnification = 1: the image is real, inverted and the same size as the object.", difficulty: "MEDIUM" },
  { text: "Optical fibres carry telephone signals by", correct: "Repeated total internal reflection of light along the fibre", distractors: ["Diffraction of light through the fibre walls", "Refraction out of the fibre into the air", "Dispersion of light into colours"], explanation: "Light entering the fibre strikes the walls beyond the critical angle, so it is totally internally reflected along the fibre with little loss.", difficulty: "MEDIUM" },
];
const LENS_SIN = [
  { text: "sin i = 0.8", sinI: 0.8, sinR: 0.5, wrongs: ["0.63", "1.3", "0.4"] },
  { text: "sin i = 0.6", sinI: 0.6, sinR: 0.4, wrongs: ["0.67", "1", "0.24"] },
  { text: "sin i = 0.5", sinI: 0.5, sinR: 0.25, wrongs: ["0.5", "0.75", "0.125"] },
];
const LENS_ANGLE = [
  { i: 60, r: 30, wrongs: ["0.58", "2", "1.15"] },
];
const LENS_DEPTH = [
  { real: 4, app: 3, wrongs: ["0.75", "1.5", "12"] },
  { real: 60, app: 40, wrongs: ["0.67", "100", "2.4"] },
  { real: 12, app: 9, wrongs: ["0.75", "3", "21"] },
];
const LENS_DEPTH2 = [
  { app: 30, n: 1.5, wrongs: ["20", "75", "15"], kind: "real" },
  { real: 48, n: 1.33, wrongs: ["64", "24", "48"], kind: "app" },
];
const LENS_F = [
  { f: 10, u: 15 }, { f: 10, u: 30 }, { f: 10, u: 20 }, { f: 20, u: 30 },
  { f: 20, u: 60 }, { f: 12, u: 36 }, { f: 15, u: 30 }, { f: 25, u: 75 },
];
const LENS_FINDF = [
  { u: 30, v: 60 }, { u: 24, v: 12 },
];
const LENS_M = [
  { u: 15, v: 30 }, { u: 30, v: 15 }, { u: 36, v: 18 }, { u: 20, v: 20 },
];
const LENS_SIZE = [
  { o: 4, m: 2.5 }, { o: 6, m: 0.5 },
];
const LENS_CRIT = [
  { n: 2, c: 30, wrongs: ["60°", "45°", "90°"] },
  { n: 1.414, c: 45, wrongs: ["30°", "60°", "90°"] },
];
const LENS_FINDN = [{ c: 45, n: 1.414, wrongs: ["1.73", "2", "0.707"] }];
const LENS_POW = [
  { f: 0.25, wrongs: ["2", "16", "0.25"] },
  { f: 0.5, wrongs: ["4", "0.5", "8"] },
  { f: 0.1, wrongs: ["5", "0.1", "100"] },
];
function genLens(rng) {
  const out = [];
  for (const r of LENS_SIN) {
    const n = r.sinI / r.sinR;
    out.push(numQ({ rng, topic: T_LENS,
      text: `A ray of light passes from air into glass with ${r.text} and sin r = ${f(r.sinR)}. The refractive index of the glass is`,
      correct: f(n),
      wrongs: r.wrongs,
      explanation: `Refractive index n = sin i ÷ sin r = ${f(r.sinI)} ÷ ${f(r.sinR)} = ${f(n)}.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of LENS_ANGLE) {
    const n = r1(Math.sin((r.i * Math.PI) / 180) / Math.sin((r.r * Math.PI) / 180));
    out.push(numQ({ rng, topic: T_LENS,
      text: `A ray is incident at ${r.i}° on a glass block and refracts at ${r.r}°. The refractive index of the glass is`,
      correct: String(n),
      wrongs: r.wrongs,
      explanation: `n = sin i ÷ sin r = sin ${r.i}° ÷ sin ${r.r}° = 0.866 ÷ 0.5 = ${n}.`,
      difficulty: "HARD" }));
  }
  for (const r of LENS_DEPTH) {
    const n = r1(r.real / r.app);
    out.push(numQ({ rng, topic: T_LENS,
      text: `A liquid appears ${f(r.app)} cm deep but is really ${f(r.real)} cm deep. Its refractive index is`,
      correct: String(n),
      wrongs: r.wrongs,
      explanation: `n = real depth ÷ apparent depth = ${f(r.real)} ÷ ${f(r.app)} = ${n}.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of LENS_DEPTH2) {
    if (r.kind === "real") {
      out.push(numQ({ rng, topic: T_LENS,
        text: `A pool of liquid of refractive index ${f(r.n)} has an apparent depth of ${f(r.app)} cm. Its real depth is`,
        correct: `${f(r.app * r.n)} cm`,
        wrongs: r.wrongs.map((w) => `${w} cm`),
        explanation: `n = real depth ÷ apparent depth, so real depth = ${f(r.app)} × ${f(r.n)} = ${f(r.app * r.n)} cm.`,
        difficulty: "MEDIUM" }));
    } else {
      out.push(numQ({ rng, topic: T_LENS,
        text: `A beaker of liquid of refractive index ${f(r.n)} is ${f(r.real)} cm deep. Its apparent depth is`,
        correct: `${f(r1(r.real / r.n))} cm`,
        wrongs: r.wrongs.map((w) => `${w} cm`),
        explanation: `Apparent depth = real depth ÷ n = ${f(r.real)} ÷ ${f(r.n)} = ${f(r1(r.real / r.n))} cm.`,
        difficulty: "MEDIUM" }));
    }
  }
  for (const r of LENS_F) {
    const v = (r.u * r.f) / (r.u - r.f);
    out.push(numQ({ rng, topic: T_LENS,
      text: `An object is placed ${f(r.u)} cm from a converging lens of focal length ${f(r.f)} cm. The image distance is`,
      correct: `${f(v)} cm`,
      wrongs: [`${f(r1((r.u * r.f) / (r.u + r.f)))} cm`, `${f(r.u - r.f)} cm`, `${f(r.u + r.f)} cm`],
      explanation: `Lens formula: 1/f = 1/u + 1/v, so 1/v = 1/${f(r.f)} − 1/${f(r.u)} = 1/${f(v)} and v = ${f(v)} cm.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of LENS_FINDF) {
    const fLen = (r.u * r.v) / (r.u + r.v);
    out.push(numQ({ rng, topic: T_LENS,
      text: `A converging lens forms a real image ${f(r.v)} cm away when the object is ${f(r.u)} cm in front of it. The focal length of the lens is`,
      correct: `${f(fLen)} cm`,
      wrongs: [`${f(r1((r.u * r.v) / (r.v - r.u)))} cm`, `${f(r1((r.u + r.v) / 2))} cm`, `${f(r.u + r.v)} cm`],
      explanation: `1/f = 1/u + 1/v = 1/${f(r.u)} + 1/${f(r.v)} = 1/${f(fLen)}, so f = ${f(fLen)} cm.`,
      difficulty: "HARD" }));
  }
  for (const r of LENS_M) {
    const m = r.v / r.u;
    out.push(numQ({ rng, topic: T_LENS,
      text: `An object is ${f(r.u)} cm from a converging lens and its real image is ${f(r.v)} cm from the lens. The magnification is`,
      correct: f(m),
      wrongs: [f(r1(r.u / r.v)), f(r.v - r.u), f(r.v + r.u)],
      explanation: `Magnification m = v ÷ u = ${f(r.v)} ÷ ${f(r.u)} = ${f(m)}.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of LENS_SIZE) {
    const I = r.o * r.m;
    out.push(numQ({ rng, topic: T_LENS,
      text: `An object ${f(r.o)} cm tall placed before a lens forms an image of magnification ${f(r.m)}. The height of the image is`,
      correct: `${f(I)} cm`,
      wrongs: [`${f(r1(r.o / r.m))} cm`, `${f(I * 2)} cm`, `${f(r.o + r.m)} cm`],
      explanation: `m = image height ÷ object height, so image height = ${f(r.o)} × ${f(r.m)} = ${f(I)} cm.`,
      difficulty: "EASY" }));
  }
  for (const r of LENS_CRIT) {
    out.push(numQ({ rng, topic: T_LENS,
      text: `A transparent substance of refractive index ${f(r.n)} has a critical angle of`,
      correct: `${r.c}°`,
      wrongs: r.wrongs,
      explanation: `sin c = 1 ÷ n = 1 ÷ ${f(r.n)} = ${f(r1(Math.sin((r.c * Math.PI) / 180)))} = sin ${r.c}°, so c = ${r.c}°.`,
      difficulty: "HARD" }));
  }
  for (const r of LENS_FINDN) {
    out.push(numQ({ rng, topic: T_LENS,
      text: `The critical angle for a glass–air boundary is ${r.c}°. The refractive index of the glass is`,
      correct: String(r.n),
      wrongs: r.wrongs,
      explanation: `n = 1 ÷ sin c = 1 ÷ sin ${r.c}° = 1 ÷ 0.707 = ${r.n}.`,
      difficulty: "HARD" }));
  }
  for (const r of LENS_POW) {
    const P = 1 / r.f;
    out.push(numQ({ rng, topic: T_LENS,
      text: `A converging lens has a focal length of ${f(r.f)} m. Its power in dioptres is`,
      correct: `${f(P)} D`,
      wrongs: r.wrongs.map((w) => `${w} D`),
      explanation: `Power P = 1 ÷ f = 1 ÷ ${f(r.f)} = ${f(P)} dioptres.`,
      difficulty: "MEDIUM" }));
  }
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 12. Electric Current and Ohm's Law
// ═════════════════════════════════════════════════════════════════════
const P_CUR = [
  ["Electric current", "the rate of flow of electric charge"],
  ["Coulomb", "the quantity of charge that passes a point when a current of one ampere flows for one second"],
  ["Ampere", "one coulomb of charge flowing past a point per second"],
  ["Potential difference", "the work done in moving one coulomb of charge between two points"],
  ["Volt", "the potential difference across a conductor when one joule of work moves one coulomb of charge"],
  ["Resistance", "the opposition a material offers to the flow of electric current"],
  ["Ohm", "the resistance of a conductor through which one ampere flows when one volt is applied"],
  ["Ohm's law", "the current through a conductor is proportional to the potential difference across it provided the temperature stays constant"],
  ["Resistivity", "the resistance of a material of unit length and unit cross-sectional area"],
  ["Conductor", "a material that allows electric current to pass through it easily"],
  ["Insulator", "a material that does not allow electric current to pass through it"],
  ["Semiconductor", "a material whose conductivity lies between that of a conductor and an insulator"],
];
const HQ_CUR = [
  { text: "Which factor does NOT affect the resistance of a wire?", correct: "The potential difference applied to it", distractors: ["Its length", "Its cross-sectional area", "Its temperature"], explanation: "Resistance depends on the material's resistivity, length, area and temperature; it does not change simply because a different p.d. is applied (for an ohmic conductor).", difficulty: "MEDIUM" },
  { text: "The resistance of a filament lamp when hot is greater than when cold because", correct: "The resistivity of the filament metal increases with temperature", distractors: ["The filament gets shorter when hot", "Current carries resistance into the lamp", "The filament loses mass when hot"], explanation: "For metals, resistivity rises with temperature, so a hot filament has more resistance than a cold one.", difficulty: "MEDIUM" },
  { text: "A conductor that obeys Ohm's law gives an I–V graph that is", correct: "A straight line passing through the origin", distractors: ["A curve bending away from the V-axis", "A horizontal line parallel to the V-axis", "A vertical line parallel to the I-axis"], explanation: "Ohmic conductors have constant resistance, so I ∝ V and the graph of I against V is a straight line through the origin.", difficulty: "EASY" },
  { text: "The SI unit of resistivity is", correct: "The ohm-metre", distractors: ["The ohm per metre", "The ohm", "The ohm per square metre"], explanation: "From R = ρL/A, ρ = RA/L, so the unit is Ω × m² ÷ m = Ω·m (ohm-metre).", difficulty: "MEDIUM" },
];
const CUR_IT = [
  { Q: 60, t: 20 }, { Q: 100, t: 25 }, { Q: 12, t: 60 },
  { Q: 240, t: 8 }, { Q: 9, t: 30 },
];
const CUR_QT = [
  { I: 2, t: 30 }, { I: 5, t: 24 },
];
const CUR_VIR = [
  { I: 2, R: 5 }, { I: 0.5, R: 24 }, { I: 3, R: 15 }, { I: 1.5, R: 8 },
];
const CUR_R = [
  { V: 12, I: 4 }, { V: 24, I: 0.5 }, { V: 15, I: 0.5 }, { V: 220, I: 2 },
];
const CUR_I = [
  { V: 12, R: 4 }, { V: 220, R: 44 }, { V: 6, R: 30 }, { V: 10, R: 2.5 },
];
const CUR_RHO = [
  { rho: 5e-7, L: 2, A: 5e-7 }, { rho: 5e-7, L: 4, A: 2e-7 },
  { rho: 5e-7, L: 1, A: 2.5e-7 }, { rho: 2e-6, L: 5, A: 1e-6 },
  { rho: 2e-6, L: 3, A: 5e-7 }, { rho: 1e-6, L: 2, A: 4e-7 },
];
function genCur(rng) {
  const out = [];
  for (const r of CUR_IT) {
    const I = r.Q / r.t;
    out.push(numQ({ rng, topic: T_CUR,
      text: `A charge of ${f(r.Q)} C flows past a point of a circuit in ${f(r.t)} s. The current is`,
      correct: `${f(I)} A`,
      wrongs: [`${f(r1(r.t / r.Q))} A`, `${f(r.Q * r.t)} A`, `${f(I / 2)} A`],
      explanation: `I = Q ÷ t = ${f(r.Q)} ÷ ${f(r.t)} = ${f(I)} A.`,
      difficulty: "EASY" }));
  }
  for (const r of CUR_QT) {
    const Q = r.I * r.t;
    out.push(numQ({ rng, topic: T_CUR,
      text: `A steady current of ${f(r.I)} A flows for ${f(r.t)} s. The charge that passes is`,
      correct: `${f(Q)} C`,
      wrongs: [`${f(r1(r.t / r.I))} C`, `${f(Q * 2)} C`, `${f(Q / 2)} C`],
      explanation: `Q = I × t = ${f(r.I)} × ${f(r.t)} = ${f(Q)} C.`,
      difficulty: "EASY" }));
  }
  for (const r of CUR_VIR) {
    const V = r.I * r.R;
    out.push(numQ({ rng, topic: T_CUR,
      text: `A current of ${f(r.I)} A flows through a resistor of ${f(r.R)} Ω. The potential difference across it is`,
      correct: `${f(V)} V`,
      wrongs: [`${f(r.I + r.R)} V`, `${f(r1(r.I / r.R))} V`, `${f(r1(r.R / r.I))} V`],
      explanation: `V = IR = ${f(r.I)} × ${f(r.R)} = ${f(V)} V.`,
      difficulty: "EASY" }));
  }
  for (const r of CUR_R) {
    const R = r.V / r.I;
    out.push(numQ({ rng, topic: T_CUR,
      text: `A potential difference of ${f(r.V)} V drives a current of ${f(r.I)} A through a conductor. Its resistance is`,
      correct: `${f(R)} Ω`,
      wrongs: [`${f(r.V * r.I)} Ω`, `${f(r1(r.I / r.V))} Ω`, `${f(r.V - r.I)} Ω`],
      explanation: `R = V ÷ I = ${f(r.V)} ÷ ${f(r.I)} = ${f(R)} Ω.`,
      difficulty: "EASY" }));
  }
  for (const r of CUR_I) {
    const I = r.V / r.R;
    out.push(numQ({ rng, topic: T_CUR,
      text: `A potential difference of ${f(r.V)} V is applied across a resistor of ${f(r.R)} Ω. The current that flows is`,
      correct: `${f(I)} A`,
      wrongs: [`${f(r.V * r.R)} A`, `${f(r1(r.R / r.V))} A`, `${f(r.V - r.R)} A`],
      explanation: `I = V ÷ R = ${f(r.V)} ÷ ${f(r.R)} = ${f(I)} A.`,
      difficulty: "EASY" }));
  }
  for (const r of CUR_RHO) {
    const R = (r.rho * r.L) / r.A;
    out.push(numQ({ rng, topic: T_CUR,
      text: `A wire of length ${f(r.L)} m and cross-sectional area ${sci(r.A)} m² is made of a material of resistivity ${sci(r.rho)} Ω·m. Its resistance is`,
      correct: `${f(R)} Ω`,
      wrongs: [`${f(R * 2)} Ω`, `${f(R / 2)} Ω`, `${f(R * 4)} Ω`],
      explanation: `R = ρL/A = (${sci(r.rho)} × ${f(r.L)}) ÷ ${sci(r.A)} = ${f(R)} Ω.`,
      difficulty: "HARD" }));
  }
  out.push(numQ({ rng, topic: T_CUR,
    text: `A wire of resistance 8 Ω is stretched uniformly to twice its original length (its volume stays the same). Its new resistance is`,
    correct: "32 Ω",
    wrongs: ["16 Ω", "4 Ω", "24 Ω"],
    explanation: "Stretching to double length halves the area, so R = ρL/A becomes four times as large: 4 × 8 = 32 Ω.",
    difficulty: "HARD" }));
  out.push(numQ({ rng, topic: T_CUR,
    text: `A wire of resistance 12 Ω is replaced by another of the same material and length but with twice the diameter. Its resistance is`,
    correct: "3 Ω",
    wrongs: ["6 Ω", "24 Ω", "48 Ω"],
    explanation: "Doubling the diameter quadruples the area, and R ∝ 1/A, so R becomes 12 ÷ 4 = 3 Ω.",
    difficulty: "HARD" }));
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 13. Electric Circuits
// ═════════════════════════════════════════════════════════════════════
const P_CIRC = [
  ["Series connection", "components joined end to end so that the same current passes through each"],
  ["Parallel connection", "components joined across the same two points so that each has the same potential difference"],
  ["Electromotive force", "the total energy supplied per coulomb of charge by a cell or generator"],
  ["Internal resistance", "the resistance within a cell that opposes the flow of current"],
  ["Terminal potential difference", "the potential difference between the terminals of a cell when a current flows"],
  ["Lost volts", "the potential difference used up across the internal resistance of a cell"],
  ["Ammeter", "an instrument connected in series to measure the current in a circuit"],
  ["Voltmeter", "an instrument connected in parallel to measure the potential difference across a component"],
  ["Galvanometer", "a sensitive instrument that detects small currents and their direction"],
  ["Resistor", "a component that provides a fixed opposition to the flow of current"],
  ["Rheostat", "a variable resistor used to change the current in a circuit"],
  ["Short circuit", "a path of almost zero resistance that bypasses part of a circuit"],
];
const HQ_CIRC = [
  { text: "An ammeter should have a very low resistance because", correct: "It is connected in series and must not reduce the current it is measuring", distractors: ["It is connected in parallel and must take all the current", "Low resistance makes it read the voltage", "It must heat the circuit"], explanation: "An ammeter is in series; any large resistance of its own would lower the current and give a wrong reading.", difficulty: "MEDIUM" },
  { text: "A voltmeter should have a very high resistance because", correct: "It is connected in parallel and should take as little current as possible from the circuit", distractors: ["It is connected in series and must block the current", "High resistance makes it more sensitive to heat", "High resistance lets it read very large currents"], explanation: "A voltmeter is in parallel; if it drew appreciable current it would change the p.d. it is meant to measure.", difficulty: "MEDIUM" },
  { text: "Three resistors are joined in series. Which quantity is the same through all of them?", correct: "Current", distractors: ["Potential difference", "Resistance", "Power"], explanation: "In series there is only one path, so the same current flows through each resistor while the p.d. divides among them.", difficulty: "EASY" },
  { text: "Adding more resistors in parallel to a network makes the total resistance", correct: "Smaller than the smallest individual resistance", distractors: ["Larger than the largest resistance", "Equal to the average of the resistances", "Unchanged"], explanation: "Each parallel branch adds a path for current, so the combined resistance falls below every individual branch resistance.", difficulty: "MEDIUM" },
];
const CIRC_SER = [
  { a: 2, b: 3 }, { a: 1, b: 2, c: 3 }, { a: 5, b: 15 }, { a: 10, b: 25 }, { a: 0.5, b: 2.5 },
];
const CIRC_PAR = [
  { a: 3, b: 6 }, { a: 4, b: 12 }, { a: 6, b: 12 }, { a: 2, b: 2 },
  { a: 10, b: 40 }, { a: 5, b: 20 }, { a: 8, b: 8 },
];
const CIRC_PAR3 = [
  { a: 6, b: 3, c: 2 }, { a: 12, b: 6, c: 4 },
];
const CIRC_MIX = [
  { p: 6, q: 3, s: 4, wrongs: ["13", "9", "5"] },
  { p: 12, q: 6, s: 5, wrongs: ["23", "11", "6"] },
  { p: 4, q: 12, s: 9, wrongs: ["25", "21", "8"] },
];
const CIRC_BR = [
  { V: 12, a: 3, b: 6 }, { V: 24, a: 4, b: 12 }, { V: 12, a: 2, b: 2 },
];
const CIRC_EMF = [
  { E: 12, R: 5, r: 1 }, { E: 6, R: 2.9, r: 0.1 }, { E: 24, R: 11, r: 1 },
];
const CIRC_TERM = [
  { E: 12, I: 2, r: 0.5 }, { E: 9, I: 1, r: 0.5 }, { E: 6, I: 0.5, r: 2 }, { E: 24, I: 4, r: 1 },
];
const CIRC_LOST = [
  { I: 2, r: 0.5 }, { I: 5, r: 0.4 },
];
function genCirc(rng) {
  const out = [];
  for (const r of CIRC_SER) {
    const R = r.a + r.b + (r.c ?? 0);
    out.push(numQ({ rng, topic: T_CIRC,
      text: `Resistors of ${f(r.a)} Ω, ${f(r.b)} Ω${r.c ? ` and ${f(r.c)} Ω` : ""} are connected in series. The total resistance is`,
      correct: `${f(R)} Ω`,
      wrongs: [`${f(R * 2)} Ω`, `${f(r1((r.a * r.b) / (r.a + r.b)))} Ω`, `${f(Math.abs(r.b - r.a))} Ω`],
      explanation: `In series R = R₁ + R₂${r.c ? " + R₃" : ""} = ${f(r.a)} + ${f(r.b)}${r.c ? ` + ${f(r.c)}` : ""} = ${f(R)} Ω.`,
      difficulty: "EASY" }));
  }
  for (const r of CIRC_PAR) {
    const R = (r.a * r.b) / (r.a + r.b);
    out.push(numQ({ rng, topic: T_CIRC,
      text: `A ${f(r.a)} Ω resistor and a ${f(r.b)} Ω resistor are connected in parallel. The total resistance is`,
      correct: `${f(R)} Ω`,
      wrongs: [`${f(r.a + r.b)} Ω`, `${f(r.a * r.b)} Ω`, `${f(Math.min(r.a, r.b))} Ω`],
      explanation: `1/R = 1/${f(r.a)} + 1/${f(r.b)}, so R = (${f(r.a)} × ${f(r.b)}) ÷ (${f(r.a)} + ${f(r.b)}) = ${f(R)} Ω.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of CIRC_PAR3) {
    const R = 1 / (1 / r.a + 1 / r.b + 1 / r.c);
    out.push(numQ({ rng, topic: T_CIRC,
      text: `Resistors of ${f(r.a)} Ω, ${f(r.b)} Ω and ${f(r.c)} Ω are connected in parallel. The total resistance is`,
      correct: `${f(R)} Ω`,
      wrongs: [`${f(r.a + r.b + r.c)} Ω`, `${f(r.a * r.b * r.c)} Ω`, `${f(Math.max(r.a, r.b, r.c))} Ω`],
      explanation: `1/R = 1/${f(r.a)} + 1/${f(r.b)} + 1/${f(r.c)} = 1/${f(R)}, so R = ${f(R)} Ω.`,
      difficulty: "HARD" }));
  }
  for (const r of CIRC_MIX) {
    const Rp = (r.p * r.q) / (r.p + r.q);
    const R = Rp + r.s;
    out.push(numQ({ rng, topic: T_CIRC,
      text: `A ${f(r.p)} Ω and a ${f(r.q)} Ω resistor are in parallel, and this combination is connected in series with a ${f(r.s)} Ω resistor. The total resistance is`,
      correct: `${f(R)} Ω`,
      wrongs: r.wrongs.map((w) => `${w} Ω`),
      explanation: `Parallel part: (${f(r.p)} × ${f(r.q)}) ÷ (${f(r.p)} + ${f(r.q)}) = ${f(Rp)} Ω; total = ${f(Rp)} + ${f(r.s)} = ${f(R)} Ω.`,
      difficulty: "HARD" }));
  }
  for (const r of CIRC_BR) {
    const I = r.V / r.a + r.V / r.b;
    out.push(numQ({ rng, topic: T_CIRC,
      text: `A battery of ${f(r.V)} V is connected across a ${f(r.a)} Ω resistor in parallel with a ${f(r.b)} Ω resistor. The total current supplied by the battery is`,
      correct: `${f(I)} A`,
      wrongs: [`${f(r.V / r.a)} A`, `${f(r.V / r.b)} A`, `${f(I / 2)} A`],
      explanation: `I₁ = ${f(r.V)} ÷ ${f(r.a)} = ${f(r.V / r.a)} A; I₂ = ${f(r.V)} ÷ ${f(r.b)} = ${f(r.V / r.b)} A; total I = ${f(I)} A.`,
      difficulty: "HARD" }));
  }
  for (const r of CIRC_EMF) {
    const I = r.E / (r.R + r.r);
    out.push(numQ({ rng, topic: T_CIRC,
      text: `A cell of e.m.f. ${f(r.E)} V and internal resistance ${f(r.r)} Ω is connected to an external resistor of ${f(r.R)} Ω. The current flowing is`,
      correct: `${f(I)} A`,
      wrongs: [`${f(r1(r.E / r.R))} A`, `${f(I / 2)} A`, `${f(I * 2)} A`],
      explanation: `E = I(R + r), so I = E ÷ (R + r) = ${f(r.E)} ÷ (${f(r.R)} + ${f(r.r)}) = ${f(I)} A.`,
      difficulty: "HARD" }));
  }
  for (const r of CIRC_TERM) {
    const V = r.E - r.I * r.r;
    out.push(numQ({ rng, topic: T_CIRC,
      text: `A cell of e.m.f. ${f(r.E)} V and internal resistance ${f(r.r)} Ω delivers a current of ${f(r.I)} A. Its terminal potential difference is`,
      correct: `${f(V)} V`,
      wrongs: [`${f(r.E + r.I * r.r)} V`, `${f(r.E)} V`, `${f(V / 2)} V`],
      explanation: `V = E − Ir = ${f(r.E)} − (${f(r.I)} × ${f(r.r)}) = ${f(V)} V.`,
      difficulty: "HARD" }));
  }
  for (const r of CIRC_LOST) {
    const v = r.I * r.r;
    out.push(numQ({ rng, topic: T_CIRC,
      text: `A current of ${f(r.I)} A flows from a cell of internal resistance ${f(r.r)} Ω. The lost volts (p.d. across the internal resistance) are`,
      correct: `${f(v)} V`,
      wrongs: [`${f(v * 2)} V`, `${f(r1(r.r / r.I))} V`, `${f(r.I + r.r)} V`],
      explanation: `Lost volts = I × r = ${f(r.I)} × ${f(r.r)} = ${f(v)} V.`,
      difficulty: "MEDIUM" }));
  }
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 14. Electrical Power and Energy
// ═════════════════════════════════════════════════════════════════════
const P_ELEC = [
  ["Electric power", "the rate at which electrical energy is converted into other forms of energy"],
  ["Kilowatt-hour", "the electrical energy consumed by a 1 kW appliance working for one hour"],
  ["Fuse", "a thin wire of low melting point that melts and breaks the circuit when the current is too large"],
  ["Heating effect of a current", "the production of heat when electric current passes through a conductor"],
  ["Energy meter", "the instrument that records the electrical energy consumed in a building"],
  ["Earthing", "connecting the metal case of an appliance to the ground so excess current flows safely away"],
  ["Live wire", "the supply wire that carries current at high potential into an appliance"],
  ["Neutral wire", "the supply wire that completes the circuit by carrying current back to the supply"],
  ["Earth wire", "the safety wire connected between the metal parts of an appliance and the ground"],
  ["Circuit breaker", "an automatic switch that trips and opens the circuit when the current exceeds a set value"],
];
const HQ_ELEC = [
  { text: "A fuse is always connected in the", correct: "Live wire, in series with the appliance", distractors: ["Neutral wire, in parallel with the appliance", "Earth wire, in series with the appliance", "Live wire, in parallel with the appliance"], explanation: "The fuse must carry the same current as the appliance and disconnect the high-potential (live) supply when it melts.", difficulty: "MEDIUM" },
  { text: "A bulb marked 240 V, 60 W draws 60 J of electrical energy per second when", correct: "Connected to a 240 V supply", distractors: ["Connected to any voltage", "It passes 240 A", "It is switched off"], explanation: "The power rating applies at the stated voltage: 60 W means 60 joules per second on a 240 V supply.", difficulty: "MEDIUM" },
  { text: "Heating elements of electric kettles are made of nichrome because it has", correct: "High resistivity and a high melting point", distractors: ["Very low resistance and low melting point", "High conductivity and low density", "Low resistivity and low melting point"], explanation: "A high-resistivity alloy converts electrical energy to heat efficiently and does not melt at working temperature.", difficulty: "MEDIUM" },
  { text: "The kilowatt-hour is a unit of", correct: "Electrical energy", distractors: ["Electrical power", "Electric charge", "Potential difference"], explanation: "1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J of energy, which is what an energy meter records.", difficulty: "EASY" },
];
const ELEC_VI = [
  { V: 12, I: 2 }, { V: 240, I: 0.5 }, { V: 6, I: 3 },
  { V: 220, I: 5 }, { V: 110, I: 4 },
];
const ELEC_I2R = [
  { I: 2, R: 5 }, { I: 3, R: 4 }, { I: 5, R: 2 }, { I: 0.5, R: 8 },
];
const ELEC_V2R = [
  { V: 12, R: 6 }, { V: 240, R: 48 }, { V: 100, R: 25 }, { V: 10, R: 20 },
];
const ELEC_I = [
  { P: 60, V: 240 }, { P: 1000, V: 250 }, { P: 15, V: 12 },
];
const ELEC_KWH = [
  { kW: 2, t: 5 }, { kW: 0.1, t: 10 }, { kW: 1.5, t: 2 },
  { kW: 0.5, t: 4 }, { kW: 0.06, t: 25 },
];
const ELEC_COST = [
  { kW: 2, t: 5, rate: 25 }, { kW: 0.1, t: 10, rate: 50 },
  { kW: 1.5, t: 2, rate: 20 }, { kW: 0.5, t: 6, rate: 30 },
  { kW: 0.06, t: 50, rate: 40 },
];
const ELEC_H = [
  { I: 2, R: 5, t: 60 }, { I: 3, R: 10, t: 20 }, { I: 4, R: 25, t: 60 },
];
function genElec(rng) {
  const out = [];
  for (const r of ELEC_VI) {
    const P = r.V * r.I;
    out.push(numQ({ rng, topic: T_ELEC,
      text: `An appliance connected to a ${f(r.V)} V supply draws a current of ${f(r.I)} A. Its power is`,
      correct: `${f(P)} W`,
      wrongs: [`${f(r1(r.V / r.I))} W`, `${f(r1(r.I / r.V))} W`, `${f(P / 2)} W`],
      explanation: `P = VI = ${f(r.V)} × ${f(r.I)} = ${f(P)} W.`,
      difficulty: "EASY" }));
  }
  for (const r of ELEC_I2R) {
    const P = r.I * r.I * r.R;
    out.push(numQ({ rng, topic: T_ELEC,
      text: `A current of ${f(r.I)} A flows through a resistor of ${f(r.R)} Ω. The power dissipated in the resistor is`,
      correct: `${f(P)} W`,
      wrongs: [`${f(r.I * r.R)} W`, `${f(P * 2)} W`, `${f(P / 2)} W`],
      explanation: `P = I²R = (${f(r.I)})² × ${f(r.R)} = ${f(P)} W.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of ELEC_V2R) {
    const P = (r.V * r.V) / r.R;
    out.push(numQ({ rng, topic: T_ELEC,
      text: `A potential difference of ${f(r.V)} V is applied across a resistor of ${f(r.R)} Ω. The power dissipated is`,
      correct: `${f(P)} W`,
      wrongs: [`${f(r.V * r.R)} W`, `${f(P / 2)} W`, `${f(P * 2)} W`],
      explanation: `P = V² ÷ R = ${f(r.V)}² ÷ ${f(r.R)} = ${f(P)} W.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of ELEC_I) {
    const I = r.P / r.V;
    out.push(numQ({ rng, topic: T_ELEC,
      text: `An appliance rated ${f(r.P)} W works on a ${f(r.V)} V supply. The current it draws is`,
      correct: `${f(I)} A`,
      wrongs: [`${f(r.P * r.V)} A`, `${f(r1(r.V / r.P))} A`, `${f(I * 2)} A`],
      explanation: `P = VI, so I = P ÷ V = ${f(r.P)} ÷ ${f(r.V)} = ${f(I)} A.`,
      difficulty: "EASY" }));
  }
  for (const r of ELEC_KWH) {
    const E = r.kW * r.t;
    out.push(numQ({ rng, topic: T_ELEC,
      text: `A ${f(r.kW)} kW appliance is used for ${f(r.t)} hours. The electrical energy it consumes, in kilowatt-hours, is`,
      correct: `${f(E)} kWh`,
      wrongs: [`${f(E * 2)} kWh`, `${f(E / 2)} kWh`, `${f(E * 10)} kWh`],
      explanation: `Energy (kWh) = power (kW) × time (h) = ${f(r.kW)} × ${f(r.t)} = ${f(E)} kWh.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of ELEC_COST) {
    const cost = r.kW * r.t * r.rate;
    out.push(numQ({ rng, topic: T_ELEC,
      text: `Electricity costs ₦${f(r.rate)} per kWh. The cost of running a ${f(r.kW)} kW appliance for ${f(r.t)} hours is`,
      correct: `₦${f(cost)}`,
      wrongs: [`₦${f(cost / 2)}`, `₦${f(cost * 2)}`, `₦${f(r.kW * r.t)}`],
      explanation: `Energy = ${f(r.kW)} × ${f(r.t)} = ${f(r.kW * r.t)} kWh; cost = ${f(r.kW * r.t)} × ₦${f(r.rate)} = ₦${f(cost)}.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of ELEC_H) {
    const H = r.I * r.I * r.R * r.t;
    out.push(numQ({ rng, topic: T_ELEC,
      text: `A current of ${f(r.I)} A passes through a heater of resistance ${f(r.R)} Ω for ${f(r.t)} s. The heat produced is`,
      correct: `${f(H)} J`,
      wrongs: [`${f(r.I * r.R * r.t)} J`, `${f(H * 2)} J`, `${f(H / 10)} J`],
      explanation: `H = I²Rt = (${f(r.I)})² × ${f(r.R)} × ${f(r.t)} = ${f(H)} J.`,
      difficulty: "MEDIUM" }));
  }
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 15. Magnetism and Electromagnetic Induction
// ═════════════════════════════════════════════════════════════════════
const P_MAG = [
  ["Magnet", "a material that attracts iron and points north-south when freely suspended"],
  ["Magnetic pole", "the region of a magnet where its attraction is strongest"],
  ["Magnetic field", "the region around a magnet where magnetic forces can be detected"],
  ["Magnetic line of force", "a line whose direction at any point gives the direction of the magnetic field at that point"],
  ["Electromagnet", "a magnet made by passing current through a coil wound on soft iron"],
  ["Electromagnetic induction", "the production of an e.m.f. across a conductor when it cuts magnetic flux lines"],
  ["Faraday's law", "the induced e.m.f. is proportional to the rate at which magnetic flux is cut"],
  ["Lenz's law", "the induced current opposes the change producing it"],
  ["Magnetic flux", "the product of the magnetic flux density and the area perpendicular to the field"],
  ["Transformer", "a device that changes the voltage of alternating current by mutual induction"],
  ["Step-up transformer", "a transformer in which the secondary voltage is greater than the primary voltage"],
  ["Step-down transformer", "a transformer in which the secondary voltage is less than the primary voltage"],
  ["Motor effect", "the force experienced by a current-carrying conductor placed in a magnetic field"],
  ["Commutator", "a split-ring that reverses the current in a motor coil at each half-turn"],
];
const HQ_MAG = [
  { text: "Soft iron is used as the core of an electromagnet because it", correct: "Is easily magnetised and easily demagnetised", distractors: ["Keeps its magnetism permanently", "Is a poor conductor of electricity", "Repels all magnetic materials"], explanation: "Soft iron magnetises strongly in the field but loses nearly all magnetism when the current is switched off, which an electromagnet needs.", difficulty: "EASY" },
  { text: "A transformer cannot work on steady direct current because", correct: "A steady current produces an unchanging magnetic flux, so no e.m.f. is induced in the secondary", distractors: ["Direct current is too weak for transformers", "The core would become permanently magnetised at once", "Direct current cannot flow through the primary coil"], explanation: "Induction needs a changing flux; DC gives a steady flux, so the secondary e.m.f. is zero.", difficulty: "MEDIUM" },
  { text: "Which change increases the induced e.m.f. of a coil moving in a magnetic field?", correct: "Moving the coil faster and using a stronger magnet", distractors: ["Moving the coil more slowly", "Reducing the number of turns", "Keeping the coil at rest in the field"], explanation: "By Faraday's law, e.m.f. grows with the rate of cutting flux: faster motion, a stronger field and more turns all increase it.", difficulty: "MEDIUM" },
  { text: "Fleming's left-hand rule is used to find", correct: "The direction of the force on a current-carrying conductor in a magnetic field", distractors: ["The direction of the induced current in a generator", "The direction of the magnetic field round a wire", "The polarity of a magnet"], explanation: "The left-hand rule links field, current and force (the motor effect); the right-hand rule is for induced currents (generators).", difficulty: "MEDIUM" },
];
const MAG_TS = [
  { Vp: 240, Np: 500, Ns: 1000 }, { Vp: 240, Np: 1200, Ns: 200 },
  { Vp: 120, Np: 200, Ns: 500 }, { Vp: 12, Np: 100, Ns: 500 },
];
const MAG_NS = [
  { Vp: 240, Vs: 60, Np: 400 }, { Vp: 12, Vs: 120, Np: 50 },
];
const MAG_VP = [
  { Vs: 300, Ns: 500, Np: 100 }, { Vs: 24, Ns: 200, Np: 1000 },
];
const MAG_IS = [
  { Vp: 240, Ip: 0.5, Vs: 12 }, { Vp: 12, Ip: 2, Vs: 120 },
  { Vp: 240, Ip: 1, Vs: 48 }, { Vp: 240, Ip: 2, Vs: 24 },
];
const MAG_EMF = [
  { N: 100, dPhi: 0.02, dt: 0.1 }, { N: 50, dPhi: 0.4, dt: 0.2 },
  { N: 20, dPhi: 0.6, dt: 0.3 },
];
const MAG_F = [
  { B: 0.5, I: 2, L: 0.2 }, { B: 0.5, I: 3, L: 0.4 },
  { B: 0.2, I: 10, L: 0.25 }, { B: 0.02, I: 15, L: 0.1 },
];
function genMag(rng) {
  const out = [];
  for (const r of MAG_TS) {
    const Vs = (r.Vp * r.Ns) / r.Np;
    out.push(numQ({ rng, topic: T_MAG,
      text: `A transformer has ${f(r.Np)} turns in its primary coil and ${f(r.Ns)} turns in its secondary. If the primary voltage is ${f(r.Vp)} V, the secondary voltage is`,
      correct: `${f(Vs)} V`,
      wrongs: [`${f(r1(r.Vp * r.Np / r.Ns))} V`, `${f(Vs / 2)} V`, `${f(Vs * 2)} V`],
      explanation: `Vs/Vp = Ns/Np, so Vs = (${f(r.Vp)} × ${f(r.Ns)}) ÷ ${f(r.Np)} = ${f(Vs)} V.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of MAG_NS) {
    const Ns = (r.Np * r.Vs) / r.Vp;
    out.push(numQ({ rng, topic: T_MAG,
      text: `A transformer with ${f(r.Np)} primary turns steps ${f(r.Vp)} V down to ${f(r.Vs)} V. The number of secondary turns is`,
      correct: `${f(Ns)}`,
      wrongs: [`${f(r1(r.Np * r.Vp / r.Vs))}`, `${f(Ns * 2)}`, `${f(Ns / 2)}`],
      explanation: `Vs/Vp = Ns/Np, so Ns = (${f(r.Np)} × ${f(r.Vs)}) ÷ ${f(r.Vp)} = ${f(Ns)} turns.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of MAG_VP) {
    const Vp = (r.Vs * r.Np) / r.Ns;
    out.push(numQ({ rng, topic: T_MAG,
      text: `In a transformer, the primary has ${f(r.Np)} turns and the secondary has ${f(r.Ns)} turns with a voltage of ${f(r.Vs)} V. The primary voltage is`,
      correct: `${f(Vp)} V`,
      wrongs: [`${f(r1(r.Vs * r.Ns / r.Np))} V`, `${f(Vp / 2)} V`, `${f(Vp * 2)} V`],
      explanation: `Vs/Vp = Ns/Np, so Vp = (${f(r.Vs)} × ${f(r.Np)}) ÷ ${f(r.Ns)} = ${f(Vp)} V.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of MAG_IS) {
    const Is = (r.Vp * r.Ip) / r.Vs;
    out.push(numQ({ rng, topic: T_MAG,
      text: `An ideal transformer has a primary voltage of ${f(r.Vp)} V, a primary current of ${f(r.Ip)} A and a secondary voltage of ${f(r.Vs)} V. The secondary current is`,
      correct: `${f(Is)} A`,
      wrongs: [`${f(r1(r.Vp * r.Ip * r.Vs))} A`, `${f(r1(r.Vs * r.Ip / r.Vp))} A`, `${f(Is / 2)} A`],
      explanation: `For an ideal transformer VpIp = VsIs, so Is = (${f(r.Vp)} × ${f(r.Ip)}) ÷ ${f(r.Vs)} = ${f(Is)} A.`,
      difficulty: "HARD" }));
  }
  for (const r of MAG_EMF) {
    const e = (r.N * r.dPhi) / r.dt;
    out.push(numQ({ rng, topic: T_MAG,
      text: `A coil of ${f(r.N)} turns experiences a change of magnetic flux of ${f(r.dPhi)} Wb in ${f(r.dt)} s. The average induced e.m.f. is`,
      correct: `${f(e)} V`,
      wrongs: [`${f(r.dPhi / r.dt)} V`, `${f(e / 2)} V`, `${f(e * 2)} V`],
      explanation: `e = NΔΦ ÷ Δt = (${f(r.N)} × ${f(r.dPhi)}) ÷ ${f(r.dt)} = ${f(e)} V.`,
      difficulty: "HARD" }));
  }
  for (const r of MAG_F) {
    const F = r.B * r.I * r.L;
    out.push(numQ({ rng, topic: T_MAG,
      text: `A conductor of length ${f(r.L)} m carrying a current of ${f(r.I)} A lies perpendicular to a magnetic field of flux density ${f(r.B)} T. The force on it is`,
      correct: `${f(F)} N`,
      wrongs: [`${f(r.B * r.I)} N`, `${f(F / 2)} N`, `${f(F * 2)} N`],
      explanation: `F = BIL = ${f(r.B)} × ${f(r.I)} × ${f(r.L)} = ${f(F)} N.`,
      difficulty: "MEDIUM" }));
  }
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 16. Pressure and Upthrust
// ═════════════════════════════════════════════════════════════════════
const P_PRESS = [
  ["Pressure", "the force acting normally per unit area of a surface"],
  ["Atmospheric pressure", "the pressure exerted on the earth by the weight of the air above it"],
  ["Barometer", "an instrument used to measure atmospheric pressure"],
  ["Manometer", "a U-tube instrument used to measure the pressure of a gas"],
  ["Pascal's principle", "pressure applied to an enclosed fluid is transmitted equally to every part of the fluid"],
  ["Upthrust", "the upward force a fluid exerts on a body wholly or partly immersed in it"],
  ["Archimedes' principle", "a body wholly or partly immersed in a fluid experiences an upthrust equal to the weight of the fluid it displaces"],
  ["Law of flotation", "a floating body displaces its own weight of the fluid in which it floats"],
  ["Density", "the mass per unit volume of a substance"],
  ["Relative density", "the ratio of the density of a substance to the density of water"],
  ["Hydrometer", "an instrument used to measure the relative density of liquids"],
  ["Hydraulic press", "a machine that multiplies force using a liquid enclosed between pistons of different areas"],
  ["Fluid", "a substance that flows and takes the shape of its container, such as a liquid or gas"],
];
const HQ_PRESS = [
  { text: "Dams are built thicker at the bottom than at the top because", correct: "Pressure in a liquid increases with depth", distractors: ["Water at the bottom is denser", "The foundation must carry the weight of the water only", "Evaporation is greater at the top"], explanation: "P = hρg, so the deeper water exerts more pressure; the thick base withstands the largest pressure.", difficulty: "EASY" },
  { text: "A drinking straw works because", correct: "Atmospheric pressure pushes the drink up when air is sucked out of the straw", distractors: ["Suction pulls the liquid up by magnetic force", "The liquid rises by capillary action alone", "Gravity pushes the liquid up"], explanation: "Removing air from the straw lowers the pressure inside; the greater atmospheric pressure on the liquid surface pushes drink up the straw.", difficulty: "MEDIUM" },
  { text: "Tractors have wide tyres so that they", correct: "Exert less pressure on soft ground by spreading the weight over a larger area", distractors: ["Increase the pressure on the ground for better grip", "Reduce the weight of the tractor", "Increase the friction with the ground to zero"], explanation: "P = F/A; a large contact area A reduces the pressure for the same weight, so the tractor does not sink.", difficulty: "EASY" },
  { text: "A hydrometer sinks deeper into a liquid of", correct: "Lower relative density", distractors: ["Higher relative density", "Greater viscosity", "Lower temperature"], explanation: "A floating hydrometer displaces its own weight; for a less dense liquid a larger displaced volume (deeper immersion) is needed.", difficulty: "MEDIUM" },
];
const PRESS_FA = [
  { F: 200, A: 2 }, { F: 1200, A: 0.8 }, { F: 45, A: 0.09 },
  { F: 600, A: 0.15 },
];
const PRESS_FA_F = [{ P: 5000, A: 0.2 }];
const PRESS_FA_A = [{ F: 300, P: 1500 }];
const PRESS_H = [
  { h: 5, rho: 1000 }, { h: 2, rho: 1000 }, { h: 10, rho: 1000 },
  { h: 0.5, rho: 13600 }, { h: 1.5, rho: 800 },
];
const PRESS_H_H = [{ P: 40000, rho: 1000 }];
const PRESS_H_RHO = [
  { P: 6800, h: 0.5 }, { P: 24000, h: 3 },
];
const PRESS_U = [
  { rho: 1000, V: 0.002 }, { rho: 1000, V: 0.0005 }, { rho: 800, V: 0.004 },
  { rho: 13600, V: 0.0001 },
];
const PRESS_U_V = [{ U: 50, rho: 1000 }];
const PRESS_APP = [
  { W: 30, U: 8 }, { W: 5, U: 1.2 },
];
const PRESS_HYD = [
  { F1: 50, A1: 0.01, A2: 0.5 }, { F1: 100, A1: 0.02, A2: 0.4 },
];
const PRESS_HYD_A = [{ F1: 20, F2: 1000, A1: 0.01 }];
function genPress(rng) {
  const out = [];
  for (const r of PRESS_FA) {
    const P = r.F / r.A;
    out.push(numQ({ rng, topic: T_PRESS,
      text: `A force of ${f(r.F)} N acts normally on an area of ${f(r.A)} m². The pressure exerted is`,
      correct: `${f(P)} Pa`,
      wrongs: [`${f(r.F * r.A)} Pa`, `${f(r1(r.A / r.F))} Pa`, `${f(P / 2)} Pa`],
      explanation: `P = F ÷ A = ${f(r.F)} ÷ ${f(r.A)} = ${f(P)} Pa.`,
      difficulty: "EASY" }));
  }
  for (const r of PRESS_FA_F) {
    const F = r.P * r.A;
    out.push(numQ({ rng, topic: T_PRESS,
      text: `A pressure of ${f(r.P)} Pa acts on an area of ${f(r.A)} m². The normal force on the area is`,
      correct: `${f(F)} N`,
      wrongs: [`${f(r.P / r.A)} N`, `${f(F * 2)} N`, `${f(F / 2)} N`],
      explanation: `P = F ÷ A, so F = P × A = ${f(r.P)} × ${f(r.A)} = ${f(F)} N.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of PRESS_FA_A) {
    const A = r.F / r.P;
    out.push(numQ({ rng, topic: T_PRESS,
      text: `A force of ${f(r.F)} N produces a pressure of ${f(r.P)} Pa. The area over which it acts is`,
      correct: `${f(A)} m²`,
      wrongs: [`${f(r.F * r.P)} m²`, `${f(A * 2)} m²`, `${f(A / 2)} m²`],
      explanation: `P = F ÷ A, so A = F ÷ P = ${f(r.F)} ÷ ${f(r.P)} = ${f(A)} m².`,
      difficulty: "MEDIUM" }));
  }
  for (const r of PRESS_H) {
    const P = r.h * r.rho * 10;
    out.push(numQ({ rng, topic: T_PRESS,
      text: `Calculate the pressure at a depth of ${f(r.h)} m in a liquid of density ${f(r.rho)} kg/m³ (take g = 10 m/s²).`,
      correct: `${f(P)} Pa`,
      wrongs: [`${f(P * 2)} Pa`, `${f(P / 2)} Pa`, `${f(r.h * r.rho)} Pa`],
      explanation: `P = hρg = ${f(r.h)} × ${f(r.rho)} × 10 = ${f(P)} Pa.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of PRESS_H_H) {
    const h = r.P / (r.rho * 10);
    out.push(numQ({ rng, topic: T_PRESS,
      text: `The pressure at a point in water (density ${f(r.rho)} kg/m³) is ${f(r.P)} Pa (take g = 10 m/s²). The depth of the point is`,
      correct: `${f(h)} m`,
      wrongs: [`${f(h * 2)} m`, `${f(r.P / r.rho)} m`, `${f(h / 2)} m`],
      explanation: `P = hρg, so h = P ÷ (ρg) = ${f(r.P)} ÷ (${f(r.rho)} × 10) = ${f(h)} m.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of PRESS_H_RHO) {
    const rho = r.P / (r.h * 10);
    out.push(numQ({ rng, topic: T_PRESS,
      text: `A pressure of ${f(r.P)} Pa is recorded at a depth of ${f(r.h)} m in a liquid (take g = 10 m/s²). The density of the liquid is`,
      correct: `${f(rho)} kg/m³`,
      wrongs: [`${f(rho * 2)} kg/m³`, `${f(r.P / r.h)} kg/m³`, `${f(r1(r.P * 10 / r.h))} kg/m³`],
      explanation: `P = hρg, so ρ = P ÷ (hg) = ${f(r.P)} ÷ (${f(r.h)} × 10) = ${f(rho)} kg/m³.`,
      difficulty: "HARD" }));
  }
  for (const r of PRESS_U) {
    const U = r.rho * r.V * 10;
    out.push(numQ({ rng, topic: T_PRESS,
      text: `A body of volume ${sci(r.V)} m³ is wholly immersed in a liquid of density ${f(r.rho)} kg/m³ (take g = 10 m/s²). The upthrust on it is`,
      correct: `${f(U)} N`,
      wrongs: [`${f(U * 2)} N`, `${f(U / 2)} N`, `${f(r.rho * r.V)} N`],
      explanation: `Upthrust = weight of displaced liquid = ρVg = ${f(r.rho)} × ${sci(r.V)} × 10 = ${f(U)} N.`,
      difficulty: "HARD" }));
  }
  for (const r of PRESS_U_V) {
    const V = r.U / (r.rho * 10);
    out.push(numQ({ rng, topic: T_PRESS,
      text: `A body wholly immersed in water (density ${f(r.rho)} kg/m³) experiences an upthrust of ${f(r.U)} N (take g = 10 m/s²). Its volume is`,
      correct: `${sci(V)} m³`,
      wrongs: [`${sci(V * 2)} m³`, `${sci(V / 2)} m³`, `${sci(r.U / r.rho)} m³`],
      explanation: `U = ρVg, so V = U ÷ (ρg) = ${f(r.U)} ÷ (${f(r.rho)} × 10) = ${sci(V)} m³.`,
      difficulty: "HARD" }));
  }
  for (const r of PRESS_APP) {
    const Wapp = r.W - r.U;
    out.push(numQ({ rng, topic: T_PRESS,
      text: `A body weighs ${f(r.W)} N in air and ${f(r.Wapp)} N when wholly immersed in water. The upthrust on it is`,
      correct: `${f(r.U)} N`,
      wrongs: [`${f(r.W + r.U)} N`, `${f(r.W * r.U)} N`, `${f(r.U / 2)} N`],
      explanation: `Upthrust = weight in air − apparent weight in water = ${f(r.W)} − ${f(r.Wapp)} = ${f(r.U)} N.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of PRESS_HYD) {
    const F2 = (r.F1 * r.A2) / r.A1;
    out.push(numQ({ rng, topic: T_PRESS,
      text: `In a hydraulic press a force of ${f(r.F1)} N is applied on a small piston of area ${f(r.A1)} m². If the large piston has an area of ${f(r.A2)} m², the force it exerts is`,
      correct: `${f(F2)} N`,
      wrongs: [`${f(r1(r.F1 * r.A1 / r.A2))} N`, `${f(r.F1)} N`, `${f(F2 / 2)} N`],
      explanation: `Pascal's principle: F₁/A₁ = F₂/A₂, so F₂ = (${f(r.F1)} × ${f(r.A2)}) ÷ ${f(r.A1)} = ${f(F2)} N.`,
      difficulty: "HARD" }));
  }
  for (const r of PRESS_HYD_A) {
    const A2 = (r.A1 * r.F2) / r.F1;
    out.push(numQ({ rng, topic: T_PRESS,
      text: `A hydraulic press uses a force of ${f(r.F1)} N on a small piston of area ${f(r.A1)} m² to balance ${f(r.F2)} N on the large piston. The area of the large piston is`,
      correct: `${f(A2)} m²`,
      wrongs: [`${f(r1(r.A1 * r.F1 / r.F2))} m²`, `${f(r.A1)} m²`, `${f(A2 * 2)} m²`],
      explanation: `F₁/A₁ = F₂/A₂, so A₂ = (${f(r.A1)} × ${f(r.F2)}) ÷ ${f(r.F1)} = ${f(A2)} m².`,
      difficulty: "HARD" }));
  }
  out.push(numQ({ rng, topic: T_PRESS,
    text: `A metal block of mass 540 g has a volume of 200 cm³. Its relative density is`,
    correct: "2.7",
    wrongs: ["0.37", "27", "3.7"],
    explanation: "Density = 540 ÷ 200 = 2.7 g/cm³; relative density = density of block ÷ density of water (1 g/cm³) = 2.7.",
    difficulty: "MEDIUM" }));
  out.push(numQ({ rng, topic: T_PRESS,
    text: `A body weighs 24 N in air and 16 N when wholly immersed in water. Its relative density is`,
    correct: "3",
    wrongs: ["0.67", "1.5", "8"],
    explanation: "Weight of displaced water = 24 − 16 = 8 N; relative density = weight in air ÷ weight of displaced water = 24 ÷ 8 = 3.",
    difficulty: "HARD" }));
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 17. Elasticity
// ═════════════════════════════════════════════════════════════════════
const P_ELAST = [
  ["Elasticity", "the property of a material by which it regains its original shape when the deforming force is removed"],
  ["Hooke's law", "the extension of an elastic material is proportional to the applied force provided the elastic limit is not exceeded"],
  ["Spring constant", "the force required per unit extension of a spring"],
  ["Elastic limit", "the maximum force (or extension) beyond which a material does not return to its original length"],
  ["Yield point", "the point at which a material continues to stretch even when the load is not increased"],
  ["Breaking point", "the point at which a stretched material snaps"],
  ["Stress", "the force per unit cross-sectional area applied to a material"],
  ["Strain", "the extension per unit original length of a material"],
  ["Young's modulus", "the ratio of tensile stress to tensile strain for a material"],
  ["Elastic potential energy", "the energy stored in a stretched or compressed elastic material"],
  ["Extension", "the increase in length of a loaded elastic material over its original length"],
];
const HQ_ELAST = [
  { text: "A spring balance measures weight by", correct: "Relating the extension of a spring to the force applied, using Hooke's law", distractors: ["Balancing the load with an equal and opposite load", "Measuring the time of oscillation of the spring", "Comparing the load with a fixed volume of liquid"], explanation: "Within the elastic limit the spring's extension is proportional to the force, so a linear scale gives the weight.", difficulty: "MEDIUM" },
  { text: "When the elastic limit of a wire is exceeded, the wire", correct: "Does not return to its original length when the load is removed", distractors: ["Becomes shorter than its original length", "Snaps immediately at the elastic limit", "Doubles its extension for every load"], explanation: "Beyond the elastic limit the deformation is plastic (permanent); the wire keeps some extension after unloading.", difficulty: "MEDIUM" },
  { text: "The energy stored in a stretched spring can be found from", correct: "The area under its force–extension graph", distractors: ["The slope of its force–extension graph", "The area under its temperature–time graph", "The reciprocal of its spring constant"], explanation: "Work done in stretching = ½Fe (for a spring obeying Hooke's law), which is the area of the triangle under the F–e graph.", difficulty: "MEDIUM" },
  { text: "The unit of Young's modulus is", correct: "Newton per square metre (pascal)", distractors: ["Newton per metre", "Newton metre", "Metre per newton"], explanation: "Young's modulus = stress ÷ strain; strain has no unit, so the unit is that of stress, N/m² (pascal).", difficulty: "MEDIUM" },
];
const ELAST_FKE = [
  { k: 20, e: 0.15 }, { k: 50, e: 0.2 }, { k: 5, e: 0.4 },
  { k: 40, e: 0.3 }, { k: 120, e: 0.05 }, { k: 200, e: 0.075 },
];
const ELAST_K = [
  { F: 6, e: 0.03 }, { F: 12, e: 0.08 }, { F: 9, e: 0.12 },
];
const ELAST_E = [
  { F: 8, k: 40 }, { F: 4, k: 50 },
];
const ELAST_EF = [
  { F: 10, e: 0.05 }, { F: 4, e: 0.1 }, { F: 20, e: 0.15 },
  { F: 6, e: 0.25 }, { F: 8, e: 0.5 },
];
const ELAST_KE2 = [
  { k: 200, e: 0.1 }, { k: 50, e: 0.4 }, { k: 100, e: 0.3 },
  { k: 500, e: 0.02 }, { k: 200, e: 0.3 },
];
const ELAST_STRESS = [
  { F: 200, A: 0.002 }, { F: 60, A: 0.0003 },
];
const ELAST_STRAIN = [
  { e: 0.002, L: 2 }, { e: 0.05, L: 2.5 },
];
const ELAST_YM = [
  { stress: 2e6, strain: 0.001 }, { stress: 1e5, strain: 0.0005 },
  { stress: 6e6, strain: 0.002 },
];
function genElast(rng) {
  const out = [];
  for (const r of ELAST_FKE) {
    const F = r.k * r.e;
    out.push(numQ({ rng, topic: T_ELAST,
      text: `A spring of stiffness ${f(r.k)} N/m is stretched by ${f(r.e)} m (within its elastic limit). The stretching force is`,
      correct: `${f(F)} N`,
      wrongs: [`${f(F * 2)} N`, `${f(F / 2)} N`, `${f(r1(r.k / r.e))} N`],
      explanation: `Hooke's law: F = ke = ${f(r.k)} × ${f(r.e)} = ${f(F)} N.`,
      difficulty: "EASY" }));
  }
  for (const r of ELAST_K) {
    const k = r.F / r.e;
    out.push(numQ({ rng, topic: T_ELAST,
      text: `A force of ${f(r.F)} N stretches a spring by ${f(r.e)} m. The spring constant is`,
      correct: `${f(k)} N/m`,
      wrongs: [`${f(k * 2)} N/m`, `${f(k / 2)} N/m`, `${f(r1(r.e / r.F))} N/m`],
      explanation: `k = F ÷ e = ${f(r.F)} ÷ ${f(r.e)} = ${f(k)} N/m.`,
      difficulty: "EASY" }));
  }
  for (const r of ELAST_E) {
    const e = r.F / r.k;
    out.push(numQ({ rng, topic: T_ELAST,
      text: `A spring of spring constant ${f(r.k)} N/m is loaded with a force of ${f(r.F)} N. Its extension is`,
      correct: `${f(e)} m`,
      wrongs: [`${f(e * 2)} m`, `${f(e / 2)} m`, `${f(r1(r.k / r.F))} m`],
      explanation: `F = ke, so e = F ÷ k = ${f(r.F)} ÷ ${f(r.k)} = ${f(e)} m.`,
      difficulty: "EASY" }));
  }
  for (const r of ELAST_EF) {
    const E = 0.5 * r.F * r.e;
    out.push(numQ({ rng, topic: T_ELAST,
      text: `A spring is stretched by ${f(r.e)} m by a force that rises steadily to ${f(r.F)} N. The elastic energy stored in it is`,
      correct: `${f(E)} J`,
      wrongs: [`${f(r.F * r.e)} J`, `${f(E * 2)} J`, `${f(E / 2)} J`],
      explanation: `Energy = ½Fe = ½ × ${f(r.F)} × ${f(r.e)} = ${f(E)} J.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of ELAST_KE2) {
    const E = 0.5 * r.k * r.e * r.e;
    out.push(numQ({ rng, topic: T_ELAST,
      text: `A spring of stiffness ${f(r.k)} N/m is stretched by ${f(r.e)} m. The elastic energy stored is`,
      correct: `${f(E)} J`,
      wrongs: [`${f(r.k * r.e * r.e)} J`, `${f(E * 2)} J`, `${f(E / 2)} J`],
      explanation: `Energy = ½ke² = ½ × ${f(r.k)} × ${f(r.e)}² = ${f(E)} J.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of ELAST_STRESS) {
    const S = r.F / r.A;
    out.push(numQ({ rng, topic: T_ELAST,
      text: `A tensile force of ${f(r.F)} N acts on a wire of cross-sectional area ${sci(r.A)} m². The stress in the wire is`,
      correct: `${f(S)} Pa`,
      wrongs: [`${f(S * 2)} Pa`, `${f(S / 2)} Pa`, `${f(r1(r.A / r.F))} Pa`],
      explanation: `Stress = F ÷ A = ${f(r.F)} ÷ ${sci(r.A)} = ${f(S)} Pa.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of ELAST_STRAIN) {
    const st = r.e / r.L;
    out.push(numQ({ rng, topic: T_ELAST,
      text: `A wire of original length ${f(r.L)} m extends by ${f(r.e)} m when loaded. The strain produced is`,
      correct: f(st),
      wrongs: [f(st * 2), f(st / 2), f(r1(r.L / r.e))],
      explanation: `Strain = extension ÷ original length = ${f(r.e)} ÷ ${f(r.L)} = ${f(st)}.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of ELAST_YM) {
    const YM = r.stress / r.strain;
    out.push(numQ({ rng, topic: T_ELAST,
      text: `A wire experiences a tensile stress of ${sci(r.stress)} Pa and a strain of ${f(r.strain)}. Young's modulus of its material is`,
      correct: `${sci(YM)} Pa`,
      wrongs: [`${sci(YM * 2)} Pa`, `${sci(YM / 2)} Pa`, `${sci(r.stress * r.strain)} Pa`],
      explanation: `Young's modulus = stress ÷ strain = ${sci(r.stress)} ÷ ${f(r.strain)} = ${sci(YM)} Pa.`,
      difficulty: "HARD" }));
  }
  out.push(numQ({ rng, topic: T_ELAST,
    text: `Two identical springs, each of spring constant 100 N/m, are joined end to end (in series). The spring constant of the combination is`,
    correct: "50 N/m",
    wrongs: ["200 N/m", "100 N/m", "25 N/m"],
    explanation: "For springs in series the same force extends each spring by e, so the total extension is 2e and k = F ÷ 2e = 100 ÷ 2 = 50 N/m.",
    difficulty: "HARD" }));
  out.push(numQ({ rng, topic: T_ELAST,
    text: `Two identical springs, each of spring constant 100 N/m, are connected side by side (in parallel). The spring constant of the combination is`,
    correct: "200 N/m",
    wrongs: ["50 N/m", "100 N/m", "400 N/m"],
    explanation: "In parallel the springs share the load, so the combination is twice as stiff: k = 100 + 100 = 200 N/m.",
    difficulty: "HARD" }));
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 18. Fields, Gravitation and Space
// ═════════════════════════════════════════════════════════════════════
const P_FIELD = [
  ["Gravitational field", "the region around a mass within which it attracts other masses"],
  ["Gravitational force", "the force of attraction between two masses because of gravity"],
  ["Newton's law of gravitation", "the gravitational force between two masses is proportional to the product of the masses and inversely proportional to the square of their separation"],
  ["Gravitational field strength", "the gravitational force acting per unit mass at a point in the field"],
  ["Weight", "the gravitational force acting on a body toward the earth's centre"],
  ["Weightlessness", "the condition in which a body experiences no support force, so its apparent weight is zero"],
  ["Satellite", "a body that revolves around a larger body under the influence of gravity"],
  ["Geostationary satellite", "a satellite that stays above the same point on the equator, completing one orbit in 24 hours"],
  ["Escape velocity", "the minimum velocity a body needs to leave a planet's gravitational field permanently"],
  ["Orbit", "the curved path a body follows as it moves around another body under gravity"],
  ["Kepler's third law", "the square of the period of a planet is proportional to the cube of its mean distance from the sun"],
  ["Acceleration due to gravity", "the acceleration with which a body falls freely under gravity alone"],
];
const HQ_FIELD = [
  { text: "An astronaut inside an orbiting space station appears weightless because", correct: "The station and the astronaut are both falling freely toward the earth with the same acceleration", distractors: ["Gravity does not exist in space", "The astronaut has no mass in orbit", "The earth's gravity is cancelled by the moon's gravity"], explanation: "In orbit the astronaut is in continuous free fall, so there is no support force and the apparent weight is zero; gravity still acts.", difficulty: "MEDIUM" },
  { text: "Which statement about a body's mass and weight is correct?", correct: "Mass is constant everywhere but weight varies with the local gravitational field strength", distractors: ["Both mass and weight are constant everywhere", "Mass varies with location but weight is fixed", "Weight is constant but mass changes with altitude"], explanation: "Mass is the amount of matter (invariant); weight W = mg depends on g, which changes from place to place.", difficulty: "EASY" },
  { text: "The force that keeps a satellite moving in its circular orbit is", correct: "The gravitational attraction of the earth, acting as the centripetal force", distractors: ["The thrust of its rockets", "Atmospheric pressure on its surface", "Its own magnetic field"], explanation: "Gravity provides the centripetal force that continuously bends the satellite's path into a circle.", difficulty: "MEDIUM" },
  { text: "Escape velocity depends on", correct: "The mass and radius of the planet the body is leaving", distractors: ["The mass of the escaping body", "The direction in which the body is launched", "The temperature of the planet's atmosphere"], explanation: "The minimum launch speed needed to escape depends only on the planet's mass and radius (the depth of its potential well), not on the mass of the escaping body.", difficulty: "HARD" },
];
const FIELD_W = [
  { m: 5 }, { m: 0.5 }, { m: 25 }, { m: 1.2 }, { m: 60 },
];
const FIELD_M = [
  { W: 80 }, { W: 350 }, { W: 2.5 },
];
const FIELD_MOON = [
  { m: 10 }, { m: 60 }, { m: 2.5 },
];
const FIELD_G = [
  { W: 60, m: 6 }, { W: 40, m: 10 }, { W: 48, m: 8 },
];
const FIELD_PLANET = [
  { s: "Mars, where g = 4 m/s²", m: 50, g: 4 },
  { s: "Jupiter, where g = 25 m/s²", m: 20, g: 25 },
];
function genField(rng) {
  const out = [];
  for (const r of FIELD_W) {
    const W = r.m * 10;
    out.push(numQ({ rng, topic: T_FIELD,
      text: `A body of mass ${f(r.m)} kg rests on the earth's surface (take g = 10 m/s²). Its weight is`,
      correct: `${f(W)} N`,
      wrongs: [`${f(r1(r.m / 10))} N`, `${f(r.m + 10)} N`, `${f(W * 2)} N`],
      explanation: `W = mg = ${f(r.m)} × 10 = ${f(W)} N.`,
      difficulty: "EASY" }));
  }
  for (const r of FIELD_M) {
    const m = r.W / 10;
    out.push(numQ({ rng, topic: T_FIELD,
      text: `A body whose weight is ${f(r.W)} N is measured at a place where g = 10 m/s². Its mass is`,
      correct: `${f(m)} kg`,
      wrongs: [`${f(r.W * 10)} kg`, `${f(m * 2)} kg`, `${f(m / 2)} kg`],
      explanation: `W = mg, so m = W ÷ g = ${f(r.W)} ÷ 10 = ${f(m)} kg.`,
      difficulty: "EASY" }));
  }
  for (const r of FIELD_MOON) {
    const W = r.m * 1.6;
    out.push(numQ({ rng, topic: T_FIELD,
      text: `A body of mass ${f(r.m)} kg is taken to the moon, where g = 1.6 m/s². Its weight on the moon is`,
      correct: `${f(W)} N`,
      wrongs: [`${f(r.m * 10)} N`, `${f(r.m * 16)} N`, `${f(r1(r.m / 1.6))} N`],
      explanation: `W = mg = ${f(r.m)} × 1.6 = ${f(W)} N.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of FIELD_G) {
    const g = r.W / r.m;
    out.push(numQ({ rng, topic: T_FIELD,
      text: `A body of mass ${f(r.m)} kg weighs ${f(r.W)} N at a certain place. The gravitational field strength there is`,
      correct: `${f(g)} N/kg`,
      wrongs: [`${f(r.W * r.m)} N/kg`, `${f(r1(r.m / r.W))} N/kg`, `${f(g * 2)} N/kg`],
      explanation: `g = W ÷ m = ${f(r.W)} ÷ ${f(r.m)} = ${f(g)} N/kg.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of FIELD_PLANET) {
    const W = r.m * r.g;
    out.push(numQ({ rng, topic: T_FIELD,
      text: `An astronaut of mass ${f(r.m)} kg lands on ${r.s}. The astronaut's weight there is`,
      correct: `${f(W)} N`,
      wrongs: [`${f(r.m * 10)} N`, `${f(r.m * r.g * 10)} N`, `${f(r1(r.m / r.g))} N`],
      explanation: `W = mg = ${f(r.m)} × ${f(r.g)} = ${f(W)} N.`,
      difficulty: "MEDIUM" }));
  }
  out.push(numQ({ rng, topic: T_FIELD,
    text: `A body weighs 400 N on the earth (g = 10 m/s²). Its weight on the moon, where g = 1.6 m/s², is`,
    correct: "64 N",
    wrongs: ["40 N", "6.4 N", "400 N"],
    explanation: "Weight is proportional to g: W_moon = 400 × (1.6 ÷ 10) = 64 N.",
    difficulty: "MEDIUM" }));
  out.push(numQ({ rng, topic: T_FIELD,
    text: `Given that the acceleration due to gravity on the moon is 1.6 m/s² and on the earth 10 m/s², a body's weight on the moon expressed as a fraction of its weight on the earth is`,
    correct: "0.16",
    wrongs: ["6.25", "0.016", "16"],
    explanation: "Fraction = g_moon ÷ g_earth = 1.6 ÷ 10 = 0.16 (about one-sixth).",
    difficulty: "HARD" }));
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 19. Radioactivity and Nuclear Physics
// ═════════════════════════════════════════════════════════════════════
const P_NUC = [
  ["Radioactivity", "the spontaneous decay of unstable nuclei with the emission of alpha particles, beta particles or gamma rays"],
  ["Alpha particle", "a helium nucleus (two protons and two neutrons) emitted from an unstable nucleus"],
  ["Beta particle", "a fast-moving electron emitted from a nucleus when a neutron changes into a proton"],
  ["Gamma ray", "a high-energy electromagnetic wave emitted from a nucleus, with no charge and no mass"],
  ["Half-life", "the time taken for half the atoms in a radioactive sample to decay"],
  ["Isotope", "one of two or more atoms having the same proton number but different neutron numbers"],
  ["Nuclear fission", "the splitting of a heavy nucleus into two lighter nuclei with the release of energy and neutrons"],
  ["Nuclear fusion", "the joining of two light nuclei to form a heavier nucleus with the release of energy"],
  ["Background radiation", "the natural radiation from cosmic rays and radioactive materials always present around us"],
  ["Ionisation", "the removal of electrons from atoms or molecules by radiation"],
  ["Activity", "the number of radioactive decays occurring per second in a source"],
  ["Becquerel", "the SI unit of activity, equal to one decay per second"],
  ["Decay constant", "the fraction of the atoms of a radioactive sample that decay per second"],
];
const HQ_NUC = [
  { text: "Which type of radiation is the most penetrating?", correct: "Gamma rays", distractors: ["Alpha particles", "Beta particles", "Protons"], explanation: "Alpha is stopped by paper, beta by a few millimetres of aluminium, while gamma needs thick lead or concrete.", difficulty: "EASY" },
  { text: "Gamma rays are not deflected by a magnetic field because they", correct: "Carry no electric charge", distractors: ["Move too slowly", "Have too large a mass", "Are magnetic monopoles"], explanation: "Only charged particles (alpha, beta) are deflected by magnetic fields; gamma rays are uncharged electromagnetic waves.", difficulty: "MEDIUM" },
  { text: "Carbon dating works because", correct: "The proportion of carbon-14 in a living thing is fixed, and after death it falls with carbon-14's known half-life", distractors: ["Carbon-14 changes into carbon-12 at a rate set by temperature", "Carbon-14 is produced by the decaying object", "All isotopes of carbon have the same half-life of 5730 years"], explanation: "Living organisms keep a constant carbon-14 level; after death the carbon-14 decays (half-life about 5730 years), so the remaining fraction dates the specimen.", difficulty: "MEDIUM" },
  { text: "A lead-lined box is used to store radioactive sources mainly because lead", correct: "Absorbs the radiation, reducing the dose to people nearby", distractors: ["Neutralises the radioactivity of the source", "Slows the half-life of the source", "Converts radiation into electricity"], explanation: "Dense materials like lead absorb alpha, beta and (partly) gamma radiation, shielding workers from ionising radiation.", difficulty: "EASY" },
];
const NUC_HL = [
  { N0: 800, T: 3, t: 9 }, { N0: 64, T: 5, t: 20 },
  { N0: 400, T: 2, t: 6 }, { N0: 1000, T: 10, t: 30 },
  { N0: 160, T: 8, t: 32 }, { N0: 32, T: 4, t: 8 },
  { N0: 480, T: 1, t: 4 }, { N0: 1600, T: 25, t: 100 },
];
const NUC_T = [
  { frac: 8, T: 2 }, { frac: 16, T: 10 }, { frac: 4, T: 5 }, { N0: 640, N: 40, T: 4 },
];
const NUC_FRAC = [
  { n: 3 }, { n: 4 }, { n: 2 },
];
const NUC_ALPHA = [
  { p: "²³⁸U", A: 238, Z: 92, ask: "mass", wrongs: ["238", "236", "230"] },
  { p: "²²⁶Ra", A: 226, Z: 88, ask: "mass", wrongs: ["226", "224", "218"] },
  { p: "²¹⁰Po", A: 210, Z: 84, ask: "atomic number", wrongs: ["84", "86", "80"] },
  { p: "²⁴²Pu", A: 242, Z: 94, ask: "mass", wrongs: ["242", "240", "234"] },
];
const NUC_BETA = [
  { p: "¹⁴C", A: 14, Z: 6, wrongs: ["6", "5", "8"] },
  { p: "⁹⁰Sr", A: 90, Z: 38, wrongs: ["38", "37", "40"] },
  { p: "³²P", A: 32, Z: 15, wrongs: ["15", "14", "17"] },
];
const NUC_COUNT = [
  { N0: 800, N: 25 }, { N0: 128, N: 2 },
];
const NUC_ACT = [
  { A0: 2400, n: 3, wrongs: [600, 150, 2100] },
  { A0: 480, n: 2, wrongs: [240, 60, 360] },
];
function genNuc(rng) {
  const out = [];
  for (const r of NUC_HL) {
    const n = r.t / r.T;
    const N = r.N0 / Math.pow(2, n);
    out.push(numQ({ rng, topic: T_NUC,
      text: `A radioactive sample initially contains ${f(r.N0)} atoms. After ${f(r.t)} ${r.t === 1 ? "day" : "days"} (half-life ${f(r.T)} ${r.T === 1 ? "day" : "days"}), the number of undecayed atoms is`,
      correct: `${f(N)}`,
      wrongs: [`${f(r.N0 / Math.pow(2, n - 1))}`, `${f(r.N0 / Math.pow(2, n + 1))}`, `${f(r.N0 - N)}`],
      explanation: `Number of half-lives = ${f(r.t)} ÷ ${f(r.T)} = ${f(n)}; atoms left = ${f(r.N0)} ÷ 2^${f(n)} = ${f(N)}.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of NUC_T.slice(0, 3)) {
    const t = Math.log2(r.frac) * r.T;
    out.push(numQ({ rng, topic: T_NUC,
      text: `The half-life of a substance is ${f(r.T)} ${r.T === 1 ? "day" : "days"}. The time taken for 1/${f(r.frac)} of its atoms to remain undecayed is`,
      correct: `${f(t)} ${t === 1 ? "day" : "days"}`,
      wrongs: [`${f(t / 2)} ${t === 1 ? "day" : "days"}`, `${f(t * 2)} ${t === 1 ? "day" : "days"}`, `${f(t - r.T)} ${t === 1 ? "day" : "days"}`],
      explanation: `1/${f(r.frac)} means ${f(Math.log2(r.frac))} half-lives, so t = ${f(Math.log2(r.frac))} × ${f(r.T)} = ${f(t)} ${t === 1 ? "day" : "days"}.`,
      difficulty: "MEDIUM" }));
  }
  const rT4 = NUC_T[3];
  {
    const n = Math.round(Math.log2(rT4.N0 / rT4.N));
    const t = n * rT4.T;
    out.push(numQ({ rng, topic: T_NUC,
      text: `A sample of ${f(rT4.N0)} g of a radioactive substance decays until ${f(rT4.N)} g remains (half-life ${f(rT4.T)} days). The time this takes is`,
      correct: `${f(t)} days`,
      wrongs: [`${f(t / 2)} days`, `${f(t * 2)} days`, `${f(t - rT4.T)} days`],
      explanation: `${f(rT4.N0)} ÷ ${f(rT4.N)} = ${f(Math.pow(2, n))} = 2^${f(n)}, so ${f(n)} half-lives have passed: t = ${f(n)} × ${f(rT4.T)} = ${f(t)} days.`,
      difficulty: "HARD" }));
  }
  for (const r of NUC_FRAC) {
    out.push(numQ({ rng, topic: T_NUC,
      text: `After ${f(r.n)} half-lives of a radioactive substance, the percentage of the original sample still undecayed is`,
      correct: `${f((1 / Math.pow(2, r.n)) * 100)}%`,
      wrongs: [`${f((1 / Math.pow(2, r.n - 1)) * 100)}%`, `${f((1 / Math.pow(2, r.n + 1)) * 100)}%`, `${f(100 - (1 / Math.pow(2, r.n)) * 100)}%`],
      explanation: `Fraction remaining = (1/2)^${f(r.n)} = 1/${f(Math.pow(2, r.n))}, i.e. ${f((1 / Math.pow(2, r.n)) * 100)}% of the original atoms.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of NUC_ALPHA) {
    if (r.ask === "mass") {
      out.push(numQ({ rng, topic: T_NUC,
        text: `${r.p} decays by alpha emission. The mass number of the daughter nucleus is`,
        correct: `${r.A - 4}`,
        wrongs: r.wrongs,
        explanation: `An alpha particle is a helium nucleus with mass number 4, so the mass number falls by 4: ${r.A} − 4 = ${r.A - 4}.`,
        difficulty: "MEDIUM" }));
    } else {
      out.push(numQ({ rng, topic: T_NUC,
        text: `${r.p} decays by alpha emission. The atomic number of the daughter nucleus is`,
        correct: `${r.Z - 2}`,
        wrongs: r.wrongs,
        explanation: `An alpha particle carries two protons, so the atomic number falls by 2: ${r.Z} − 2 = ${r.Z - 2}.`,
        difficulty: "MEDIUM" }));
    }
  }
  for (const r of NUC_BETA) {
    out.push(numQ({ rng, topic: T_NUC,
      text: `${r.p} decays by beta emission. The atomic number of the daughter nucleus is`,
      correct: `${r.Z + 1}`,
      wrongs: r.wrongs,
      explanation: `In beta decay a neutron changes into a proton, so the atomic number rises by 1: ${r.Z} + 1 = ${r.Z + 1}.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of NUC_COUNT) {
    const n = Math.round(Math.log2(r.N0 / r.N));
    out.push(numQ({ rng, topic: T_NUC,
      text: `A radioactive sample decays from ${f(r.N0)} atoms to ${f(r.N)} atoms. The number of half-lives that have elapsed is`,
      correct: `${n}`,
      wrongs: [`${n - 1}`, `${n + 1}`, `${n - 2}`],
      explanation: `${f(r.N0)} ÷ ${f(r.N)} = ${Math.pow(2, n)} = 2^${n}, so ${n} half-lives have elapsed.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of NUC_ACT) {
    const A = r.A0 / Math.pow(2, r.n);
    out.push(numQ({ rng, topic: T_NUC,
      text: `A source has an initial activity of ${f(r.A0)} Bq. After ${f(r.n)} half-lives its activity is`,
      correct: `${f(A)} Bq`,
      wrongs: r.wrongs.map((w) => `${f(w)} Bq`),
      explanation: `Activity falls by half each half-life: ${f(r.A0)} ÷ 2^${f(r.n)} = ${f(A)} Bq.`,
      difficulty: "MEDIUM" }));
  }
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 20. Simple AC Circuits
// ═════════════════════════════════════════════════════════════════════
const P_AC = [
  ["Alternating current", "a current that reverses its direction of flow periodically"],
  ["Peak value", "the maximum instantaneous value of an alternating current or voltage"],
  ["Root-mean-square value", "the value of the steady direct current that produces the same heating effect as the alternating current"],
  ["Cycle", "one complete set of positive and negative values of an alternating quantity"],
  ["Capacitor", "a component that stores electric charge and energy between two plates"],
  ["Inductor", "a coil that opposes any change in current and stores energy in its magnetic field"],
  ["Capacitive reactance", "the opposition a capacitor offers to alternating current"],
  ["Inductive reactance", "the opposition an inductor offers to alternating current"],
  ["Impedance", "the total opposition of a circuit to alternating current, combining resistance and reactance"],
  ["Rectification", "the conversion of alternating current into direct current"],
];
const HQ_AC = [
  { text: "The r.m.s. value of an alternating voltage is used because it", correct: "Gives the steady voltage that would deliver the same power or heating effect", distractors: ["Is always the largest value the supply reaches", "Is the value shown on an oscilloscope screen", "Makes the frequency easier to measure"], explanation: "The r.m.s. value equals the DC voltage that would produce the same heating in a resistor, so power calculations use Vrms and Irms.", difficulty: "MEDIUM" },
  { text: "As the frequency of the supply increases, the capacitive reactance of a capacitor", correct: "Decreases", distractors: ["Increases", "Stays the same", "Becomes infinite"], explanation: "Xc = 1 ÷ 2πfC: a higher frequency means faster charge reversals and less opposition, so the capacitor passes high-frequency signals more easily.", difficulty: "MEDIUM" },
  { text: "As the frequency of the supply increases, the inductive reactance of an inductor", correct: "Increases", distractors: ["Decreases", "Stays the same", "Becomes zero"], explanation: "XL = 2πfL: higher frequency means faster current changes and greater back-e.m.f., so the inductor opposes the current more.", difficulty: "MEDIUM" },
  { text: "The 240 V quoted for domestic mains supply in Nigeria is", correct: "The root-mean-square value of the alternating voltage", distractors: ["The peak value of the alternating voltage", "The average value over half a cycle", "The peak-to-peak value"], explanation: "Mains voltages are always quoted as r.m.s. values; the peak value is 240 × √2 ≈ 339 V.", difficulty: "MEDIUM" },
  { text: "Rectification in a power supply is achieved using", correct: "Diodes, which allow current to pass in one direction only", distractors: ["Capacitors, which store the alternating charge", "Resistors, which reduce the current steadily", "Inductors, which reverse the current smoothly"], explanation: "Diodes conduct in one direction only, so they convert the alternating current into pulsating direct current.", difficulty: "MEDIUM" },
];
const AC_VRMS = [
  { Vp: 141.4 }, { Vp: 282.8 }, { Vp: 70.7 },
];
const AC_VPEAK = [
  { V: 100 }, { V: 200 },
];
const AC_IRMS = [
  { Ip: 14.1 }, { Ip: 28.3 },
];
const AC_IPEAK = [
  { I: 10 }, { I: 20 },
];
const AC_XC = [
  { V: 240, X: 120 }, { V: 240, X: 80 }, { V: 200, X: 50 }, { V: 12, X: 2.4 },
];
const AC_XL = [
  { V: 240, X: 40 }, { V: 100, X: 50 }, { V: 240, X: 12 },
];
const AC_XLF = [
  { f: 50, L: 0.2 }, { f: 50, L: 0.5 }, { f: 100, L: 0.05 },
];
const AC_XCF = [
  { f: 50, C: 63.66 }, { f: 100, C: 15.92 },
];
const AC_F = [
  { t: 0.02 }, { t: 0.01 },
];
const AC_T = [{ f: 25 }];
const AC_CYC = [
  { n: 3600, t: 60 }, { n: 750, t: 25 },
];
function genAC(rng) {
  const out = [];
  for (const r of AC_VRMS) {
    const V = r1(r.Vp / Math.SQRT2);
    out.push(numQ({ rng, topic: T_AC,
      text: `The peak value of an alternating voltage is ${f(r.Vp)} V. Its r.m.s. value (Vrms = Vpeak ÷ √2) is`,
      correct: `${f(V)} V`,
      wrongs: [`${f(r1(r.Vp * Math.SQRT2))} V`, `${f(r1(r.Vp / 2))} V`, `${f(r.Vp)} V`],
      explanation: `Vrms = Vpeak ÷ √2 = ${f(r.Vp)} ÷ 1.414 = ${f(V)} V.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of AC_VPEAK) {
    const Vp = r1(r.V * Math.SQRT2);
    out.push(numQ({ rng, topic: T_AC,
      text: `An alternating voltage has an r.m.s. value of ${f(r.V)} V. Its peak value (Vpeak = Vrms × √2) is`,
      correct: `${f(Vp)} V`,
      wrongs: [`${f(r1(r.V / Math.SQRT2))} V`, `${f(r.V * 2)} V`, `${f(r.V)} V`],
      explanation: `Vpeak = Vrms × √2 = ${f(r.V)} × 1.414 = ${f(Vp)} V.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of AC_IRMS) {
    const I = r1(r.Ip / Math.SQRT2);
    out.push(numQ({ rng, topic: T_AC,
      text: `The peak value of an alternating current is ${f(r.Ip)} A. Its r.m.s. value (Irms = Ipeak ÷ √2) is`,
      correct: `${f(I)} A`,
      wrongs: [`${f(r1(r.Ip * Math.SQRT2))} A`, `${f(r1(r.Ip / 2))} A`, `${f(r.Ip)} A`],
      explanation: `Irms = Ipeak ÷ √2 = ${f(r.Ip)} ÷ 1.414 = ${f(I)} A.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of AC_IPEAK) {
    const Ip = r1(r.I * Math.SQRT2);
    out.push(numQ({ rng, topic: T_AC,
      text: `An alternating current has an r.m.s. value of ${f(r.I)} A. Its peak value (Ipeak = Irms × √2) is`,
      correct: `${f(Ip)} A`,
      wrongs: [`${f(r1(r.I / Math.SQRT2))} A`, `${f(r.I * 2)} A`, `${f(r.I)} A`],
      explanation: `Ipeak = Irms × √2 = ${f(r.I)} × 1.414 = ${f(Ip)} A.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of AC_XC) {
    const I = r.V / r.X;
    out.push(numQ({ rng, topic: T_AC,
      text: `A capacitor of reactance ${f(r.X)} Ω is connected across a ${f(r.V)} V alternating supply. The current that flows is`,
      correct: `${f(I)} A`,
      wrongs: [`${f(r.V * r.X)} A`, `${f(r1(r.X / r.V))} A`, `${f(I * 2)} A`],
      explanation: `I = V ÷ Xc = ${f(r.V)} ÷ ${f(r.X)} = ${f(I)} A.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of AC_XL) {
    const I = r.V / r.X;
    out.push(numQ({ rng, topic: T_AC,
      text: `An inductor of reactance ${f(r.X)} Ω is connected across a ${f(r.V)} V alternating supply. The current that flows is`,
      correct: `${f(I)} A`,
      wrongs: [`${f(r.V * r.X)} A`, `${f(r1(r.X / r.V))} A`, `${f(I / 2)} A`],
      explanation: `I = V ÷ XL = ${f(r.V)} ÷ ${f(r.X)} = ${f(I)} A.`,
      difficulty: "MEDIUM" }));
  }
  for (const r of AC_XLF) {
    const X = r1(2 * Math.PI * r.f * r.L);
    out.push(numQ({ rng, topic: T_AC,
      text: `An inductor of inductance ${f(r.L)} H works on a ${f(r.f)} Hz supply. Its inductive reactance (XL = 2πfL) is`,
      correct: `${f(X)} Ω`,
      wrongs: [`${f(X * 2)} Ω`, `${f(X / 2)} Ω`, `${f(r1(2 * Math.PI * r.L))} Ω`],
      explanation: `XL = 2πfL = 2π × ${f(r.f)} × ${f(r.L)} ≈ ${f(X)} Ω.`,
      difficulty: "HARD" }));
  }
  for (const r of AC_XCF) {
    const X = r1(1 / (2 * Math.PI * r.f * r.C * 1e-6));
    out.push(numQ({ rng, topic: T_AC,
      text: `A capacitor of capacitance ${f(r.C)} μF works on a ${f(r.f)} Hz supply. Its capacitive reactance (Xc = 1 ÷ 2πfC) is`,
      correct: `${f(X)} Ω`,
      wrongs: [`${f(X * 2)} Ω`, `${f(X / 2)} Ω`, `${f(r1(2 * Math.PI * r.f * r.C * 1e-6))} Ω`],
      explanation: `Xc = 1 ÷ (2πfC) = 1 ÷ (2π × ${f(r.f)} × ${f(r.C)} × 10⁻⁶) ≈ ${f(X)} Ω.`,
      difficulty: "HARD" }));
  }
  for (const r of AC_F) {
    const fr = 1 / r.t;
    out.push(numQ({ rng, topic: T_AC,
      text: `An alternating current completes one cycle every ${f(r.t)} s. Its frequency is`,
      correct: `${f(fr)} Hz`,
      wrongs: [`${f(r.t)} Hz`, `${f(fr * 2)} Hz`, `${f(fr / 2)} Hz`],
      explanation: `f = 1 ÷ T = 1 ÷ ${f(r.t)} = ${f(fr)} Hz.`,
      difficulty: "EASY" }));
  }
  for (const r of AC_T) {
    const T = 1 / r.f;
    out.push(numQ({ rng, topic: T_AC,
      text: `An alternating voltage has a frequency of ${f(r.f)} Hz. Its period is`,
      correct: `${f(T)} s`,
      wrongs: [`${f(r.f)} s`, `${f(T * 2)} s`, `${f(T / 2)} s`],
      explanation: `T = 1 ÷ f = 1 ÷ ${f(r.f)} = ${f(T)} s.`,
      difficulty: "EASY" }));
  }
  for (const r of AC_CYC) {
    const fr = r.n / r.t;
    out.push(numQ({ rng, topic: T_AC,
      text: `An alternator produces ${f(r.n)} complete cycles in ${f(r.t)} s. The frequency of the alternating voltage is`,
      correct: `${f(fr)} Hz`,
      wrongs: [`${f(r1(r.t / r.n))} Hz`, `${f(r.n * r.t)} Hz`, `${f(fr * 2)} Hz`],
      explanation: `Frequency = cycles ÷ time = ${f(r.n)} ÷ ${f(r.t)} = ${f(fr)} Hz.`,
      difficulty: "EASY" }));
  }
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// Subject-wide pair pool (distractor source for pairQuestions)
// ═════════════════════════════════════════════════════════════════════
const ALL_PAIRS = [
  ...P_MEAS, ...P_MOTION, ...P_NEWTON, ...P_WEP, ...P_MACH, ...P_HEAT,
  ...P_GAS, ...P_WAVE, ...P_SOUND, ...P_MIRROR, ...P_LENS, ...P_CUR,
  ...P_CIRC, ...P_ELEC, ...P_MAG, ...P_PRESS, ...P_ELAST, ...P_FIELD,
  ...P_NUC, ...P_AC,
];

export function generate() {
  const rng = mulberry32(hashSeed("physics"));
  const pool = ALL_PAIRS;
  return [
    ...buildTopic(rng, T_MEAS, P_MEAS, pool, HQ_MEAS, genMeas(rng)),
    ...buildTopic(rng, T_MOTION, P_MOTION, pool, HQ_MOTION, genMotion(rng)),
    ...buildTopic(rng, T_NEWTON, P_NEWTON, pool, HQ_NEWTON, genNewton(rng)),
    ...buildTopic(rng, T_WEP, P_WEP, pool, HQ_WEP, genWEP(rng)),
    ...buildTopic(rng, T_MACH, P_MACH, pool, HQ_MACH, genMach(rng)),
    ...buildTopic(rng, T_HEAT, P_HEAT, pool, HQ_HEAT, genHeat(rng)),
    ...buildTopic(rng, T_GAS, P_GAS, pool, HQ_GAS, genGas(rng)),
    ...buildTopic(rng, T_WAVE, P_WAVE, pool, HQ_WAVE, genWave(rng)),
    ...buildTopic(rng, T_SOUND, P_SOUND, pool, HQ_SOUND, genSound(rng)),
    ...buildTopic(rng, T_MIRROR, P_MIRROR, pool, HQ_MIRROR, genMirror(rng)),
    ...buildTopic(rng, T_LENS, P_LENS, pool, HQ_LENS, genLens(rng)),
    ...buildTopic(rng, T_CUR, P_CUR, pool, HQ_CUR, genCur(rng)),
    ...buildTopic(rng, T_CIRC, P_CIRC, pool, HQ_CIRC, genCirc(rng)),
    ...buildTopic(rng, T_ELEC, P_ELEC, pool, HQ_ELEC, genElec(rng)),
    ...buildTopic(rng, T_MAG, P_MAG, pool, HQ_MAG, genMag(rng)),
    ...buildTopic(rng, T_PRESS, P_PRESS, pool, HQ_PRESS, genPress(rng)),
    ...buildTopic(rng, T_ELAST, P_ELAST, pool, HQ_ELAST, genElast(rng)),
    ...buildTopic(rng, T_FIELD, P_FIELD, pool, HQ_FIELD, genField(rng)),
    ...buildTopic(rng, T_NUC, P_NUC, pool, HQ_NUC, genNuc(rng)),
    ...buildTopic(rng, T_AC, P_AC, pool, HQ_AC, genAC(rng)),
  ];
}
