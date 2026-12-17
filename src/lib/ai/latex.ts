/**
 * LaTeX → speakable English conversion.
 * Deterministic (no AI) — used so that narration reads equations naturally
 * in clear Nigerian-accent-friendly English ("x squared", "three over four").
 */

const SUPERSCRIPT_WORDS: Record<string, string> = {
  "2": "squared",
  "3": "cubed",
  "4": "to the fourth",
  "5": "to the fifth",
};

const GREEK: Record<string, string> = {
  "\\theta": "theta",
  "\\alpha": "alpha",
  "\\beta": "beta",
  "\\pi": "pi",
  "\\Delta": "delta",
  "\\delta": "delta",
  "\\lambda": "lambda",
  "\\mu": "mu",
  "\\sigma": "sigma",
};

function speechNumber(n: string): string {
  return n;
}

/** Convert a latex fragment (WITHOUT surrounding $…$) to speakable words. */
export function latexToSpeech(src: string): string {
  let s = src;
  // Greek letters first
  for (const [cmd, word] of Object.entries(GREEK)) {
    s = s.split(cmd).join(word);
  }
  // Fractions: \frac{a}{b} -> "a over b" (handle nested braces simply, one level)
  s = s.replace(/\\frac\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}/g, (_m, a, b) => `${a} over ${b}`);
  // Square roots: \sqrt{...} and \sqrt[n]{...}
  s = s.replace(/\\sqrt\[([^\]]+)\]\{([^{}]*)\}/g, (_m, n, x) => `the ${n}th root of ${x}`);
  s = s.replace(/\\sqrt\{([^{}]*)\}/g, (_m, x) => `the square root of ${x}`);
  // Superscripts: ^{...} or ^n
  s = s.replace(/\^\{([^{}]*)\}/g, (_m, e) => ` ${SUPERSCRIPT_WORDS[e] ?? `to the power ${e}`}`);
  s = s.replace(/\^(\d)/g, (_m, e) => ` ${SUPERSCRIPT_WORDS[e] ?? `to the power ${e}`}`);
  // Subscripts: _{...} or _n -> "sub"
  s = s.replace(/_\{([^{}]*)\}/g, (_m, e) => ` sub ${e}`);
  s = s.replace(/_(\w)/g, (_m, e) => ` sub ${e}`);
  // Operators and relations
  s = s
    .split("\\times").join(" times ")
    .split("\\div").join(" divided by ")
    .split("\\pm").join(" plus or minus ")
    .split("\\cdot").join(" times ")
    .split("\\leq").join(" is less than or equal to ")
    .split("\\geq").join(" is greater than or equal to ")
    .split("\\neq").join(" is not equal to ")
    .split("\\approx").join(" is approximately ")
    .split("\\propto").join(" is proportional to ")
    .split("\\infty").join(" infinity")
    .split("\\sum").join(" the sum of ")
    .split("\\cap").join(" intersection ")
    .split("\\cup").join(" union ")
    .split("\\in").join(" in ")
    .split("\\log").join("log")
    .split("\\ln").join("natural log")
    .split("\\sin").join("sine of ")
    .split("\\cos").join("cosine of ")
    .split("\\tan").join("tan of ")
    .split("\\circ").join(" degrees")
    .split("\\left").join("")
    .split("\\right").join("")
    .split("\\,").join(" ")
    .split("\\;").join(" ")
    .split("\\text{").join("")
    .split("\\mathrm{").join("");
  // Plain symbols
  s = s
    .split("×").join(" times ")
    .split("÷").join(" divided by ")
    .split("≤").join(" is less than or equal to ")
    .split("≥").join(" is greater than or equal to ")
    .split("≠").join(" is not equal to ")
    .split("°").join(" degrees")
    .split("²").join(" squared ")
    .split("³").join(" cubed ")
    .split("√").join(" square root of ")
    .split("+").join(" plus ")
    .split("-").join(" minus ")
    .split("−").join(" minus ")
    .split("=").join(" equals ")
    .split("*").join(" times ");
  // Strip remaining latex braces and commands
  s = s.replace(/\\[a-zA-Z]+/g, " ");
  s = s.replace(/[{}]/g, " ");
  // Tidy whitespace
  return s.replace(/\s+/g, " ").trim();
}

/**
 * Convert a caption/notes fragment that mixes prose and $...$ latex into a
 * fully speakable sentence.
 */
export function speakable(text: string): string {
  const parts = text.split(/(\$[^$]+\$)/g);
  return parts
    .map((p) => {
      if (p.startsWith("$") && p.endsWith("$") && p.length > 2) {
        return latexToSpeech(p.slice(1, -1));
      }
      return p;
    })
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Strip latex entirely for caption display fallbacks. */
export function plainText(text: string): string {
  return speakable(text);
}

export { speechNumber };
