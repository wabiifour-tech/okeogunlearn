/**
 * OKE OGUN LEARN — database seed.
 * Creates courses, platform settings, subjects, and a starter practice
 * question bank + Memory Box content. Practice questions are ORIGINAL
 * Oke Ogun practice items — never labelled as authentic past questions.
 */
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const COURSES = [
  {
    slug: "mathematics",
    name: "Mathematics",
    price: 3000,
    durationMonths: 12,
    description:
      "Complete SS1–SS3 Mathematics for WAEC, NECO and JAMB candidates. Structured topic-by-topic lessons, worked examples, revision materials and practice assessments aligned to the current syllabus.",
    features: JSON.stringify([
      "Full SS1–SS3 syllabus coverage",
      "Topic-by-topic video lessons",
      "Worked examples and step-by-step solutions",
      "Practice assessments with automatic marking",
      "PDF revision notes",
      "12 months access from payment approval",
    ]),
    sortOrder: 1,
  },
  {
    slug: "english",
    name: "English Language",
    price: 3000,
    durationMonths: 12,
    description:
      "Complete SS1–SS3 English Language for WAEC, NECO and JAMB candidates. Grammar, comprehension, essay writing, lexis and structure, and oral English delivered in clear, exam-focused lessons.",
    features: JSON.stringify([
      "Full SS1–SS3 syllabus coverage",
      "Comprehension and summary mastery",
      "Essay and letter writing frameworks",
      "Lexis, structure and oral English",
      "Practice assessments with automatic marking",
      "12 months access from payment approval",
    ]),
    sortOrder: 2,
  },
  {
    slug: "combined",
    name: "Mathematics + English Package",
    price: 5000,
    durationMonths: 12,
    description:
      "The complete package for serious candidates: full Mathematics and English Language programmes at a discounted bundle price. Both courses are tracked and expire together.",
    features: JSON.stringify([
      "Everything in Mathematics",
      "Everything in English Language",
      "Save ₦1,000 vs buying separately",
      "One payment, one expiry to track",
      "12 months access from payment approval",
    ]),
    sortOrder: 3,
  },
];

const SUBJECTS = [
  "Mathematics",
  "English Language",
  "Physics",
  "Chemistry",
  "Biology",
  "Government",
  "Economics",
  "Literature in English",
  "Geography",
  "Further Mathematics",
  "Commerce",
  "Accounting",
];

function slugify(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

// Original Oke Ogun practice questions (correctly labelled — NOT past questions)
const PRACTICE_QUESTIONS: Array<{
  subject: string;
  topic: string;
  text: string;
  options: string[];
  correct: number;
  explanation: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
}> = [
  { subject: "Mathematics", topic: "Indices", text: "Simplify: $2^3 \\times 2^4$", options: ["$2^7$", "$2^{12}$", "$4^7$", "$8^4$"], correct: 0, explanation: "When multiplying powers with the same base, add the indices: 2³ × 2⁴ = 2^(3+4) = 2⁷.", difficulty: "EASY" },
  { subject: "Mathematics", topic: "Algebra", text: "If $3x - 7 = 14$, find the value of $x$.", options: ["5", "7", "9", "11"], correct: 1, explanation: "3x − 7 = 14 → 3x = 21 → x = 7.", difficulty: "EASY" },
  { subject: "Mathematics", topic: "Surds", text: "Simplify: $\\sqrt{50}$", options: ["$5\\sqrt{2}$", "$2\\sqrt{5}$", "$25\\sqrt{2}$", "$10\\sqrt{5}$"], correct: 0, explanation: "√50 = √(25 × 2) = √25 × √2 = 5√2.", difficulty: "MEDIUM" },
  { subject: "Mathematics", topic: "Quadratic Equations", text: "Solve: $x^2 - 5x + 6 = 0$", options: ["x = 1 or 6", "x = 2 or 3", "x = −2 or −3", "x = −1 or −6"], correct: 1, explanation: "Factorise: (x − 2)(x − 3) = 0, so x = 2 or x = 3.", difficulty: "MEDIUM" },
  { subject: "Mathematics", topic: "Percentages", text: "A trader buys an article for ₦2,500 and sells it for ₦3,000. What is the percentage profit?", options: ["15%", "20%", "25%", "30%"], correct: 1, explanation: "Profit = 3000 − 2500 = ₦500. Percentage profit = 500/2500 × 100 = 20%.", difficulty: "EASY" },
  { subject: "Mathematics", topic: "Geometry", text: "The sum of the interior angles of a regular hexagon is:", options: ["540°", "600°", "720°", "900°"], correct: 2, explanation: "Sum = (n − 2) × 180° = (6 − 2) × 180° = 720°.", difficulty: "MEDIUM" },
  { subject: "Mathematics", topic: "Statistics", text: "Find the mean of 4, 7, 9, 12 and 18.", options: ["9", "10", "11", "12"], correct: 1, explanation: "Mean = (4 + 7 + 9 + 12 + 18) ÷ 5 = 50 ÷ 5 = 10.", difficulty: "EASY" },
  { subject: "Mathematics", topic: "Trigonometry", text: "If $\\sin\\theta = 0.6$ and $\\theta$ is acute, find $\\cos\\theta$.", options: ["0.4", "0.6", "0.8", "1.0"], correct: 2, explanation: "sinθ = 0.6 = 3/5, so cosθ = 4/5 = 0.8 (3-4-5 triangle).", difficulty: "HARD" },
  { subject: "Mathematics", topic: "Sets", text: "If A = {1, 2, 3, 4} and B = {3, 4, 5, 6}, find A ∩ B.", options: ["{1, 2}", "{3, 4}", "{1, 2, 3, 4, 5, 6}", "{5, 6}"], correct: 1, explanation: "Intersection contains elements common to both sets: {3, 4}.", difficulty: "EASY" },
  { subject: "Mathematics", topic: "Logarithms", text: "Evaluate: $\\log_{10} 4 + \\log_{10} 25$", options: ["1", "2", "3", "4"], correct: 1, explanation: "log 4 + log 25 = log(4 × 25) = log 100 = 2.", difficulty: "MEDIUM" },
  { subject: "Mathematics", topic: "Variation", text: "If y varies directly as x and y = 12 when x = 4, find y when x = 7.", options: ["15", "18", "21", "24"], correct: 2, explanation: "y = kx, so k = 12/4 = 3. When x = 7, y = 3 × 7 = 21.", difficulty: "MEDIUM" },
  { subject: "Mathematics", topic: "Probability", text: "A fair die is thrown once. What is the probability of getting a prime number?", options: ["1/6", "1/3", "1/2", "2/3"], correct: 2, explanation: "Primes on a die: 2, 3, 5 → 3 outcomes out of 6 = 1/2.", difficulty: "MEDIUM" },
  { subject: "English Language", topic: "Grammar", text: "Choose the correct option: Neither the teacher nor the students ______ present.", options: ["was", "were", "is", "be"], correct: 1, explanation: "With 'neither...nor', the verb agrees with the nearer subject ('students' — plural), so 'were' is correct.", difficulty: "MEDIUM" },
  { subject: "English Language", topic: "Lexis", text: "Choose the word opposite in meaning to the underlined word: The meeting was quite CORDIAL.", options: ["friendly", "hostile", "lively", "brief"], correct: 1, explanation: "'Cordial' means warm and friendly; its opposite is 'hostile'.", difficulty: "EASY" },
  { subject: "English Language", topic: "Grammar", text: "Identify the correct sentence.", options: ["He has went to school.", "He has gone to school.", "He have gone to school.", "He has going to school."], correct: 1, explanation: "'Has' takes the past participle 'gone', not the past tense 'went'.", difficulty: "EASY" },
  { subject: "English Language", topic: "Comprehension", text: "In comprehension passages, the main idea of a paragraph is usually found in the:", options: ["last word", "topic sentence", "footnote", "title"], correct: 1, explanation: "The topic sentence states the central idea of a paragraph, often at the beginning.", difficulty: "EASY" },
  { subject: "English Language", topic: "Lexis", text: "Choose the option nearest in meaning: The girl was ELATED by her results.", options: ["confused", "overjoyed", "disturbed", "amused"], correct: 1, explanation: "'Elated' means extremely happy — nearest in meaning to 'overjoyed'.", difficulty: "MEDIUM" },
  { subject: "English Language", topic: "Grammar", text: "Choose the correct preposition: She is very good ______ mathematics.", options: ["in", "on", "at", "for"], correct: 2, explanation: "The correct collocation is 'good at' a subject or activity.", difficulty: "EASY" },
  { subject: "English Language", topic: "Tenses", text: "By next month, we ______ the syllabus.", options: ["will finish", "will have finished", "have finished", "had finished"], correct: 1, explanation: "Future perfect ('will have finished') describes an action completed before a future point.", difficulty: "HARD" },
  { subject: "English Language", topic: "Concord", text: "The news of the landslide ______ shocking.", options: ["were", "was", "have been", "are"], correct: 1, explanation: "'News' is an uncountable noun and always takes a singular verb.", difficulty: "MEDIUM" },
  { subject: "Physics", topic: "Motion", text: "A body moving with uniform acceleration covers 5 m in the first second and 15 m in the next second. What is its acceleration?", options: ["5 m/s²", "10 m/s²", "15 m/s²", "20 m/s²"], correct: 1, explanation: "Using s = ut + ½at²: difference between successive distances gives u + a = 15 and u = 5, so a = 10 m/s².", difficulty: "MEDIUM" },
  { subject: "Physics", topic: "Electricity", text: "Two resistors of 4Ω and 6Ω are connected in series. The total resistance is:", options: ["2.4Ω", "2Ω", "10Ω", "24Ω"], correct: 2, explanation: "In series, resistances add: 4 + 6 = 10Ω.", difficulty: "EASY" },
  { subject: "Physics", topic: "Optics", text: "An object placed at the centre of curvature of a concave mirror forms an image that is:", options: ["virtual and erect", "real and inverted", "diminished and virtual", "erect and magnified"], correct: 1, explanation: "At the centre of curvature, the image is real, inverted and the same size as the object.", difficulty: "MEDIUM" },
  { subject: "Chemistry", topic: "Atomic Structure", text: "An element has atomic number 11 and mass number 23. How many neutrons does it contain?", options: ["11", "12", "23", "34"], correct: 1, explanation: "Neutrons = mass number − atomic number = 23 − 11 = 12.", difficulty: "EASY" },
  { subject: "Chemistry", topic: "Bonding", text: "The bond formed in sodium chloride is:", options: ["covalent", "ionic", "metallic", "hydrogen"], correct: 1, explanation: "Sodium donates an electron to chlorine — an electrovalent (ionic) bond.", difficulty: "EASY" },
  { subject: "Chemistry", topic: "Stoichiometry", text: "What volume does 1 mole of an ideal gas occupy at s.t.p.?", options: ["11.2 dm³", "22.4 dm³", "24 dm³", "44.8 dm³"], correct: 1, explanation: "Molar gas volume at s.t.p. is 22.4 dm³ (22,400 cm³).", difficulty: "MEDIUM" },
  { subject: "Biology", topic: "Cell Biology", text: "The organelle known as the powerhouse of the cell is the:", options: ["nucleus", "ribosome", "mitochondrion", "chloroplast"], correct: 2, explanation: "Mitochondria produce ATP through respiration — hence 'powerhouse'.", difficulty: "EASY" },
  { subject: "Biology", topic: "Genetics", text: "In a cross between two heterozygous tall plants (Tt × Tt), what fraction of the offspring is expected to be tall?", options: ["1/4", "1/2", "3/4", "all"], correct: 2, explanation: "Tt × Tt gives TT, Tt, Tt, tt. Three of four (3/4) show the dominant tall trait.", difficulty: "MEDIUM" },
  { subject: "Biology", topic: "Ecology", text: "Organisms that break down dead matter and return nutrients to the soil are called:", options: ["producers", "decomposers", "consumers", "parasites"], correct: 1, explanation: "Decomposers (bacteria and fungi) break down dead organic matter.", difficulty: "EASY" },
  { subject: "Government", topic: "Political Concepts", text: "The system of government in which power is shared between the central and component units is:", options: ["unitarism", "federalism", "confederalism", "monarchism"], correct: 1, explanation: "Federalism constitutionally divides power between central and state governments.", difficulty: "EASY" },
  { subject: "Government", topic: "Nigerian Government", text: "Nigeria became a republic in:", options: ["1960", "1963", "1966", "1979"], correct: 1, explanation: "Nigeria gained independence in 1960 and became a republic on 1 October 1963.", difficulty: "MEDIUM" },
  { subject: "Economics", topic: "Basic Concepts", text: "The fundamental economic problem faced by all societies is:", options: ["inflation", "scarcity", "unemployment", "poverty"], correct: 1, explanation: "Scarcity — unlimited wants versus limited resources — is the root economic problem.", difficulty: "EASY" },
  { subject: "Economics", topic: "Demand", text: "When the price of a good rises, the quantity demanded normally:", options: ["rises", "falls", "stays constant", "doubles"], correct: 1, explanation: "The law of demand: price and quantity demanded move in opposite directions.", difficulty: "EASY" },
  { subject: "Commerce", topic: "Trade", text: "Buying and selling of goods and services within a country is called:", options: ["foreign trade", "home trade", "entrepot trade", "bilateral trade"], correct: 1, explanation: "Home (internal) trade is trade carried on within a country's borders.", difficulty: "EASY" },
  { subject: "Accounting", topic: "Principles", text: "The accounting equation is:", options: ["Assets = Capital − Liabilities", "Assets = Liabilities − Capital", "Assets = Capital + Liabilities", "Capital = Assets + Liabilities"], correct: 2, explanation: "Assets = Capital + Liabilities is the fundamental accounting equation.", difficulty: "EASY" },
  { subject: "Further Mathematics", topic: "Calculus", text: "Differentiate: $y = x^3 - 2x$", options: ["$3x^2 - 2$", "$x^2 - 2$", "$3x^2$", "$3x - 2$"], correct: 0, explanation: "d/dx(x³) = 3x² and d/dx(−2x) = −2, giving 3x² − 2.", difficulty: "MEDIUM" },
  { subject: "Geography", topic: "Physical Geography", text: "The layer of the atmosphere where weather occurs is the:", options: ["stratosphere", "troposphere", "mesosphere", "thermosphere"], correct: 1, explanation: "The troposphere is the lowest layer and contains almost all weather phenomena.", difficulty: "EASY" },
  { subject: "Literature in English", topic: "Literary Terms", text: "A direct comparison between two unlike things, using 'as' or 'like', is:", options: ["metaphor", "simile", "irony", "hyperbole"], correct: 1, explanation: "A simile makes an explicit comparison using 'like' or 'as'; a metaphor implies it.", difficulty: "EASY" },
];

const MEMORY_ITEMS = [
  { subject: "Mathematics", category: "FORMULA", title: "Quadratic Formula", content: "For $ax^2 + bx + c = 0$, the roots are $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$.", example: "Solve x² − 5x + 6 = 0: a=1, b=−5, c=6 → x = (5 ± √1)/2 → x = 3 or 2.", examApplication: "Used in WAEC/NECO algebra questions requiring roots of a quadratic equation when factorisation fails.", recallQuestion: "What is the discriminant and what does it tell you?", recallAnswer: "b² − 4ac. Positive → two real roots; zero → one repeated root; negative → no real roots." },
  { subject: "Mathematics", category: "FORMULA", title: "Area of a Sector", content: "Area = $\\frac{\\theta}{360} \\times \\pi r^2$, where θ is in degrees.", example: "θ = 90°, r = 7 → Area = (90/360) × (22/7) × 49 = 38.5 cm².", examApplication: "Frequent in WAEC mensuration questions, often combined with arc length.", recallQuestion: "How do you find the arc length of a sector?", recallAnswer: "Arc length = (θ/360) × 2πr." },
  { subject: "Mathematics", category: "CONCEPT", title: "Order of Operations (BODMAS)", content: "Evaluate expressions in this order: Bracket, Of, Division, Multiplication, Addition, Subtraction.", example: "3 + 4 × 2 = 3 + 8 = 11 (multiply before adding).", examApplication: "Applies to every calculation across all exam papers — a common source of avoidable errors.", recallQuestion: "Evaluate 12 ÷ 4 + 2 × 3.", recallAnswer: "3 + 6 = 9." },
  { subject: "English Language", category: "DEFINITION", title: "Subject–Verb Concord", content: "The verb must agree with its subject in number and person. Singular subject → singular verb; plural subject → plural verb. Watch out for 'each', 'everyone', 'news', 'mathematics' — all singular.", example: "Everyone was present. / The boys were early.", examApplication: "Tested in WAEC lexis and structure — filling the correct verb form.", recallQuestion: "Which verb follows 'Neither of the boys ______ late'?", recallAnswer: "was ('neither of' + plural noun still takes a singular verb)." },
  { subject: "English Language", category: "DEFINITION", title: "Simile vs Metaphor", content: "A simile compares using 'like' or 'as' (as brave as a lion). A metaphor states one thing IS another (he is a lion in battle).", example: "Simile: Her smile is like the morning sun. Metaphor: Life is a journey.", examApplication: "Common in Literature and WAEC comprehension — identifying figures of speech.", recallQuestion: "Identify the figure: 'The classroom was a zoo.'", recallAnswer: "Metaphor." },
  { subject: "Physics", category: "FORMULA", title: "Equations of Motion", content: "v = u + at;  s = ut + ½at²;  v² = u² + 2as (uniform acceleration only).", example: "A car accelerates from rest at 2 m/s² for 5 s: v = 0 + 2×5 = 10 m/s.", examApplication: "JAMB and WAEC mechanics questions on falling bodies, braking distances and acceleration.", recallQuestion: "What does each symbol represent?", recallAnswer: "u = initial velocity, v = final velocity, a = acceleration, t = time, s = distance." },
  { subject: "Chemistry", category: "RECALL", title: "Molar Gas Volume", content: "One mole of any ideal gas occupies 22.4 dm³ at s.t.p. (0 °C, 1 atm) and 24 dm³ at room temperature conditions.", example: "2 moles of CO₂ at s.t.p. occupy 44.8 dm³.", examApplication: "Stoichiometry questions converting between moles and gas volumes.", recallQuestion: "What volume does 0.5 mole of O₂ occupy at s.t.p.?", recallAnswer: "11.2 dm³." },
  { subject: "Biology", category: "CONCEPT", title: "Photosynthesis", content: "6CO₂ + 6H₂O —light/chlorophyll→ C₆H₁₂O₆ + 6O₂. Occurs in the chloroplast; converts light energy to chemical energy.", example: "Water plants like Elodea release oxygen bubbles in light — evidence of photosynthesis.", examApplication: "Explaining experiments and conditions necessary for photosynthesis in WAEC essays.", recallQuestion: "Name the two raw materials and the two products.", recallAnswer: "Raw materials: carbon dioxide and water. Products: glucose and oxygen." },
];

// ─────────────────────────── Starter curriculum (Phase 2) ───────────────────────────
// Real teaching notes written for OKE OGUN LEARN. Video URLs are intentionally
// left empty — instructors attach their own real video links in the studio.

type CurriculumLesson = { title: string; summary: string; notes: string; durationMin: number };
type CurriculumModule = { title: string; description: string; lessons: CurriculumLesson[] };

const CURRICULUM: Record<"mathematics" | "english", CurriculumModule[]> = {
  mathematics: [
    {
      title: "Number & Numeration",
      description: "Indices, logarithms and surds — the calculation toolkit every other topic depends on.",
      lessons: [
        {
          title: "Indices — laws and applications",
          summary: "The laws of indices and how exam questions apply them.",
          durationMin: 25,
          notes: "The laws of indices let you simplify expressions with powers quickly and correctly.\n\nThe six laws you must know: $a^m \\times a^n = a^{m+n}$; $a^m \\div a^n = a^{m-n}$; $(a^m)^n = a^{mn}$; $a^0 = 1$ (for $a \\neq 0$); $a^{-n} = \\frac{1}{a^n}$; and $a^{\\frac{1}{n}} = \\sqrt[n]{a}$.\n\nWorked example: simplify $\\frac{3^5 \\times 3^{-2}}{3^2}$. Add the indices on top: $5 + (-2) = 3$, so the expression is $\\frac{3^3}{3^2} = 3^{3-2} = 3$. Notice that every step uses exactly one law — exam solutions are usually two or three short steps like this.\n\nCommon trap: multiplying indices when the bases are being multiplied but the powers differ, e.g. $2^3 \\times 3^2$ cannot be merged — only the same base allows index addition. Always check the base first.",
        },
        {
          title: "Logarithms — rules and computations",
          summary: "Log laws, changing bases and standard exam computations.",
          durationMin: 30,
          notes: "A logarithm answers the question: to what power must the base be raised? If $a^x = y$ then $\\log_a y = x$.\n\nThe four working rules, all derived from indices: $\\log(xy) = \\log x + \\log y$; $\\log(x \\div y) = \\log x - \\log y$; $\\log(x^n) = n\\log x$; and $\\log_a a = 1$, $\\log_a 1 = 0$.\n\nWorked example: evaluate $\\log_{10} 4 + \\log_{10} 25$. Both logs share base 10, so add: $\\log_{10}(4 \\times 25) = \\log_{10} 100 = 2$.\n\nFor the change of base rule use $\\log_a b = \\frac{\\log b}{\\log a}$ when your table or calculator only has base 10. WAEC and NECO frequently combine log laws with standard form — simplify inside the log first, then evaluate.",
        },
        {
          title: "Surds — simplification and rationalisation",
          summary: "Simplifying roots and removing surds from the denominator.",
          durationMin: 25,
          notes: "A surd is an irrational root such as $\\sqrt{2}$ or $\\sqrt{50}$. Simplify by extracting perfect-square factors.\n\nWorked example: $\\sqrt{50} = \\sqrt{25 \\times 2} = 5\\sqrt{2}$, and $\\sqrt{18} + \\sqrt{8} = 3\\sqrt{2} + 2\\sqrt{2} = 5\\sqrt{2}$ (surds of the same root behave like like terms).\n\nTo rationalise a denominator, multiply top and bottom by the surd: $\\frac{4}{\\sqrt{2}} = \\frac{4\\sqrt{2}}{2} = 2\\sqrt{2}$. For a binomial denominator such as $\\frac{6}{3 - \\sqrt{2}}$, multiply by the conjugate $(3 + \\sqrt{2})$; the middle terms cancel because $(3-\\sqrt{2})(3+\\sqrt{2}) = 9 - 2 = 7$.\n\nExam tip: always simplify each surd fully before adding — most lost marks come from trying to add unlike surds too early.",
        },
      ],
    },
    {
      title: "Algebraic Processes",
      description: "Equations, quadratics and variation — the algebraic core of Paper 1 and 2.",
      lessons: [
        {
          title: "Linear equations and word problems",
          summary: "Solving single and simultaneous linear equations from worded situations.",
          durationMin: 30,
          notes: "A linear equation has the unknown to power one. Solve by collecting like terms and balancing both sides.\n\nWorked example: $3x - 7 = 14 \\Rightarrow 3x = 21 \\Rightarrow x = 7$. For simultaneous equations, use elimination when coefficients align, substitution when one variable is already isolated.\n\nWord problems: define your variable in words first. 'A pen costs ₦120 more than a book; together they cost ₦480.' Let the book cost $b$; the pen is $b + 120$, so $b + b + 120 = 480 \\Rightarrow 2b = 360 \\Rightarrow b = 180$. The pen is ₦300.\n\nAlways finish word problems by re-reading the question: many candidates solve for $x$ correctly but report the wrong quantity, because the question asked for the pen, not the book.",
        },
        {
          title: "Quadratic equations — factorisation and formula",
          summary: "Solving quadratics by factorisation, completing the square and the formula.",
          durationMin: 35,
          notes: "A quadratic has the form $ax^2 + bx + c = 0$. Try factorisation first: find two numbers whose product is $ac$ and sum is $b$.\n\nWorked example: $x^2 - 5x + 6 = 0$ needs two numbers with product 6 and sum −5: −2 and −3. So $(x-2)(x-3) = 0$ and $x = 2$ or $x = 3$.\n\nWhen factorisation fails, use the formula $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$. The discriminant $b^2 - 4ac$ tells you the nature of the roots: positive → two distinct real roots; zero → one repeated root; negative → no real roots.\n\nFor 'sum and product of roots' questions: sum $= -\\frac{b}{a}$ and product $= \\frac{c}{a}$. These two expressions answer a whole family of WAEC questions without solving the equation at all.",
        },
        {
          title: "Variation — direct, inverse, joint and partial",
          summary: "Forming variation equations and finding the constant of proportionality.",
          durationMin: 30,
          notes: "Variation links two or more quantities through a constant $k$.\n\nDirect: $y \\propto x$, so $y = kx$. Inverse: $y = \\frac{k}{x}$. Joint: $y = kxz$ (varies as both together). Partial: $y = kx + c$ — part fixed, part varying.\n\nWorked example: $y$ varies directly as $x$ and $y = 12$ when $x = 4$. First find $k$: $12 = 4k \\Rightarrow k = 3$. The equation is $y = 3x$; when $x = 7$, $y = 21$.\n\nMethod for every variation question: (1) translate the sentence into an equation with $k$; (2) substitute the given pair to find $k$; (3) rewrite the full equation; (4) only then substitute the requested value. Skipping step (2) and guessing the relationship is the most common way these questions are lost.",
        },
      ],
    },
    {
      title: "Geometry & Mensuration",
      description: "Angles, circles and trigonometry — heavily weighted in every objective paper.",
      lessons: [
        {
          title: "Angles, polygons and their properties",
          summary: "Angle facts, polygon interior and exterior angle calculations.",
          durationMin: 25,
          notes: "Core angle facts: angles on a straight line sum to $180^\\circ$; angles at a point sum to $360^\\circ$; vertically opposite angles are equal; alternate and corresponding angles are equal in parallel-line diagrams.\n\nFor polygons, two formulas do most of the work. Sum of interior angles $= (n - 2) \\times 180^\\circ$; each exterior angle of a regular polygon $= \\frac{360^\\circ}{n}$.\n\nWorked example: a regular hexagon has $n = 6$, so interior angles sum to $(6-2) \\times 180^\\circ = 720^\\circ$, each interior angle is $\\frac{720^\\circ}{6} = 120^\\circ$, and each exterior angle is $\\frac{360^\\circ}{6} = 60^\\circ$. Note the check: interior + exterior $= 180^\\circ$.\n\nWhen a diagram mixes parallel lines and a triangle, mark every angle you can deduce on the figure before solving — the answer usually falls out of two or three angle facts applied in sequence.",
        },
        {
          title: "Circles — chords, arcs and sectors",
          summary: "Sector area, arc length and the angles properties of circles.",
          durationMin: 30,
          notes: "The sector formulas (θ in degrees, radius $r$): arc length $= \\frac{\\theta}{360} \\times 2\\pi r$ and sector area $= \\frac{\\theta}{360} \\times \\pi r^2$.\n\nWorked example: a sector of radius 7 cm with angle $90^\\circ$ (using $\\pi = \\frac{22}{7}$) has area $\\frac{90}{360} \\times \\frac{22}{7} \\times 49 = \\frac{1}{4} \\times 154 = 38.5\\text{ cm}^2$.\n\nCircle theorems to memorise: the angle at the centre is twice the angle at the circumference on the same arc; angles in the same segment are equal; the angle in a semicircle is $90^\\circ$; opposite angles of a cyclic quadrilateral sum to $180^\\circ$; a tangent meets a radius at $90^\\circ$.\n\nIn Paper 2, state the theorem you use before calculating — method marks are awarded for the reason, not just the number.",
        },
        {
          title: "Trigonometry ratios and applications",
          summary: "SOH-CAH-TOA, angles of elevation and depression, and the 3-4-5 family.",
          durationMin: 30,
          notes: "For a right-angled triangle: $\\sin\\theta = \\frac{\\text{opposite}}{\\text{hypotenuse}}$, $\\cos\\theta = \\frac{\\text{adjacent}}{\\text{hypotenuse}}$, $\\tan\\theta = \\frac{\\text{opposite}}{\\text{adjacent}}$ — SOH-CAH-TOA.\n\nLearn the exact values: $\\sin 30^\\circ = \\frac{1}{2}$, $\\cos 60^\\circ = \\frac{1}{2}$, $\\tan 45^\\circ = 1$, and the 3-4-5 family: if $\\sin\\theta = 0.6$ then the triangle has sides 3, 4, 5, so $\\cos\\theta = 0.8$ and $\\tan\\theta = 0.75$.\n\nWorked example (elevation): a tower casts a shadow when the sun is elevated at $45^\\circ$; the shadow is 12 m. Then $\\tan 45^\\circ = \\frac{h}{12} = 1$, so the tower is 12 m tall.\n\nFor angles of depression, remember the depression angle from the top equals the elevation angle from the bottom (alternate angles) — that single fact unlocks most story-based questions.",
        },
      ],
    },
    {
      title: "Statistics & Probability",
      description: "Averages, data presentation, sets and probability — reliable marks when the method is right.",
      lessons: [
        {
          title: "Data collection, mean, median and mode",
          summary: "Computing averages from raw data, tables and frequency distributions.",
          durationMin: 25,
          notes: "The mean $= \\frac{\\sum x}{n}$ for raw data, and $\\frac{\\sum fx}{\\sum f}$ for frequency tables. The median is the middle value when data is ordered; the mode is the most frequent value.\n\nWorked example: find the mean of 4, 7, 9, 12, 18. Sum $= 50$, count $= 5$, mean $= 10$. If instead the data is a frequency table, multiply each value by its frequency first, then divide by the total frequency.\n\nFor grouped data the same formula applies using class midpoints as $x$. The median class is located with cumulative frequency: it is the class containing the $\\frac{n+1}{2}$-th observation.\n\nExam tip: after computing any average, sanity-check its size — it must lie between the smallest and largest values. An answer outside the data range signals an arithmetic slip, and examiners see it every year.",
        },
        {
          title: "Probability — single events",
          summary: "Basic probability, equally likely outcomes and simple combined events.",
          durationMin: 25,
          notes: "Probability measures likelihood on a scale from 0 (impossible) to 1 (certain): $P(E) = \\frac{\\text{number of favourable outcomes}}{\\text{total number of outcomes}}$, assuming all outcomes are equally likely.\n\nWorked example: a fair die is thrown once. Prime faces are 2, 3 and 5, so $P(\\text{prime}) = \\frac{3}{6} = \\frac{1}{2}$. The probability of an even number is also $\\frac{1}{2}$, and $P(\\text{prime and even}) = P(2) = \\frac{1}{6}$.\n\nTwo rules combine probabilities: for mutually exclusive events add ($P(A \\text{ or } B) = P(A) + P(B)$); for independent events multiply ($P(A \\text{ and } B) = P(A) \\times P(B)$).\n\nAlso remember $P(\\text{not } A) = 1 - P(A)$ — many 'at least one' questions are easiest answered through the complement.",
        },
        {
          title: "Sets — Venn diagrams and problems",
          summary: "Union, intersection, complement and solving two-set Venn diagram questions.",
          durationMin: 25,
          notes: "Key notation: $A \\cup B$ is the union (in $A$ or $B$ or both), $A \\cap B$ the intersection (in both), and $A'$ the complement (not in $A$).\n\nThe counting rule: $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$. The subtraction removes those counted twice.\n\nWorked example: $A = \\{1,2,3,4\\}$, $B = \\{3,4,5,6\\}$. Then $A \\cap B = \\{3,4\\}$ and $A \\cup B = \\{1,2,3,4,5,6\\}$ with $n(A \\cup B) = 4 + 4 - 2 = 6$. ✓\n\nFor word problems, fill the Venn diagram from the inside out: put the intersection first, then the 'only' regions, and let the universal set give the final equation. Asking 'how many like neither?' is a complement: subtract $n(A \\cup B)$ from the total.",
        },
      ],
    },
  ],
  english: [
    {
      title: "Comprehension & Summary",
      description: "How to read passages under exam conditions and answer for full marks.",
      lessons: [
        {
          title: "Approaching a comprehension passage",
          summary: "A step-by-step method for reading and answering WAEC/NECO passages.",
          durationMin: 25,
          notes: "Read the questions first, then the passage. Knowing what is asked turns your first reading into a targeted search instead of a memory test.\n\nOn the first pass, identify three things: the topic of each paragraph (usually its first or second sentence), the writer's overall purpose, and the tone. The main idea of a paragraph is normally stated in the topic sentence; supporting sentences give examples, reasons or evidence.\n\nAnswer with your own words unless the question says otherwise — lifting whole sentences earns no credit in most marking schemes. Where a question asks 'in your own words', one precise sentence is better than a copied paragraph.\n\nFinally, match answer length to marks: a 2-mark question needs a sentence; a 5-mark question needs a developed answer with a reason and an example drawn from the passage.",
        },
        {
          title: "Answering vocabulary-in-context questions",
          summary: "Replace-word and explain-phrase questions without guessing.",
          durationMin: 20,
          notes: "Vocabulary questions test meaning in context, not dictionary definitions. The answer must fit the sentence grammatically and keep the writer's meaning.\n\nMethod: read the sentence containing the word, then the sentence before and after. Substitute each option mentally — the correct replacement leaves the sentence's meaning unchanged.\n\nWorked example: 'The meeting was quite cordial.' If the passage goes on to say delegates reached agreements easily, 'cordial' means warm and friendly, so its opposite (for an antonym question) is hostile — not merely 'not friendly', but a word that reverses the mood.\n\nFor 'explain the phrase' questions, never restate the phrase itself. Identify the idea it conveys: 'a sea of faces' means the crowd was very large. One clear sentence is a complete answer.",
        },
        {
          title: "Summary writing — selecting main points",
          summary: "Gathering, trimming and writing the required number of sentences.",
          durationMin: 30,
          notes: "Summary questions reward selection, not story-telling. Read the question to learn exactly what to summarise — often 'the causes of…' or 'the steps taken by…' — then hunt only for those points.\n\nGather one point per paragraph as a draft: cross out examples, repetitions, quotations and digressions. What survives is the skeleton of the writer's argument.\n\nWrite the required number of sentences, each one a complete statement in your own words. If five sentences are demanded, supply exactly five — extra sentences are either penalised or ignored, and missing ones cost marks directly.\n\nWorked routine: (1) mark each point in the margin as P1, P2…; (2) write each point as one plain sentence; (3) check that no sentence merely repeats another; (4) check that you have not introduced anything absent from the passage.",
        },
      ],
    },
    {
      title: "Lexis and Structure",
      description: "Grammar, concord and vocabulary — the highest-frequency section of Paper 1.",
      lessons: [
        {
          title: "Concord (subject–verb agreement)",
          summary: "The agreement rules and the classic traps: neither/nor, news, each, amounts.",
          durationMin: 25,
          notes: "A verb agrees with its subject in number: singular subject → singular verb; plural subject → plural verb.\n\nWorked examples: 'Neither the teacher nor the students were present' — with neither…nor, the verb agrees with the nearer subject ('students'). 'The news of the landslide was shocking' — 'news' looks plural but is uncountable and takes a singular verb. 'Each of the boys has a book' — 'each' is singular even though 'boys' is plural.\n\nOther rules: amounts of money and distances are singular ('ten thousand naira is enough'); 'mathematics', 'physics' and other -ics subjects are singular; collective nouns (team, committee) take a singular verb when acting as one body.\n\nStrategy for objective questions: cover the words between the subject and the verb, check the true subject, then choose. Most concord errors hide in that separating phrase.",
        },
        {
          title: "Tenses and sequence",
          summary: "Correct tense choice, including the perfect tenses examiners love to test.",
          durationMin: 25,
          notes: "English tenses place an action in time. The three that decide most marks: present perfect ('has gone' — action connected to now), past perfect ('had gone' — the earlier of two past actions) and future perfect ('will have finished' — completed before a future point).\n\nWorked examples: 'By next month, we will have finished the syllabus' (future perfect — done before that future time). 'He has gone to school' (present perfect — 'has' takes the past participle 'gone', never the past tense 'went'). 'By the time we arrived, the lecturer had left' (past perfect for the earlier action).\n\nThe sequence rule: when the main clause is past, the subordinate clause usually moves back with it ('He said he was tired', not 'he is tired').\n\nWatch irregular verbs: go/went/gone, take/took/taken, write/wrote/written. Objective papers recycle the same twenty irregular verbs — know all three forms of each.",
        },
        {
          title: "Antonyms and synonyms strategy",
          summary: "Choosing opposite and nearest-in-meaning words with confidence.",
          durationMin: 20,
          notes: "Antonym questions ask for the word opposite in meaning to the underlined word; synonym questions ask for the nearest in meaning. Both are context questions disguised as vocabulary.\n\nWorked examples: 'The girl was elated by her results' — 'elated' means overjoyed, so the nearest option is 'overjoyed'; its opposite would be 'dejected'. 'Cordial relations' — cordial means warm and friendly; the opposite is 'hostile'.\n\nMethod: (1) decide the word's meaning in THIS sentence; (2) predict your own answer word before looking at the options; (3) pick the option matching your prediction. Predicting first prevents the trap of an option that is related to the word but not equivalent — 'happy' is related to 'elated' but 'overjoyed' is nearer.\n\nBeware options that are opposites in the wrong dimension: the opposite of 'brief' in time is 'lengthy', not 'boring'.",
        },
      ],
    },
    {
      title: "Essay & Letter Writing",
      description: "Frameworks for the continuous-writing tasks on Paper 2.",
      lessons: [
        {
          title: "Argumentative essay framework",
          summary: "Structure and language for 'discuss both sides' essay questions.",
          durationMin: 30,
          notes: "An argumentative essay convinces a reasonable reader, not a shouting opponent. Structure it in five moves: introduction stating your position; first argument with evidence; second argument with evidence; a fair paragraph acknowledging the other side and answering it; conclusion restating your position.\n\nIntroduction pattern: rephrase the topic as a clear claim. For 'Farmers are more important than teachers' — 'Both farmers and teachers serve society, but a nation that cannot feed itself cannot plan anything else; this essay argues that farmers are the more indispensable.'\n\nLanguage of argument: connectives like 'furthermore', 'conversely', 'admittedly', 'on balance'. 'Admittedly' signals you are about to concede a point before defeating it — examiners reward this maturity.\n\nLength discipline: WAEC expects about 450 words. Three developed points with examples beat six thin ones. Plan for five paragraphs and use the last two minutes to check spelling and punctuation.",
        },
        {
          title: "Formal and informal letters",
          summary: "Address layouts, opening and closing formulas for both letter types.",
          durationMin: 25,
          notes: "The two letter types differ in layout, language and purpose — mixing them loses easy marks.\n\nFormal letter: your address top right, the recipient's address on the left below it, date, salutation 'Dear Sir/Madam', heading in capitals or underlined, and 'Yours faithfully' with full name. Language is impersonal: 'I am writing to inquire about…'. Never use contractions.\n\nInformal letter: only your address (top right) and date; salutation 'Dear Ada'; conversational language, contractions welcome; closing 'Yours affectionately' or 'Best wishes' with first name only.\n\nBody structure for both: opening purpose paragraph, two or three development paragraphs, closing paragraph. For a letter to a friend inviting them to visit, give reasons, dates and what to bring — specifics, not vague invitations. Examiners reward letters that answer every part of the set question.",
        },
        {
          title: "Narrative and descriptive essays",
          summary: "Show, don't tell — building vivid, well-paced narrative and descriptive pieces.",
          durationMin: 25,
          notes: "Narrative writing tells a story in time order; descriptive writing builds a picture through the senses. Many exam topics quietly allow either — choose the one you can supply with concrete detail.\n\nNarrative plan: a strong opening moment (start in the middle of the action), a clear complication, a turning point, and a resolution that feels earned. Keep to one main event; examiners prefer a small story told well over a rambling epic. Past tense throughout, and check the sequence every time you write 'then' or 'after'.\n\nDescriptive plan: pick a single dominant impression (a market at dawn = noise, colour, movement) and choose details that serve it. Engage sight, sound and smell rather than listing adjectives: 'the trader's bell announced the day before the sun did' shows more than 'it was early and noisy'.\n\nFor both types, one simile or metaphor used precisely lifts a paragraph; five crowded together sink it.",
        },
      ],
    },
    {
      title: "Oral English",
      description: "Sounds, stress and intonation for Paper 1 objective items.",
      lessons: [
        {
          title: "Vowel sounds and diphthongs",
          summary: "The twenty English vowels, where they sit in words, and how exam items test them.",
          durationMin: 25,
          notes: "English has twenty vowel sounds: twelve pure vowels and eight diphthongs. A diphthong glides from one vowel position to another — the sound in 'go' ($/\\partial u/$-type glide), 'day', 'boy', 'eye', 'now', 'ear', 'air' and 'tour'.\n\nExam items ask two things: which option contains the SAME vowel sound as the underlined word, and which word contains a given sound. Match sounds by pronouncing all options aloud (quietly) — spelling is a trap: 'bread', 'dead' and 'head' share a short e-sound that 'bead' does not.\n\nWorked discrimination: 'cut' and 'curt' differ — the first is a short central vowel, the second adds the long vowel; 'full' and 'fool' differ in length and quality (short /u/ versus long /uː/).\n\nPractise minimal pairs daily — five minutes of pronounce-and-compare beats an hour of silent reading for this section.",
        },
        {
          title: "Stress and intonation patterns",
          summary: "Word stress rules, sentence stress and the intonation tunes of statements and questions.",
          durationMin: 25,
          notes: "Word stress: one syllable in every English word carries the primary stress. Useful rules: two-syllable nouns usually stress the first syllable ('TAble', 'CANdle') while two-syllable verbs often stress the second ('deCIDE', 'rePEAT'); words ending in -tion stress the syllable before it ('eduCAtion'); -ic words do the same ('fanTAStic').\n\nSentence stress falls on content words — nouns, main verbs, adjectives — while function words (articles, prepositions, auxiliaries) stay weak. This is why 'I DIDN'T say he stole it' means something different from 'I didn't say HE stole it': moving the stress changes the answer to 'what did I deny?'.\n\nIntonation tunes: statements and wh-questions fall at the end; yes/no questions rise; lists rise on each item and fall on the last. Exam items typically play (or describe) a sentence and ask whether the tune was rising or falling — link the tune to the sentence type first, then answer.",
        },
        {
          title: "Rhymes and minimal pairs",
          summary: "Identifying rhyming words and near-identical pairs in objective items.",
          durationMin: 20,
          notes: "Rhyme means identity of sound from the stressed vowel to the end of the word — not spelling. 'Cow' rhymes with 'now' despite different endings in spelling logic; 'cough' does NOT rhyme with 'bough' because the final consonants differ (/f/ versus /aʊ/ glide into nothing).\n\nMethod for rhyme items: pronounce the underlined word, stress its final strong syllable, then test each option by saying only the rhyming part. The option that repeats the vowel AND everything after it is the rhyme.\n\nMinimal pairs are words differing in exactly one sound: 'ship/sheep', 'van/fan', 'thin/sin', 'light/right'. Exam items on these test whether you hear the contrast — voice (/v/ versus /f/), length (short versus long vowel) or place (/θ/ tongue-between-teeth versus /s/).\n\nWorked example: 'Which word rhymes with height?' — 'bite' repeats the /aɪt/ ending and is the answer; 'weight' looks right in print but its vowel differs entirely.",
        },
      ],
    },
  ],
};

async function seedCurriculum() {
  const { CHECKS_BY_TITLE } = await import("../src/lib/ai/seed-checks");
  const { buildTeachingScript } = await import("../src/lib/ai/script-builder");
  for (const [slug, modules] of Object.entries(CURRICULUM)) {
    const course = await prisma.course.findUnique({ where: { slug } });
    if (!course) continue;
    const existing = await prisma.lessonModule.count({ where: { courseId: course.id } });
    if (existing > 0) continue; // already seeded — instructor edits are never overwritten
    for (let mi = 0; mi < modules.length; mi++) {
      const m = modules[mi];
      const mod = await prisma.lessonModule.create({
        data: { courseId: course.id, title: m.title, description: m.description, sortOrder: mi + 1 },
      });
      for (let li = 0; li < m.lessons.length; li++) {
        const l = m.lessons[li];
        // Pre-generate the AI Classroom teaching script from the verified notes
        // (stored — zero playback cost; instructors regenerate after edits).
        const check = CHECKS_BY_TITLE[l.title];
        const script = buildTeachingScript({
          title: l.title,
          summary: l.summary,
          notes: l.notes,
          subject: slug === "mathematics" ? "mathematics" : slug === "english" ? "english" : "general",
          checks: check ? [check] : [],
        });
        await prisma.lesson.create({
          data: {
            courseId: course.id,
            moduleId: mod.id,
            title: l.title,
            summary: l.summary,
            notes: l.notes,
            durationMin: l.durationMin,
            isPublished: true,
            sortOrder: li + 1,
            aiClassroomEnabled: true,
            narrationScript: JSON.stringify(script),
            scriptStatus: "READY",
          },
        });
      }
    }
    console.log(`Curriculum seeded for ${slug}: ${modules.length} modules (AI Classroom scripts pre-generated)`);
  }
}

async function main() {
  console.log("Seeding OKE OGUN LEARN database...");

  // Settings
  const { SETTING_DEFAULTS } = await import("../src/lib/settings-defaults");
  for (const [key, value] of Object.entries(SETTING_DEFAULTS)) {
    await prisma.setting.upsert({ where: { key }, create: { key, value }, update: {} });
  }

  // Academic session + exam years
  await prisma.academicSession.upsert({
    where: { name: "2026/2027" },
    create: { name: "2026/2027", isCurrent: true },
    update: { isCurrent: true },
  });
  for (const y of ["2026", "2027", "2028"]) {
    await prisma.examYear.upsert({ where: { year: y }, create: { year: y }, update: {} });
  }

  // Courses
  for (const c of COURSES) {
    await prisma.course.upsert({ where: { slug: c.slug }, create: c, update: c });
  }

  // Subjects
  const subjectMap = new Map<string, string>();
  for (let i = 0; i < SUBJECTS.length; i++) {
    const name = SUBJECTS[i];
    const s = await prisma.subject.upsert({
      where: { name },
      create: { name, slug: slugify(name), sortOrder: i },
      update: {},
    });
    subjectMap.set(name, s.id);
  }

  // Practice questions (ORIGINAL OKE OGUN items — never labelled as past questions)
  const existing = await prisma.question.count();
  if (existing === 0) {
    for (const q of PRACTICE_QUESTIONS) {
      const subjectId = subjectMap.get(q.subject);
      if (!subjectId) continue;
      await prisma.question.create({
        data: {
          subjectId,
          topic: q.topic,
          questionText: q.text,
          options: JSON.stringify(q.options),
          correctIndex: q.correct,
          explanation: q.explanation,
          isVerifiedPast: false,
          sourceLabel: "Oke Ogun Practice",
          examType: "GENERAL",
          difficulty: q.difficulty,
        },
      });
    }
  }

  // Memory Box items
  const existingMemory = await prisma.memoryBoxItem.count();
  if (existingMemory === 0) {
    for (const m of MEMORY_ITEMS) {
      const subjectId = subjectMap.get(m.subject);
      if (!subjectId) continue;
      await prisma.memoryBoxItem.create({
        data: {
          subjectId,
          category: m.category,
          title: m.title,
          content: m.content,
          example: m.example,
          examApplication: m.examApplication,
          recallQuestion: m.recallQuestion,
          recallAnswer: m.recallAnswer,
        },
      });
    }
  }

  // Starter LMS curriculum (modules + lessons, no video URLs — instructors add their own)
  await seedCurriculum();

  console.log("Seed complete:", {
    courses: await prisma.course.count(),
    subjects: await prisma.subject.count(),
    questions: await prisma.question.count(),
    memoryItems: await prisma.memoryBoxItem.count(),
    modules: await prisma.lessonModule.count(),
    lessons: await prisma.lesson.count(),
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
