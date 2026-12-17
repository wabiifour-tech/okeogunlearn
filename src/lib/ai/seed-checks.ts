/**
 * Authored comprehension checks for the starter curriculum — one per lesson.
 * These are REAL reviewed questions written for OKE OGUN LEARN (not AI-fabricated),
 * used by the seed and the AI-script backfill to give every starter lesson an
 * interactive check inside the AI Classroom.
 */
export const CHECKS_BY_TITLE: Record<string, { question: string; options: string[]; correctIndex: number; explanation: string }> = {
  // ── Mathematics ──
  "Indices — laws and applications": {
    question: "Simplify: $2^3 \\times 2^4$",
    options: ["$2^7$", "$2^{12}$", "$4^7$", "$8^4$"],
    correctIndex: 0,
    explanation: "Same base → add the indices: $2^{3+4} = 2^7$.",
  },
  "Logarithms — rules and computations": {
    question: "Evaluate: $\\log_{10} 1000$",
    options: ["1", "2", "3", "10"],
    correctIndex: 2,
    explanation: "$10^3 = 1000$, so the logarithm is 3.",
  },
  "Surds — simplification and rationalisation": {
    question: "Simplify: $\\sqrt{72}$",
    options: ["$6\\sqrt{2}$", "$8\\sqrt{3}$", "$2\\sqrt{18}$", "$36\\sqrt{2}$"],
    correctIndex: 0,
    explanation: "$72 = 36 \\times 2$, so $\\sqrt{72} = 6\\sqrt{2}$.",
  },
  "Linear equations and word problems": {
    question: "If $2x + 5 = 17$, find $x$.",
    options: ["5", "6", "7", "11"],
    correctIndex: 1,
    explanation: "$2x = 12$, so $x = 6$.",
  },
  "Quadratic equations — factorisation and formula": {
    question: "The roots of $x^2 - 9x + 20 = 0$ are:",
    options: ["4 and 5", "2 and 10", "−4 and −5", "4 and −5"],
    correctIndex: 0,
    explanation: "Factorise: $(x-4)(x-5) = 0$, so $x = 4$ or $x = 5$.",
  },
  "Variation — direct, inverse, joint and partial": {
    question: "If $y$ varies directly as $x^2$ and $y = 18$ when $x = 3$, find $y$ when $x = 2$.",
    options: ["6", "8", "12", "9"],
    correctIndex: 1,
    explanation: "$y = kx^2$ with $k = 2$, so $y = 2 \\times 4 = 8$.",
  },
  "Angles, polygons and their properties": {
    question: "Each exterior angle of a regular pentagon is:",
    options: ["60°", "72°", "90°", "108°"],
    correctIndex: 1,
    explanation: "Exterior angle $= \\frac{360°}{5} = 72°$.",
  },
  "Circles — chords, arcs and sectors": {
    question: "A sector of radius 7 cm with angle 60° has area (use $\\pi = \\frac{22}{7}$):",
    options: ["25.67 cm²", "38.5 cm²", "77 cm²", "154 cm²"],
    correctIndex: 0,
    explanation: "$\\frac{60}{360} \\times \\frac{22}{7} \\times 49 = \\frac{77}{3} \\approx 25.67\\text{ cm}^2$.",
  },
  "Trigonometry ratios and applications": {
    question: "If $\\tan\\theta = 1$ and $\\theta$ is acute, then $\\theta$ equals:",
    options: ["30°", "45°", "60°", "90°"],
    correctIndex: 1,
    explanation: "$\\tan 45° = 1$ — the base and height of the triangle are equal.",
  },
  "Data collection, mean, median and mode": {
    question: "The median of 3, 8, 4, 6, 9 is:",
    options: ["4", "6", "8", "5"],
    correctIndex: 1,
    explanation: "Ordered: 3, 4, 6, 8, 9 — the middle value is 6.",
  },
  "Probability — single events": {
    question: "A bag contains 3 red and 5 blue balls. What is $P(\\text{red})$?",
    options: ["$\\frac{3}{5}$", "$\\frac{3}{8}$", "$\\frac{5}{8}$", "$\\frac{1}{3}$"],
    correctIndex: 1,
    explanation: "$P = \\frac{3}{3+5} = \\frac{3}{8}$.",
  },
  "Sets — Venn diagrams and problems": {
    question: "If $n(A) = 20$, $n(B) = 30$ and $n(A \\cap B) = 10$, find $n(A \\cup B)$.",
    options: ["30", "40", "50", "60"],
    correctIndex: 1,
    explanation: "$n(A \\cup B) = 20 + 30 - 10 = 40$.",
  },

  // ── English Language ──
  "Approaching a comprehension passage": {
    question: "The main idea of a paragraph is usually found in the:",
    options: ["title", "topic sentence", "last word", "footnote"],
    correctIndex: 1,
    explanation: "The topic sentence states the paragraph's central idea.",
  },
  "Answering vocabulary-in-context questions": {
    question: "In “the meeting was cordial”, the word “cordial” means:",
    options: ["hostile", "warm and friendly", "brief", "noisy"],
    correctIndex: 1,
    explanation: "“Cordial” describes warm, friendly relations.",
  },
  "Summary writing — selecting main points": {
    question: "A good exam summary should:",
    options: ["copy full sentences from the passage", "include all examples", "contain only the main points in your own words", "add your personal opinion"],
    correctIndex: 2,
    explanation: "Summaries reward selection and your own words — no examples, no opinions.",
  },
  "Concord (subject–verb agreement)": {
    question: "“Each of the boys ___ a book.”",
    options: ["have", "has", "are", "were"],
    correctIndex: 1,
    explanation: "“Each” is singular, so it takes the singular verb “has”.",
  },
  "Tenses and sequence": {
    question: "By next year, she ___ her degree.",
    options: ["will finish", "will have finished", "finishes", "finished"],
    correctIndex: 1,
    explanation: "Future perfect: completed before that future point.",
  },
  "Antonyms and synonyms strategy": {
    question: "The word opposite in meaning to “elated” is:",
    options: ["overjoyed", "dejected", "excited", "tired"],
    correctIndex: 1,
    explanation: "“Elated” means extremely happy; its opposite is “dejected”.",
  },
  "Argumentative essay framework": {
    question: "A strong argumentative essay should:",
    options: ["present only one side without evidence", "state a position and fairly answer the other side", "avoid giving examples", "always be written in past tense"],
    correctIndex: 1,
    explanation: "You argue your position AND acknowledge/refute the opposing view.",
  },
  "Formal and informal letters": {
    question: "A formal letter closes with:",
    options: ["“Yours faithfully” + full name", "“Best wishes”", "“Yours affectionately”", "“See you soon”"],
    correctIndex: 0,
    explanation: "Formal letters end with “Yours faithfully/sincerely” and your full name.",
  },
  "Narrative and descriptive essays": {
    question: "In narrative writing, events should be presented:",
    options: ["in present tense only", "in a clear time order", "as a list of adjectives", "without a resolution"],
    correctIndex: 1,
    explanation: "Narratives follow a clear sequence: opening, complication, turning point, resolution.",
  },
  "Vowel sounds and diphthongs": {
    question: "The words “bread”, “dead” and “head” share:",
    options: ["the same vowel sound", "the same ending spelling", "long vowel sounds", "diphthongs"],
    correctIndex: 0,
    explanation: "They all contain the same short /e/ vowel sound despite different spellings.",
  },
  "Stress and intonation patterns": {
    question: "The primary stress in “education” falls on the syllable:",
    options: ["E", "du", "CA", "tion"],
    correctIndex: 2,
    explanation: "Words ending in -tion carry the stress on the syllable before it: edu-C-A-tion.",
  },
  "Rhymes and minimal pairs": {
    question: "Which word rhymes with “height”?",
    options: ["weight", "bite", "eight", "heighten"],
    correctIndex: 1,
    explanation: "“Bite” repeats the /aɪt/ sound; “weight” looks similar but its vowel differs.",
  },
};
