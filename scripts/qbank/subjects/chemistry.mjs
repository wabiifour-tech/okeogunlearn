// ═══════════════════════════════════════════════════════════════════
// Chemistry — WAEC/NECO-standard question bank (Oke Ogun Practice)
// Deterministic: every question is generated from mulberry32(hashSeed("chemistry")).
// No Math.random anywhere: all sampling flows through the seeded rng.
// All molar masses and calculation numbers are computed IN CODE from the
// relative-atomic-mass table below (WAEC values).
// ═══════════════════════════════════════════════════════════════════
import { mulberry32, hashSeed, pick, sampleN, mkQ, numQ, pairQuestions } from "../engine.mjs";
import { hardExtra } from "../hard-extra.mjs";

export const slug = "chemistry";

const rng = mulberry32(hashSeed("chemistry"));

// ── canonical curriculum topic titles (scripts/qbank/curriculum.mjs) ──
const T_PNM = "Particulate Nature of Matter";
const T_ATOM = "Atomic Structure and Periodicity";
const T_BOND = "Chemical Bonding";
const T_STOICH = "Stoichiometry and the Mole Concept";
const T_GAS = "States of Matter and Gas Laws";
const T_SEP = "Separation Techniques";
const T_ABS = "Acids, Bases and Salts";
const T_REDOX = "Redox Reactions";
const T_ELEC = "Electrolysis";
const T_EN = "Energy and Chemical Reactions";
const T_RATE = "Rates of Reaction and Equilibrium";
const T_ENV = "Air, Water and Environmental Chemistry";
const T_METAL = "Metals and Their Compounds";
const T_NONMETAL = "Non-metals and Their Compounds";
const T_HC = "Organic Chemistry: Hydrocarbons";
const T_FUNC = "Organic Chemistry: Functional Groups";
const T_QUAL = "Qualitative Analysis";
const T_IND = "Chemical Industry";

// ── data table: relative atomic masses (WAEC values) ─────────────────
const A = { H: 1, He: 4, Li: 7, Be: 9, B: 11, C: 12, N: 14, O: 16, F: 19, Ne: 20, Na: 23, Mg: 24, Al: 27, Si: 28, P: 31, S: 32, Cl: 35.5, Ar: 40, K: 39, Ca: 40, Ti: 48, Cr: 52, Mn: 55, Fe: 56, Co: 59, Ni: 59, Cu: 64, Zn: 65, Br: 80, Ag: 108, Sn: 119, I: 127, Ba: 137, Pb: 207 };

// ── formula → molar mass (handles subscripts, parentheses, · hydrates) ──
const SUBS = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9" };
function fm(formula) {
  const norm = String(formula).replace(/[₀-₉]/g, (ch) => SUBS[ch]);
  function parse(s) {
    let i = 0;
    function count() {
      const d = s.slice(i).match(/^\d+/);
      if (d) { i += d[0].length; return Number(d[0]); }
      return 1;
    }
    function group(stop) {
      let total = 0;
      while (i < s.length) {
        if (stop && s[i] === stop) { i += 1; break; }
        if (s[i] === "(") { i += 1; total += group(")") * count(); }
        else {
          const el = s.slice(i).match(/^[A-Z][a-z]?/);
          if (!el || A[el[0]] === undefined) throw new Error(`unknown element in "${formula}"`);
          i += el[0].length;
          total += A[el[0]] * count();
        }
      }
      return total;
    }
    return group(null);
  }
  return norm.split("·").reduce((sum, part) => {
    const m = part.match(/^(\d+)(.*)$/);
    const mult = m ? Number(m[1]) : 1;
    return sum + mult * parse(m ? m[2] : part);
  }, 0);
}

// ── deterministic formatting helpers (no Math.random) ────────────────
function r1(n) { return Math.round(n * 10) / 10; }
function r3(n) { return Math.round(n * 1000) / 1000; }
function f(n) {
  const r = r3(n);
  if (Number.isInteger(r)) return Math.abs(r) >= 10000 ? r.toLocaleString("en-US") : String(r);
  return String(r);
}
const SUPS = { "-": "⁻", "+": "⁺", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
function sup(s) { return String(s).split("").map((c) => SUPS[c] ?? c).join(""); }
function sci(n) {
  if (n === 0) return "0";
  const e = Math.floor(Math.log10(Math.abs(n)));
  const m = Math.round((n / Math.pow(10, e)) * 10) / 10;
  return `${m} × 10${sup(e)}`;
}

// ═════════════════════════════════════════════════════════════════════
// CALCULATION FACTORIES (WAEC core numeracy) — numbers computed in code
// ═════════════════════════════════════════════════════════════════════
const L = 6.0e23;

function qMolMass(rng, topic, compound, m, diff = "MEDIUM") {
  const M = fm(compound);
  const n = r3(m / M);
  return numQ({ rng, topic,
    text: `How many moles are present in ${f(m)} g of ${compound}? (Molar mass of ${compound} = ${f(M)} g/mol)`,
    correct: f(n),
    wrongs: [f(r3(M / m)), f(r3(n / 2)), f(r3(n * 2))],
    explanation: `n = m/M = ${f(m)} g ÷ ${f(M)} g/mol = ${f(n)} mol.`,
    difficulty: diff });
}

function qMassMol(rng, topic, compound, n, diff = "MEDIUM") {
  const M = fm(compound);
  const m = r3(n * M);
  return numQ({ rng, topic,
    text: `What is the mass of ${f(n)} mol of ${compound}? (Molar mass of ${compound} = ${f(M)} g/mol)`,
    correct: f(m),
    wrongs: [f(r3(M / n)), f(r3(n / M)), f(r3(m / 2))],
    explanation: `m = n × M = ${f(n)} mol × ${f(M)} g/mol = ${f(m)} g.`,
    difficulty: diff });
}

function qMolarMassAsk(rng, topic, compound, diff = "EASY") {
  const M = fm(compound);
  return numQ({ rng, topic,
    text: `What is the molar mass of ${compound}?`,
    correct: f(M),
    wrongs: [f(M * 2), f(r3(M / 2)), f(r3(M + 10))],
    explanation: `Adding the relative atomic masses of all the atoms in one formula unit of ${compound}: molar mass = ${f(M)} g/mol.`,
    difficulty: diff });
}

function qMolVolSTP(rng, topic, V, diff = "MEDIUM") {
  const n = r3(V / 22.4);
  return numQ({ rng, topic,
    text: `How many moles of a gas occupy ${f(V)} dm³ at s.t.p.? (Molar volume at s.t.p. = 22.4 dm³/mol)`,
    correct: f(n),
    wrongs: [f(r3(V / 24)), f(r3(22.4 / V)), f(r3(n * 2))],
    explanation: `n = V/Vm = ${f(V)} dm³ ÷ 22.4 dm³/mol = ${f(n)} mol.`,
    difficulty: diff });
}

function qVolMolSTP(rng, topic, n, diff = "MEDIUM") {
  const V = r3(n * 22.4);
  return numQ({ rng, topic,
    text: `What volume does ${f(n)} mol of a gas occupy at s.t.p.? (Molar volume at s.t.p. = 22.4 dm³/mol)`,
    correct: f(V),
    wrongs: [f(r3(n * 24)), f(r3(n / 22.4)), f(r3(V * 2))],
    explanation: `V = n × Vm = ${f(n)} mol × 22.4 dm³/mol = ${f(V)} dm³.`,
    difficulty: diff });
}

function qMolVolRoom(rng, topic, V, diff = "MEDIUM") {
  const n = r3(V / 24);
  return numQ({ rng, topic,
    text: `How many moles of a gas occupy ${f(V)} dm³ at room temperature? (Molar volume at room temperature = 24 dm³/mol)`,
    correct: f(n),
    wrongs: [f(r3(V / 22.4)), f(r3(V * 24)), f(r3(n * 2))],
    explanation: `n = V/Vm = ${f(V)} dm³ ÷ 24 dm³/mol = ${f(n)} mol.`,
    difficulty: diff });
}

function qParticles(rng, topic, substance, n, word, diff = "MEDIUM") {
  const N = n * L;
  return numQ({ rng, topic,
    text: `How many ${word} are present in ${f(n)} mol of ${substance}? (Avogadro's number = 6.0 × 10²³ per mole)`,
    correct: `${sci(N)} ${word}`,
    wrongs: [`${sci(N * 10)} ${word}`, `${sci(N / 10)} ${word}`, `${sci(N * 2)} ${word}`],
    explanation: `N = n × L = ${f(n)} mol × 6.0 × 10²³ = ${sci(N)} ${word}.`,
    difficulty: diff });
}

function qConcMol(rng, topic, solute, n, Vcm3, diff = "MEDIUM") {
  const C = r3(n / (Vcm3 / 1000));
  return numQ({ rng, topic,
    text: `${f(n)} mol of ${solute} is dissolved in water to make ${f(Vcm3)} cm³ of solution. What is the concentration of the solution in mol/dm³?`,
    correct: f(C),
    wrongs: [f(r3(n / Vcm3)), f(r3(n / (Vcm3 * 1000))), f(r3(C * 10))],
    explanation: `C = n/V = ${f(n)} mol ÷ ${(Vcm3 / 1000)} dm³ = ${f(C)} mol/dm³.`,
    difficulty: diff });
}

function qConcG(rng, topic, solute, m, Vdm3, diff = "MEDIUM") {
  const cg = r3(m / Vdm3);
  return numQ({ rng, topic,
    text: `${f(m)} g of ${solute} is dissolved to give ${f(Vdm3)} dm³ of solution. What is the concentration of the solution in g/dm³?`,
    correct: f(cg),
    wrongs: [f(r3(Vdm3 / m)), f(r3(m * Vdm3)), f(r3(cg / 2))],
    explanation: `Concentration (g/dm³) = mass ÷ volume = ${f(m)} g ÷ ${f(Vdm3)} dm³ = ${f(cg)} g/dm³.`,
    difficulty: diff });
}

function qMolConc(rng, topic, C, Vcm3, diff = "MEDIUM") {
  const n = r3((C * Vcm3) / 1000);
  return numQ({ rng, topic,
    text: `How many moles of solute are present in ${f(Vcm3)} cm³ of a ${f(C)} mol/dm³ solution?`,
    correct: f(n),
    wrongs: [f(r3(C / Vcm3)), f(r3(C * Vcm3)), f(r3(n * 2))],
    explanation: `n = C × V = ${f(C)} mol/dm³ × ${(Vcm3 / 1000)} dm³ = ${f(n)} mol.`,
    difficulty: diff });
}

function qMolFromGConc(rng, topic, compound, cg, diff = "MEDIUM") {
  const M = fm(compound);
  const C = r3(cg / M);
  return numQ({ rng, topic,
    text: `A solution of ${compound} contains ${f(cg)} g of the compound per dm³ of solution. What is its concentration in mol/dm³? (Molar mass of ${compound} = ${f(M)} g/mol)`,
    correct: f(C),
    wrongs: [f(r3(cg * M)), f(r3(M / cg)), f(r3(C * 2))],
    explanation: `C (mol/dm³) = mass concentration ÷ molar mass = ${f(cg)} g/dm³ ÷ ${f(M)} g/mol = ${f(C)} mol/dm³.`,
    difficulty: diff });
}

function qDilution(rng, topic, C1, V1, C2, diff = "MEDIUM") {
  const V2 = r3((C1 * V1) / C2);
  return numQ({ rng, topic,
    text: `What volume of ${f(C2)} mol/dm³ solution can be prepared by diluting ${f(V1)} cm³ of ${f(C1)} mol/dm³ solution with water?`,
    correct: f(V2),
    wrongs: [f(r3((C2 * V1) / C1)), f(r3(V2 * 2)), f(r3(V1 * 2))],
    explanation: `C₁V₁ = C₂V₂ → V₂ = C₁V₁/C₂ = (${f(C1)} × ${f(V1)}) ÷ ${f(C2)} = ${f(V2)} cm³.`,
    difficulty: diff });
}

function qPctMass(rng, topic, label, unitMass, count, compound, diff = "MEDIUM") {
  const M = fm(compound);
  const pct = r3((100 * count * unitMass) / M);
  const wrongs = count === 1
    ? [f(r3(100 - pct)), f(r3(pct / 2)), f(r3(pct * 1.5))]
    : [f(r3((100 * unitMass) / M)), f(r3(100 - pct)), f(r3(pct / 2))];
  return numQ({ rng, topic,
    text: `Calculate the percentage by mass of ${label} in ${compound}. (Molar mass of ${compound} = ${f(M)} g/mol)`,
    correct: f(pct),
    wrongs,
    explanation: `% ${label} = (mass of ${label} in 1 mol ÷ molar mass) × 100 = (${count} × ${f(unitMass)}) ÷ ${f(M)} × 100 = ${f(pct)}%.`,
    difficulty: diff });
}

function qPctWater(rng, topic, hydrate, nWater, diff = "MEDIUM") {
  const M = fm(hydrate);
  const pct = r3((100 * 18 * nWater) / M);
  return numQ({ rng, topic,
    text: `Calculate the percentage by mass of water of crystallization in ${hydrate}. (Molar mass of ${hydrate} = ${f(M)} g/mol)`,
    correct: f(pct),
    wrongs: [f(r3(100 - pct)), f(r3(pct / 2)), f(r3(pct * 1.5))],
    explanation: `% water = (mass of water in 1 mol ÷ molar mass) × 100 = (${18 * nWater} ÷ ${f(M)}) × 100 = ${f(pct)}%.`,
    difficulty: diff });
}

function qWaterLost(rng, topic, hydrate, nWater, sample, diff = "HARD") {
  const M = fm(hydrate);
  const lost = r3((sample * 18 * nWater) / M);
  return numQ({ rng, topic,
    text: `${f(sample)} g of ${hydrate} is heated to constant mass. What mass of water of crystallization is driven off? (Molar mass of ${hydrate} = ${f(M)} g/mol)`,
    correct: f(lost),
    wrongs: [f(r3(lost * 2)), f(r3(lost / 2)), f(r3(sample - lost))],
    explanation: `Fraction of water = (${18 * nWater} ÷ ${f(M)}); water lost = ${f(sample)} × ${18 * nWater} ÷ ${f(M)} = ${f(lost)} g.`,
    difficulty: diff });
}

function qPctYield(rng, topic, theoretical, actual, diff = "MEDIUM") {
  const y = r3((100 * actual) / theoretical);
  return numQ({ rng, topic,
    text: `In a reaction, the theoretical yield of the product is ${f(theoretical)} g but only ${f(actual)} g was actually obtained. What is the percentage yield?`,
    correct: f(y),
    wrongs: [f(r3((100 * theoretical) / actual)), f(r3(theoretical - actual)), f(r3(y / 2))],
    explanation: `% yield = (actual yield ÷ theoretical yield) × 100 = (${f(actual)} ÷ ${f(theoretical)}) × 100 = ${f(y)}%.`,
    difficulty: diff });
}

function qBoyle(rng, topic, P1, V1, P2, diff = "MEDIUM") {
  const V2 = r3((P1 * V1) / P2);
  return numQ({ rng, topic,
    text: `A gas occupies ${f(V1)} dm³ at a pressure of ${f(P1)} atm. What volume will it occupy at a pressure of ${f(P2)} atm, if the temperature remains constant?`,
    correct: f(V2),
    wrongs: [f(r3((P2 * V1) / P1)), f(r3(V1 / P2)), f(r3(V2 * 2))],
    explanation: `Boyle's law: P₁V₁ = P₂V₂ → V₂ = P₁V₁/P₂ = (${f(P1)} × ${f(V1)}) ÷ ${f(P2)} = ${f(V2)} dm³.`,
    difficulty: diff });
}

function qCharles(rng, topic, V1, T1c, T2c, diff = "MEDIUM") {
  const T1 = T1c + 273, T2 = T2c + 273;
  const V2 = r3((V1 * T2) / T1);
  return numQ({ rng, topic,
    text: `A gas occupies ${f(V1)} dm³ at ${f(T1c)} °C. What volume will it occupy at ${f(T2c)} °C, if the pressure remains constant?`,
    correct: f(V2),
    wrongs: [f(r3((V1 * T2c) / T1c)), f(r3((V1 * T1) / T2)), f(r3(V2 * 2))],
    explanation: `Charles' law: V₁/T₁ = V₂/T₂ with T in kelvin → V₂ = V₁T₂/T₁ = (${f(V1)} × ${T2}) ÷ ${T1} = ${f(V2)} dm³.`,
    difficulty: diff });
}

function qPressureLaw(rng, topic, P1, T1c, T2c, diff = "MEDIUM") {
  const T1 = T1c + 273, T2 = T2c + 273;
  const P2 = r3((P1 * T2) / T1);
  return numQ({ rng, topic,
    text: `A gas exerting a pressure of ${f(P1)} atm at ${f(T1c)} °C is heated to ${f(T2c)} °C at constant volume. What is its new pressure?`,
    correct: f(P2),
    wrongs: [f(r3((P1 * T2c) / T1c)), f(r3((P1 * T1) / T2)), f(r3(P2 * 2))],
    explanation: `Pressure law: P₁/T₁ = P₂/T₂ with T in kelvin → P₂ = P₁T₂/T₁ = (${f(P1)} × ${T2}) ÷ ${T1} = ${f(P2)} atm.`,
    difficulty: diff });
}

function qCombined(rng, topic, V1, P1, T1c, P2, T2c, diff = "HARD") {
  const T1 = T1c + 273, T2 = T2c + 273;
  const V2 = r3((P1 * V1 * T2) / (P2 * T1));
  return numQ({ rng, topic,
    text: `A gas occupies ${f(V1)} dm³ at ${f(P1)} atm and ${f(T1c)} °C. What volume will it occupy at ${f(P2)} atm and ${f(T2c)} °C?`,
    correct: f(V2),
    wrongs: [f(r3((P1 * V1 * T2c) / (P2 * T1c))), f(r3((P2 * V1 * T2) / (P1 * T1))), f(r3(V2 / 2))],
    explanation: `Combined gas law: P₁V₁/T₁ = P₂V₂/T₂ (T in kelvin) → V₂ = P₁V₁T₂/(P₂T₁) = (${f(P1)} × ${f(V1)} × ${T2}) ÷ (${f(P2)} × ${T1}) = ${f(V2)} dm³.`,
    difficulty: diff });
}

function qKelvinC(rng, topic, c, diff = "EASY") {
  const K = c + 273;
  return numQ({ rng, topic,
    text: `Convert ${f(c)} °C to kelvin.`,
    correct: K,
    wrongs: [f(c), K + 273, K - 100],
    explanation: `T(K) = T(°C) + 273 = ${f(c)} + 273 = ${K} K.`,
    difficulty: diff });
}

function qCKelvin(rng, topic, K, diff = "EASY") {
  return numQ({ rng, topic,
    text: `Convert ${K} K to degrees Celsius.`,
    correct: K - 273,
    wrongs: [K, K + 273, K - 100],
    explanation: `T(°C) = T(K) − 273 = ${K} − 273 = ${K - 273} °C.`,
    difficulty: diff });
}

function qPVnRT(rng, topic, n, T, P, diff = "HARD") {
  const Vm3 = (n * 8.31 * T) / P;
  const V = r1(Vm3 * 1000);
  return numQ({ rng, topic,
    text: `What volume, in dm³, does ${f(n)} mol of an ideal gas occupy at ${f(T)} K and ${f(P / 1000)} kPa? (R = 8.31 J/mol/K; PV = nRT)`,
    correct: f(V),
    wrongs: [f(r1(V / 2)), f(r1(V * 2)), f(r1((n * 8.31 * 300 * 1000) / P))],
    explanation: `PV = nRT → V = nRT/P = (${f(n)} × 8.31 × ${f(T)}) ÷ ${f(P)} m³ = ${f(r3(Vm3))} m³ = ${f(V)} dm³ (1 m³ = 1000 dm³).`,
    difficulty: diff });
}

function qGraham(rng, topic, MA, MB, diff = "MEDIUM") {
  const ratio = Math.sqrt(MB / MA);
  return numQ({ rng, topic,
    text: `Gas A has a relative molecular mass of ${f(MA)} and gas B has a relative molecular mass of ${f(MB)}. What is the ratio of their rates of diffusion, rA : rB? (Graham's law)`,
    correct: `${f(ratio)}:1`,
    wrongs: [`${f(r1(1 / ratio))}:1`, `${f(ratio * 2)}:1`, "1:1"],
    explanation: `Graham's law: rA/rB = √(MB/MA) = √(${f(MB)}/${f(MA)}) = ${f(ratio)}, so rA : rB = ${f(ratio)} : 1.`,
    difficulty: diff });
}

function qpHfromConc(rng, topic, exp, diff = "MEDIUM") {
  return numQ({ rng, topic,
    text: `Calculate the pH of a solution in which the hydrogen ion concentration, [H₃O⁺], is 1 × 10${sup(-exp)} mol/dm³. (pH = −log[H₃O⁺])`,
    correct: String(exp),
    wrongs: [String(exp + 1), String(-exp), String(exp - 1)],
    explanation: `pH = −log(1 × 10${sup(-exp)}) = −(−${exp}) = ${exp}.`,
    difficulty: diff });
}

function qConcFrompH(rng, topic, exp, diff = "MEDIUM") {
  return numQ({ rng, topic,
    text: `The pH of a solution is ${exp}. What is the hydrogen ion concentration, [H₃O⁺]?`,
    correct: `1 × 10${sup(-exp)} mol/dm³`,
    wrongs: [`1 × 10${sup(exp)} mol/dm³`, `7 × 10${sup(-exp)} mol/dm³`, `${exp} × 10${sup(-exp)} mol/dm³`],
    explanation: `[H₃O⁺] = 10^(−pH) = 10${sup(-exp)} = 1 × 10${sup(-exp)} mol/dm³.`,
    difficulty: diff });
}

function qCharge(rng, topic, I, t, diff = "MEDIUM") {
  const Q = r3(I * t);
  return numQ({ rng, topic,
    text: `Calculate the quantity of electricity (in coulombs) passed when a current of ${f(I)} A flows for ${f(t)} s.`,
    correct: f(Q),
    wrongs: [f(r3(I / t)), f(r3(t / I)), f(r3(Q / 2))],
    explanation: `Q = I × t = ${f(I)} A × ${f(t)} s = ${f(Q)} C.`,
    difficulty: diff });
}

function qElecMoles(rng, topic, Q, diff = "MEDIUM") {
  const n = r3(Q / 96500);
  return numQ({ rng, topic,
    text: `How many moles of electrons are transferred when ${f(Q)} C of electricity passes through an electrolyte? (1 faraday = 96500 C per mole of electrons)`,
    correct: f(n),
    wrongs: [f(r3(96500 / Q)), f(r3(n * 2)), f(r3(n / 2))],
    explanation: `n(e⁻) = Q/F = ${f(Q)} C ÷ 96500 C/mol = ${f(n)} mol of electrons.`,
    difficulty: diff });
}

function qElecMass(rng, topic, name, formula, charge, Q, diff = "HARD") {
  const M = fm(formula);
  const m = r3(((Q / 96500) / charge) * M);
  const wrongs = charge === 1
    ? [f(r3(m * 2)), f(r3(m / 2)), f(r3(m * 3)), f(r3(m * 1.5))]
    : [f(r3(m * charge)), f(r3(m / charge)), f(r3(m * 2)), f(r3(m * 1.5))];
  return numQ({ rng, topic,
    text: `What mass of ${name} is deposited at the cathode when ${f(Q)} C of electricity is passed through a solution containing its ions of charge ${charge}+? (1 F = 96500 C/mol; molar mass of ${name} = ${f(M)} g/mol)`,
    correct: f(m),
    wrongs,
    explanation: `n(e⁻) = Q/F = ${f(Q)} ÷ 96500 = ${f(r3(Q / 96500))} mol. Moles of ${name} = ${f(r3(Q / 96500))} ÷ ${charge} = ${f(r3((Q / 96500) / charge))} mol. Mass = n × M = ${f(r3((Q / 96500) / charge))} × ${f(M)} = ${f(m)} g.`,
    difficulty: diff });
}

function qElecGasVol(rng, topic, gas, ePerMol, Q, diff = "HARD") {
  const V = r3(((Q / 96500) / ePerMol) * 22.4);
  return numQ({ rng, topic,
    text: `During electrolysis, ${f(Q)} C of electricity is passed and ${gas} is liberated at an electrode. Each mole of ${gas} requires ${ePerMol} mol of electrons to discharge it. What volume of ${gas} is liberated at s.t.p.? (1 F = 96500 C/mol; molar volume = 22.4 dm³/mol)`,
    correct: f(V),
    wrongs: [f(r3(V * ePerMol)), f(r3(V / ePerMol)), f(r3(V * 2))],
    explanation: `n(e⁻) = ${f(Q)} ÷ 96500 = ${f(r3(Q / 96500))} mol; n(${gas}) = ${f(r3(Q / 96500))} ÷ ${ePerMol} = ${f(r3((Q / 96500) / ePerMol))} mol; V = n × 22.4 = ${f(V)} dm³.`,
    difficulty: diff });
}

function qHeatReleased(rng, topic, m, dT, diff = "MEDIUM") {
  const Q = r3((m * 4.2 * dT) / 1000);
  return numQ({ rng, topic,
    text: `The temperature of ${f(m)} g of water rises by ${f(dT)} °C during a reaction. How much heat, in kJ, is absorbed by the water? (Specific heat capacity of water = 4.2 J/g/°C)`,
    correct: `${f(Q)} kJ`,
    wrongs: [`${f(r3(Q * 2))} kJ`, `${f(r3(Q / 2))} kJ`, `${f(r3(Q + 1))} kJ`],
    explanation: `Q = mcΔθ = ${f(m)} × 4.2 × ${f(dT)} = ${f(r3(m * 4.2 * dT))} J = ${f(Q)} kJ.`,
    difficulty: diff });
}

function qEnthalpyPerMol(rng, topic, m, dT, n, exo, diff = "HARD") {
  const dH = r3((m * 4.2 * dT) / (n * 1000));
  const sgn = exo ? "-" : "+";
  return numQ({ rng, topic,
    text: `When ${f(n)} mol of a substance reacted in aqueous solution, the temperature of ${f(m)} g of water ${exo ? "rose" : "fell"} by ${f(dT)} °C. Calculate the enthalpy change per mole of the substance in kJ/mol. (Specific heat capacity of water = 4.2 J/g/°C)`,
    correct: `${sgn}${f(dH)} kJ/mol`,
    wrongs: [`${exo ? "+" : "-"}${f(dH)} kJ/mol`, `${sgn}${f(r3(dH * 2))} kJ/mol`, `${sgn}${f(r3(dH / 2))} kJ/mol`],
    explanation: `Q = mcΔθ = ${f(m)} × 4.2 × ${f(dT)} = ${f(r3(m * 4.2 * dT))} J. ΔH = ${exo ? "−" : "+"}Q/n = ${sgn}${f(r3(m * 4.2 * dT))} J ÷ ${f(n)} mol ÷ 1000 = ${sgn}${f(dH)} kJ/mol.`,
    difficulty: diff });
}

function qHeatFromMoles(rng, topic, n, dH, substance, diff = "MEDIUM") {
  const Q = r3(Math.abs(dH) * n);
  return numQ({ rng, topic,
    text: `The enthalpy of combustion of ${substance} is ${dH} kJ/mol. How much heat, in kJ, is released when ${f(n)} mol of ${substance} is completely burnt?`,
    correct: f(Q),
    wrongs: [f(r3(Q / 2)), f(r3(Q * 3)), f(Math.abs(dH))],
    explanation: `Heat released = n × |ΔH| = ${f(n)} mol × ${Math.abs(dH)} kJ/mol = ${f(Q)} kJ.`,
    difficulty: diff });
}

function qTempRise(rng, topic, m, QkJ, diff = "MEDIUM") {
  const dT = r1((QkJ * 1000) / (m * 4.2));
  return numQ({ rng, topic,
    text: `A reaction releases ${f(QkJ)} kJ of heat, all of which is absorbed by ${f(m)} g of water (specific heat capacity = 4.2 J/g/°C). By how many °C will the temperature of the water rise?`,
    correct: f(dT),
    wrongs: [f(r1(dT * 2)), f(r1(dT / 2)), f(r3(QkJ / m))],
    explanation: `Q = mcΔθ → Δθ = Q/(mc) = (${f(QkJ)} × 1000) ÷ (${f(m)} × 4.2) = ${f(dT)} °C.`,
    difficulty: diff });
}

function qNeutrons(rng, topic, name, mass, atomic, diff = "MEDIUM") {
  const n = mass - atomic;
  return numQ({ rng, topic,
    text: `An atom of ${name} has mass number ${mass} and atomic number ${atomic}. How many neutrons are in its nucleus?`,
    correct: n,
    wrongs: [mass, atomic, n + 2, n + 3],
    explanation: `Neutrons = mass number − atomic number = ${mass} − ${atomic} = ${n}.`,
    difficulty: diff });
}

function qRAM(rng, topic, elName, iso1, iso2, m1, m2, p1, diff = "MEDIUM") {
  const ram = r3((m1 * p1 + m2 * (100 - p1)) / 100);
  return numQ({ rng, topic,
    text: `${elName} consists of ${iso1} (${p1}%) and ${iso2} (${100 - p1}%). Calculate the relative atomic mass of ${elName}.`,
    correct: f(ram),
    wrongs: [f(r3((m1 + m2) / 2)), f(m1), f(m2)],
    explanation: `RAM = Σ(isotope mass × abundance) ÷ 100 = (${m1} × ${p1} + ${m2} × ${100 - p1}) ÷ 100 = ${f(ram)}.`,
    difficulty: diff });
}

function qIonsElectrons(rng, topic, sym, Z, charge, diff = "MEDIUM") {
  const e = Z - charge;
  const tag = Math.abs(charge) === 1 ? sup(charge > 0 ? "+" : "-") : sup(`${Math.abs(charge)}${charge > 0 ? "+" : "-"}`);
  return numQ({ rng, topic,
    text: `How many electrons are present in the ${sym}${tag} ion? (Atomic number of ${sym} = ${Z})`,
    correct: e,
    wrongs: [Z, Z + Math.abs(charge), e - Math.abs(charge), Z + Math.abs(charge) + 2],
    explanation: `Electrons = protons − charge = ${Z} − (${charge > 0 ? "+" : ""}${charge}) = ${e}.`,
    difficulty: diff });
}

function qSharedPairs(rng, topic, formula, pairs, note, diff = "MEDIUM") {
  return numQ({ rng, topic,
    text: `How many shared pairs of electrons (bonds) are present in one molecule of ${formula}? (${note})`,
    correct: pairs,
    wrongs: [pairs + 1, pairs + 2, pairs * 2, pairs + 3],
    explanation: `${formula}: ${note} — giving ${pairs} shared pair${pairs === 1 ? "" : "s"} of electrons per molecule.`,
    difficulty: diff });
}

function qValence(rng, topic, name, Z, v, diff = "MEDIUM") {
  return numQ({ rng, topic,
    text: `How many valence (outer-shell) electrons does an atom of ${name} have? (Atomic number of ${name} = ${Z})`,
    correct: v,
    wrongs: [v + 1, Math.max(v - 1, 0), v + 2, v + 3],
    explanation: `${name} (Z = ${Z}) has ${v} electron${v === 1 ? "" : "s"} in its outermost shell; these are its valence electrons.`,
    difficulty: diff });
}

function qTotalElectrons(rng, topic, species, e, note, diff = "MEDIUM") {
  return numQ({ rng, topic,
    text: `How many electrons are present in one particle of ${species}? (${note})`,
    correct: e,
    wrongs: [e - 2, e + 2, e - 4, e + 4],
    explanation: `${species}: ${note} — total electrons = ${e}.`,
    difficulty: diff });
}

function qElectronTransfer(rng, topic, eqText, n, diff = "MEDIUM") {
  return numQ({ rng, topic,
    text: `How many electrons are transferred in the reaction: ${eqText}?`,
    correct: n,
    wrongs: [n + 1, n + 2, n * 2, n - 1 > 0 ? n - 1 : n + 3],
    explanation: `In ${eqText}, ${n} electron${n === 1 ? " is" : "s are"} transferred in total as written.`,
    difficulty: diff });
}

function qOxNum(rng, topic, species, el, correct, wrongs, expl, diff = "HARD") {
  return numQ({ rng, topic,
    text: `What is the oxidation number of ${el} in ${species}?`,
    correct,
    wrongs,
    explanation: expl,
    difficulty: diff });
}

function qRate(rng, topic, n, V, t, diff = "MEDIUM") {
  const rate = r3(n / (V * t));
  return numQ({ rng, topic,
    text: `In a reaction, ${f(n)} mol of a reactant contained in ${f(V)} dm³ of solution is used up in ${f(t)} s. What is the average rate of reaction in mol/dm³/s?`,
    correct: f(rate),
    wrongs: [f(r3(n / t)), f(r3((V * t) / n)), f(r3(rate * 10))],
    explanation: `Rate = change in concentration ÷ time = (${f(n)} mol ÷ ${f(V)} dm³) ÷ ${f(t)} s = ${f(rate)} mol/dm³/s.`,
    difficulty: diff });
}

function qAirComponent(rng, topic, total, pct, gas, diff = "MEDIUM") {
  const V = r3((total * pct) / 100);
  return numQ({ rng, topic,
    text: `Air contains about ${pct}% ${gas} by volume. What volume of ${gas} is present in ${f(total)} dm³ of air?`,
    correct: f(V),
    wrongs: [f(r3(V * 2)), f(r3(V / 2)), f(r3(total - V))],
    explanation: `Volume of ${gas} = ${pct}% of ${f(total)} dm³ = ${pct}/100 × ${f(total)} = ${f(V)} dm³.`,
    difficulty: diff });
}

function qRf(rng, topic, dSpot, dSolvent, diff = "MEDIUM") {
  const Rf = r3(dSpot / dSolvent);
  return numQ({ rng, topic,
    text: `In paper chromatography, a dye spot moved ${f(dSpot)} cm from the baseline while the solvent front moved ${f(dSolvent)} cm. Calculate the Rf value of the dye.`,
    correct: f(Rf),
    wrongs: [f(r3(dSolvent / dSpot)), f(r3(dSpot * dSolvent)), f(r3(Rf / 2))],
    explanation: `Rf = distance moved by substance ÷ distance moved by solvent = ${f(dSpot)} ÷ ${f(dSolvent)} = ${f(Rf)}.`,
    difficulty: diff });
}

function qTitration(rng, topic, acidName, baseName, Ca, Va, Vb, factor, note, diff = "HARD") {
  const Cb = r3((factor * Ca * Va) / Vb);
  return numQ({ rng, topic,
    text: `${f(Va)} cm³ of ${f(Ca)} mol/dm³ ${acidName} exactly neutralizes ${f(Vb)} cm³ of ${baseName} solution. Given that ${note}, calculate the concentration of the ${baseName} in mol/dm³.`,
    correct: f(Cb),
    wrongs: [f(r3((factor * Ca * Vb) / Va)), f(r3((Ca * Va) / Vb)), f(r3(Cb * 2)), f(r3(Cb / factor))],
    explanation: `From CaVa/CbVb = a/b: Cb = (${factor} × ${f(Ca)} × ${f(Va)}) ÷ ${f(Vb)} = ${f(Cb)} mol/dm³.`,
    difficulty: diff });
}

function qEqMass(rng, topic, eq, gName, gM, gN, pName, pM, ratio, diff = "HARD") {
  const gm = r3(gN * gM);
  const pm = r3(gN * ratio * pM);
  return numQ({ rng, topic,
    text: `From the equation: ${eq} — what mass of ${pName} is produced when ${f(gm)} g of ${gName} reacts completely?`,
    correct: f(pm),
    wrongs: [f(r3(gN * pM)), f(r3(pm * 2)), f(r3(pm / 2)), f(r3(pm + gM))],
    explanation: `Moles of ${gName} = ${f(gm)} ÷ ${f(gM)} = ${f(gN)} mol. Mole ratio ${gName} : ${pName} = 1 : ${ratio}, so mass of ${pName} = ${f(gN * ratio)} × ${f(pM)} = ${f(pm)} g.`,
    difficulty: diff });
}

function qEqVol(rng, topic, eq, gName, gV, pName, ratio, diff = "MEDIUM", mode = "produced from") {
  const pv = r3(gV * ratio);
  return numQ({ rng, topic,
    text: `From the equation: ${eq} — what volume of ${pName} (measured at the same temperature and pressure) is ${mode} ${f(gV)} dm³ of ${gName}?`,
    correct: f(pv),
    wrongs: [f(r3(gV / ratio)), f(r3(pv * ratio)), f(r3(gV)), f(r3(gV / 2))],
    explanation: `Gay-Lussac's law of combining volumes: from the mole ratio in the equation, volume of ${pName} = ${f(gV)} × ${ratio} = ${f(pv)} dm³.`,
    difficulty: diff });
}

function qPrecipMass(rng, topic, setup, formula, n, diff = "HARD") {
  const M = fm(formula);
  const m = r3(n * M);
  return numQ({ rng, topic,
    text: setup,
    correct: `${f(m)} g`,
    wrongs: [`${f(r3(m / 2))} g`, `${f(r3(m * 2))} g`, `${f(r3(m * 3))} g`],
    explanation: `Moles of precipitate (${formula}) = ${f(n)} mol; mass = n × M = ${f(n)} × ${f(M)} = ${f(m)} g.`,
    difficulty: diff });
}

// ── topic assembler: pairs (term/definition) + HQ conceptual + calcs ──
function pairBand(i) { const k = i % 10; if (k < 3) return "EASY"; if (k > 7) return "HARD"; return "MEDIUM"; }
function buildTopic(topic, pairs, hq, calc) {
  const out = [];
  for (const band of ["EASY", "MEDIUM", "HARD"]) {
    out.push(...pairQuestions({ rng, topic, pairs: pairs.filter((_, i) => pairBand(i) === band), pool: POOL, difficulty: band }));
  }
  for (const h of hq) {
    out.push(mkQ({ topic, text: h.t, correct: h.c, distractors: h.d, explanation: h.e, difficulty: h.diff || "MEDIUM" }));
  }
  out.push(...calc);
  return out;
}

// @@CHUNK2@@

// ═════════════════════════════════════════════════════════════════════
// CONTENT CHUNK A — PNM, ATOM, BOND, STOICH, GAS, SEP
// ═════════════════════════════════════════════════════════════════════
const hq = (t, c, d, e, diff = "MEDIUM") => ({ t, c, d, e, diff });
const d3 = (i) => ["EASY", "MEDIUM", "HARD"][i % 3];

const PAIRS_PNM = [
  ["Atom", "the smallest particle of an element that can take part in a chemical reaction"],
  ["Molecule", "the smallest particle of a substance that can exist freely and still retain the properties of that substance"],
  ["Ion", "an atom or group of atoms carrying an electric charge, formed by loss or gain of electrons"],
  ["Physical change", "a change that is easily reversible and produces no new substance"],
  ["Chemical change", "a change in which new substances are formed and which is not easily reversible"],
  ["Element", "a substance that cannot be split into simpler substances by any chemical means"],
  ["Compound", "a substance formed by the chemical combination of two or more elements in fixed proportions"],
  ["Mixture", "a material made up of two or more substances physically combined in any proportion"],
  ["Kinetic theory", "the theory that all matter is made up of tiny particles which are in constant random motion"],
  ["Diffusion", "the movement of particles from a region of higher concentration to a region of lower concentration"],
  ["Sublimation", "the change of state in which a solid passes directly to the gas state without melting"],
  ["Condensation", "the change of state from gas to liquid on cooling"],
  ["Melting", "the change of state from solid to liquid at a fixed temperature"],
  ["Evaporation", "the slow change of state from liquid to vapour at the surface of a liquid at any temperature"],
  ["Brownian motion", "the irregular zig-zag movement of tiny suspended particles caused by bombardment by molecules of the fluid"],
  ["Allotropes", "different physical forms of the same element in the same physical state"],
  ["Homogeneous mixture", "a mixture with the same composition throughout, e.g. salt solution or brass"],
  ["Heterogeneous mixture", "a mixture whose components are not uniformly distributed, e.g. sand and water"],
  ["Freezing", "the change of state from liquid to solid on cooling"],
  ["Boiling", "the rapid change of state from liquid to vapour occurring throughout the liquid at a fixed temperature"],
  ["Colloid", "a mixture in which fine particles are dispersed in a medium and do not settle on standing, e.g. milk"],
  ["Suspension", "a heterogeneous mixture in which the dispersed particles are large enough to settle on standing"],
];
const HQ_PNM = [
  hq("Which change of state is exhibited by iodine and naphthalene when heated gently?", "Sublimation", ["Condensation", "Melting", "Evaporation"], "Iodine and naphthalene pass directly from solid to gas on heating — they sublime, and recondense as crystals on a cool surface.", "EASY"),
  hq("Why is the diffusion of gases much faster than that of liquids?", "Gas particles move much faster and are far apart", ["Gas particles are heavier than liquid particles", "Gases are always hotter than liquids", "Liquid particles carry electric charges"], "Gas particles travel at high speeds with negligible intermolecular attraction, so they spread quickly; liquid particles are closely packed and hindered.", "MEDIUM"),
  hq("Which of the following is a chemical change?", "Rusting of iron", ["Melting of candle wax", "Dissolution of common salt in water", "Magnetization of iron"], "Rusting forms a new substance (hydrated iron(III) oxide) and cannot be reversed by simple physical means.", "EASY"),
  hq("The zig-zag movement of smoke particles in a sealed glass cell demonstrates", "Brownian motion", ["Diffusion of smoke", "Osmosis", "Sublimation of smoke"], "Fast-moving air molecules bombard the larger smoke particles unevenly, producing Brownian motion — direct evidence for kinetic theory.", "MEDIUM"),
  hq("Which observation best supports the kinetic theory of matter?", "A gas expands to fill completely the vessel containing it", ["A solid has a fixed shape", "Liquids are almost incompressible", "Solids conduct electricity"], "Expansion shows gas particles move freely and rapidly in all directions, filling the whole available space.", "MEDIUM"),
  hq("Which of the following is a compound?", "Sodium chloride", ["Air", "Brass", "Sulphur"], "NaCl is a chemical combination of sodium and chlorine in a fixed ratio; air and brass are mixtures and sulphur is an element.", "EASY"),
  hq("Diamond and graphite are two physical forms of carbon in the same state. They are called", "Allotropes", ["Isotopes", "Isomers", "Homologues"], "Allotropes are different structural forms of the same element; diamond and graphite differ in arrangement of carbon atoms.", "EASY"),
  hq("Why do solids have fixed shapes while gases do not?", "Solid particles are held in fixed lattice positions by strong cohesive forces", ["Solid particles are larger than gas particles", "Gas particles are completely stationary", "Solid particles possess no kinetic energy"], "In solids strong cohesive forces lock particles into fixed lattice positions; gas particles overcome all attraction and move independently.", "MEDIUM"),
  hq("Which statement about mixtures is correct?", "The components retain their individual properties", ["The components react chemically in a fixed ratio", "A mixture always has a sharp melting point", "The components cannot be separated by physical means"], "In a mixture the substances are only physically combined, so each keeps its own properties and any component can be separated physically.", "EASY"),
  hq("When potassium manganate(VII) crystals are placed in still water, the purple colour slowly spreads. This is mainly due to", "Diffusion of the coloured ions", ["Effervescence of the crystals", "Convection currents in the solid", "Magnetic attraction of the crystals"], "The coloured manganate(VII) ions move from regions of high concentration to regions of lower concentration — diffusion.", "MEDIUM"),
  hq("Which pair consists of two pure substances?", "Water and carbon(IV) oxide", ["Air and water", "Brass and bronze", "Milk and blood"], "Water and CO₂ are compounds of fixed composition; air, brass, bronze, milk and blood are all mixtures.", "HARD"),
  hq("Evaporation differs from boiling in that evaporation", "occurs only at the surface of the liquid and at any temperature", ["occurs throughout the liquid at a fixed temperature", "produces a new substance", "requires the liquid to be heated to 100 °C"], "Evaporation is a quiet surface phenomenon occurring at all temperatures; boiling is rapid, occurs throughout the liquid, and happens only at the boiling point.", "HARD"),
];

const PAIRS_ATOM = [
  ["Proton", "a positively charged subatomic particle found in the nucleus of an atom"],
  ["Neutron", "a neutral subatomic particle found in the nucleus of an atom"],
  ["Electron", "a negatively charged subatomic particle that moves round the nucleus in shells"],
  ["Atomic number", "the number of protons in the nucleus of an atom of an element"],
  ["Mass number", "the total number of protons and neutrons in the nucleus of an atom"],
  ["Isotopes", "atoms of the same element having the same atomic number but different mass numbers"],
  ["Isotopy", "the phenomenon in which atoms of the same element exist with different mass numbers"],
  ["Nucleon", "a particle found in the nucleus, that is a proton or a neutron"],
  ["Orbital", "the region in space round the nucleus where there is a high probability of finding an electron"],
  ["Ionization energy", "the energy required to remove one mole of electrons from one mole of gaseous atoms"],
  ["Electronegativity", "the tendency of an atom to attract the shared pair of electrons towards itself in a covalent bond"],
  ["Period", "a horizontal row of elements in the periodic table"],
  ["Group", "a vertical column of elements in the periodic table whose members have similar outer electron configurations"],
  ["Valence electrons", "the electrons in the outermost shell of an atom, which take part in bonding"],
  ["Isobar", "atoms of different elements having the same mass number but different atomic numbers"],
  ["Shell", "a principal energy level round the nucleus in which electrons are arranged"],
  ["Relative atomic mass", "the average mass of the isotopes of an element compared with one-twelfth of the mass of one atom of carbon-12"],
  ["Cation", "a positively charged ion formed when an atom loses electron(s)"],
  ["Anion", "a negatively charged ion formed when an atom gains electron(s)"],
  ["Periodicity", "the regular variation in properties of the elements with increasing atomic number across a period"],
];
const HQ_ATOM = [
  hq("An atom of sodium has atomic number 11 and mass number 23. Its electron configuration is", "2, 8, 1", ["2, 8, 2", "2, 7, 4", "2, 9, 0"], "Sodium has 11 electrons which fill the shells as 2 in the first shell, 8 in the second and 1 in the third.", "EASY"),
  hq("Which particle determines the atomic number of an element?", "Proton", ["Neutron", "Electron", "Nucleon"], "Atomic number = number of protons in the nucleus; it defines the identity of the element.", "EASY"),
  hq("Isotopes of the same element differ in their number of", "Neutrons", ["Protons", "Electrons", "Valence electrons"], "Isotopes have the same number of protons (same atomic number) but different numbers of neutrons, hence different mass numbers.", "MEDIUM"),
  hq("The electronic configuration 2, 8, 8, 2 belongs to an element in Group", "2", ["8", "12", "18"], "Two electrons in the outermost shell place the element in Group 2 — an alkaline-earth metal such as calcium.", "MEDIUM"),
  hq("Down a group in the periodic table, the ionization energy of the elements", "decreases", ["increases", "remains constant", "first increases then decreases"], "The outer electrons become farther from the nucleus and are shielded by extra inner shells, so less energy removes them.", "MEDIUM"),
  hq("Across a period from left to right, the atomic radius of the elements generally", "decreases", ["increases", "remains unchanged", "doubles"], "Nuclear charge increases across a period while the number of shells stays the same, pulling the electrons closer and shrinking the atom.", "MEDIUM"),
  hq("How many electrons occupy the outermost shell of a noble gas (apart from helium)?", "8", ["2", "6", "18"], "Noble gases have completely filled outer shells of eight electrons (helium has two), which makes them stable and unreactive.", "EASY"),
  hq("Element X exists as isotopes ³⁵X (75%) and ³⁷X (25%). Its relative atomic mass is", "35.5", ["36.0", "37.0", "35.0"], "RAM = (35 × 75 + 37 × 25) ÷ 100 = (2625 + 925) ÷ 100 = 35.5 — exactly the chlorine situation.", "HARD"),
  hq("Which list shows the elements in order of INCREASING atomic radius?", "Cl, S, P", ["P, S, Cl", "Al, Mg, Na", "S, Cl, P"], "Across a period (left to right) atomic radius decreases, so chlorine is smallest and phosphorus largest of the three.", "HARD"),
  hq("The mass number of an atom is equal to the number of", "protons plus neutrons", ["protons plus electrons", "neutrons plus electrons", "protons only"], "Nucleons are protons and neutrons; electrons contribute negligible mass.", "EASY"),
  hq("An element with electron configuration 2, 8, 7 will most readily", "gain one electron to form a negative ion", ["lose seven electrons to form a positive ion", "lose two electrons to form a positive ion", "share all seven of its outer electrons"], "With seven outer electrons the atom is one short of a stable octet, like chlorine, so it gains one electron to become Cl⁻.", "MEDIUM"),
  hq("Noble gases show very low chemical reactivity because", "their outermost shells are completely filled", ["their atomic radii are extremely small", "they contain no neutrons", "their ionization energies are zero"], "A complete outer shell is already stable, so noble gases neither lose, gain nor share electrons readily.", "MEDIUM"),
];

const PAIRS_BOND = [
  ["Ionic (electrovalent) bond", "the bond formed by complete transfer of electron(s) from a metal atom to a non-metal atom, producing oppositely charged ions"],
  ["Covalent bond", "the bond formed when two atoms share one or more pairs of electrons"],
  ["Dative (coordinate) bond", "a covalent bond in which the shared pair of electrons is donated by only one of the bonded atoms"],
  ["Metallic bond", "the attraction between a lattice of positive metal ions and a sea of delocalized electrons"],
  ["Hydrogen bond", "the strong dipole-dipole attraction between a hydrogen atom bonded to N, O or F and the lone pair on a neighbouring N, O or F atom"],
  ["Van der Waals forces", "the weak intermolecular forces arising from temporary dipoles, especially between non-polar molecules"],
  ["Lone pair", "a pair of valence electrons on an atom that is not involved in bonding"],
  ["Valency", "the combining power of an element, equal to the number of electrons it loses, gains or shares"],
  ["Octet rule", "the tendency of atoms to attain a stable arrangement of eight electrons in their outermost shell"],
  ["Duplet rule", "the attainment of two electrons in the outermost shell for stability, as in helium"],
  ["Polar covalent bond", "a covalent bond in which the shared pair is unequally shared because of a difference in electronegativity"],
  ["Crystal lattice", "the regular three-dimensional arrangement of particles (ions, atoms or molecules) in a crystalline solid"],
  ["Delocalized electrons", "electrons not fixed to any particular atom or bond, free to move through the whole structure"],
  ["Intermolecular forces", "the forces of attraction between molecules, as opposed to the bonds within them"],
  ["Polar molecule", "a molecule with uneven charge distribution and hence a dipole, e.g. water"],
  ["Non-polar molecule", "a molecule in which charge is evenly distributed, e.g. methane or carbon tetrachloride"],
  ["Double bond", "a covalent bond made up of two shared pairs of electrons"],
  ["Triple bond", "a covalent bond made up of three shared pairs of electrons"],
  ["Volatile", "describes a liquid that changes to vapour easily at a low temperature"],
  ["Malleable", "describes a material that can be hammered or rolled into sheets without breaking"],
  ["Ductile", "describes a material that can be drawn out into wires"],
  ["Electron dot (Lewis) structure", "a diagram showing the valence electrons of atoms as dots and crosses, used to picture bonding"],
];
const HQ_BOND = [
  hq("Which compound contains an ionic (electrovalent) bond?", "MgCl₂", ["CH₄", "HCl", "CO₂"], "Magnesium (a metal) transfers two electrons to chlorine atoms, forming Mg²⁺ and Cl⁻; the others are covalent.", "EASY"),
  hq("The bond formed when NH₃ donates its lone pair to H⁺ to give NH₄⁺ is", "a dative (coordinate) covalent bond", ["an ionic bond", "a metallic bond", "a hydrogen bond"], "The nitrogen lone pair is shared with H⁺, but both electrons come from nitrogen — the definition of a dative bond.", "MEDIUM"),
  hq("Molten sodium chloride conducts electricity but solid sodium chloride does not because", "in the molten state the ions are free to move", ["solid NaCl contains free electrons", "sodium atoms in the solid are mobile", "chlorine is a good conductor when solid"], "Conduction needs mobile charge carriers; in the solid the ions are locked in the lattice, but melting frees them to migrate.", "MEDIUM"),
  hq("Water (b.p. 100 °C) boils far higher than hydrogen sulphide (b.p. −60 °C) mainly because of", "hydrogen bonding between water molecules", ["the strength of the O–H covalent bonds", "metallic bonding in water", "the lower molar mass of water"], "Energy is needed to separate molecules, not to break covalent bonds; hydrogen bonds between H₂O molecules are far stronger than the Van der Waals forces in H₂S.", "MEDIUM"),
  hq("Which property is typical of simple covalent compounds?", "Low melting and boiling points", ["Very high melting points", "Good electrical conductivity when solid", "They form giant ionic lattices"], "The molecules are held together only by weak intermolecular forces, so little energy separates them.", "EASY"),
  hq("The bonding in a piece of copper metal is best described as", "a lattice of positive ions surrounded by delocalized electrons", ["molecules joined by hydrogen bonds", "pairs of copper atoms sharing electrons ionically", "giant covalent networks of copper atoms"], "Metallic bonding: Cu²⁺ (kernel) ions in a sea of mobile electrons — this explains conduction, malleability and lustre.", "MEDIUM"),
  hq("How many shared pairs of electrons are present in one molecule of oxygen, O₂?", "2", ["1", "3", "4"], "O₂ contains a double bond, made up of two shared pairs of electrons.", "MEDIUM"),
  hq("Diamond and silicon(IV) oxide have extremely high melting points because they", "have giant covalent structures with strong bonds throughout", ["are ionic compounds", "contain extensive hydrogen bonds", "are metals rich in free electrons"], "In giant covalent (network) solids every atom is joined to its neighbours by strong covalent bonds; melting requires breaking a very large number of them.", "HARD"),
  hq("Which molecule is non-polar?", "CCl₄", ["H₂O", "NH₃", "HCl"], "CCl₄ is symmetrical (tetrahedral), so the four bond dipoles cancel; H₂O, NH₃ and HCl are bent/unsymmetrical and polar.", "HARD"),
  hq("The number of electrons an atom loses, gains or shares in forming bonds is called its", "valency", ["atomic number", "mass number", "ionization energy"], "Valency is the combining power of the element, e.g. Na = 1, O = 2, Al = 3.", "EASY"),
  hq("Iodine crystals are volatile and melt easily because their molecules are held together by", "weak Van der Waals forces", ["strong covalent bonds between molecules", "ionic bonds between molecules", "hydrogen bonds between molecules"], "The I–I bonds within each molecule are strong, but only weak Van der Waals forces act between molecules, so little energy separates them.", "MEDIUM"),
  hq("Metals are good conductors of electricity because", "their delocalized electrons are free to move", ["their ions are free to move in the solid", "they contain covalent bonds", "their atoms vibrate without electrons"], "When a potential difference is applied, the mobile sea of delocalized electrons drifts through the lattice, carrying the current.", "EASY"),
];

const PAIRS_STOICH = [
  ["Mole", "the amount of substance containing as many particles as there are atoms in 12 g of carbon-12"],
  ["Avogadro's constant", "the number of particles (6.0 × 10²³) in one mole of any substance"],
  ["Molar mass", "the mass of one mole of a substance, numerically equal to the relative molecular mass in grams"],
  ["Relative molecular mass", "the mass of one molecule of a compound compared with one-twelfth of the mass of one atom of carbon-12"],
  ["Molar volume (at s.t.p.)", "the volume, 22.4 dm³, occupied by one mole of any gas at standard temperature and pressure"],
  ["Empirical formula", "the simplest whole-number ratio of the atoms of each element in a compound"],
  ["Molecular formula", "the actual number of atoms of each element present in one molecule of a compound"],
  ["Stoichiometry", "the calculation of the quantities of reactants and products involved in chemical reactions using balanced equations"],
  ["Percentage yield", "the actual yield of a product expressed as a percentage of the theoretical yield"],
  ["Concentration", "the amount of solute contained in a given volume of solution or solvent"],
  ["Solute", "the substance that dissolves in a solvent to form a solution"],
  ["Standard solution", "a solution whose concentration is accurately known"],
  ["Limiting reactant", "the reactant that is completely used up first and therefore determines the maximum amount of product formed"],
  ["Law of conservation of mass", "matter is neither created nor destroyed during a chemical reaction; total mass of reactants equals total mass of products"],
  ["Gay-Lussac's law of combining volumes", "gases react in volumes which bear simple whole-number ratios to one another, at constant temperature and pressure"],
  ["Atomicity", "the number of atoms present in one molecule of an element, e.g. 2 for O₂ and 4 for P₄"],
  ["Molar solution", "a solution containing one mole of solute in one dm³ of solution (1 mol/dm³)"],
  ["Mole ratio", "the ratio in which moles of reactants combine or moles of products form, obtained from the balanced equation"],
];
const HQ_STOICH = [
  hq("A compound contains 85.7% carbon and 14.3% hydrogen by mass. Its empirical formula is", "CH₂", ["CH₄", "C₂H₆", "CH₃"], "C: 85.7 ÷ 12 = 7.14; H: 14.3 ÷ 1 = 14.3; ratio = 7.14 : 14.3 = 1 : 2, so the empirical formula is CH₂.", "HARD"),
  hq("How many atoms are present in one mole of oxygen gas, O₂?", "1.2 × 10²⁴ atoms", ["6.0 × 10²³ atoms", "3.0 × 10²³ atoms", "6.0 × 10²⁴ atoms"], "One mole contains 6.0 × 10²³ molecules and each O₂ molecule has 2 atoms: 2 × 6.0 × 10²³ = 1.2 × 10²⁴ atoms.", "MEDIUM"),
  hq("The number of moles in 4.4 g of carbon(IV) oxide (M = 44 g/mol) is", "0.1 mol", ["0.2 mol", "1.0 mol", "0.44 mol"], "n = m/M = 4.4 g ÷ 44 g/mol = 0.1 mol.", "EASY"),
  hq("In the equation 2H₂ + O₂ → 2H₂O, what volume of oxygen reacts completely with 100 cm³ of hydrogen (same temperature and pressure)?", "50 cm³", ["100 cm³", "200 cm³", "25 cm³"], "By Gay-Lussac's law the mole ratio H₂ : O₂ = 2 : 1, so volume of O₂ = 100 ÷ 2 = 50 cm³.", "MEDIUM"),
  hq("Which sample contains the greatest number of molecules (all measured at s.t.p.)?", "4 g of hydrogen (M = 2)", ["16 g of methane (M = 16)", "32 g of oxygen (M = 32)", "44 g of carbon(IV) oxide (M = 44)"], "n = m/M: hydrogen = 4/2 = 2 mol, while methane, oxygen and CO₂ are each 1 mol — so hydrogen has the most molecules.", "HARD"),
  hq("0.25 mol of a compound has a mass of 22 g. Its molar mass is", "88 g/mol", ["22 g/mol", "44 g/mol", "8.8 g/mol"], "M = m/n = 22 g ÷ 0.25 mol = 88 g/mol.", "MEDIUM"),
  hq("A solution contains 0.5 mol of NaOH in 250 cm³ of solution. Its concentration is", "2.0 mol/dm³", ["0.5 mol/dm³", "1.25 mol/dm³", "0.2 mol/dm³"], "C = n/V = 0.5 mol ÷ 0.25 dm³ = 2.0 mol/dm³.", "MEDIUM"),
  hq("The mass of 5.6 dm³ of carbon(IV) oxide at s.t.p. (M = 44 g/mol) is", "11 g", ["22 g", "5.5 g", "44 g"], "n = 5.6 ÷ 22.4 = 0.25 mol; m = n × M = 0.25 × 44 = 11 g.", "HARD"),
  hq("8.0 g of calcium (M = 40) burns completely in excess oxygen to give CaO (M = 56). The theoretical mass of CaO formed is", "11.2 g", ["8.0 g", "5.6 g", "22.4 g"], "n(Ca) = 8 ÷ 40 = 0.2 mol; the mole ratio Ca : CaO = 1 : 1, so mass of CaO = 0.2 × 56 = 11.2 g.", "HARD"),
  hq("The water of crystallization in a hydrate can be determined by", "heating the crystals to constant mass and measuring the mass loss", ["titrating with hydrochloric acid", "carrying out a flame test", "using damp litmus paper"], "Heating to constant mass drives off the water of crystallization; the loss in mass equals the mass of water originally bound in the crystals.", "MEDIUM"),
];

const PAIRS_GAS = [
  ["Boyle's law", "the volume of a fixed mass of gas is inversely proportional to its pressure at constant temperature"],
  ["Charles' law", "the volume of a fixed mass of gas is directly proportional to its kelvin temperature at constant pressure"],
  ["Pressure law", "the pressure of a fixed mass of gas is directly proportional to its kelvin temperature at constant volume"],
  ["Combined gas law", "the relationship P₁V₁/T₁ = P₂V₂/T₂ for a fixed mass of gas"],
  ["Graham's law of diffusion", "the rate of diffusion of a gas is inversely proportional to the square root of its density or molar mass"],
  ["Dalton's law of partial pressures", "the total pressure of a mixture of gases is the sum of the partial pressures of the individual gases"],
  ["Standard temperature and pressure", "the conditions 0 °C (273 K) and 1 atmosphere (101.325 kPa) used for comparing gas volumes"],
  ["Absolute zero", "the temperature, −273 °C, at which the volume of an ideal gas theoretically becomes zero"],
  ["Ideal gas", "a hypothetical gas that obeys the gas laws exactly under all conditions of temperature and pressure"],
  ["Real gas", "an actual gas that deviates from ideal behaviour, especially at high pressure and low temperature"],
  ["Vapour pressure", "the pressure exerted by a vapour in equilibrium with its liquid at a given temperature"],
  ["Boiling point", "the temperature at which the vapour pressure of a liquid becomes equal to the external (atmospheric) pressure"],
  ["Molar gas constant", "the constant R in the equation PV = nRT, equal to 8.31 J/mol/K"],
  ["Avogadro's law", "equal volumes of all gases at the same temperature and pressure contain equal numbers of molecules"],
  ["Liquefaction", "the conversion of a gas into a liquid by cooling and/or compression"],
  ["Barometer", "an instrument used for measuring atmospheric pressure"],
  ["Manometer", "an instrument used for measuring the pressure of a gas in a container"],
  ["Diffusion rate", "the volume of gas that spreads through another gas per unit time (fastest for the lightest gas)"],
];
const HQ_GAS = [
  hq("A party balloon shrinks noticeably when placed inside a refrigerator. Which law explains this?", "Charles' law", ["Boyle's law", "Graham's law", "Dalton's law"], "At constant (atmospheric) pressure the volume of the gas falls proportionally with kelvin temperature — Charles' law.", "EASY"),
  hq("Which gas diffuses fastest under the same conditions? (Molar masses: H₂ = 2, O₂ = 32, CO₂ = 44, Cl₂ = 71)", "Hydrogen", ["Oxygen", "Carbon(IV) oxide", "Chlorine"], "By Graham's law, rate ∝ 1/√M; hydrogen has the smallest molar mass, so its molecules travel fastest and it diffuses fastest.", "EASY"),
  hq("A gas exerts pressure on the walls of its container because", "its particles collide with the walls, transferring momentum", ["gas particles are sticky and cling to the walls", "gas particles repel each other magnetically", "gas particles are motionless between collisions"], "The countless molecular collisions with the walls transfer momentum every second, producing a steady measurable pressure.", "MEDIUM"),
  hq("At constant temperature, the pressure of a given mass of gas can be doubled by", "halving its volume", ["doubling its volume", "doubling its molar mass", "halving the number of particles"], "Boyle's law: P₁V₁ = P₂V₂; doubling P requires V to be reduced to half.", "EASY"),
  hq("Real gases deviate most from ideal behaviour at high pressure and low temperature because", "the particles are then close together, so their own volume and intermolecular attractions become significant", ["the particles gain charges at low temperature", "particles speed up as pressure rises", "particles stop moving completely at low temperature"], "Ideal theory assumes point particles with no attraction; both assumptions fail when molecules are crowded together and moving slowly.", "HARD"),
  hq("Which pair of conditions defines s.t.p.?", "273 K and 1 atmosphere", ["298 K and 1 atmosphere", "0 K and 760 kPa", "273 °C and 1 atmosphere"], "Standard temperature and pressure are 0 °C (273 K) and 1 atm (101.325 kPa); at these conditions the molar volume is 22.4 dm³.", "EASY"),
  hq("Equal volumes of hydrogen and oxygen measured at the same temperature and pressure contain equal numbers of molecules. This statement is", "Avogadro's law", ["Boyle's law", "Charles' law", "Graham's law"], "Avogadro's law relates gas volume to number of molecules and is the basis of volume calculations from equations.", "MEDIUM"),
  hq("In the ideal gas equation PV = nRT, the temperature T must be expressed in", "kelvin", ["degrees Celsius", "atmospheres", "dm³"], "The absolute (kelvin) scale must be used, otherwise the equation gives wrong results; V in m³ and P in Pa for R = 8.31.", "MEDIUM"),
  hq("A gas collected over water is a mixture because it contains", "the gas together with water vapour", ["oxygen and nitrogen only", "hydrogen and the gas", "dissolved salts from the trough"], "The collected gas is saturated with water vapour, so the measured total pressure includes the vapour pressure of water at that temperature.", "HARD"),
  hq("Why are gases highly compressible while solids and liquids are practically incompressible?", "Gas particles are far apart with much empty space between them", ["Gas particles are much heavier", "Solid particles repel compression electrically", "Liquid particles carry charges"], "Because gas particles are widely separated, they can be pushed much closer together; in solids and liquids the particles are nearly touching.", "MEDIUM"),
];

const PAIRS_SEP = [
  ["Filtration", "separating an insoluble solid from a liquid by passing the mixture through a porous material"],
  ["Evaporation to dryness", "separating a dissolved solid from its solution by driving off the solvent, used when the solid is heat-stable"],
  ["Crystallization", "obtaining a pure solid from its saturated solution by cooling so that pure crystals form"],
  ["Distillation", "separating a liquid from a dissolved solid, or from liquids of widely different boiling points, by boiling and condensing"],
  ["Fractional distillation", "separating miscible liquids with close boiling points using a fractionating column"],
  ["Separating funnel", "the apparatus used to separate two immiscible liquids such as oil and water"],
  ["Chromatography", "a separation technique in which components of a mixture distribute themselves between a stationary phase and a moving solvent"],
  ["Rf value", "the ratio of the distance moved by a substance to the distance moved by the solvent front in chromatography"],
  ["Decantation", "carefully pouring off a clear liquid and leaving the settled solid behind"],
  ["Centrifugation", "separating fine suspended particles by spinning the mixture rapidly in a centrifuge"],
  ["Magnetic separation", "separating a magnetic substance such as iron filings from a non-magnetic one using a magnet"],
  ["Sieving", "separating particles of different sizes by passing the mixture through a sieve"],
  ["Fractionating column", "the vertical column packed with glass beads which provides many repeated condensation-vaporization cycles during fractional distillation"],
  ["Saturated solution", "a solution that contains the maximum amount of solute that can dissolve in it at that temperature"],
  ["Solubility", "the maximum amount of solute that can dissolve in 100 g of solvent at a stated temperature"],
  ["Miscible liquids", "liquids that mix completely in all proportions, e.g. ethanol and water"],
  ["Immiscible liquids", "liquids that do not mix but form separate layers, e.g. palm oil and water"],
  ["Precipitation", "separating a solid from solution by adding a reagent that converts it into an insoluble product"],
  ["Distillate", "the condensed vapour collected during distillation"],
  ["Residue", "the solid left on the filter paper after filtration"],
  ["Filtrate", "the clear liquid that passes through the filter paper during filtration"],
  ["Water of crystallization", "the fixed number of water molecules chemically bound within the crystals of a hydrate, e.g. CuSO₄·5H₂O"],
];
const HQ_SEP = [
  hq("Which technique best separates a mixture of ethanol (b.p. 78 °C) and water (b.p. 100 °C)?", "Fractional distillation", ["Simple distillation", "Filtration", "Using a separating funnel"], "The boiling points are close, so a fractionating column providing many vaporization-condensation cycles is required.", "MEDIUM"),
  hq("To obtain pure water from a salt solution, the best method is", "simple distillation", ["filtration", "decantation", "sieving"], "Water boils, condenses and is collected as the distillate; the non-volatile salt remains in the flask.", "EASY"),
  hq("Sodium chloride is obtained from its solution by evaporation to dryness rather than by crystallization because common salt", "is heat-stable and its solubility changes little with temperature", ["is volatile on heating", "decomposes when warmed", "dissolves in ethanol"], "Evaporation to dryness suits heat-stable solids; crystallization suits solids whose solubility falls sharply on cooling, e.g. KNO₃ and CuSO₄.", "HARD"),
  hq("Kerosene and water are best separated using", "a separating funnel", ["a fractionating column", "chromatography paper", "a condenser"], "They are immiscible and form layers; the tap of the funnel lets the lower water layer be run off cleanly.", "EASY"),
  hq("In paper chromatography, the dye with the highest Rf value", "moves furthest up the paper", ["stays on the baseline", "moves the slowest", "is always colourless"], "Rf = distance moved by substance ÷ distance moved by solvent front; a higher Rf means weaker adsorption and faster movement.", "MEDIUM"),
  hq("Which method separates iron filings from powdered sulphur?", "Magnetic separation", ["Filtration", "Sublimation", "Crystallization"], "Iron is magnetic; a magnet draws out the filings, leaving the sulphur behind.", "EASY"),
  hq("A hot saturated solution of potassium trioxonitrate(V), on cooling, deposits pure crystals. This separation method is", "crystallization", ["precipitation by a chemical reagent", "filtration", "decantation"], "The solubility of KNO₃ falls sharply on cooling, so the excess solute crystallizes out in pure form.", "MEDIUM"),
  hq("Ammonium chloride can be separated from common salt because ammonium chloride", "sublimes on gentle heating", ["is magnetic", "is immiscible with water", "has a lower density"], "On heating NH₄Cl passes directly to vapour and recondenses on a cool surface; NaCl does not sublime.", "MEDIUM"),
  hq("The liquid that passes through the filter paper during filtration is called the", "filtrate", ["residue", "distillate", "solute"], "Filtrate = the liquid collected below; residue = the solid retained on the paper.", "EASY"),
  hq("In simple distillation, the thermometer bulb must be level with the side-arm of the distillation flask so that it records", "the temperature of the vapour entering the condenser", ["the temperature of the burner flame", "the room temperature", "the temperature of the cooling water"], "The reading must be the vapour temperature so that the boiling point of the distilling fraction is correctly identified.", "HARD"),
  hq("Paper chromatography separates the dyes in ink because the dyes differ in", "their solubility in the moving solvent and their adsorption on the paper", ["their melting points", "their densities", "their magnetic behaviour"], "Each dye distributes differently between the mobile solvent and the stationary cellulose phase, so each travels at a different speed.", "MEDIUM"),
  hq("Fine clay particles suspended in water are most quickly removed by", "centrifugation", ["distillation", "sublimation", "using a separating funnel"], "Rapid spinning settles the fine suspended particles far faster than ordinary sedimentation; dissolved or miscible systems need other methods.", "MEDIUM"),
];

// ═════════════════════════════════════════════════════════════════════
// CONTENT CHUNK B — ABS, REDOX, ELEC, EN, RATE, ENV
// ═════════════════════════════════════════════════════════════════════
const PAIRS_ABS = [
  ["Acid", "a substance which releases hydrogen ions, H⁺(H₃O⁺), in aqueous solution"],
  ["Base", "a substance which accepts hydrogen ions or releases hydroxide ions, OH⁻, in aqueous solution"],
  ["Alkali", "a soluble base which produces hydroxide ions, OH⁻, in solution, e.g. NaOH"],
  ["Neutralization", "the reaction between an acid and a base to form salt and water only"],
  ["pH scale", "the scale from 0 to 14 which measures the degree of acidity or alkalinity of a solution"],
  ["Strong acid", "an acid that is completely ionized in aqueous solution, e.g. HCl, H₂SO₄, HNO₃"],
  ["Weak acid", "an acid that is only partially ionized in aqueous solution, e.g. CH₃COOH, H₂CO₃"],
  ["Strong base", "a base that is completely ionized in aqueous solution, e.g. NaOH, KOH"],
  ["Basicity of an acid", "the number of replaceable hydrogen ions in one molecule of the acid"],
  ["Normal salt", "a salt formed when all the replaceable hydrogen of an acid is completely replaced by a metal or ammonium group"],
  ["Acid salt", "a salt formed by the partial replacement of the replaceable hydrogen of an acid, e.g. NaHSO₄"],
  ["Basic salt", "a salt formed by incomplete neutralization of a base, still containing hydroxide or oxide, e.g. basic zinc chloride"],
  ["Deliquescence", "the absorption of moisture from the air by a substance which then dissolves in it to form a solution, e.g. NaOH pellets"],
  ["Efflorescence", "the loss of water of crystallization by a hydrate to the surrounding air, e.g. washing soda losing its water"],
  ["Hygroscopic", "describes a substance that absorbs moisture from the air without forming a solution, e.g. quicklime"],
  ["Anhydrous", "describes a substance containing no water of crystallization, e.g. anhydrous CuSO₄"],
  ["Indicator", "a substance whose colour changes according to the pH of the solution, used to test for acidity or alkalinity"],
  ["Amphoteric oxide", "an oxide that reacts with acids as well as with bases to form salts, e.g. ZnO and Al₂O₃"],
  ["Drying agent", "a substance used to remove moisture from gases, e.g. quicklime for drying ammonia, concentrated H₂SO₄ for drying chlorine"],
];
const HQ_ABS = [
  hq("The basicity of tetraoxosulphate(VI) acid, H₂SO₄, is", "2", ["1", "3", "4"], "H₂SO₄ contains two replaceable hydrogen ions, so it is dibasic.", "EASY"),
  hq("Which of the following is an acid salt?", "NaHSO₄", ["NaCl", "Na₂SO₄", "CH₃COONa"], "NaHSO₄ still contains one replaceable hydrogen, so it is an acid salt of tetraoxosulphate(VI) acid.", "MEDIUM"),
  hq("A solution turns methyl orange red and litmus red. Its pH is most likely", "less than 7", ["exactly 7", "greater than 7", "undefined"], "Red methyl orange and red litmus both indicate an acidic solution, i.e. pH below 7.", "EASY"),
  hq("Which acid is tribasic?", "H₃PO₄", ["HCl", "H₂SO₄", "CH₃COOH"], "Trioxophosphate(V) acid, H₃PO₄, has three replaceable hydrogen ions per molecule.", "MEDIUM"),
  hq("When hydrochloric acid is completely neutralized by sodium hydroxide, the salt formed is", "sodium chloride", ["sodium hydrogensulphate", "sodium hydrogencarbonate", "sodium tetraoxosulphate(VI)"], "HCl + NaOH → NaCl + H₂O; NaCl is a normal salt since both replaceable hydrogens (only one here) are fully replaced.", "EASY"),
  hq("Which substance is deliquescent?", "Sodium hydroxide pellets", ["Calcium carbonate", "Dry sodium chloride", "Copper(II) oxide"], "NaOH absorbs so much atmospheric moisture that it eventually dissolves in it — deliquescence; hence it must be kept tightly corked.", "MEDIUM"),
  hq("Washing soda crumbles to a powder on exposure to air, losing its water of crystallization. This is called", "efflorescence", ["deliquescence", "hygroscopy", "sublimation"], "Na₂CO₃·10H₂O loses water to dry air and crumbles — the definition of efflorescence.", "MEDIUM"),
  hq("Which of the following is a weak acid?", "Ethanoic acid", ["Hydrochloric acid", "Tetraoxosulphate(VI) acid", "Trioxonitrate(V) acid"], "CH₃COOH ionizes only partially in water, so it is weak; HCl, H₂SO₄ and HNO₃ are strong (completely ionized).", "EASY"),
  hq("ZnO reacts with dilute HCl to give a salt, and also dissolves in hot concentrated NaOH. ZnO is therefore", "an amphoteric oxide", ["a basic oxide", "an acidic oxide", "a neutral oxide"], "Amphoteric oxides react with both acids and bases; Al₂O₃ and PbO behave the same way.", "MEDIUM"),
  hq("In a titration, the point at which the acid and the base have reacted exactly in the proportions of the equation is called the", "end point (neutralization point)", ["mid point", "boiling point", "freezing point"], "The indicator changes colour at the end point, where the reactants are present in their stoichiometric proportions.", "MEDIUM"),
  hq("Why is concentrated tetraoxosulphate(VI) acid not used for drying ammonia gas?", "Ammonia is a basic gas and reacts with the acid", ["Ammonia is too hot for the acid", "The acid is too weak to dry gases", "Ammonia is insoluble in acids"], "2NH₃ + H₂SO₄ → (NH₄)₂SO₄; a basic gas must be dried with a neutral or basic drying agent such as quicklime.", "HARD"),
];

const PAIRS_REDOX = [
  ["Oxidation", "the loss of electrons by a species, or the gain of oxygen, or the removal of hydrogen"],
  ["Reduction", "the gain of electrons by a species, or the removal of oxygen, or the addition of hydrogen"],
  ["Redox reaction", "a reaction in which oxidation and reduction take place at the same time"],
  ["Oxidizing agent", "the species that accepts electrons and is itself reduced in a redox reaction"],
  ["Reducing agent", "the species that donates electrons and is itself oxidized in a redox reaction"],
  ["Oxidation number", "the formal charge an atom would carry if the compound containing it were fully ionic"],
  ["Disproportionation", "a redox reaction in which the same species is simultaneously oxidized and reduced"],
  ["Half equation", "an equation showing either the oxidation step or the reduction step of a redox reaction, with electrons shown"],
  ["Combustion", "a rapid reaction with oxygen that releases heat and light; it is an oxidation process"],
  ["Rusting", "the slow oxidation of iron in moist air to hydrated iron(III) oxide"],
  ["Electron transfer", "the movement of electrons from the reducing agent to the oxidizing agent during a redox reaction"],
  ["Displacement reaction", "a reaction in which a more reactive element displaces a less reactive one from its compound; it is a redox reaction"],
  ["Reduction potential", "a measure of the tendency of a species to gain electrons and be reduced"],
  ["Manganate(VII) ion", "the purple MnO₄⁻ ion, a strong oxidizing agent in acidic solution, reduced to colourless Mn²⁺"],
  ["Dichromate(VI) ion", "the orange Cr₂O₇²⁻ ion, a strong oxidizing agent in acidic solution, reduced to green Cr³⁺"],
  ["Iron(II) ion", "the pale green Fe²⁺ ion, which acts as a reducing agent and is oxidized to yellow-brown Fe³⁺"],
  ["Iron(III) ion", "the yellow-brown Fe³⁺ ion, which can act as an oxidizing agent and is reduced to pale green Fe²⁺"],
  ["Iodide ion", "the colourless I⁻ ion, easily oxidized to brown iodine and therefore a reducing agent"],
  ["Test for a reducing agent", "acidified potassium manganate(VII) is decolourized (purple to colourless) by the substance"],
  ["Test for an oxidizing agent", "the substance liberates iodine from potassium iodide, turning starch solution blue-black"],
];
const HQ_REDOX = [
  hq("In the reaction Zn + Cu²⁺ → Zn²⁺ + Cu, the oxidizing agent is", "Cu²⁺", ["Zn", "Zn²⁺", "Cu"], "Cu²⁺ gains electrons (it is reduced), so it oxidizes the zinc — it is the oxidizing agent.", "EASY"),
  hq("The oxidation number of manganese in KMnO₄ is", "+7", ["+2", "+4", "+6"], "K is +1 and each O is −2: +1 + x + 4(−2) = 0, so x = +7.", "MEDIUM"),
  hq("The oxidation number of sulphur in H₂SO₄ is", "+6", ["+4", "+2", "−2"], "2(+1) + x + 4(−2) = 0, so x = +6.", "MEDIUM"),
  hq("The oxidation number of chlorine in the chlorate ion, ClO₃⁻, is", "+5", ["+7", "−1", "+1"], "x + 3(−2) = −1, so x = +5.", "HARD"),
  hq("When iron(II) sulphate solution is added to acidified potassium manganate(VII) solution, the purple colour disappears because Fe²⁺", "reduces the MnO₄⁻ to colourless Mn²⁺", ["oxidizes Mn²⁺ to MnO₄⁻", "forms a purple complex with MnO₄⁻", "neutralizes the acid present"], "Fe²⁺ donates electrons: MnO₄⁻ (purple) is reduced to Mn²⁺ (colourless) while Fe²⁺ is oxidized to Fe³⁺ — Fe²⁺ is the reducing agent.", "HARD"),
  hq("Which of the following changes is oxidation?", "Fe²⁺ → Fe³⁺", ["Fe³⁺ → Fe²⁺", "Cl₂ → Cl⁻", "Cu²⁺ → Cu"], "Oxidation is electron loss: Fe²⁺ loses one electron to become Fe³⁺; the others are gains of electrons (reduction).", "EASY"),
  hq("The oxidation number of oxygen in hydrogen peroxide, H₂O₂, is", "−1", ["−2", "0", "+2"], "2(+1) + 2x = 0 gives x = −1; in peroxides oxygen has the unusual oxidation number of −1.", "HARD"),
  hq("In the reaction 2H₂S + SO₂ → 3S + 2H₂O, the species oxidized is", "H₂S (sulphur rises from −2 to 0)", ["SO₂ (sulphur falls from +4 to 0)", "the sulphur product only", "the water formed"], "Sulphur in H₂S has oxidation number −2 and rises to 0 in S — an increase means oxidation; the SO₂ sulphur (+4 → 0) is reduced.", "HARD"),
  hq("A substance that turns acidified potassium dichromate(VI) solution from orange to green is likely to be a", "reducing agent", ["strong acid", "strong oxidizing agent", "dehydrating agent"], "Cr₂O₇²⁻ (orange) is reduced to Cr³⁺ (green), so the test substance must be donating electrons — a reducing agent.", "MEDIUM"),
  hq("Which of the following is NOT a redox reaction?", "NaOH + HCl → NaCl + H₂O", ["2Na + Cl₂ → 2NaCl", "Zn + 2HCl → ZnCl₂ + H₂", "2H₂S + SO₂ → 3S + 2H₂O"], "Neutralization involves no change in any oxidation number; in the other three equations electrons are transferred.", "MEDIUM"),
  hq("The correct half equation for the oxidation of Fe²⁺ is", "Fe²⁺ → Fe³⁺ + e⁻", ["Fe²⁺ + e⁻ → Fe³⁺", "Fe³⁺ + e⁻ → Fe²⁺", "Fe²⁺ → Fe + 2e⁻"], "In oxidation electrons appear on the product side: Fe²⁺ loses one electron to give Fe³⁺.", "MEDIUM"),
  hq("Copper metal cannot displace hydrogen from dilute hydrochloric acid because", "copper is below hydrogen in the activity (displacement) series", ["copper is too light a metal", "HCl is too weak an acid", "copper ions are negatively charged"], "Only metals above hydrogen in the reactivity series can reduce H⁺ ions to H₂; copper cannot, so no reaction occurs.", "MEDIUM"),
];

const PAIRS_ELEC = [
  ["Electrolysis", "the decomposition of an electrolyte by the passage of a direct electric current through it"],
  ["Electrolyte", "a compound that conducts electricity when molten or dissolved and is decomposed by the current"],
  ["Non-electrolyte", "a substance that does not conduct electricity in solution or when molten, e.g. sugar solution"],
  ["Electrode", "a conductor through which the current enters or leaves the electrolyte"],
  ["Anode", "the positive electrode, at which oxidation (discharge of anions) occurs during electrolysis"],
  ["Cathode", "the negative electrode, at which reduction (discharge of cations) occurs during electrolysis"],
  ["Faraday", "the quantity of electricity, 96500 C, carried by one mole of electrons"],
  ["Preferential discharge", "the selective discharge of one ion at an electrode in preference to others, depending on position, concentration and electrode type"],
  ["Electrolytic cell", "a vessel in which electrolysis is carried out, converting electrical energy into chemical energy"],
  ["Galvanic (voltaic) cell", "a cell that generates electricity from a spontaneous redox reaction"],
  ["Anodizing", "the electrolytic process that thickens the protective oxide layer on aluminium"],
  ["Electroplating", "depositing a thin layer of one metal on the surface of another by electrolysis, for protection or decoration"],
  ["Purification of copper", "the electrolytic refining in which impure copper is the anode and pure copper is deposited on the cathode"],
  ["Inert electrode", "an electrode that does not take part in the electrolytic reaction, e.g. platinum or graphite"],
  ["Active electrode", "an electrode that takes part in the electrolytic reaction, e.g. copper electrodes in copper(II) tetraoxosulphate(VI) solution"],
  ["Conductivity", "the ability of a substance to conduct electricity; metals conduct by electrons while electrolytes conduct by ions"],
  ["Ionic migration", "the movement of cations towards the cathode and anions towards the anode under the applied field"],
  ["Electrochemical series", "the arrangement of cations in order of ease of discharge at the cathode; the least reactive metals are discharged most readily"],
];
const HQ_ELEC = [
  hq("During the electrolysis of molten sodium chloride, the product formed at the cathode is", "molten sodium metal", ["chlorine gas", "hydrogen gas", "sodium hydroxide solution"], "Only Na⁺ and Cl⁻ are present: Na⁺ gains electrons at the cathode (Na⁺ + e⁻ → Na) and Cl⁻ loses electrons at the anode giving Cl₂.", "EASY"),
  hq("In the electrolysis of concentrated brine using carbon electrodes, the gas liberated at the anode is", "chlorine", ["oxygen", "hydrogen", "hydrogen chloride"], "With a high concentration of chloride ions, Cl⁻ is discharged in preference to OH⁻, giving Cl₂ at the anode.", "MEDIUM"),
  hq("Electrolysis of dilute tetraoxosulphate(VI) acid using platinum electrodes gives", "hydrogen at the cathode and oxygen at the anode", ["oxygen at the cathode and hydrogen at the anode", "sulphur at the cathode", "sulphur(IV) oxide at both electrodes"], "H⁺ discharges as H₂ at the cathode and OH⁻ (from water) as O₂ at the anode; the acid itself is not consumed.", "MEDIUM"),
  hq("The statement that the mass of a substance deposited during electrolysis is proportional to the quantity of electricity passed is", "Faraday's first law of electrolysis", ["Faraday's second law of electrolysis", "Graham's law of diffusion", "Ohm's law"], "m ∝ Q = It is Faraday's first law; the second law compares masses liberated by the same charge across different substances.", "MEDIUM"),
  hq("One faraday of electricity deposits what mass of copper from copper(II) tetraoxosulphate(VI) solution? (Cu = 64)", "32 g", ["64 g", "16 g", "128 g"], "Cu²⁺ + 2e⁻ → Cu needs 2 mol of electrons per mole of copper; 1 F deposits ½ × 64 = 32 g.", "HARD"),
  hq("Sugar solution does not conduct electricity because", "it contains no free ions", ["it contains free electrons", "sugar molecules are charged particles", "water blocks the passage of current"], "Sucrose dissolves as neutral molecules; without mobile ions the solution cannot carry a current.", "EASY"),
  hq("When electroplating a spoon with silver, the spoon must be connected as the", "cathode", ["anode", "electrolyte", "dry cell"], "The article to be plated is the cathode so that Ag⁺ ions deposit on it; a silver anode replaces the Ag⁺ used up.", "MEDIUM"),
  hq("In the electrolysis of copper(II) tetraoxosulphate(VI) solution using copper electrodes, the concentration of the solution", "remains constant", ["steadily increases", "steadily decreases to zero", "becomes strongly acidic"], "Copper dissolves from the anode at the same rate that copper deposits on the cathode, so Cu²⁺ concentration is unchanged.", "HARD"),
  hq("Aluminium is extracted from purified bauxite by electrolysis of the molten oxide dissolved in", "molten cryolite (Na₃AlF₆)", ["dilute hydrochloric acid", "molten sodium chloride", "hot water"], "Cryolite dissolves the alumina and lowers the operating temperature from over 2000 °C to about 850 °C, saving energy.", "MEDIUM"),
  hq("When sodium chloride solution is electrolyzed using a flowing mercury cathode, the product at the cathode is", "sodium amalgam (sodium dissolved in mercury)", ["hydrogen gas", "chlorine gas", "sodium hydroxide crystals"], "With a mercury cathode, Na⁺ discharges instead of H⁺ and dissolves in the mercury; the amalgam later reacts with water to give NaOH.", "HARD"),
];

const PAIRS_EN = [
  ["Enthalpy (heat content)", "the total heat content of a system at constant pressure"],
  ["Enthalpy change", "the heat change that accompanies a reaction at constant pressure, written ΔH"],
  ["Exothermic reaction", "a reaction that releases heat to the surroundings; ΔH is negative"],
  ["Endothermic reaction", "a reaction that absorbs heat from the surroundings; ΔH is positive"],
  ["Enthalpy of combustion", "the heat change when one mole of a substance is completely burnt in oxygen"],
  ["Enthalpy of neutralization", "the heat change when one mole of water is formed from the reaction of an acid with a base"],
  ["Enthalpy of solution", "the heat change when one mole of a substance dissolves in a stated amount of solvent"],
  ["Specific heat capacity", "the heat required to raise the temperature of one gram of a substance by one degree Celsius"],
  ["Calorimetry", "the measurement of heat changes, usually with a calorimeter"],
  ["Enthalpy of formation", "the heat change when one mole of a compound is formed from its elements in their standard states"],
  ["Hess's law", "the total enthalpy change of a reaction is the same whether the reaction occurs in one step or in several steps"],
  ["Activation energy", "the minimum energy that colliding particles must possess before a reaction can occur"],
  ["Energy profile diagram", "a graph showing the energy of the reactants, the products and the activated complex during a reaction"],
  ["Activated complex", "the temporary, high-energy arrangement of atoms at the top of the energy barrier in a reaction"],
  ["Bond energy", "the energy required to break one mole of a particular bond in gaseous molecules"],
  ["Standard state", "the most stable form of an element at one atmosphere and a stated (usually 25 °C) temperature"],
  ["Thermochemical equation", "a balanced chemical equation that includes the enthalpy change and the physical states of all substances"],
  ["Heat of reaction", "the enthalpy change of the reaction as written in the balanced equation"],
];
const HQ_EN = [
  hq("In an exothermic reaction, the enthalpy change ΔH is", "negative, because the products have less energy than the reactants", ["positive, because the products have more energy than the reactants", "zero, because energy is conserved", "undefined"], "Heat leaves the system: H(products) < H(reactants), so ΔH = H(p) − H(r) is negative.", "MEDIUM"),
  hq("Which of the following is an endothermic process?", "Thermal decomposition of calcium trioxocarbonate(IV)", ["Combustion of methane", "Neutralization of HCl by NaOH", "Respiration in cells"], "CaCO₃ → CaO + CO₂ absorbs heat continuously in order to proceed; the other three release heat.", "MEDIUM"),
  hq("The enthalpy of neutralization of a strong acid by a strong base is about", "−57 kJ/mol", ["−28 kJ/mol", "−114 kJ/mol", "+57 kJ/mol"], "It equals the enthalpy of formation of water from H⁺ and OH⁻, about −57 kJ/mol for all strong acid–strong base pairs.", "HARD"),
  hq("In the energy profile of an exothermic reaction, the activation energy is measured as", "the energy difference between the reactants and the peak of the curve", ["the energy difference between reactants and products", "the total heat released", "always a negative quantity"], "Eₐ is the height of the barrier from reactants up to the activated complex, regardless of whether ΔH is negative.", "HARD"),
  hq("A copper calorimeter is used in enthalpy experiments in order to", "measure the temperature change from which the heat change is calculated", ["generate the heat of reaction", "prevent absolutely all heat loss", "supply oxygen for combustion"], "Q = mcΔθ is computed from the measured temperature rise of the known mass of water in the insulated vessel.", "MEDIUM"),
  hq("The enthalpy of neutralization of ethanoic acid by NaOH is less exothermic than −57 kJ/mol because", "some heat is absorbed ionizing the weak acid", ["NaOH is a weak base", "water has a very high heat capacity", "the reaction is overall endothermic"], "The weak acid is only partly ionized; the ionization step absorbs energy, making the measured net ΔH less negative.", "HARD"),
  hq("Hess's law is a direct consequence of", "the law of conservation of energy", ["Gay-Lussac's law of combining volumes", "Avogadro's law", "the periodic law"], "Enthalpy is a state function depending only on the initial and final states, not on the path taken — hence Hess's law.", "MEDIUM"),
  hq("Given C(s) + O₂(g) → CO₂(g), ΔH = −393 kJ/mol, the heat released when 6 g of carbon (M = 12) burns completely is", "196.5 kJ", ["393 kJ", "98.3 kJ", "786 kJ"], "6 g of carbon is 0.5 mol, so heat = 0.5 × 393 = 196.5 kJ.", "HARD"),
  hq("Which statement about the specific heat capacity of water (4.2 J/g/°C) is correct?", "4.2 J of heat raises the temperature of 1 g of water by 1 °C", ["4.2 J raises 1 g of water by 100 °C", "4.2 kJ is needed to boil 1 g of water", "It depends on the shape of the container"], "By definition c = heat per gram per degree change: 4.2 J g⁻¹ °C⁻¹ for liquid water.", "MEDIUM"),
  hq("Whether a reaction is exothermic or endothermic is determined by", "the balance between energy absorbed in bond breaking and energy released in bond making", ["the colour of the products", "the physical states of the reactants", "the speed of stirring"], "If energy released in bond making exceeds energy absorbed in bond breaking, ΔH is negative (exothermic), and vice versa.", "HARD"),
];

const PAIRS_RATE = [
  ["Rate of reaction", "the change in concentration of a reactant or product per unit time"],
  ["Collision theory", "the theory that reactant particles must collide with sufficient energy and correct orientation before a reaction can occur"],
  ["Effective collision", "a collision between reactant particles with energy at least equal to the activation energy, leading to reaction"],
  ["Catalyst", "a substance that alters the rate of a reaction but remains unchanged in amount and chemical nature at the end"],
  ["Inhibitor (negative catalyst)", "a substance that slows down a chemical reaction"],
  ["Heterogeneous catalysis", "catalysis in which the catalyst and the reactants are in different physical phases, e.g. iron in the Haber process"],
  ["Homogeneous catalysis", "catalysis in which the catalyst and the reactants are in the same physical phase, e.g. hydrogen ions in ester hydrolysis"],
  ["Enzyme", "a biological catalyst made of protein, highly specific in action and working best near body temperature"],
  ["Chemical equilibrium", "the state in which the rates of the forward and backward reactions are equal, so concentrations no longer change"],
  ["Reversible reaction", "a reaction that can proceed in either direction under suitable conditions"],
  ["Le Chatelier's principle", "when a system at equilibrium is disturbed, it shifts in the direction that opposes (reduces) the effect of the disturbance"],
  ["Dynamic equilibrium", "an equilibrium in which both the forward and reverse reactions continue to occur at equal rates"],
  ["Equilibrium constant", "the ratio of the product of product concentrations to the product of reactant concentrations (each raised to its coefficient) at equilibrium"],
  ["Closed system", "a system that exchanges energy but not matter with its surroundings"],
  ["Catalytic poisoning", "the loss or weakening of a catalyst's activity caused by impurities that adsorb strongly on its surface"],
  ["Powdered reactant", "a solid reactant ground into fine particles so as to increase its surface area and speed up the reaction"],
  ["Photochemical reaction", "a reaction initiated or greatly accelerated by light, e.g. the hydrogen-chlorine explosion"],
  ["Rate curve", "a graph of concentration (or volume of product) against time, whose gradient gives the rate of reaction"],
  ["Catalyst action", "the provision of an alternative reaction pathway of lower activation energy by a catalyst"],
  ["Equilibrium position", "the relative amounts of reactants and products present when the system is at equilibrium"],
];
const HQ_RATE = [
  hq("Increasing the temperature of a reaction increases its rate mainly because", "more particles then possess energy equal to or greater than the activation energy", ["the activation energy itself increases", "the particles become smaller", "the concentration of the solution increases"], "Higher temperature raises particle kinetic energy, sharply increasing the fraction of collisions that are effective.", "MEDIUM"),
  hq("Powdering a solid reactant increases the rate of its reaction because powdering", "increases the surface area available for collisions", ["raises the temperature of the solid", "reduces the density of the solid", "lowers the activation energy"], "More exposed surface means more collision sites per second; the activation energy is unchanged.", "EASY"),
  hq("A catalyst increases the rate of a reaction by", "lowering the activation energy", ["increasing the concentration of reactants", "raising the temperature", "increasing the pressure"], "The catalyst provides an alternative pathway with a lower energy barrier; the enthalpy change is unchanged.", "EASY"),
  hq("In the reaction between sodium trioxosulphate(IV) solution and dilute HCl, the time taken for the cross under the beaker to disappear measures", "the rate of the reaction", ["the pH change", "the mass of the beaker", "the solubility of sulphur"], "The precipitated sulphur blots out the cross; a shorter time means a faster reaction (1/t is proportional to rate).", "MEDIUM"),
  hq("For the equilibrium N₂ + 3H₂ ⇌ 2NH₃, increasing the pressure shifts the equilibrium", "to the right, because fewer moles of gas are on the right", ["to the left, to increase the pressure", "neither way, since a catalyst is present", "to decomposition of ammonia only"], "Le Chatelier: higher pressure favours the side with fewer gas moles (4 mol → 2 mol), so more ammonia forms.", "MEDIUM"),
  hq("In a reversible reaction at equilibrium, adding more reactant shifts the equilibrium", "towards the products", ["towards the reactants", "in no direction at all", "towards the catalyst"], "The system consumes the added reactant, forming more product, until a new equilibrium position is established.", "EASY"),
  hq("Which change does NOT affect the position of equilibrium?", "Adding a catalyst", ["Changing the temperature", "Changing the pressure of gaseous systems", "Changing the concentration"], "A catalyst speeds up the forward and reverse reactions equally — it changes rate only, not the equilibrium position.", "MEDIUM"),
  hq("Enzymes in the human body work best at about", "37 °C (body temperature)", ["0 °C", "100 °C", "500 °C"], "Enzymes are denatured at high temperatures; their activity peaks near body temperature and at a suitable pH.", "EASY"),
  hq("N₂O₄ (colourless) ⇌ 2NO₂ (brown) is an endothermic forward reaction. Heating the sealed mixture makes it", "darker, because more NO₂ is formed", ["lighter, because more N₂O₄ forms", "completely colourless", "unchanged in colour"], "Le Chatelier: adding heat shifts the equilibrium in the endothermic direction, producing more brown NO₂.", "HARD"),
  hq("A catalyst is said to be poisoned when", "impurities adsorb on its surface and block its active sites", ["it dissolves completely in the products", "it reacts to give new products", "its temperature falls below room temperature"], "Substances such as As or CO bind strongly to catalyst surfaces (e.g. iron in the Haber process), reducing their effectiveness.", "MEDIUM"),
  hq("Which change will NOT increase the rate of reaction between marble chips and dilute hydrochloric acid?", "Diluting the acid further", ["Using powdered marble", "Warming the mixture", "Increasing the concentration of the acid"], "Dilution lowers [H⁺] and so reduces collision frequency; the other three changes all raise the rate.", "MEDIUM"),
  hq("For the equilibrium CaCO₃(s) ⇌ CaO(s) + CO₂(g), increasing the pressure shifts the equilibrium", "to the left, favouring calcium trioxocarbonate(IV)", ["to the right, favouring carbon(IV) oxide", "in no way, since CaCO₃ is a solid", "towards decomposition of CaO"], "Higher pressure favours the side with fewer gas moles (0 on the left, 1 on the right), so decomposition is suppressed.", "HARD"),
];

const PAIRS_ENV = [
  ["Air", "the mixture of gases surrounding the earth, held by gravity"],
  ["Composition of air", "dry air is about 78% nitrogen, 21% oxygen, 1% rare gases and 0.03% carbon(IV) oxide by volume"],
  ["Greenhouse effect", "the warming of the earth caused when gases such as CO₂, CH₄ and water vapour trap outgoing infrared radiation"],
  ["Global warming", "the gradual rise in the average temperature of the earth caused mainly by increasing levels of greenhouse gases"],
  ["Acid rain", "rain made acidic by dissolved sulphur(IV) oxide and nitrogen oxides from the burning of fuels"],
  ["Ozone layer", "the region of the upper atmosphere containing O₃, which absorbs harmful ultraviolet radiation"],
  ["CFCs (chlorofluorocarbons)", "synthetic compounds once used in refrigerators and aerosols which destroy the ozone layer"],
  ["Ultraviolet radiation", "the high-energy component of solar radiation partly absorbed by the ozone layer; excess exposure causes skin cancer"],
  ["Carbon monoxide", "the toxic, colourless, odourless gas formed by incomplete combustion of fuels"],
  ["Water pollution", "the contamination of water bodies by harmful substances such as sewage, oil spills and industrial waste"],
  ["Hard water", "water that does not easily lather with soap because of dissolved calcium and magnesium salts"],
  ["Soft water", "water that lathers readily with soap because it contains few dissolved calcium or magnesium ions"],
  ["Temporary hardness", "hardness of water caused by dissolved calcium (or magnesium) hydrogencarbonate, removable by boiling"],
  ["Permanent hardness", "hardness of water caused by dissolved calcium (or magnesium) sulphate or chloride, not removable by boiling"],
  ["Water treatment", "the purification of water for public supply by sedimentation, filtration, chlorination and aeration"],
  ["Eutrophication", "the overgrowth of algae in water bodies caused by fertilizer runoff, leading to oxygen depletion"],
  ["Sewage", "waste water containing organic and other waste matter from homes, offices and industry"],
  ["Fractional distillation of liquid air", "the industrial method of separating air into nitrogen, oxygen and the rare gases"],
  ["Photosynthesis", "the process whereby green plants use sunlight to convert carbon(IV) oxide and water into glucose and oxygen"],
  ["Nitrogen cycle", "the natural circulation of nitrogen between the air, the soil and living things through fixation, nitrification and denitrification"],
  ["Softening of water", "the removal of dissolved calcium and magnesium ions from water"],
  ["Ion exchange", "the method of softening water by passing it through a resin (zeolite) that exchanges Ca²⁺/Mg²⁺ for Na⁺ ions"],
];
const HQ_ENV = [
  hq("The approximate percentage by volume of nitrogen in dry air is", "78%", ["21%", "0.03%", "1%"], "Dry air is about 78% N₂, 21% O₂, about 1% rare gases and 0.03% CO₂.", "EASY"),
  hq("Which of the following gases is chiefly responsible for the greenhouse effect?", "Carbon(IV) oxide", ["Nitrogen", "Argon", "Oxygen"], "CO₂ (and CH₄, water vapour) absorbs outgoing infrared radiation; N₂, O₂ and Ar do not.", "EASY"),
  hq("The major cause of acid rain is", "sulphur(IV) oxide and nitrogen(IV) oxide from burning fuels", ["carbon monoxide from vehicles only", "chlorofluorocarbons from sprays", "ozone at ground level"], "SO₂ and NO₂ dissolve in rain droplets to give H₂SO₃/H₂SO₄ and HNO₃, lowering the pH of rain below 5.6.", "MEDIUM"),
  hq("Which pollutant binds to haemoglobin and can cause suffocation and death?", "Carbon monoxide", ["Carbon(IV) oxide", "Nitrogen", "Oxygen"], "CO forms carboxyhaemoglobin, preventing the transport of oxygen round the body — hence its deadly toxicity.", "MEDIUM"),
  hq("Temporary hardness of water is removed by", "boiling the water", ["filtering the water", "chlorination", "adding sodium tetraoxosulphate(VI)"], "Boiling decomposes Ca(HCO₃)₂ → CaCO₃↓ + H₂O + CO₂; permanent hardness needs washing soda or ion exchange.", "MEDIUM"),
  hq("Which substance removes BOTH temporary and permanent hardness of water?", "Washing soda (Na₂CO₃)", ["Boiling alone", "Filtration", "Aeration alone"], "Na₂CO₃ precipitates Ca²⁺ and Mg²⁺ as insoluble carbonates whatever the anion, so it cures both types of hardness.", "HARD"),
  hq("The ozone layer is important because it", "absorbs harmful ultraviolet radiation from the sun", ["produces oxygen for respiration", "absorbs carbon(IV) oxide", "causes acid rain"], "O₃ absorbs most UV-B and UV-C radiation, protecting living things from skin cancer and DNA damage.", "EASY"),
  hq("Chlorofluorocarbons damage the ozone layer because in the stratosphere they release", "chlorine atoms (radicals) which convert O₃ to O₂", ["oxygen atoms which thicken the layer", "carbon(IV) oxide", "nitrogen(IV) oxide"], "UV radiation breaks C–Cl bonds; each Cl radical then destroys many ozone molecules in a catalytic chain.", "MEDIUM"),
  hq("Soap fails to lather quickly in hard water because in hard water soap", "forms insoluble calcium and magnesium salts (scum) before lathering", ["dissolves completely without reacting", "turns the water blue", "evaporates immediately"], "Ca²⁺ and Mg²⁺ ions react with soap anions to form insoluble scum; more soap is needed before lather appears.", "MEDIUM"),
  hq("In public water treatment, chlorination is carried out to", "kill disease-causing micro-organisms", ["remove dissolved salts", "remove bad smell only", "soften the water"], "Small controlled doses of chlorine (or bleaching powder) disinfect the supply water.", "EASY"),
  hq("Eutrophication of a lake by fertilizer runoff eventually causes", "oxygen depletion and the death of aquatic life", ["permanent softening of the lake", "an increase in dissolved oxygen", "removal of hardness"], "Algal blooms die and decay; the bacteria that decompose them consume the dissolved oxygen, suffocating fish.", "HARD"),
  hq("Oxygen is obtained industrially from air by", "fractional distillation of liquid air", ["electrolysis of water", "burning hydrogen in air", "heating limestone"], "Air is cooled and liquefied; nitrogen (b.p. −196 °C) boils off first, leaving oxygen (b.p. −183 °C) behind.", "MEDIUM"),
];

// ═════════════════════════════════════════════════════════════════════
// CONTENT CHUNK C — METAL, NONMETAL, HC, FUNC, QUAL, IND + assembly
// ═════════════════════════════════════════════════════════════════════
const PAIRS_METAL = [
  ["Metal", "an element that loses electrons to form positive ions, and which conducts electricity, is malleable and lustrous"],
  ["Alkali metals", "the Group 1 elements (Li, Na, K, ...), soft, very reactive metals stored under oil"],
  ["Alkaline-earth metals", "the Group 2 elements (Mg, Ca, ...), reactive metals that form ions of charge 2+"],
  ["Activity (reactivity) series", "the arrangement of metals in order of decreasing reactivity, from potassium (most reactive) to gold (least reactive)"],
  ["Ore", "a rock or mineral from which a metal can be extracted profitably"],
  ["Bauxite", "the chief ore of aluminium, mainly Al₂O₃·2H₂O"],
  ["Haematite", "the chief ore of iron, mainly Fe₂O₃"],
  ["Galena", "the chief ore of lead, lead(II) sulphide (PbS)"],
  ["Zinc blende", "the chief ore of zinc, zinc sulphide (ZnS)"],
  ["Cinnabar", "the ore of mercury, mercury(II) sulphide (HgS)"],
  ["Slag", "the fusible waste product formed when impurities in an ore combine with the added flux"],
  ["Flux", "a substance such as limestone added to an ore to combine with impurities and form slag"],
  ["Smelting", "the extraction of a metal from its ore by reduction at high temperature"],
  ["Roasting", "heating an ore strongly in excess air, converting sulphide or carbonate ores to oxides"],
  ["Blast furnace", "the furnace in which iron is extracted from haematite using coke and limestone"],
  ["Alloy", "a mixture of two or more metals (or a metal and a non-metal) made to improve the properties of the metals"],
  ["Brass", "the alloy of copper and zinc"],
  ["Bronze", "the alloy of copper and tin"],
  ["Solder", "the alloy of lead and tin used for joining metals"],
  ["Amalgam", "an alloy in which one of the components is mercury"],
  ["Corrosion", "the gradual eating away of a metal by chemical attack from its environment, e.g. rusting of iron"],
  ["Galvanizing", "the coating of iron or steel with zinc to protect it from rusting"],
];
const HQ_METAL = [
  hq("Which metal is stored under oil (kerosene)?", "Sodium", ["Copper", "Zinc", "Iron"], "Group 1 metals react rapidly with air and water; oil excludes both and prevents oxidation.", "EASY"),
  hq("In the activity series, which of the following metals is the most reactive?", "Potassium", ["Sodium", "Calcium", "Magnesium"], "The order (partly) is K > Na > Ca > Mg > Al > Zn > Fe > Pb > (H) > Cu > Hg > Ag > Au.", "EASY"),
  hq("Which metal does NOT react with dilute hydrochloric acid?", "Copper", ["Zinc", "Magnesium", "Iron"], "Copper lies below hydrogen in the activity series, so it cannot displace H⁺; Zn, Mg and Fe all liberate hydrogen.", "MEDIUM"),
  hq("In the blast furnace, the ore haematite is reduced mainly by", "carbon monoxide", ["carbon(IV) oxide", "nitrogen", "hydrogen"], "Fe₂O₃ + 3CO → 2Fe + 3CO₂; the CO formed from burning coke is the chief reducing agent.", "MEDIUM"),
  hq("Limestone is charged into the blast furnace in order to", "remove the sandy impurities as slag", ["burn as the fuel", "reduce the iron ore", "cool the furnace walls"], "CaCO₃ → CaO + CO₂, then CaO + SiO₂ → CaSiO₃ (slag), which floats on the molten iron and is tapped off.", "MEDIUM"),
  hq("Aluminium is extracted by electrolysis rather than by chemical reduction because aluminium", "is too high in the activity series for ordinary reducing agents", ["is too light a metal", "forms no stable compounds", "is liquid at room temperature"], "Al₂O₃ is far too stable to be reduced by carbon; electrolysis of molten alumina in cryolite supplies electrons directly.", "HARD"),
  hq("Brass and bronze differ in that brass contains", "zinc instead of tin", ["tin instead of zinc", "lead and iron", "nickel and chromium"], "Brass is Cu + Zn while bronze is Cu + Sn.", "EASY"),
  hq("Galvanized iron resists rusting better than tin-plated iron because, when the coating is scratched,", "the zinc, being more reactive, corrodes in place of the iron", ["zinc is harder than iron", "tin is more reactive than zinc", "the iron turns to stainless steel"], "Zinc acts sacrificially: it is oxidized preferentially and protects the iron; with tin coating, the exposed iron rusts even faster.", "HARD"),
  hq("Anhydrous copper(II) tetraoxosulphate(VI) is used as a test for water because with water it turns", "blue", ["green", "black", "brown"], "White anhydrous CuSO₄ + water → blue CuSO₄·5H₂O; it confirms the presence of water (not its purity).", "MEDIUM"),
  hq("Which metal ion gives a brick-red (orange) flame colour?", "Calcium", ["Sodium", "Potassium", "Copper"], "Flame colours: Na golden yellow, K lilac, Ca brick-red, Cu blue-green.", "MEDIUM"),
  hq("Alloys generally have lower melting points and greater hardness than their parent metals because", "the different-sized atoms disturb the regular metallic lattice", ["alloys are ionic compounds", "alloys contain free protons", "alloys are covalent molecules"], "The irregular atoms stop the atomic layers sliding easily (harder) and lower the melting range.", "HARD"),
  hq("When sodium metal is heated strongly in excess air, the main product is", "sodium peroxide, Na₂O₂", ["sodium hydride", "sodium nitride", "sodium hydroxide"], "Na burns in excess air forming the peroxide Na₂O₂ (the simple oxide Na₂O forms in a limited supply of oxygen).", "HARD"),
];

const PAIRS_NONMETAL = [
  ["Non-metal", "an element that gains or shares electrons, forming negative ions or covalent bonds; a poor conductor"],
  ["Hydrogen", "the lightest element; it burns with a pop sound in air to form water and is prepared from dilute acids on reactive metals"],
  ["Oxygen", "a colourless, odourless gas which supports combustion but does not burn itself"],
  ["Ozone", "the triatomic allotrope of oxygen, O₃, with a sharp smell, found in the upper atmosphere"],
  ["Halogens", "the Group 17 elements (F, Cl, Br, I), reactive non-metals that form singly charged negative ions"],
  ["Chlorine", "a greenish-yellow poisonous gas used to sterilize drinking water; it bleaches only in the presence of moisture"],
  ["Hydrogen chloride", "the colourless gas that fumes strongly in moist air and dissolves in water to give hydrochloric acid"],
  ["Nitrogen", "the unreactive gas making up about 78% of air, owing to the very strong triple bond in its molecules"],
  ["Ammonia", "the basic gas NH₃, lighter than air, extremely soluble in water and turning moist red litmus blue"],
  ["Nitrogen(II) oxide", "the colourless gas, NO, which turns brown on exposure to air as it oxidizes to NO₂"],
  ["Nitrogen(IV) oxide", "the reddish-brown poisonous gas, NO₂, which dissolves in water to give an acidic solution"],
  ["Sulphur", "a yellow non-metal with two main allotropes, rhombic and monoclinic"],
  ["Sulphur(IV) oxide", "the choking gas formed when sulphur burns in air; a reducing agent and a temporary bleaching agent"],
  ["Tetraoxosulphate(VI) acid", "the dense oily dibasic acid which, when concentrated, is a powerful dehydrating and oxidizing agent"],
  ["Carbon", "the element whose allotropes include diamond, graphite and the amorphous forms; the basis of organic chemistry"],
  ["Carbon(II) oxide", "the toxic gas formed by incomplete combustion of carbon fuels; a neutral oxide and a strong reducing agent"],
  ["Carbon(IV) oxide", "the dense gas absorbed by NaOH/KOH which turns lime water milky"],
  ["Phosphorus", "the non-metal with white (waxy, spontaneously flammable) and red (less reactive) allotropes"],
  ["Lime water", "the calcium hydroxide solution used to test for carbon(IV) oxide"],
  ["Dehydrating property", "the ability of concentrated tetraoxosulphate(VI) acid to remove the elements of water from compounds, e.g. sugar to carbon"],
  ["Bleaching", "the decolourizing action of moist chlorine (oxidizing, permanent) or sulphur(IV) oxide (reducing, temporary)"],
  ["Hypochlorous acid", "the oxidizing agent HOCl formed when chlorine dissolves in water, responsible for its bleaching action"],
];
const HQ_NONMETAL = [
  hq("Which gas rekindles a glowing splint?", "Oxygen", ["Hydrogen", "Nitrogen", "Carbon(IV) oxide"], "Oxygen supports combustion vigorously and relights a glowing splint; hydrogen gives a pop with a lighted splint.", "EASY"),
  hq("A gas gives a pop sound when a lighted splint is applied. The gas is", "hydrogen", ["oxygen", "chlorine", "ammonia"], "H₂ burns rapidly with an explosive pop: 2H₂ + O₂ → 2H₂O.", "EASY"),
  hq("Ammonia gas is prepared in the laboratory and collected by", "upward delivery (downward displacement of air)", ["collection over water", "downward delivery (upward displacement of air)", "collection over mercury only"], "NH₃ is much lighter than air and extremely soluble in water, so it cannot be collected over water; it rises into the inverted vessel as air is displaced downward.", "HARD"),
  hq("Moist red litmus placed in ammonia gas turns", "blue", ["red", "white", "green"], "NH₃ is the only common basic gas: it dissolves in the moisture to form a weak alkali, turning litmus blue.", "EASY"),
  hq("Which gas turns lime water milky?", "Carbon(IV) oxide", ["Sulphur(IV) oxide", "Oxygen", "Hydrogen"], "CO₂ + Ca(OH)₂ → CaCO₃ (white precipitate) + H₂O; in excess CO₂ the milkiness clears to soluble Ca(HCO₃)₂.", "EASY"),
  hq("Concentrated tetraoxosulphate(VI) acid chars sugar because of its", "dehydrating property", ["acidity", "volatility", "reducing property"], "It removes hydrogen and oxygen as water from C₁₂H₂₂O₁₁, leaving a black mass of carbon.", "MEDIUM"),
  hq("Sulphur(IV) oxide bleaches dyes by", "reduction, and the bleaching is usually temporary", ["oxidation, and the bleaching is permanent", "dissolving the dye completely", "neutralizing the dye"], "SO₂ adds to/reduces the coloured dye; air re-oxidizes it and the colour returns — unlike the permanent oxidizing bleach of chlorine.", "HARD"),
  hq("Which non-metal has rhombic and monoclinic allotropes?", "Sulphur", ["Carbon", "Oxygen", "Phosphorus"], "Rhombic sulphur is stable below 96 °C and monoclinic above it; carbon has diamond/graphite and phosphorus has white/red forms.", "MEDIUM"),
  hq("White phosphorus differs from red phosphorus in that white phosphorus", "is spontaneously flammable in air", ["is less reactive", "is non-flammable and denser", "dissolves readily in water"], "White phosphorus ignites at about 30–35 °C and is therefore stored under water; red phosphorus is comparatively safe.", "MEDIUM"),
  hq("Chlorine water is yellow-green and bleaches because it contains", "hypochlorous acid (HOCl), an oxidizing agent", ["hydrochloric acid only", "sodium hypochlorite", "ozone"], "Cl₂ + H₂O ⇌ HCl + HOCl; the HOCl oxidizes dyes to colourless products — a permanent bleach.", "MEDIUM"),
  hq("Nitrogen is unreactive at room temperature because", "its molecules contain a very strong triple bond", ["its atoms are very large", "it is a noble gas", "it has no electrons in its shells"], "The N≡N bond energy is very large, making N₂ kinetically inert except at high temperature and pressure with catalysts.", "MEDIUM"),
  hq("When zinc reacts with concentrated trioxonitrate(V) acid, the gas evolved is", "nitrogen(IV) oxide", ["hydrogen", "nitrogen(II) oxide", "ammonia"], "Concentrated HNO₃ is a strong oxidizing agent: with metals it gives brown NO₂, never hydrogen.", "HARD"),
];

const PAIRS_HC = [
  ["Hydrocarbon", "a compound containing only carbon and hydrogen"],
  ["Alkanes", "the saturated hydrocarbon series with general formula CnH2n+2, containing only single bonds"],
  ["Alkenes", "the unsaturated hydrocarbon series with general formula CnH2n, containing a carbon-carbon double bond"],
  ["Alkynes", "the unsaturated hydrocarbon series with general formula CnH2n−2, containing a carbon-carbon triple bond"],
  ["Homologous series", "a family of compounds with the same general formula, similar chemical properties and successive members differing by CH₂"],
  ["Saturated compound", "a compound whose carbon atoms are joined only by single bonds"],
  ["Unsaturated compound", "a compound containing carbon-carbon double or triple bonds which undergo addition reactions"],
  ["Substitution reaction", "a reaction in which an atom or group in a molecule is replaced by another atom or group; typical of alkanes"],
  ["Addition reaction", "a reaction in which atoms add across a double or triple bond; typical of alkenes"],
  ["Cracking", "the breaking down of long-chain hydrocarbons into smaller, more useful molecules by heat, with or without a catalyst"],
  ["Fractional distillation of crude oil", "the separation of petroleum into fractions according to boiling range in a fractionating column"],
  ["Isomerism", "the existence of two or more compounds with the same molecular formula but different structural arrangements"],
  ["Structural (chain) isomers", "compounds with the same molecular formula but different arrangements of the carbon skeleton"],
  ["IUPAC nomenclature", "the internationally agreed system of naming organic compounds"],
  ["Octane number", "a measure of the quality of petrol, i.e. its resistance to knocking"],
  ["Knocking", "the premature explosive burning of petrol in an engine caused by a fuel of low octane number"],
  ["Petrochemicals", "chemicals obtained from petroleum, e.g. ethene and benzene, used to make plastics, drugs and detergents"],
  ["Hydrogenation", "the addition of hydrogen across a double bond using a nickel catalyst, e.g. vegetable oil to margarine"],
  ["Halogenation", "the substitution reaction of alkanes with halogens under sunlight (UV light) to give halogenated products"],
  ["Bromine water test", "the rapid decolourization of reddish-brown bromine water, showing the presence of unsaturation (C=C)"],
];
const HQ_HC = [
  hq("The general molecular formula of alkanes is", "CnH2n+2", ["CnH2n", "CnH2n−2", "CnH2n+1OH"], "Alkanes are saturated: methane CH₄, ethane C₂H₆, propane C₃H₈, ... fit CₙH₂ₙ₊₂.", "EASY"),
  hq("Which compound decolourizes bromine water rapidly in the dark?", "Ethene", ["Ethane", "Methane", "Propane"], "Ethene adds bromine atoms across its C=C bond, turning bromine water colourless; alkanes react only slowly and only in sunlight.", "MEDIUM"),
  hq("The products of the complete combustion of methane in excess air are", "carbon(IV) oxide and water", ["carbon(II) oxide and hydrogen", "carbon and steam", "carbon(IV) oxide and hydrogen"], "CH₄ + 2O₂ → CO₂ + 2H₂O when oxygen is in excess.", "EASY"),
  hq("The IUPAC name of CH₃CH(CH₃)CH₃ is", "2-methylpropane", ["butane", "propane", "2-ethylpropane"], "The longest chain has three carbons (propane) with a methyl group on C-2, giving 2-methylpropane.", "MEDIUM"),
  hq("Ethene undergoes addition reactions readily because it", "contains a carbon-carbon double bond", ["contains only carbon-carbon single bonds", "contains a triple bond", "contains an ionic bond"], "The second (pi) bond of the C=C opens up, allowing atoms to add across the two carbon atoms.", "MEDIUM"),
  hq("Which type of reaction typifies alkanes?", "Substitution, e.g. chlorination in sunlight", ["Addition of bromine water", "Polymerization to polyethene", "Rapid oxidation to alkanoic acids"], "Alkanes are saturated, so their C–H bonds are replaced stepwise by halogens under UV light — substitution.", "MEDIUM"),
  hq("Cracking of petroleum fractions is carried out in order to", "produce more useful short-chain alkanes and alkenes", ["remove sulphur impurities only", "increase the viscosity of petrol", "join small molecules into long chains"], "Long fractions are split by heat/catalysts into petrol-range alkanes plus alkenes such as ethene.", "MEDIUM"),
  hq("Butane and 2-methylpropane, both C₄H₁₀, are examples of", "chain (structural) isomerism", ["functional isomerism", "allotropy", "isotopy"], "They share the molecular formula C₄H₁₀ but differ in the arrangement of the carbon skeleton.", "MEDIUM"),
  hq("Which process separates crude oil into its useful fractions?", "Fractional distillation", ["Crystallization", "Centrifugation", "Magnetic separation"], "Fractions condense at different heights of the column according to boiling range — gases at the top, bitumen at the bottom.", "EASY"),
  hq("The hydrogenation of ethene gives", "ethane", ["ethyne", "ethanol", "polyethene"], "CH₂=CH₂ + H₂ →(Ni) CH₃CH₃; the same reaction hardens vegetable oils into margarine.", "MEDIUM"),
  hq("The first (simplest) member of the alkene series is", "ethene, C₂H₄", ["methene, CH₂", "propene", "ethyne"], "A C=C bond needs at least two carbon atoms, so methene cannot exist as a stable molecule.", "MEDIUM"),
  hq("A high octane number for a petrol sample indicates that the petrol", "resists knocking", ["has a high density", "contains much water", "evaporates very rapidly"], "Branched-chain fuels resist premature ignition; the octane number rates this quality (iso-octane = 100).", "HARD"),
];

const PAIRS_FUNC = [
  ["Functional group", "the atom or group of atoms responsible for the characteristic reactions of an organic compound"],
  ["Alkanols (alcohols)", "the hydroxyl-bearing series of general formula CnH2n+1OH, e.g. ethanol"],
  ["Primary alkanol", "an alkanol in which the carbon bearing the –OH group is attached to at most one other carbon atom, e.g. ethanol"],
  ["Secondary alkanol", "an alkanol in which the carbon bearing the –OH group is attached to two other carbon atoms, e.g. propan-2-ol"],
  ["Tertiary alkanol", "an alkanol in which the carbon bearing the –OH group is attached to three other carbon atoms, e.g. 2-methylpropan-2-ol"],
  ["Fermentation", "the slow breakdown of sugars by the enzyme zymase in yeast to give ethanol and carbon(IV) oxide"],
  ["Esterification", "the reaction between an alkanol and an alkanoic acid (with concentrated H₂SO₄) to form an ester and water"],
  ["Ester", "the sweet-smelling product of esterification, of general formula RCOOR′"],
  ["Saponification", "the alkaline hydrolysis of fats or oils with sodium hydroxide to produce soap and glycerol"],
  ["Alkanoic acids", "the series of carboxylic acids containing the –COOH group, e.g. ethanoic acid"],
  ["Carboxyl group", "the –COOH functional group characteristic of alkanoic acids"],
  ["Hydrolysis", "the splitting of a compound by water (often acid- or alkali-catalyzed), e.g. an ester to acid and alkanol"],
  ["Fats and oils", "esters of glycerol (propane-1,2,3-triol) with long-chain alkanoic (fatty) acids"],
  ["Saturated fats", "fats containing only single carbon-carbon bonds, usually solid at room temperature"],
  ["Unsaturated oils", "oils containing carbon-carbon double bonds, usually liquid at room temperature, e.g. vegetable oils"],
  ["Carbohydrates", "compounds of carbon, hydrogen and oxygen fitting the general formula Cx(H₂O)y, e.g. glucose and starch"],
  ["Monosaccharide", "a simple sugar that cannot be hydrolyzed to simpler sugars, e.g. glucose and fructose"],
  ["Disaccharide", "a sugar made of two monosaccharide units joined together, e.g. sucrose and maltose"],
  ["Polysaccharide", "a polymer made of many sugar units, e.g. starch, cellulose and glycogen"],
  ["Proteins", "polymers of amino acids joined by peptide (amide) bonds, containing C, H, O and N (sometimes S)"],
  ["Polymer", "a giant molecule formed by joining together many small monomer units"],
  ["Addition polymerization", "polymerization in which monomers add together without loss of atoms, e.g. ethene to polyethene"],
  ["Condensation polymerization", "polymerization in which small molecules such as water or HCl are eliminated, e.g. nylon and terylene"],
];
const HQ_FUNC = [
  hq("The functional group of alkanols is", "the hydroxyl group, –OH", ["the carboxyl group, –COOH", "the ester group, –COO–", "the aldehyde group, –CHO"], "Alkanols contain –OH, e.g. CH₃CH₂OH (ethanol).", "EASY"),
  hq("The functional group of alkanoic acids is", "the carboxyl group, –COOH", ["the hydroxyl group, –OH", "the ester group, –COO–", "the amino group, –NH₂"], "Alkanoic (carboxylic) acids contain –COOH, e.g. CH₃COOH (ethanoic acid).", "EASY"),
  hq("Which of the following is a tertiary alkanol?", "2-methylpropan-2-ol", ["ethanol", "propan-1-ol", "propan-2-ol"], "In 2-methylpropan-2-ol the carbon bearing –OH is bonded to three other carbon atoms, making it tertiary.", "HARD"),
  hq("Glucose is fermented by zymase in yeast to give", "ethanol and carbon(IV) oxide", ["methanol and oxygen", "ethanoic acid and water", "glycerol and soap"], "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂, catalyzed by zymase at about 35 °C under anaerobic conditions.", "MEDIUM"),
  hq("The ester formed from ethanol and ethanoic acid is", "ethyl ethanoate", ["ethyl ethanoic acid", "ethanoic ethanol", "methyl ethanoate"], "CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O (conc. H₂SO₄) — ethyl ethanoate, a sweet-smelling liquid.", "MEDIUM"),
  hq("Soap is produced from fats and oils by boiling them with sodium hydroxide. This process is", "saponification", ["esterification", "fermentation", "hydrogenation"], "The ester links of the glyceryl esters are hydrolyzed by the alkali, giving sodium salts of fatty acids (soap) and glycerol.", "MEDIUM"),
  hq("Which reagent distinguishes a primary alkanol such as ethanol?", "Warm acidified potassium dichromate(VI), which turns green", ["Sodium chloride solution", "Bromine water", "Litmus paper"], "Primary alkanols are oxidized to alkanoic acids, reducing orange Cr₂O₇²⁻ to green Cr³⁺; tertiary alkanols resist oxidation.", "HARD"),
  hq("The biuret test identifies proteins by giving", "a violet colour with NaOH and dilute copper(II) sulphate", ["a blue-black colour with iodine", "decolourized bromine water", "milky lime water"], "The peptide bonds complex Cu²⁺ in alkaline solution to give the characteristic violet colour.", "MEDIUM"),
  hq("Starch gives a characteristic colour with iodine solution, namely", "blue-black", ["violet", "brick red", "green"], "The starch-iodine complex is blue-black; the colour disappears when starch is hydrolyzed to glucose.", "EASY"),
  hq("Margarine is produced from vegetable oils by", "hydrogenation using a nickel catalyst", ["saponification", "fermentation", "cracking"], "Hydrogen adds across the C=C bonds of the unsaturated oils (Ni catalyst, ~150–200 °C), hardening them to saturated fats.", "MEDIUM"),
  hq("Polyethene is formed from ethene by", "addition polymerization", ["condensation polymerization", "esterification", "substitution"], "Many CH₂=CH₂ molecules add to one another with no by-product, forming (–CH₂–CH₂–)n.", "MEDIUM"),
  hq("Nylon and terylene are examples of polymers formed by", "condensation polymerization", ["addition polymerization only", "cracking", "substitution"], "Small molecules (water or HCl) are eliminated as the monomers (diamine + diacid, diol + diacid) link up.", "MEDIUM"),
];

const PAIRS_QUAL = [
  ["Qualitative analysis", "the identification of the elements or ions present in a sample, without measuring their quantities"],
  ["Cation test with NaOH", "metal hydroxide precipitates of characteristic colour and solubility in excess alkali identify the cation"],
  ["Amphoteric hydroxide", "a hydroxide (of Zn²⁺, Al³⁺ or Pb²⁺) that dissolves both in excess NaOH and in dilute acid"],
  ["Flame test", "identifying metal ions by the characteristic colour they impart to a non-luminous Bunsen flame"],
  ["Test for ammonium ion", "warming with NaOH liberates ammonia gas, which turns moist red litmus blue"],
  ["Test for iron(II) ion", "NaOH gives a dirty-green precipitate, insoluble in excess, which turns brown on standing in air"],
  ["Test for iron(III) ion", "NaOH gives a reddish-brown precipitate, insoluble in excess"],
  ["Test for copper(II) ion", "NaOH gives a light-blue precipitate insoluble in excess; excess ammonia gives a deep-blue solution"],
  ["Test for chloride ion", "acidify with trioxonitrate(V) acid and add AgNO₃: a white precipitate soluble in dilute ammonia forms"],
  ["Test for tetraoxosulphate(VI) ion", "acidify and add barium chloride: a white precipitate insoluble in dilute acid forms"],
  ["Test for trioxocarbonate(IV) ion", "add dilute acid: effervescence gives CO₂ which turns lime water milky"],
  ["Brown ring test", "fresh FeSO₄ layered with concentrated H₂SO₄ gives a brown ring at the junction, confirming the trioxonitrate(V) ion"],
  ["Test for trioxosulphate(IV) ion", "dilute acid liberates SO₂, a choking gas that decolourizes acidified KMnO₄"],
  ["Litmus", "the indicator that is red in acid solution and blue in alkaline solution"],
  ["Methyl orange", "the indicator that is red in acid and yellow in alkaline solution (orange when neutral)"],
  ["Phenolphthalein", "the indicator that is colourless in acid and pink in alkaline solution"],
  ["Test for hydrogen", "the gas burns with a pop sound when a lighted splint is applied"],
  ["Test for oxygen", "the gas rekindles a glowing splint"],
  ["Test for carbon(IV) oxide", "the gas turns lime water milky"],
  ["Test for ammonia", "the gas turns moist red litmus blue and gives dense white fumes with hydrogen chloride"],
  ["Test for hydrogen chloride gas", "the gas gives dense white fumes with ammonia (a glass rod dipped in concentrated ammonia solution)"],
  ["Test for sulphur(IV) oxide", "the gas decolourizes acidified potassium manganate(VII) and turns orange dichromate paper green"],
];
const HQ_QUAL = [
  hq("Adding NaOH solution to a colourless solution gives a white gelatinous precipitate that dissolves in excess NaOH. The cation is likely", "Al³⁺", ["Ca²⁺", "Cu²⁺", "Fe²⁺"], "Al(OH)₃ is amphoteric: a white gelatinous precipitate soluble in excess NaOH (Zn²⁺ and Pb²⁺ behave similarly).", "HARD"),
  hq("Which cation gives a dirty-green precipitate with NaOH that turns reddish-brown on standing?", "Fe²⁺", ["Fe³⁺", "Cu²⁺", "Zn²⁺"], "Fe(OH)₂ (green) is oxidized by air to brown Fe(OH)₃; Fe³⁺ gives the brown precipitate immediately.", "MEDIUM"),
  hq("A solution gives a light-blue precipitate with NaOH (insoluble in excess) and a deep-blue solution with excess ammonia. The cation is", "Cu²⁺", ["Pb²⁺", "NH₄⁺", "Ca²⁺"], "Cu(OH)₂ is light blue and insoluble in excess NaOH; with excess NH₃ the deep-blue [Cu(NH₃)₄]²⁺ complex forms.", "MEDIUM"),
  hq("Warming a sample with NaOH gives a gas that turns moist red litmus blue. The sample contains", "NH₄⁺", ["NO₃⁻", "CO₃²⁻", "SO₄²⁻"], "NH₄⁺ + OH⁻ → NH₃↑ + H₂O; ammonia is the only common basic gas.", "MEDIUM"),
  hq("The flame colour given by potassium ions is", "lilac", ["golden yellow", "brick red", "blue-green"], "K lilac; Na golden yellow; Ca brick-red; Cu blue-green (K viewed through blue glass).", "EASY"),
  hq("Which anion gives a white precipitate with acidified BaCl₂ solution, insoluble in dilute acid?", "SO₄²⁻", ["CO₃²⁻", "Cl⁻", "NO₃⁻"], "BaSO₄ is white and acid-insoluble; BaCO₃ would dissolve with effervescence.", "MEDIUM"),
  hq("Effervescence with dilute HCl giving a gas that turns lime water milky shows the presence of", "CO₃²⁻ (or HCO₃⁻)", ["SO₄²⁻", "Cl⁻", "NH₄⁺"], "CO₃²⁻ + 2H⁺ → CO₂↑ + H₂O; the CO₂ turns lime water milky.", "EASY"),
  hq("After acidifying with trioxonitrate(V) acid, a solution gives a white precipitate with AgNO₃ that dissolves easily in dilute ammonia. The anion is", "Cl⁻", ["Br⁻", "I⁻", "SO₄²⁻"], "AgCl is white and readily soluble in dilute NH₃; AgBr is cream (conc. NH₃) and AgI yellow (insoluble).", "HARD"),
  hq("Which gas decolourizes acidified potassium manganate(VII) and turns orange dichromate paper green?", "Sulphur(IV) oxide", ["Carbon(IV) oxide", "Hydrogen", "Nitrogen"], "SO₂ is a reducing gas: purple MnO₄⁻ → colourless Mn²⁺ and orange Cr₂O₇²⁻ → green Cr³⁺.", "MEDIUM"),
  hq("The brown ring test is used to confirm the presence of", "NO₃⁻", ["SO₃²⁻", "Cl⁻", "PO₄³⁻"], "Nitrate + fresh FeSO₄ + concentrated H₂SO₄ forms the brown nitrosyl iron ring at the junction of the two layers.", "MEDIUM"),
  hq("Which indicator is pink in alkaline solution?", "Phenolphthalein", ["Methyl orange", "Litmus", "Universal indicator in acid"], "Phenolphthalein: colourless in acid, pink in base; methyl orange is red in acid and yellow in base.", "EASY"),
  hq("When dilute NaOH is added to a zinc salt solution, the white precipitate formed", "dissolves in excess NaOH and also in excess HCl", ["is insoluble in every reagent", "dissolves only in excess HCl", "turns blue on standing"], "Zn(OH)₂ is amphoteric — soluble in excess alkali (zincate) and in acid (zinc salt).", "HARD"),
];

const PAIRS_IND = [
  ["Chemical industry", "the industry that converts raw materials into useful chemical products on a large scale"],
  ["Haber process", "the industrial manufacture of ammonia: N₂ + 3H₂ ⇌ 2NH₃ using finely divided iron at about 450 °C and 200 atm"],
  ["Contact process", "the industrial manufacture of tetraoxosulphate(VI) acid: SO₂ + O₂ ⇌ 2SO₃ using vanadium(V) oxide at about 450 °C"],
  ["Solvay process", "the industrial manufacture of sodium trioxocarbonate(IV) from brine, limestone and recycled ammonia"],
  ["Cement", "the building material made by heating limestone with clay, containing mainly calcium silicates and aluminates"],
  ["Portland cement", "the common cement made from limestone and clay clinker ground with a little gypsum"],
  ["Fine chemicals", "chemicals produced in small quantities and high purity, e.g. drugs, dyes and perfumes"],
  ["Heavy chemicals", "chemicals produced in very large tonnages at low cost, e.g. H₂SO₄, NaOH and NH₃"],
  ["Biotechnology", "the use of living organisms or their products to make useful substances, e.g. fermentation for ethanol"],
  ["Vanadium(V) oxide", "the catalyst used in the contact process"],
  ["Finely divided iron", "the catalyst used in the Haber process for ammonia manufacture"],
  ["Optimum conditions", "the compromise conditions of temperature, pressure and catalyst giving the best economic yield"],
  ["Oleum", "H₂S₂O₇, formed by dissolving sulphur(VI) oxide in concentrated tetraoxosulphate(VI) acid during the contact process"],
  ["Nitrogenous fertilizer", "a fertilizer supplying nitrogen to plants, e.g. ammonium nitrate, ammonium sulphate and urea"],
  ["NPK fertilizer", "a compound fertilizer supplying the three main nutrients: nitrogen, phosphorus and potassium"],
  ["Quicklime", "calcium oxide, CaO, made by heating limestone; used in cement, soil treatment and steel-making"],
  ["Slaking", "the reaction of quicklime with water to give slaked lime, Ca(OH)₂"],
  ["Soda ash", "anhydrous sodium trioxocarbonate(IV), Na₂CO₃, used in glass and soap manufacture"],
  ["Chlor-alkali industry", "the electrolysis of brine that produces chlorine, hydrogen and sodium hydroxide"],
  ["Continuous process", "industrial production that runs non-stop with constant feed of raw materials and removal of products, e.g. ammonia manufacture"],
];
const HQ_IND = [
  hq("In the Haber process, the catalyst used is", "finely divided iron", ["vanadium(V) oxide", "nickel", "platinum"], "Fe (with promoters such as K₂O and Al₂O₃) catalyzes N₂ + 3H₂ ⇌ 2NH₃ at about 450 °C and 200 atm.", "EASY"),
  hq("Why is a moderate temperature of about 450 °C used in the Haber process although the forward reaction is exothermic?", "To compromise between reaction rate and equilibrium yield", ["The catalyst only works above 1000 °C", "Ammonia decomposes at lower temperatures", "Low temperature makes the vessel unsafe"], "Low temperature favours the yield but is far too slow; about 450 °C with the catalyst gives an economical rate and yield.", "HARD"),
  hq("In the contact process, SO₃ is absorbed in concentrated H₂SO₄ rather than in water because", "direct dissolution in water forms an acid mist that is difficult to condense", ["SO₃ is insoluble in water", "water would freeze in the tower", "SO₃ would decompose in water"], "SO₃ + H₂O forms a stubborn mist; absorption in H₂SO₄ gives oleum, which is later diluted safely.", "HARD"),
  hq("The catalyst used in the contact process is", "vanadium(V) oxide (V₂O₅)", ["iron filings", "nickel", "aluminium oxide"], "V₂O₅ catalyzes 2SO₂ + O₂ → 2SO₃ at about 450 °C and 1–2 atm pressure.", "EASY"),
  hq("Which raw materials are used in the Solvay process?", "Brine, limestone and ammonia", ["Sulphur, air and water", "Bauxite and cryolite", "Only nitrogen and hydrogen"], "NaCl solution and CaCO₃, with recycled NH₃, give NaHCO₃, which is heated to Na₂CO₃.", "MEDIUM"),
  hq("Gypsum is added to cement clinker in order to", "slow down (retard) the setting of the cement", ["speed up the hardening", "colour the cement grey", "remove the impurities"], "Without gypsum the cement would set too fast to be usable; gypsum controls the setting time.", "MEDIUM"),
  hq("Tetraoxosulphate(VI) acid is called the king of chemicals because", "it is used in very many industries and its output indicates a nation's industrial level", ["it is the strongest acid known", "it is the cheapest chemical made", "it never takes part in reactions"], "H₂SO₄ is the most produced heavy chemical — fertilizers, paints, detergents, batteries, textiles all depend on it.", "MEDIUM"),
  hq("Which process is used for the large-scale production of sodium hydroxide?", "Electrolysis of brine (chlor-alkali process)", ["The Solvay process", "The Haber process", "The contact process"], "Electrolysis of concentrated NaCl solution gives NaOH, Cl₂ and H₂ in the membrane or diaphragm cell.", "MEDIUM"),
  hq("Heavy chemicals are characterized by", "production in very large tonnages at relatively low cost", ["very high purity and small-scale output", "extraction from plants", "radioactive properties"], "Examples are H₂SO₄, NaOH, NH₃ and Cl₂ — feedstocks of many industries; drugs and dyes are fine chemicals.", "MEDIUM"),
  hq("Fermentation is an example of biotechnology used industrially to produce", "ethanol", ["cement", "ammonia", "tetraoxosulphate(VI) acid"], "Yeast zymase converts sugars to ethanol and CO₂ — an ancient and still important biotechnological process.", "EASY"),
  hq("In the Haber process, the unreacted nitrogen and hydrogen leaving the converter are", "recycled back into the converter", ["released into the atmosphere", "sold as fuel gas", "dissolved in water"], "Recycling the unreacted gases raises the overall conversion and cuts the cost of production.", "MEDIUM"),
  hq("Which fertilizer mainly supplies phosphorus to plants?", "Single superphosphate", ["Ammonium nitrate", "Urea", "Potassium chloride"], "Superphosphate (from phosphate rock + H₂SO₄) supplies P; urea and ammonium salts supply N; KCl supplies K.", "HARD"),
];

// ── assembly ─────────────────────────────────────────────────────────
const ALL_PAIRS = [
  PAIRS_PNM, PAIRS_ATOM, PAIRS_BOND, PAIRS_STOICH, PAIRS_GAS, PAIRS_SEP,
  PAIRS_ABS, PAIRS_REDOX, PAIRS_ELEC, PAIRS_EN, PAIRS_RATE, PAIRS_ENV,
  PAIRS_METAL, PAIRS_NONMETAL, PAIRS_HC, PAIRS_FUNC, PAIRS_QUAL, PAIRS_IND,
].flat();
const POOL = ALL_PAIRS;

function bPNM() {
  return buildTopic(T_PNM, PAIRS_PNM, HQ_PNM, [
    ...[["oxygen gas", 2, "molecules"], ["water", 0.5, "molecules"], ["helium", 0.25, "atoms"]].map((r, i) => qParticles(rng, T_PNM, r[0], r[1], r[2], d3(i))),
    qMolMass(rng, T_PNM, "H₂O", 27, "MEDIUM"),
    qMolarMassAsk(rng, T_PNM, "NH₃", "EASY"),
    qMassMol(rng, T_PNM, "CO₂", 1.5, "MEDIUM"),
  ]);
}
function bATOM() {
  return buildTopic(T_ATOM, PAIRS_ATOM, HQ_ATOM, [
    ...[["sodium", 23, 11], ["chlorine", 37, 17], ["calcium", 40, 20], ["iron", 56, 26]].map((r, i) => qNeutrons(rng, T_ATOM, r[0], r[1], r[2], d3(i))),
    ...[["Chlorine", "³⁵Cl", "³⁷Cl", 35, 37, 75], ["Lithium", "⁶Li", "⁷Li", 6, 7, 8], ["Magnesium", "²⁴Mg", "²⁶Mg", 24, 26, 80]].map((r, i) => qRAM(rng, T_ATOM, r[0], r[1], r[2], r[3], r[4], r[5], d3(i))),
    ...[["Na", 11, 1], ["K", 19, 1], ["Al", 13, 3]].map((r, i) => qIonsElectrons(rng, T_ATOM, r[0], r[1], r[2], d3(i))),
  ]);
}
function bBOND() {
  return buildTopic(T_BOND, PAIRS_BOND, HQ_BOND, [
    ...[["H₂O", 2, "two O–H single bonds"], ["CH₄", 4, "four C–H single bonds"], ["NH₃", 3, "three N–H single bonds"], ["O₂", 2, "O₂ contains a double bond"], ["N₂", 3, "N₂ contains a triple bond"]].map((r, i) => qSharedPairs(rng, T_BOND, r[0], r[1], r[2], d3(i))),
    ...[["sodium", 11, 1], ["sulphur", 16, 6], ["aluminium", 13, 3], ["magnesium", 12, 2]].map((r, i) => qValence(rng, T_BOND, r[0], r[1], r[2], d3(i))),
  ]);
}
function bSTOICH() {
  return buildTopic(T_STOICH, PAIRS_STOICH, HQ_STOICH, [
    ...[["H₂SO₄", 49], ["NaOH", 12], ["CaCO₃", 15], ["CuO", 16], ["Al₂O₃", 20.4]].map((r, i) => qMolMass(rng, T_STOICH, r[0], r[1], d3(i))),
    ...[["NaCl", 0.25], ["H₂O", 1.5], ["CO₂", 0.75], ["Ca(OH)₂", 0.2]].map((r, i) => qMassMol(rng, T_STOICH, r[0], r[1], d3(i))),
    ...["H₂SO₄", "CaCO₃", "NaNO₃", "(NH₄)₂SO₄"].map((c, i) => qMolarMassAsk(rng, T_STOICH, c, d3(i))),
    ...[11.2, 5.6, 2.24].map((v, i) => qMolVolSTP(rng, T_STOICH, v, d3(i))),
    ...[0.4, 1.5].map((n, i) => qVolMolSTP(rng, T_STOICH, n, d3(i))),
    ...[["oxygen", 1.5, "molecules"], ["magnesium", 0.25, "atoms"], ["ethanol", 0.2, "molecules"]].map((r, i) => qParticles(rng, T_STOICH, r[0], r[1], r[2], d3(i))),
    ...[["nitrogen", 14, 1, "NH₃"], ["oxygen", 16, 3, "CaCO₃"], ["sulphur", 32, 1, "H₂SO₄"]].map((r, i) => qPctMass(rng, T_STOICH, r[0], r[1], r[2], r[3], d3(i))),
    ...[["CuSO₄·5H₂O", 5], ["Na₂CO₃·10H₂O", 10]].map((r, i) => qPctWater(rng, T_STOICH, r[0], r[1], d3(i))),
    ...[[40, 32], [50, 45], [25, 20]].map((r, i) => qPctYield(rng, T_STOICH, r[0], r[1], d3(i))),
    qEqMass(rng, T_STOICH, "CH₄ + 2O₂ → CO₂ + 2H₂O", "methane", 16, 2, "carbon(IV) oxide", 44, 1, "HARD"),
    qEqMass(rng, T_STOICH, "2H₂ + O₂ → 2H₂O", "hydrogen", 2, 3, "water", 18, 1, "HARD"),
  ]);
}
function bGAS() {
  return buildTopic(T_GAS, PAIRS_GAS, HQ_GAS, [
    ...[[2, 6, 4], [1.5, 10, 3], [4, 2.5, 1], [0.5, 8, 2]].map((r, i) => qBoyle(rng, T_GAS, r[0], r[1], r[2], d3(i))),
    ...[[5, 27, 127], [2, -23, 27], [10, 0, 91], [3, 17, 127]].map((r, i) => qCharles(rng, T_GAS, r[0], r[1], r[2], d3(i))),
    ...[[1, 27, 127], [2, -13, 27], [0.8, 17, 117]].map((r, i) => qPressureLaw(rng, T_GAS, r[0], r[1], r[2], d3(i))),
    ...[[3, 2, 27, 1.5, 127], [2, 6, -23, 3, 77]].map((r) => qCombined(rng, T_GAS, r[0], r[1], r[2], r[3], r[4], "HARD")),
    ...[25, -43, 127].map((c, i) => qKelvinC(rng, T_GAS, c, d3(i))),
    ...[373, 288].map((k, i) => qCKelvin(rng, T_GAS, k, d3(i))),
    qPVnRT(rng, T_GAS, 1, 300, 101300, "HARD"),
    qPVnRT(rng, T_GAS, 2, 273, 101300, "HARD"),
    ...[[2, 32], [16, 64]].map((r, i) => qGraham(rng, T_GAS, r[0], r[1], d3(i))),
  ]);
}
function bSEP() {
  return buildTopic(T_SEP, PAIRS_SEP, HQ_SEP, [
    ...[[3, 12], [4.5, 9], [2.4, 16]].map((r, i) => qRf(rng, T_SEP, r[0], r[1], d3(i))),
    qWaterLost(rng, T_SEP, "CuSO₄·5H₂O", 5, 25, "HARD"),
    qWaterLost(rng, T_SEP, "Na₂CO₃·10H₂O", 10, 28.6, "HARD"),
  ]);
}
function bABS() {
  return buildTopic(T_ABS, PAIRS_ABS, HQ_ABS, [
    ...[2, 3, 4].map((e, i) => qpHfromConc(rng, T_ABS, e, d3(i))),
    ...[3, 5].map((e, i) => qConcFrompH(rng, T_ABS, e, d3(i))),
    ...[["hydrochloric acid", "sodium hydroxide", 0.1, 25, 40, 1, "1 mol of HCl reacts with 1 mol of NaOH"],
        ["tetraoxosulphate(VI) acid", "sodium hydroxide", 0.05, 25, 20, 2, "1 mol of H₂SO₄ reacts with 2 mol of NaOH"],
        ["trioxonitrate(V) acid", "potassium hydroxide", 0.2, 20, 40, 1, "1 mol of HNO₃ reacts with 1 mol of KOH"],
        ["ethanoic acid", "sodium hydroxide", 0.15, 30, 50, 1, "1 mol of CH₃COOH reacts with 1 mol of NaOH"]].map((r, i) => qTitration(rng, T_ABS, r[0], r[1], r[2], r[3], r[4], r[5], r[6], "HARD")),
    ...[["NaOH", 4], ["HCl", 7.3]].map((r, i) => qMolFromGConc(rng, T_ABS, r[0], r[1], d3(i))),
    ...[[2, 50, 0.5], [1, 100, 0.25], [2.5, 20, 1]].map((r, i) => qDilution(rng, T_ABS, r[0], r[1], r[2], d3(i))),
    ...[[0.2, 500], [1.5, 200]].map((r, i) => qConcMol(rng, T_ABS, "sodium hydroxide", r[0], r[1], d3(i))),
    ...[[0.25, 400], [0.05, 250]].map((r, i) => qMolConc(rng, T_ABS, r[0], r[1], d3(i))),
  ]);
}
function bREDOX() {
  return buildTopic(T_REDOX, PAIRS_REDOX, HQ_REDOX, [
    ...[["K₂Cr₂O₇", "Cr", "+6", ["+7", "+3", "+2"], "2(+1) + 2x + 7(−2) = 0 → 2x = 12 → x = +6."],
        ["Fe₂O₃", "Fe", "+3", ["+2", "+6", "−3"], "2x + 3(−2) = 0 → x = +3."],
        ["HNO₃", "N", "+5", ["+3", "+4", "+1"], "+1 + x + 3(−2) = 0 → x = +5."],
        ["SO₄²⁻", "S", "+6", ["+4", "−2", "+2"], "x + 4(−2) = −2 → x = +6."],
        ["NH₄⁺", "N", "−3", ["+3", "−1", "+5"], "x + 4(+1) = +1 → x = −3."]].map((r, i) => qOxNum(rng, T_REDOX, r[0], r[1], r[2], r[3], r[4], "HARD")),
    qElectronTransfer(rng, T_REDOX, "Zn + Cu²⁺ → Zn²⁺ + Cu", 2, "MEDIUM"),
    qElectronTransfer(rng, T_REDOX, "MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O", 5, "HARD"),
    qElectronTransfer(rng, T_REDOX, "Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O", 6, "HARD"),
  ]);
}
function bELEC() {
  return buildTopic(T_ELEC, PAIRS_ELEC, HQ_ELEC, [
    ...[[2, 300], [0.5, 1800], [5, 60], [0.25, 1200]].map((r, i) => qCharge(rng, T_ELEC, r[0], r[1], d3(i))),
    ...[96500, 48250, 193000].map((q, i) => qElecMoles(rng, T_ELEC, q, d3(i))),
    ...[["copper", "Cu", 2, 96500], ["silver", "Ag", 1, 96500], ["zinc", "Zn", 2, 48250], ["aluminium", "Al", 3, 144750], ["sodium", "Na", 1, 193000], ["calcium", "Ca", 2, 96500]].map((r) => qElecMass(rng, T_ELEC, r[0], r[1], r[2], r[3], "HARD")),
    ...[["hydrogen", 2, 96500], ["oxygen", 4, 96500], ["chlorine", 2, 193000], ["hydrogen", 2, 48250]].map((r) => qElecGasVol(rng, T_ELEC, r[0], r[1], r[2], "HARD")),
  ]);
}
function bEN() {
  return buildTopic(T_EN, PAIRS_EN, HQ_EN, [
    ...[[100, 5], [200, 2.5], [150, 8], [250, 4]].map((r, i) => qHeatReleased(rng, T_EN, r[0], r[1], d3(i))),
    ...[[100, 4, 0.1, true], [250, 6.4, 0.5, true], [200, 2, 0.2, true], [150, 5, 0.25, false]].map((r) => qEnthalpyPerMol(rng, T_EN, r[0], r[1], r[2], r[3], "HARD")),
    ...[[0.5, -394, "carbon"], [2, -890, "methane"], [1, -2220, "propane"], [0.25, -286, "hydrogen"]].map((r, i) => qHeatFromMoles(rng, T_EN, r[0], r[1], r[2], d3(i))),
    ...[[200, 8.4], [100, 2.1], [250, 5.25], [150, 6.3]].map((r, i) => qTempRise(rng, T_EN, r[0], r[1], d3(i))),
  ]);
}
function bRATE() {
  return buildTopic(T_RATE, PAIRS_RATE, HQ_RATE, [
    ...[[0.5, 1, 10], [2, 0.5, 20], [1.2, 2, 30], [0.8, 4, 40]].map((r, i) => qRate(rng, T_RATE, r[0], r[1], r[2], d3(i))),
    qEqVol(rng, T_RATE, "2CO + O₂ → 2CO₂", "carbon(II) oxide", 50, "carbon(IV) oxide", 1, "MEDIUM"),
  ]);
}
function bENV() {
  return buildTopic(T_ENV, PAIRS_ENV, HQ_ENV, [
    ...[[200, 21, "oxygen"], [500, 78, "nitrogen"], [1000, 0.03, "carbon(IV) oxide"], [250, 1, "argon"]].map((r, i) => qAirComponent(rng, T_ENV, r[0], r[1], r[2], d3(i))),
  ]);
}
function bMETAL() {
  return buildTopic(T_METAL, PAIRS_METAL, HQ_METAL, [
    qEqMass(rng, T_METAL, "Fe₂O₃ + 3CO → 2Fe + 3CO₂", "iron(III) oxide", 160, 1, "iron", 56, 2, "HARD"),
    qEqMass(rng, T_METAL, "CaCO₃ → CaO + CO₂", "calcium trioxocarbonate(IV)", 100, 2, "calcium oxide", 56, 1, "HARD"),
  ]);
}
function bNONMETAL() {
  return buildTopic(T_NONMETAL, PAIRS_NONMETAL, HQ_NONMETAL, [
    qEqVol(rng, T_NONMETAL, "N₂ + 3H₂ → 2NH₃", "hydrogen", 60, "ammonia", 0.6667, "MEDIUM"),
    qEqVol(rng, T_NONMETAL, "2SO₂ + O₂ → 2SO₃", "sulphur(IV) oxide", 40, "sulphur(VI) oxide", 1, "MEDIUM"),
  ]);
}
function bHC() {
  return buildTopic(T_HC, PAIRS_HC, HQ_HC, [
    ...["CH₄", "C₃H₈"].map((c, i) => qMolarMassAsk(rng, T_HC, c, d3(i))),
    qMolMass(rng, T_HC, "C₂H₆", 45, "MEDIUM"),
    qEqVol(rng, T_HC, "CH₄ + 2O₂ → CO₂ + 2H₂O", "methane", 25, "carbon(IV) oxide", 1, "MEDIUM"),
    qEqVol(rng, T_HC, "2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O", "ethane", 10, "carbon(IV) oxide", 2, "MEDIUM"),
    qEqVol(rng, T_HC, "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O", "propane", 12, "carbon(IV) oxide", 3, "MEDIUM"),
  ]);
}
function bFUNC() {
  return buildTopic(T_FUNC, PAIRS_FUNC, HQ_FUNC, [
    qMolMass(rng, T_FUNC, "CH₃COOH", 120, "MEDIUM"),
    qMolMass(rng, T_FUNC, "C₂H₅OH", 23, "MEDIUM"),
    qMolarMassAsk(rng, T_FUNC, "CH₃COOH", "EASY"),
  ]);
}
function bQUAL() {
  return buildTopic(T_QUAL, PAIRS_QUAL, HQ_QUAL, []);
}
function bIND() {
  return buildTopic(T_IND, PAIRS_IND, HQ_IND, [
    qPctMass(rng, T_IND, "nitrogen", 14, 2, "(NH₄)₂SO₄", "HARD"),
    qEqVol(rng, T_IND, "N₂ + 3H₂ → 2NH₃", "nitrogen", 100, "ammonia", 2, "MEDIUM"),
  ]);
}

// ── final export ─────────────────────────────────────────────────────
export function generate() {
  const hxRng = mulberry32(hashSeed("chemistry-hard"));
  return [
    ...bPNM(), ...bATOM(), ...bBOND(), ...bSTOICH(), ...bGAS(), ...bSEP(),
    ...bABS(), ...bREDOX(), ...bELEC(), ...bEN(), ...bRATE(), ...bENV(),
    ...bMETAL(), ...bNONMETAL(), ...bHC(), ...bFUNC(), ...bQUAL(), ...bIND(),
    ...hardExtra("chemistry", hxRng),
  ];
}
