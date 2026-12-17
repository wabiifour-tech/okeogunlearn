// Biology — WAEC/NECO-standard question bank (Oke Ogun Practice)
// Deterministic: every question is generated from mulberry32(hashSeed("biology")).
// No Math.random anywhere: all sampling flows through the seeded rng.
import { mulberry32, hashSeed, mkQ, numQ, pairQuestions } from "../engine.mjs";

export const slug = "biology";

// ── helpers ────────────────────────────────────────────────────────────
// Split a topic's pairs into EASY / MEDIUM / HARD chunks (~20% / ~55% / ~25%).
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

// Build one topic: difficulty-split seeded pair questions + hand-written questions.
// hq objects: { text, correct, distractors | wrongs, explanation, difficulty }.
// wrongs -> numQ (numeric); distractors -> mkQ (string choice).
function buildTopic(rng, topic, pairs, pool, hq) {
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
  return out;
}

// ═══════════════════════════════════════════════════════════════════════
// 1. Cell Structure and Organization
// ═══════════════════════════════════════════════════════════════════════
const P_CELL = [
  ["Cell", "the basic structural and functional unit of all living things"],
  ["Cell membrane", "the thin partially permeable boundary controlling what enters and leaves the cell"],
  ["Cytoplasm", "the jelly-like medium in which the organelles of a cell are suspended"],
  ["Nucleus", "the membrane-bound control centre that houses the genetic material of the cell"],
  ["Nucleolus", "the dense region inside the nucleus where ribosomes are assembled"],
  ["Mitochondrion", "the rod-shaped organelle in which aerobic respiration releases energy"],
  ["Ribosome", "the tiny granule on which amino acids are linked to build proteins"],
  ["Endoplasmic reticulum", "the network of membranes that transports materials within the cell"],
  ["Golgi body", "the stacked membrane sacs that package and secrete cell products"],
  ["Lysosome", "the sac of digestive enzymes that breaks down worn-out organelles"],
  ["Chloroplast", "the green organelle in which photosynthesis takes place"],
  ["Chlorophyll", "the green pigment that traps light energy for photosynthesis"],
  ["Cell wall", "the rigid cellulose layer outside the membrane of a plant cell"],
  ["Vacuole", "the fluid-filled sac that stores water, food or waste in a cell"],
  ["Cell sap", "the watery solution of salts and sugars that fills a plant vacuole"],
  ["Centriole", "the organelle of animal cells that helps form spindle fibres"],
  ["Protoplasm", "all the living contents of a cell, comprising the cytoplasm and nucleus"],
  ["Tissue", "a group of similar cells carrying out the same function"],
  ["Organ", "a structure made of different tissues working together on one major job"],
  ["System", "a group of organs cooperating in a major body function"],
  ["Unicellular organism", "an organism whose whole body is a single cell"],
  ["Multicellular organism", "an organism made of many specialised cells working together"],
  ["Light microscope", "the instrument that magnifies specimens using glass lenses and light"],
  ["Magnification", "the number of times a microscope enlarges the apparent size of a specimen"],
  ["Resolution", "the ability of a microscope to show two close points as separate"],
  ["Euglena", "the freshwater unicell that has chloroplasts yet swims with a flagellum"],
  ["Amoeba", "the unicellular organism that moves and feeds with pseudopodia"],
  ["Pseudopodium", "the temporary flow of cytoplasm used by Amoeba for movement and feeding"],
  ["Flagellum", "the long whip-like structure that drives some cells through liquid"],
  ["Cilium", "the short hair-like organelle that beats to sweep fluid over a surface"],
];
const HQ_CELL = [
  { text: "A pupil measured a cell as 0.05 mm across and viewed it under a magnification of 400 times. The apparent diameter of the cell in the image is", correct: 20, wrongs: [8, 4, 40], explanation: "Magnification multiplies the real size: 0.05 mm multiplied by 400 gives 20 mm.", difficulty: "HARD" },
  { text: "Which structure is present in an onion cell but absent from a human cheek cell?", correct: "Cell wall", distractors: ["Cell membrane", "Nucleus", "Cytoplasm"], explanation: "Plant cells have a cellulose cell wall outside the membrane; animal cells do not.", difficulty: "EASY" },
  { text: "Flight muscles of birds and sperm cells contain many mitochondria because such cells", correct: "Need a lot of energy", distractors: ["Store starch", "Make chlorophyll", "Produce bile"], explanation: "Mitochondria release energy by aerobic respiration to power very active cells.", difficulty: "MEDIUM" },
  { text: "A heart is an example of which level of organization?", correct: "Organ", distractors: ["Tissue", "Cell", "System"], explanation: "A heart is built from muscle, nerve and blood tissues working as one structure.", difficulty: "EASY" },
  { text: "Which sequence of levels of organization is correct starting from the simplest?", correct: "Cell, tissue, organ, system", distractors: ["Tissue, cell, organ, system", "Cell, organ, tissue, system", "Organ, tissue, cell, system"], explanation: "Similar cells form tissues, tissues form organs, and organs form systems.", difficulty: "MEDIUM" },
  { text: "Euglena is placed in kingdom Protista rather than Plantae mainly because it", correct: "Moves about with a flagellum", distractors: ["Contains chlorophyll", "Lives in fresh water", "Reproduces by binary fission"], explanation: "Euglena has chloroplasts like a plant but swims with a flagellum like an animal.", difficulty: "MEDIUM" },
  { text: "A student watches Paramecium glide smoothly across the field of view, driven by thousands of tiny beating hairs. These hairs are", correct: "Cilia", distractors: ["Flagella", "Pseudopodia", "Suckers"], explanation: "Paramecium is covered with short cilia whose coordinated beats propel it through water.", difficulty: "MEDIUM" },
  { text: "Which organelle would be plentiful in a leaf palisade cell but absent from a human sperm cell?", correct: "Chloroplast", distractors: ["Nucleus", "Mitochondrion", "Cell membrane"], explanation: "Chloroplasts occur only in cells that photosynthesise, which sperm cells cannot do.", difficulty: "EASY" },
  { text: "The total magnification when a microscope is used with a ×10 eyepiece and a ×40 objective lens is", correct: 400, wrongs: [40, 4000, 140], explanation: "Total magnification = eyepiece × objective = 10 × 40 = 400 times.", difficulty: "MEDIUM" },
  { text: "Amoeba engulfs a food particle by flowing around it with temporary extensions of cytoplasm called", correct: "Pseudopodia", distractors: ["Cilia", "Flagella", "Vacuoles"], explanation: "Pseudopodia are temporary flows of cytoplasm used by Amoeba for movement and feeding.", difficulty: "EASY" },
  { text: "Cells of the pancreas pour out large amounts of digestive enzymes, so these cells are especially rich in", correct: "Ribosomes", distractors: ["Chloroplasts", "Cell walls", "Contractile vacuoles"], explanation: "Enzymes are proteins, and ribosomes are the organelles on which proteins are assembled.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 2. The Cell and Its Environment
// ═══════════════════════════════════════════════════════════════════════
const P_ENV = [
  ["Diffusion", "the net movement of particles from where they are more concentrated to where they are less concentrated"],
  ["Osmosis", "the flow of water through a semipermeable membrane toward the more concentrated solution"],
  ["Semipermeable membrane", "a barrier that allows water and small molecules through but holds back larger solutes"],
  ["Active transport", "the movement of substances across a membrane against the gradient using cell energy"],
  ["Plasmolysis", "the contraction of cytoplasm away from the cell wall caused by water loss"],
  ["Turgidity", "the firm swollen state of a plant cell whose vacuole presses on the wall"],
  ["Turgor pressure", "the outward push of vacuole contents against the cell wall"],
  ["Flaccidity", "the limp state of a plant cell that has lost its turgor pressure"],
  ["Deplasmolysis", "the recovery of a plasmolysed cell when it is returned to water or a dilute solution"],
  ["Hypertonic solution", "a solution more concentrated than the cell sap, so water leaves the cell"],
  ["Hypotonic solution", "a solution less concentrated than the cell sap, so water enters the cell"],
  ["Isotonic solution", "a solution whose concentration equals that of the cell sap"],
  ["Haemolysis", "the swelling and bursting of red blood cells placed in pure water"],
  ["Crenation", "the shrinkage of red blood cells placed in a strong salt solution"],
  ["Concentration gradient", "the difference in concentration of a substance between two regions"],
  ["Phagocytosis", "the engulfing of solid particles by a cell using flowing pseudopodia"],
  ["Pinocytosis", "the intake of liquid droplets by an infolding of the cell membrane"],
  ["Wilting", "the drooping of shoots when cells lose water faster than they absorb it"],
  ["Osmotic pressure", "the tendency of a solution to draw water inward through a semipermeable membrane"],
  ["Solute", "the substance that dissolves in a solvent to form a solution"],
  ["Solvent", "the liquid in which a solute dissolves"],
  ["Solution", "the uniform mixture formed when a solute dissolves in a solvent"],
  ["Imbibition", "the absorption of water by dry materials such as dead seeds and wood"],
  ["Selective absorption", "the uptake by roots of certain mineral ions in preference to others"],
  ["Water potential", "the measure of the tendency of water to move from one region to another"],
  ["Surface area to volume ratio", "the relationship that decides how fast a cell can exchange materials by diffusion"],
  ["Diffusion gradient", "the steepness of the concentration difference that keeps particles moving one way"],
  ["Permeability", "the degree to which a membrane allows substances to pass through it"],
];
const HQ_ENV = [
  { text: "A plant cell with concentrated cell sap is placed in a strong salt solution. The cell will", correct: "Become plasmolysed", distractors: ["Become turgid", "Remain unchanged", "Burst open"], explanation: "Water leaves the cell by osmosis into the stronger solution, so the cytoplasm pulls away from the wall.", difficulty: "MEDIUM" },
  { text: "Red blood cells placed in distilled water will", correct: "Swell and burst", distractors: ["Shrink and crenate", "Remain unchanged", "Become plasmolysed"], explanation: "Water enters the cells by osmosis until they burst; this is haemolysis.", difficulty: "EASY" },
  { text: "Oxygen passes from the alveoli into the blood mainly by", correct: "Diffusion", distractors: ["Active transport", "Osmosis", "Phagocytosis"], explanation: "Oxygen moves down its concentration gradient through thin walls without using energy.", difficulty: "EASY" },
  { text: "Root hairs take up mineral ions from soil water even against the concentration gradient by", correct: "Active transport", distractors: ["Osmosis", "Diffusion", "Imbibition"], explanation: "Active transport uses energy from respiration to move ions against the gradient.", difficulty: "MEDIUM" },
  { text: "The cell membrane is called partially permeable because it", correct: "Allows some substances through and holds others back", distractors: ["Lets every substance pass freely", "Blocks all movement of substances", "Dissolves all substances touching it"], explanation: "Selective permeability allows water and small molecules across while restricting larger ones.", difficulty: "MEDIUM" },
  { text: "Water enters root hair cells from the soil because the cell sap is", correct: "More concentrated than the soil water", distractors: ["Less concentrated than the soil water", "Equal in strength to the soil water", "Impervious to water"], explanation: "Osmosis moves water from the weaker soil solution into the stronger cell sap.", difficulty: "MEDIUM" },
  { text: "A strip of raw potato is left in distilled water for one hour. The strip becomes", correct: "Firm and slightly longer", distractors: ["Limp and shorter", "Soft and plasmolysed", "Unchanged in every way"], explanation: "Water enters the cells by osmosis, so they become turgid and the strip stiffens and lengthens slightly.", difficulty: "MEDIUM" },
  { text: "A small cell and a large cell of the same shape are compared. The smaller cell exchanges materials faster because it has", correct: "A larger surface area to volume ratio", distractors: ["A smaller surface area to volume ratio", "A thicker cell membrane", "A stronger cell wall"], explanation: "Small cells expose more surface per unit volume, so diffusion meets their needs faster.", difficulty: "HARD" },
  { text: "Red blood cells shrink and develop spiky edges when placed in", correct: "A strong salt solution", distractors: ["Distilled water", "Normal blood plasma", "Cold water only"], explanation: "Water leaves the cells by osmosis into the hypertonic solution, so they crenate.", difficulty: "MEDIUM" },
  { text: "Which statement about active transport is correct?", correct: "It requires energy released by respiration", distractors: ["It moves particles only from high to low concentration", "It occurs without the cell membrane", "It happens only in dead cells"], explanation: "Active transport moves substances against the gradient using energy from cell respiration.", difficulty: "MEDIUM" },
  { text: "A plasmolysed Spirogyra filament is returned to distilled water, and its cells swell back to normal by", correct: "Deplasmolysis", distractors: ["Haemolysis", "Crenation", "Imbibition"], explanation: "Water re-enters the flaccid cells by osmosis, restoring turgidity through deplasmolysis.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 3. Cell Division
// ═══════════════════════════════════════════════════════════════════════
const P_DIV = [
  ["Cell division", "the process by which a parent cell splits to form new daughter cells"],
  ["Mitosis", "the division that produces two daughter cells with the same chromosome number as the parent"],
  ["Meiosis", "the reduction division that produces gametes with half the chromosome number"],
  ["Chromosome", "the thread-like structure of DNA and protein that carries genes"],
  ["Chromatid", "one of the two identical strands joined at the centromere of a copied chromosome"],
  ["Centromere", "the point where the two sister chromatids of a chromosome are held together"],
  ["Spindle", "the network of fibres that moves chromosomes during cell division"],
  ["Interphase", "the growth stage between divisions when the cell copies its DNA"],
  ["Prophase", "the stage when chromosomes condense and the nuclear membrane breaks down"],
  ["Metaphase", "the stage when chromosomes line up along the equator of the spindle"],
  ["Anaphase", "the stage when sister chromatids separate and move to opposite poles"],
  ["Telophase", "the stage when chromosomes reach the poles and new nuclei form"],
  ["Cytokinesis", "the division of the cytoplasm that completes cell division"],
  ["Cell plate", "the partition that grows into the new cell wall between plant daughter cells"],
  ["Haploid", "a cell or nucleus carrying one complete set of chromosomes"],
  ["Diploid", "a cell carrying two complete sets of chromosomes, one from each parent"],
  ["Gamete", "a haploid sex cell such as a sperm or an ovum"],
  ["Zygote", "the diploid cell formed by the fusion of two gametes"],
  ["Crossing over", "the exchange of segments between paired chromosomes during meiosis"],
  ["Homologous chromosomes", "a pair of chromosomes carrying the same genes, one from each parent"],
  ["Cleavage", "the rapid series of mitotic divisions a zygote undergoes after fertilization"],
  ["Gametogenesis", "the formation of gametes by meiotic division"],
  ["Spermatogenesis", "the meiotic production of sperm cells in the testes"],
  ["Oogenesis", "the meiotic production of egg cells in the ovary"],
  ["Cancer", "a disorder in which cells divide uncontrollably and invade nearby tissues"],
];
const HQ_DIV = [
  { text: "Human body cells contain 46 chromosomes. A human sperm cell contains", correct: 23, wrongs: [46, 92, 12], explanation: "Meiosis halves the chromosome number, so gametes carry 23 chromosomes.", difficulty: "MEDIUM" },
  { text: "A skin cell with 46 chromosomes divides by mitosis. Each new skin cell has", correct: "46 chromosomes", distractors: ["23 chromosomes", "92 chromosomes", "24 chromosomes"], explanation: "Mitosis produces daughter cells with exactly the same chromosome number as the parent.", difficulty: "MEDIUM" },
  { text: "During which stage of mitosis do sister chromatids separate and move to opposite poles?", correct: "Anaphase", distractors: ["Prophase", "Metaphase", "Telophase"], explanation: "Anaphase is the stage of chromatid separation toward the poles.", difficulty: "MEDIUM" },
  { text: "Meiosis is essential in sexual reproduction because it", correct: "Halves the chromosome number before fertilization", distractors: ["Doubles the chromosome number of gametes", "Produces cells identical to the parent", "Repairs damaged body tissues"], explanation: "Halving in meiosis ensures fertilization restores the diploid number.", difficulty: "MEDIUM" },
  { text: "Gametes are described as haploid because each contains", correct: "One set of chromosomes", distractors: ["Two sets of chromosomes", "No chromosomes at all", "Four sets of chromosomes"], explanation: "Haploid cells carry a single set of chromosomes (n).", difficulty: "EASY" },
  { text: "A zygote grows into an embryo by repeated", correct: "Mitotic divisions", distractors: ["Meiotic divisions", "Reduction divisions", "Crossing over events"], explanation: "Cleavage of the zygote is by mitosis, keeping the diploid number in every new cell.", difficulty: "MEDIUM" },
  { text: "Chromosomes align along the equator of the spindle during which stage of mitosis?", correct: "Metaphase", distractors: ["Prophase", "Anaphase", "Telophase"], explanation: "Metaphase is the stage in which chromosomes line up at the cell equator before separating.", difficulty: "MEDIUM" },
  { text: "A cell with 12 chromosomes undergoes meiosis. Each daughter cell produced will contain", correct: 6, wrongs: [12, 24, 3], explanation: "Meiosis halves the chromosome number, so each daughter cell receives 6 chromosomes.", difficulty: "MEDIUM" },
  { text: "In flowering plants, meiosis occurs during the formation of", correct: "Pollen grains and egg cells", distractors: ["Root hairs and xylem vessels", "Leaves and flower petals", "Cork cells and cambium"], explanation: "Meiosis produces the haploid gametes of plants inside the anthers and ovules.", difficulty: "HARD" },
  { text: "Which event happens during prophase I of meiosis but not during mitosis?", correct: "Crossing over between homologous chromosomes", distractors: ["Breakdown of the nuclear membrane", "Formation of the spindle", "Movement of chromatids to the poles"], explanation: "Crossing over, the exchange of chromosome segments, is unique to meiosis and creates new gene combinations.", difficulty: "HARD" },
  { text: "The lining of the intestine is constantly renewed by cell division called", correct: "Mitosis", distractors: ["Meiosis", "Fertilization", "Conjugation"], explanation: "Body cells replace themselves by mitosis, which preserves the chromosome number.", difficulty: "EASY" },
];

// ═══════════════════════════════════════════════════════════════════════
// 4. Tissues and Supporting Systems
// ═══════════════════════════════════════════════════════════════════════
const P_TISSUE = [
  ["Skeleton", "the framework of bones and cartilage that supports and protects the body"],
  ["Bone", "the hard skeletal tissue made of living cells embedded in calcium salts"],
  ["Cartilage", "the firm flexible tissue that cushions bones where they meet"],
  ["Ligament", "the tough tissue that binds bones together at a joint"],
  ["Tendon", "the tough cord of tissue that attaches a muscle to a bone"],
  ["Joint", "the place where two or more bones meet"],
  ["Hinge joint", "the joint that allows movement in one plane only, as at the elbow"],
  ["Ball and socket joint", "the joint allowing movement in all planes, found at the shoulder and hip"],
  ["Pivot joint", "the joint that lets the head rotate on the neck"],
  ["Skull", "the bony box that protects the brain and the sense organs"],
  ["Rib cage", "the cage of ribs that shelters the heart and lungs"],
  ["Vertebral column", "the flexible column of vertebrae that carries the skull and shields the spinal cord"],
  ["Axial skeleton", "the skull, vertebral column, ribs and sternum"],
  ["Appendicular skeleton", "the limbs together with the pectoral and pelvic girdles"],
  ["Pectoral girdle", "the shoulder girdle that joins the arm to the axial skeleton"],
  ["Pelvic girdle", "the hip girdle that joins the legs to the axial skeleton"],
  ["Femur", "the long bone of the thigh, the longest bone in the human body"],
  ["Humerus", "the long bone of the upper arm"],
  ["Sternum", "the breastbone to which the front ribs are joined"],
  ["Muscle", "the tissue that contracts to pull on bones and bring about movement"],
  ["Antagonistic muscles", "a pair of muscles such as the biceps and triceps that work in opposition"],
  ["Biceps", "the muscle at the front of the upper arm that bends the forearm"],
  ["Triceps", "the muscle at the back of the upper arm that straightens the forearm"],
  ["Collagen", "the fibrous protein that gives bone and skin their tensile strength"],
  ["Calcium phosphate", "the mineral salt that hardens the matrix of bone"],
  ["Parenchyma", "the thin-walled packing tissue of plants used for storage and photosynthesis"],
  ["Collenchyma", "the living plant tissue with thickened corners that supports young stems"],
  ["Sclerenchyma", "the plant tissue of thick lignified dead cells that gives strong support"],
];
const HQ_TISSUE = [
  { text: "When the biceps contracts while the triceps relaxes, the forearm is", correct: "Bent at the elbow", distractors: ["Straightened at the elbow", "Turned palm upward", "Raised above the head"], explanation: "The biceps is the flexor; its contraction bends the forearm at the elbow.", difficulty: "MEDIUM" },
  { text: "Which pair of structures attaches muscle to bone and bone to bone respectively?", correct: "Tendon, then ligament", distractors: ["Ligament, then tendon", "Cartilage, then tendon", "Tendon, then cartilage"], explanation: "Tendons join muscle to bone; ligaments bind bone to bone at joints.", difficulty: "MEDIUM" },
  { text: "A young tomato seedling wilts on a hot afternoon mainly because its cells", correct: "Lose turgor pressure", distractors: ["Grow lignified walls", "Produce new cuticle", "Stop dividing"], explanation: "Water loss reduces vacuole pressure, so the soft shoots droop.", difficulty: "MEDIUM" },
  { text: "Which tissue gives flexible support to young green stems before wood forms?", correct: "Collenchyma", distractors: ["Sclerenchyma", "Parenchyma", "Phloem"], explanation: "Collenchyma consists of living cells with thickened corners for flexible support.", difficulty: "HARD" },
  { text: "Which function belongs to the vertebral column?", correct: "Protecting the spinal cord", distractors: ["Digesting food", "Storing bile", "Pumping blood"], explanation: "The vertebral column encloses and shields the spinal cord.", difficulty: "EASY" },
  { text: "The type of joint found at the human shoulder is", correct: "Ball and socket", distractors: ["Hinge", "Pivot", "Saddle"], explanation: "The shoulder allows movement in all planes, typical of a ball and socket joint.", difficulty: "EASY" },
  { text: "The pivot joint between the skull and the upper neck allows the head to", correct: "Rotate from side to side", distractors: ["Bend in all directions", "Move only forward and backward", "Swing freely like the shoulder"], explanation: "A pivot joint permits rotation, which is how the head turns on the neck.", difficulty: "MEDIUM" },
  { text: "An earthworm has no bones, yet it keeps a firm body shape by means of", correct: "The pressure of fluid trapped in its body cavity", distractors: ["A row of fine bones", "A hard outer shell", "Lignified supporting cells"], explanation: "The fluid-filled coelom acts as a hydrostatic skeleton against which the muscles work.", difficulty: "MEDIUM" },
  { text: "The longest bone of the human body, the femur, fits into the socket of the", correct: "Pelvic girdle", distractors: ["Pectoral girdle", "Rib cage", "Sternum"], explanation: "The head of the femur articulates with the socket of the pelvic girdle at the hip.", difficulty: "EASY" },
  { text: "Which structure cushions the ends of the bones where they meet at the knee?", correct: "Cartilage", distractors: ["Tendon", "Ligament", "Marrow"], explanation: "Cartilage covers bone ends at joints, reducing friction and absorbing shocks.", difficulty: "EASY" },
  { text: "Sclerenchyma differs from collenchyma because sclerenchyma cells are", correct: "Dead and thickened with lignin", distractors: ["Alive with thin cellulose walls", "Packed with chloroplasts", "Arranged in open air spaces"], explanation: "Sclerenchyma fibres are dead, heavily lignified cells that give rigid support to mature organs.", difficulty: "HARD" },
];

// ═══════════════════════════════════════════════════════════════════════
// 5. Nutrition in Plants
// ═══════════════════════════════════════════════════════════════════════
const P_NPLANT = [
  ["Photosynthesis", "the process by which green plants build food from carbon dioxide and water using light"],
  ["Autotrophic nutrition", "nutrition in which an organism makes its own food from simple inorganic substances"],
  ["Heterotrophic nutrition", "nutrition in which an organism feeds on ready-made organic matter"],
  ["Stoma", "the pore in the leaf epidermis through which gases and water vapour pass"],
  ["Guard cell", "the paired kidney-shaped cells that open and close a stoma"],
  ["Palisade tissue", "the closely packed leaf tissue that contains most of the chloroplasts"],
  ["Spongy mesophyll", "the loose leaf tissue whose air spaces allow gases to circulate"],
  ["Cuticle", "the waxy transparent layer on the leaf surface that reduces water loss"],
  ["Light reaction", "the stage of photosynthesis in which chlorophyll traps light and splits water"],
  ["Dark reaction", "the stage of photosynthesis in which carbon dioxide is built into carbohydrate"],
  ["Photolysis", "the splitting of water molecules by light energy during photosynthesis"],
  ["Limiting factor", "the factor in shortest supply that holds back the rate of a process"],
  ["Glucose", "the simple sugar first manufactured in photosynthesis"],
  ["Starch", "the insoluble polysaccharide in which plants store surplus food"],
  ["Nitrate ion", "the mineral ion plants need in largest amount for making amino acids"],
  ["Magnesium ion", "the mineral ion that forms part of every chlorophyll molecule"],
  ["Iron", "the trace element plants need for the synthesis of chlorophyll"],
  ["Potassium", "the mineral element that controls the opening of stomata in leaves"],
  ["Chlorosis", "the yellowing of leaves caused by failure to form chlorophyll"],
  ["Variegated leaf", "a leaf with green and white patches used to prove chlorophyll is needed for starch"],
  ["Destarching", "keeping a plant in darkness long enough for its leaves to use up stored starch"],
  ["Compensation point", "the light intensity at which photosynthesis exactly equals respiration"],
  ["Insectivorous plant", "a plant that traps and digests insects to obtain extra nitrogen"],
  ["Sundew", "the insectivorous plant whose sticky leaf hairs curl over trapped insects"],
  ["Pitcher plant", "the insectivorous plant whose leaf forms a deep liquid-filled trap"],
  ["Saprophyte", "an organism that feeds on dead decaying organic matter"],
  ["Rhizopus", "the bread mould that grows saprophytically on moist starchy food"],
  ["Parasitic plant", "a flowering plant that draws food and water from another living plant"],
  ["Mistletoe", "the partial parasite that taps water and minerals from the branches of host trees"],
  ["Dodder", "the total parasitic twining plant that has no chlorophyll at all"],
  ["Chemosynthesis", "the building of food using energy released by chemical reactions instead of light"],
];
const HQ_NPLANT = [
  { text: "Which gas does a green leaf take in during bright sunlight?", correct: "Carbon dioxide", distractors: ["Oxygen", "Nitrogen", "Water vapour"], explanation: "Photosynthesis uses carbon dioxide and releases oxygen in daylight.", difficulty: "EASY" },
  { text: "The food product tested for with iodine solution in leaf experiments is", correct: "Starch", distractors: ["Glucose", "Protein", "Oil"], explanation: "Iodine turns blue-black in the presence of starch.", difficulty: "EASY" },
  { text: "In an experiment, a destarched plant is enclosed in a bell jar with soda lime and left in sunlight. A leaf later gives a negative iodine test because", correct: "Soda lime removed the carbon dioxide", distractors: ["The bell jar blocked all light", "The leaf made excess oxygen", "Water could not reach the leaf"], explanation: "Without carbon dioxide the leaf cannot photosynthesise, so no starch forms.", difficulty: "HARD" },
  { text: "A pondweed gives 30 oxygen bubbles per minute under a lamp. When light intensity is doubled and light remains the only limiting factor, the expected count per minute is", correct: 60, wrongs: [45, 90, 30], explanation: "When light is the only limiting factor, the rate of photosynthesis is proportional to light intensity.", difficulty: "MEDIUM" },
  { text: "Yellowing of leaves in a maize field is traced to failure to form chlorophyll. The mineral most likely lacking is", correct: "Magnesium", distractors: ["Calcium", "Sodium", "Chlorine"], explanation: "Magnesium sits at the centre of every chlorophyll molecule.", difficulty: "MEDIUM" },
  { text: "The role of the dark reaction of photosynthesis is to", correct: "Build carbon dioxide into carbohydrate", distractors: ["Split water into hydrogen and oxygen", "Trap light energy in chlorophyll", "Release oxygen to the air"], explanation: "In the dark reaction, carbon dioxide is fixed into sugar using ATP and reduced hydrogen.", difficulty: "MEDIUM" },
  { text: "In an iodine test on a variegated leaf, only the green patches turn blue-black because", correct: "Chlorophyll is present only in the green patches", distractors: ["Starch is stored only in the white patches", "Iodine stains green tissue only", "The white patches receive more light"], explanation: "Without chlorophyll the white patches cannot photosynthesise, so they make no starch.", difficulty: "HARD" },
  { text: "During the starch test on a leaf, the leaf is warmed in alcohol in order to", correct: "Remove the chlorophyll", distractors: ["Kill the enzymes", "Soften the cell wall", "Dissolve the starch"], explanation: "Alcohol decolourises the leaf by dissolving chlorophyll so the iodine result can be clearly seen.", difficulty: "MEDIUM" },
  { text: "A water plant placed close to a bright lamp gives off a stream of bubbles. The bubbles contain mainly", correct: "Oxygen", distractors: ["Carbon dioxide", "Nitrogen", "Water vapour"], explanation: "The plant photosynthesises rapidly in bright light and releases oxygen bubbles.", difficulty: "EASY" },
  { text: "Nitrate ions absorbed by plant roots are used mainly to build", correct: "Amino acids and proteins", distractors: ["Cellulose and starch", "Chlorophyll and wax", "Fats and oils"], explanation: "Nitrogen from nitrates is combined with carbohydrates to make amino acids and proteins.", difficulty: "MEDIUM" },
  { text: "A maize field shows stunted plants with yellow older leaves. The element most likely deficient in the soil is", correct: "Nitrogen", distractors: ["Calcium", "Chlorine", "Sodium"], explanation: "Nitrogen is needed for amino acids; its shortage causes poor growth and yellowing of older leaves.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 6. Nutrition in Animals
// ═══════════════════════════════════════════════════════════════════════
const P_NANIMAL = [
  ["Ingestion", "the taking of food into the body through the mouth"],
  ["Digestion", "the breaking down of complex food into simple soluble forms"],
  ["Absorption", "the passage of digested food from the gut into the blood and lymph"],
  ["Assimilation", "the incorporation of absorbed nutrients into body cells for use"],
  ["Egestion", "the removal of undigested residue from the body as faeces"],
  ["Peristalsis", "the rhythmic wave of muscle contraction that moves food along the gut"],
  ["Enzyme", "the biological catalyst made of protein that speeds up digestion"],
  ["Amylase", "the enzyme that breaks starch down into maltose"],
  ["Maltase", "the enzyme that converts maltose into glucose"],
  ["Pepsin", "the stomach enzyme that digests proteins in an acid medium"],
  ["Trypsin", "the pancreatic enzyme that digests proteins in an alkaline medium"],
  ["Lipase", "the enzyme that breaks fats into fatty acids and glycerol"],
  ["Rennin", "the enzyme in young mammals that curdles milk protein"],
  ["Gastric juice", "the digestive fluid of the stomach containing pepsin and hydrochloric acid"],
  ["Bile", "the green alkaline fluid from the liver that emulsifies fats"],
  ["Emulsification", "the breaking of large fat drops into tiny droplets ready for lipase"],
  ["Saliva", "the mouth fluid that moistens food and contains salivary amylase"],
  ["Oesophagus", "the tube that carries swallowed food to the stomach by peristalsis"],
  ["Stomach", "the muscular sac where food is churned and protein digestion begins"],
  ["Duodenum", "the first part of the small intestine that receives bile and pancreatic juice"],
  ["Small intestine", "the long coiled part of the gut where most digestion and absorption occur"],
  ["Large intestine", "the part of the gut where water is reabsorbed and faeces are formed"],
  ["Rectum", "the final part of the gut that stores faeces before egestion"],
  ["Villus", "the finger-like fold of the intestinal wall that increases the absorbing surface"],
  ["Lacteal", "the lymph vessel inside a villus that absorbs fatty acids and glycerol"],
  ["Hepatic portal vein", "the blood vessel that carries absorbed nutrients from the gut to the liver"],
  ["Liver", "the organ that makes bile, stores glycogen and deaminates excess amino acids"],
  ["Pancreas", "the organ that pours pancreatic juice into the duodenum and makes insulin"],
  ["Balanced diet", "a diet containing all the classes of food in the right proportions"],
  ["Roughage", "the indigestible fibre in food that helps peristalsis and prevents constipation"],
  ["Dentition", "the number, arrangement and types of teeth in the jaws"],
  ["Incisor", "the chisel-shaped front tooth used for cutting food"],
  ["Canine", "the pointed tooth used for tearing flesh"],
  ["Vitamin C", "the water-soluble vitamin whose lack causes bleeding gums and scurvy"],
  ["Vitamin D", "the vitamin formed in the skin with sunlight that prevents rickets"],
];
const HQ_NANIMAL = [
  { text: "Pepsin works efficiently only in", correct: "An acidic medium", distractors: ["An alkaline medium", "A neutral medium", "Boiling water"], explanation: "Hydrochloric acid in gastric juice provides the acid medium that pepsin needs.", difficulty: "MEDIUM" },
  { text: "Bile assists fat digestion mainly by", correct: "Emulsifying fats into tiny droplets", distractors: ["Splitting fats into amino acids", "Converting fats into glucose", "Absorbing fats into the blood"], explanation: "Bile salts break large fat drops into droplets, giving lipase a larger surface to work on.", difficulty: "MEDIUM" },
  { text: "After a fatty meal, most digested fat enters the vessels called", correct: "Lacteals", distractors: ["Capillaries", "Arterioles", "Ureters"], explanation: "Fatty acids and glycerol are absorbed into lacteals inside the villi.", difficulty: "MEDIUM" },
  { text: "A patient whose bile duct is blocked will digest which class of food poorly?", correct: "Fats", distractors: ["Proteins", "Starch", "Mineral salts"], explanation: "Without bile, fats are not emulsified and their digestion is slow.", difficulty: "MEDIUM" },
  { text: "Most absorption of digested food takes place in the", correct: "Small intestine", distractors: ["Stomach", "Large intestine", "Oesophagus"], explanation: "The long small intestine with millions of villi provides a huge absorbing surface.", difficulty: "EASY" },
  { text: "The end products of complete protein digestion are", correct: "Amino acids", distractors: ["Fatty acids", "Glucose", "Glycerol"], explanation: "Proteases break proteins down finally into amino acids for absorption.", difficulty: "MEDIUM" },
  { text: "A food sample boiled with Benedict's solution gives a brick-red precipitate. The sample contains", correct: "Reducing sugar", distractors: ["Starch", "Protein", "Fat"], explanation: "Benedict's solution turns brick-red when heated with reducing sugars.", difficulty: "EASY" },
  { text: "Which teeth does a lion use mainly to tear flesh?", correct: "Canines", distractors: ["Incisors", "Molars", "Premolars"], explanation: "The pointed canines of carnivores grip and tear flesh.", difficulty: "EASY" },
  { text: "A child whose diet lacks vitamin D and calcium may develop", correct: "Rickets", distractors: ["Scurvy", "Kwashiorkor", "Beriberi"], explanation: "Vitamin D and calcium are needed for firm bones; their lack bends growing bones.", difficulty: "MEDIUM" },
  { text: "A student eats a slice of bread and chews it well. The digestion of the bread's starch to maltose begins in the", correct: "Mouth", distractors: ["Stomach", "Duodenum", "Large intestine"], explanation: "Salivary amylase in the mouth starts converting starch to maltose during chewing.", difficulty: "EASY" },
  { text: "Digested food absorbed into the blood capillaries of the villi is carried first to the liver by the", correct: "Hepatic portal vein", distractors: ["Aorta", "Lacteal", "Renal vein"], explanation: "The hepatic portal vein links the gut to the liver, where absorbed food is processed.", difficulty: "MEDIUM" },
  { text: "Which class of food releases the greatest amount of energy per gram when oxidised?", correct: "Fats and oils", distractors: ["Proteins", "Carbohydrates", "Vitamins"], explanation: "Fats yield about twice as much energy per gram as carbohydrates or proteins.", difficulty: "MEDIUM" },
  { text: "A child with a swollen belly, thin arms and pale hair is most likely suffering from", correct: "Kwashiorkor", distractors: ["Rickets", "Scurvy", "Goitre"], explanation: "Kwashiorkor results from severe protein deficiency, causing oedema and tissue wasting.", difficulty: "MEDIUM" },
  { text: "Constipation may be prevented by including in the diet plenty of", correct: "Roughage", distractors: ["Protein", "Vitamin C", "Fats"], explanation: "Indigestible fibre (roughage) adds bulk to the gut contents and helps peristalsis.", difficulty: "EASY" },
];


// ═══════════════════════════════════════════════════════════════════════
// 7. Transport Systems
// ═══════════════════════════════════════════════════════════════════════
const P_TRANS = [
  ["Circulatory system", "the system of heart, blood and vessels that carries materials round the body"],
  ["Artery", "the thick muscular vessel that carries blood away from the heart"],
  ["Vein", "the thin-walled vessel with valves that returns blood to the heart"],
  ["Capillary", "the tiny thin-walled vessel where exchange of materials with tissues occurs"],
  ["Aorta", "the largest artery, carrying oxygenated blood from the left ventricle to the body"],
  ["Vena cava", "the large vein that returns deoxygenated blood to the right atrium"],
  ["Pulmonary artery", "the vessel that carries deoxygenated blood from the heart to the lungs"],
  ["Pulmonary vein", "the vessel that carries oxygenated blood from the lungs to the heart"],
  ["Atrium", "the upper chamber of the heart that receives blood from the veins"],
  ["Ventricle", "the thick-walled lower chamber of the heart that pumps blood out"],
  ["Tricuspid valve", "the valve between the right atrium and the right ventricle"],
  ["Bicuspid valve", "the valve between the left atrium and the left ventricle"],
  ["Semi-lunar valve", "the valve at the base of the aorta that stops blood flowing back into the ventricle"],
  ["Pacemaker", "the special tissue in the right atrium that sets the rate of the heartbeat"],
  ["Pulse", "the rhythmic throbbing of an artery caused by each surge of blood"],
  ["Blood pressure", "the force that blood exerts against the walls of the arteries"],
  ["Plasma", "the yellowish fluid part of blood that carries dissolved nutrients, salts and hormones"],
  ["Red blood cell", "the small biconcave disc without a nucleus that transports oxygen"],
  ["Haemoglobin", "the red pigment in red blood cells that combines with oxygen"],
  ["White blood cell", "the larger nucleated blood cell that defends the body against infection"],
  ["Platelet", "the tiny cell fragment in blood that helps clotting to begin"],
  ["Xylem", "the plant tissue that carries water and dissolved minerals up the stem"],
  ["Phloem", "the plant tissue that carries manufactured food to other parts of the plant"],
  ["Transpiration", "the loss of water as vapour from the leaves and other aerial parts of a plant"],
  ["Transpiration pull", "the suction force created as water evaporates from the leaf, drawing water up the stem"],
  ["Translocation", "the movement of dissolved manufactured food through the phloem"],
  ["Root pressure", "the force that pushes water up from the roots into the stem"],
  ["Potometer", "the apparatus used to compare the rate of water uptake by a shoot"],
];
const HQ_TRANS = [
  { text: "Blood is pumped from the left ventricle directly into the", correct: "Aorta", distractors: ["Pulmonary artery", "Vena cava", "Pulmonary vein"], explanation: "The aorta carries oxygenated blood from the left ventricle to all parts of the body.", difficulty: "EASY" },
  { text: "Which blood vessels are equipped with valves that keep blood flowing in one direction?", correct: "Veins", distractors: ["Arteries", "Capillaries", "Coronary vessels"], explanation: "Valves in veins prevent the backflow of low-pressure blood returning to the heart.", difficulty: "EASY" },
  { text: "The exchange of oxygen, nutrients and wastes between blood and tissues happens in the", correct: "Capillaries", distractors: ["Arteries", "Ventricles", "Vena cava"], explanation: "Capillary walls are one cell thick, making them ideal for exchange of materials.", difficulty: "EASY" },
  { text: "Which part of the blood transports dissolved nutrients, salts and hormones?", correct: "Plasma", distractors: ["Red blood cells", "Platelets", "Phagocytes"], explanation: "Plasma is the liquid medium that carries dissolved foods, wastes, salts and hormones.", difficulty: "EASY" },
  { text: "A patient bleeds for a long time from small cuts. Which blood component is most likely deficient?", correct: "Platelets", distractors: ["Red blood cells", "Plasma proteins", "Phagocytes"], explanation: "Platelets gather at wounds and start the clotting process; their shortage causes prolonged bleeding.", difficulty: "MEDIUM" },
  { text: "The biconcave shape of a red blood cell is an adaptation that", correct: "Increases the surface available for oxygen absorption", distractors: ["Helps the cell engulf bacteria", "Allows the cell to squeeze through valves", "Stores extra oxygen as gas"], explanation: "The depressed disc shape gives a large surface area to volume for rapid oxygen uptake.", difficulty: "MEDIUM" },
  { text: "A complete ring of bark is removed from around a tree trunk. Weeks later, the stem swells just above the cut because", correct: "Manufactured food moving down the phloem accumulates there", distractors: ["Water from the roots collects above the cut", "New xylem vessels form a bulge", "Air trapped in the wood expands"], explanation: "Girdling severs the phloem in the bark, so food from the leaves piles up above the ring.", difficulty: "HARD" },
  { text: "In a potometer experiment, a shoot absorbs 12 cm³ of water in 10 minutes. The rate of water uptake is", correct: 1.2, wrongs: [12, 120, 0.12], explanation: "Rate = volume ÷ time = 12 cm³ ÷ 10 minutes = 1.2 cm³ per minute; uptake closely matches transpiration.", difficulty: "HARD" },
  { text: "During vigorous exercise, the heartbeat speeds up mainly to", correct: "Deliver more oxygen and glucose to the working muscles", distractors: ["Cool the surface of the skin", "Speed up the digestion of food", "Filter wastes in the kidney faster"], explanation: "Active muscles need rapid supplies of oxygen and glucose, which faster circulation provides.", difficulty: "MEDIUM" },
  { text: "Which chamber of the mammalian heart has the thickest muscular wall?", correct: "Left ventricle", distractors: ["Right ventricle", "Left atrium", "Right atrium"], explanation: "The left ventricle pumps blood around the whole body at high pressure, so its wall is thickest.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 8. Respiratory System
// ═══════════════════════════════════════════════════════════════════════
const P_RESP = [
  ["Respiration", "the chemical breakdown of food in cells to release energy"],
  ["Aerobic respiration", "the release of energy from glucose using oxygen, producing carbon dioxide and water"],
  ["Anaerobic respiration", "the release of energy from glucose without using oxygen"],
  ["Breathing", "the muscular movements that take air into and out of the lungs"],
  ["Gaseous exchange", "the movement of oxygen into the blood and carbon dioxide out of it"],
  ["Nasal cavity", "the passage where inhaled air is warmed, moistened and filtered"],
  ["Trachea", "the windpipe supported by rings of cartilage"],
  ["Bronchus", "the branch of the trachea leading into one lung"],
  ["Bronchiole", "the fine branch of a bronchus that ends in the air sacs"],
  ["Alveolus", "the thin moist air sac surrounded by capillaries where gaseous exchange occurs"],
  ["Diaphragm", "the dome-shaped sheet of muscle below the lungs used in breathing"],
  ["Intercostal muscle", "the muscle between the ribs that moves them during breathing"],
  ["Pleural membrane", "the double membrane enclosing each lung that reduces friction"],
  ["Inhalation", "the breathing movement that draws air into the lungs"],
  ["Exhalation", "the breathing movement that pushes air out of the lungs"],
  ["Epiglottis", "the flap that seals the trachea during swallowing"],
  ["Larynx", "the voice box at the top of the trachea"],
  ["Gills", "the respiratory organs of fish over which water flows during gas exchange"],
  ["Operculum", "the bony flap covering and protecting the gills of a fish"],
  ["Lenticel", "the pore in a woody stem through which gases pass"],
  ["ATP", "the energy-carrying molecule released by respiration for cell work"],
  ["Oxygen debt", "the extra oxygen required after exercise to clear lactic acid"],
  ["Lactic acid", "the product of anaerobic respiration in tired muscles"],
  ["Fermentation", "the anaerobic breakdown of sugar by yeast into alcohol and carbon dioxide"],
];
const HQ_RESP = [
  { text: "The word equation for aerobic respiration is", correct: "Glucose + oxygen → carbon dioxide + water", distractors: ["Glucose → lactic acid", "Glucose → alcohol + carbon dioxide", "Carbon dioxide + water → glucose + oxygen"], explanation: "Aerobic respiration oxidises glucose completely with oxygen, giving carbon dioxide, water and energy.", difficulty: "MEDIUM" },
  { text: "During inhalation, the diaphragm", correct: "Contracts and flattens", distractors: ["Relaxes and domes upward", "Stays completely still", "Pulls the ribs downward"], explanation: "Contraction flattens the diaphragm, enlarging the chest cavity so air rushes in.", difficulty: "MEDIUM" },
  { text: "A student blows through a straw into lime water, which turns milky. The gas breathed out that caused this is", correct: "Carbon dioxide", distractors: ["Oxygen", "Nitrogen", "Argon"], explanation: "Exhaled air carries carbon dioxide, which turns lime water milky.", difficulty: "EASY" },
  { text: "Yeast in a sugar solution inside a stoppered flask produces many bubbles. The process and the gas are", correct: "Fermentation and carbon dioxide", distractors: ["Photosynthesis and oxygen", "Aerobic respiration and oxygen", "Osmosis and hydrogen"], explanation: "Yeast respires anaerobically, fermenting sugar into alcohol and carbon dioxide gas.", difficulty: "MEDIUM" },
  { text: "After a 400-metre race, an athlete continues to breathe deeply for several minutes. The extra oxygen is used to", correct: "Break down the lactic acid collected in the muscles", distractors: ["Digest the glycogen stored in the liver", "Replace the air left in the lungs", "Repair damaged red blood cells"], explanation: "During the race, muscles respired anaerobically; the oxygen debt repays that by oxidising lactic acid.", difficulty: "MEDIUM" },
  { text: "Alveoli are numerous, moist, thin-walled and surrounded by capillaries. These features make gaseous exchange efficient by", correct: "Providing a large, thin surface with a rich blood supply", distractors: ["Keeping the lungs heavy and firm", "Filtering dust out of the incoming air", "Storing reserve air between breaths"], explanation: "Many thin moist sacs give a huge diffusion surface with short distances and fast blood flow.", difficulty: "MEDIUM" },
  { text: "As water flows over the gill filaments of a fish, oxygen", correct: "Diffuses from the water into the blood", distractors: ["Is pumped into the blood by the heart", "Combines with the water to form air", "Moves from the blood into the water"], explanation: "Blood in the gill capillaries is poorer in oxygen than the water, so oxygen diffuses inward.", difficulty: "MEDIUM" },
  { text: "Which structure stops swallowed food from entering the trachea?", correct: "Epiglottis", distractors: ["Diaphragm", "Bronchus", "Pleural membrane"], explanation: "The epiglottis folds down over the windpipe opening during swallowing.", difficulty: "EASY" },
  { text: "Lactic acid is produced in human muscles during", correct: "Anaerobic respiration", distractors: ["Photosynthesis", "Aerobic respiration", "Transpiration"], explanation: "When oxygen is short, muscles break glucose down anaerobically to lactic acid.", difficulty: "EASY" },
  { text: "A person who climbs several flights of stairs breathes faster mainly because the blood carries extra", correct: "Carbon dioxide that must be removed", distractors: ["Oxygen that must be stored", "Nitrogen absorbed from the air", "Glucose released from digestion"], explanation: "Rising carbon dioxide in the blood stimulates the breathing centre to increase the breathing rate.", difficulty: "HARD" },
];
// ═══════════════════════════════════════════════════════════════════════
// 9. Excretory Systems
// ═══════════════════════════════════════════════════════════════════════
const P_EXCR = [
  ["Excretion", "the removal of metabolic waste products produced in the body"],
  ["Kidney", "the paired organ that filters the blood and forms urine"],
  ["Ureter", "the tube that carries urine from a kidney to the bladder"],
  ["Urinary bladder", "the muscular sac that stores urine before it is passed out"],
  ["Urethra", "the tube through which urine leaves the body"],
  ["Nephron", "the tiny filtering unit of the kidney that makes urine"],
  ["Glomerulus", "the knot of capillaries where blood is filtered under high pressure"],
  ["Bowman's capsule", "the cup-shaped part of the nephron that collects the filtrate"],
  ["Ultrafiltration", "the forcing of small blood molecules through the glomerulus by pressure"],
  ["Selective reabsorption", "the return of useful substances from the nephron into the blood"],
  ["Urea", "the main nitrogenous waste of humans, formed in the liver"],
  ["Deamination", "the removal of the amino group from excess amino acids in the liver"],
  ["Urine", "the fluid of water, salts and urea excreted by the kidneys"],
  ["Sweat gland", "the coiled gland in the skin that releases sweat through a pore"],
  ["Sweat", "the watery salty fluid excreted by the skin to cool the body"],
  ["Lungs", "the organs that excrete carbon dioxide and some water vapour"],
  ["Homeostasis", "the maintenance of a steady internal environment in the body"],
  ["Osmoregulation", "the control of the water and salt balance of the body"],
  ["Antidiuretic hormone", "the hormone that increases water reabsorption by the kidney"],
  ["Dialysis", "the use of a machine to remove wastes from the blood in kidney failure"],
  ["Latex", "the milky exudate of plants such as rubber trees that contains wastes"],
  ["Guttation", "the loss of liquid water droplets from leaf margins through hydathodes"],
];
const HQ_EXCR = [
  { text: "Blood is filtered under pressure in the kidney at the", correct: "Glomerulus", distractors: ["Ureter", "Bladder", "Urethra"], explanation: "High blood pressure in the glomerulus forces water and small molecules out of the blood.", difficulty: "EASY" },
  { text: "Glucose present in the kidney filtrate is returned to the blood by", correct: "Selective reabsorption in the tubule", distractors: ["Ultrafiltration in the capsule", "Deamination in the liver", "Evaporation in the bladder"], explanation: "The kidney tubules reabsorb all the glucose back into the bloodstream by active uptake.", difficulty: "MEDIUM" },
  { text: "A patient whose kidneys have failed can have urea removed from the blood by a machine in a process called", correct: "Dialysis", distractors: ["Transfusion", "Grafting", "Vaccination"], explanation: "A dialysis machine filters the blood, doing the work that damaged kidneys cannot do.", difficulty: "EASY" },
  { text: "The main nitrogenous waste in human urine, formed when the liver removes amino groups from excess amino acids, is", correct: "Urea", distractors: ["Glycogen", "Bile", "Carbon dioxide"], explanation: "Deamination of amino acids in the liver produces urea, which the kidneys excrete.", difficulty: "MEDIUM" },
  { text: "Which organ removes carbon dioxide from the blood as an excretory product?", correct: "Lungs", distractors: ["Kidneys", "Skin", "Liver"], explanation: "The lungs excrete carbon dioxide produced by respiration with every breath out.", difficulty: "EASY" },
  { text: "On a hot afternoon, a runner sweats. Besides cooling the body, sweating excretes", correct: "Water, salts and a trace of urea", distractors: ["Protein and glucose", "Bile and glycogen", "Oxygen and starch"], explanation: "Sweat is mostly water with dissolved salts and small amounts of urea from the skin glands.", difficulty: "MEDIUM" },
  { text: "Drops of liquid water appear at the margins of tomato leaves on a cool moist night. The process is", correct: "Guttation", distractors: ["Transpiration", "Bleeding", "Condensation"], explanation: "Root pressure forces liquid water out through hydathodes at leaf margins in guttation.", difficulty: "MEDIUM" },
  { text: "Antidiuretic hormone makes the kidney reabsorb more water. After a day of hard work with little drinking water, the urine passed will be", correct: "Small in volume and concentrated", distractors: ["Large in volume and dilute", "Large in volume and concentrated", "Small in volume and dilute"], explanation: "More ADH is released when the body is short of water, so less, stronger urine is produced.", difficulty: "HARD" },
  { text: "The milky fluid that oozes from a cut rubber tree stem and contains plant waste products is", correct: "Latex", distractors: ["Nectar", "Cell sap", "Resin"], explanation: "Latex is a plant exudate in which some metabolic wastes are stored or removed.", difficulty: "MEDIUM" },
  { text: "Excretion is essential to life because it", correct: "Prevents waste products from accumulating to poisonous levels", distractors: ["Increases the digestion of food", "Supplies oxygen to the tissues", "Stores vitamins in the body"], explanation: "Metabolic wastes such as urea become toxic if allowed to build up, so they must be removed.", difficulty: "EASY" },
];

// ═══════════════════════════════════════════════════════════════════════
// 10. Nervous Coordination and Hormones
// ═══════════════════════════════════════════════════════════════════════
const P_NERV = [
  ["Neurone", "the nerve cell that transmits impulses around the body"],
  ["Dendrite", "the fine branch of a neurone that receives impulses from other cells"],
  ["Axon", "the long fibre of a neurone that carries impulses away from the cell body"],
  ["Myelin sheath", "the fatty insulation around an axon that speeds up the impulse"],
  ["Synapse", "the junction between two neurones across which impulses pass chemically"],
  ["Receptor", "the cell or organ that detects a stimulus and turns it into an impulse"],
  ["Effector", "the muscle or gland that responds to a nerve impulse"],
  ["Central nervous system", "the brain and spinal cord, which coordinate all nervous activity"],
  ["Sensory neurone", "the neurone that carries impulses from receptors to the central nervous system"],
  ["Motor neurone", "the neurone that carries impulses from the central nervous system to effectors"],
  ["Relay neurone", "the neurone inside the central nervous system that links sensory and motor neurones"],
  ["Reflex action", "the rapid automatic response of the body to a stimulus"],
  ["Reflex arc", "the nerve pathway followed during a reflex action"],
  ["Cerebrum", "the largest part of the brain concerned with intelligence, memory and voluntary actions"],
  ["Cerebellum", "the part of the brain that coordinates muscular activity and balance"],
  ["Medulla oblongata", "the part of the brain that controls heartbeat, breathing and other involuntary actions"],
  ["Spinal cord", "the bundle of nerves inside the vertebral column that relays impulses and controls reflexes"],
  ["Cornea", "the transparent curved front of the eye that bends light entering it"],
  ["Iris", "the pigmented ring of muscle that changes the size of the pupil"],
  ["Pupil", "the opening in the centre of the iris through which light enters the eye"],
  ["Lens", "the transparent elastic structure that focuses light on the retina"],
  ["Retina", "the light-sensitive layer of the eye that contains rods and cones"],
  ["Optic nerve", "the nerve that carries impulses from the retina to the brain"],
  ["Accommodation", "the adjustment of the lens to focus near or distant objects"],
  ["Eardrum", "the membrane that vibrates when sound waves reach the middle ear"],
  ["Eustachian tube", "the tube that connects the middle ear to the throat and balances air pressure"],
  ["Cochlea", "the coiled part of the inner ear that changes vibrations into nerve impulses"],
  ["Semicircular canal", "the inner ear part that detects changes in the position of the head"],
  ["Hormone", "the chemical messenger made by an endocrine gland and carried in the blood"],
  ["Endocrine gland", "the ductless gland that releases its hormone directly into the blood"],
  ["Insulin", "the hormone that lowers blood glucose by promoting its storage as glycogen"],
  ["Glucagon", "the hormone that raises blood glucose by converting stored glycogen back to glucose"],
  ["Adrenaline", "the hormone that prepares the body to respond to danger or emergencies"],
  ["Thyroxine", "the hormone from the thyroid gland that controls the body's metabolic rate"],
  ["Pituitary gland", "the master gland at the base of the brain that regulates other endocrine glands"],
  ["Diabetes mellitus", "the condition in which the blood contains excess glucose because of insulin lack"],
];
const HQ_NERV = [
  { text: "Which neurone carries impulses from a receptor in the skin toward the spinal cord?", correct: "Sensory neurone", distractors: ["Motor neurone", "Relay neurone", "Effector"], explanation: "Sensory neurones transmit impulses from receptors to the central nervous system.", difficulty: "EASY" },
  { text: "Impulses pass from one neurone to the next across a tiny gap called the", correct: "Synapse", distractors: ["Axon", "Dendrite", "Node"], explanation: "At the synapse, transmitter chemicals carry the impulse across the junction.", difficulty: "MEDIUM" },
  { text: "The pathway of a withdrawal reflex when a hand touches a hot pot is", correct: "Receptor → sensory neurone → spinal cord → motor neurone → muscle", distractors: ["Receptor → motor neurone → brain → sensory neurone → gland", "Muscle → sensory neurone → brain → receptor", "Eye → sensory neurone → cerebellum → muscle"], explanation: "The reflex arc runs from receptor through sensory and relay neurones in the cord to the motor neurone and muscle.", difficulty: "HARD" },
  { text: "Which part of the brain coordinates muscular activity and maintains balance?", correct: "Cerebellum", distractors: ["Cerebrum", "Medulla oblongata", "Corpus callosum"], explanation: "The cerebellum fine-tunes muscle contraction and posture to keep the body balanced.", difficulty: "EASY" },
  { text: "Heartbeat, breathing rate and blood pressure are controlled involuntarily by the", correct: "Medulla oblongata", distractors: ["Cerebrum", "Cerebellum", "Retina"], explanation: "The medulla oblongata governs essential involuntary actions such as breathing and heartbeat.", difficulty: "EASY" },
  { text: "When a person walks from a dim room into bright sunlight, the pupil becomes smaller because", correct: "Iris muscles contract and shrink the opening", distractors: ["The lens thickens to block light", "The retina folds in on itself", "The cornea turns cloudy"], explanation: "Contraction of circular iris muscles constricts the pupil and protects the retina from excess light.", difficulty: "MEDIUM" },
  { text: "Focusing on a nearby object requires the lens to become", correct: "Thicker and more convex", distractors: ["Thinner and flatter", "Longer and narrower", "Cloudier and harder"], explanation: "Accommodation thickens the lens for near objects so light is bent more sharply onto the retina.", difficulty: "MEDIUM" },
  { text: "The part of the ear that changes sound vibrations into nerve impulses is the", correct: "Cochlea", distractors: ["Eardrum", "Eustachian tube", "Pinna"], explanation: "Vibrations reach the cochlea, where receptor cells convert them into nerve impulses.", difficulty: "MEDIUM" },
  { text: "Insulin lowers blood glucose while glucagon raises it. The two hormones keep the glucose level steady through", correct: "Negative feedback control", distractors: ["Positive feedback amplification", "Simple diffusion", "Nerve reflexes"], explanation: "Each hormone corrects a deviation from the normal level, a classic negative feedback system.", difficulty: "HARD" },
  { text: "A patient whose pancreas secretes too little insulin is most likely to develop", correct: "Diabetes mellitus", distractors: ["Goitre", "Kwashiorkor", "Anaemia"], explanation: "Without enough insulin, blood glucose rises and spills into the urine, causing diabetes mellitus.", difficulty: "EASY" },
];
// ═══════════════════════════════════════════════════════════════════════
// 11. Reproduction
// ═══════════════════════════════════════════════════════════════════════
const P_REPRO = [
  ["Reproduction", "the production of new individuals by parent organisms"],
  ["Asexual reproduction", "reproduction involving only one parent and no gametes"],
  ["Sexual reproduction", "reproduction involving the fusion of male and female gametes"],
  ["Binary fission", "the division of a unicellular organism into two similar daughter cells"],
  ["Budding", "the asexual process in which an outgrowth of the parent develops into a new individual"],
  ["Vegetative propagation", "the asexual reproduction of plants using stems, roots or leaves"],
  ["Runner", "the horizontal stem that grows above the ground and roots at the nodes"],
  ["Tuber", "the swollen underground stem that stores food and bears buds, as in potato"],
  ["Bulb", "the short underground stem covered with fleshy scale leaves, as in onion"],
  ["Corm", "the swollen underground stem base covered with dry scale leaves, as in cocoyam"],
  ["Grafting", "the joining of a scion onto a stock so that they grow together as one plant"],
  ["Layering", "the bending of a growing stem into the soil so that it roots before separation"],
  ["Pollination", "the transfer of pollen grains from the anther to the stigma"],
  ["Self-pollination", "the transfer of pollen to the stigma of the same flower or another flower on the same plant"],
  ["Cross-pollination", "the transfer of pollen to the stigma of a flower on another plant of the same species"],
  ["Anther", "the pollen-producing part of the stamen"],
  ["Stigma", "the sticky tip of the carpel that receives pollen grains"],
  ["Carpel", "the female part of the flower made up of stigma, style and ovary"],
  ["Ovary", "the swollen base of the carpel that contains the ovules and later becomes the fruit"],
  ["Ovule", "the structure inside the ovary that develops into a seed after fertilization"],
  ["Testa", "the tough outer coat of a seed"],
  ["Cotyledon", "the seed leaf that stores food for the developing embryo"],
  ["Endosperm", "the stored food surrounding the embryo in seeds such as maize"],
  ["Radicle", "the part of the seed embryo that grows into the root"],
  ["Plumule", "the part of the seed embryo that grows into the shoot"],
  ["Fertilization", "the fusion of the male and female gamete nuclei"],
  ["Testis", "the male organ that produces sperm and male sex hormones"],
  ["Scrotum", "the pouch of skin that holds the testes outside the body"],
  ["Semen", "the fluid containing sperm and glandular secretions released during mating"],
  ["Fallopian tube", "the tube that carries the ovum to the uterus and is the usual site of fertilization"],
  ["Uterus", "the muscular organ in which the fetus develops during pregnancy"],
  ["Placenta", "the organ through which the fetus obtains food and oxygen and removes wastes"],
  ["Umbilical cord", "the cord that connects the fetus to the placenta"],
  ["Amnion", "the membrane that surrounds the fetus and holds a protective fluid"],
  ["Menstruation", "the monthly discharge of the uterine lining when fertilization does not occur"],
  ["Ovulation", "the release of a mature egg from the ovary"],
  ["Gestation", "the period between fertilization and birth"],
];
const HQ_REPRO = [
  { text: "Yeast reproduces asexually by forming an outgrowth that pinches off to become a new cell. This process is", correct: "Budding", distractors: ["Binary fission", "Conjugation", "Layering"], explanation: "In budding, a new yeast cell grows out of the parent and separates when mature.", difficulty: "MEDIUM" },
  { text: "Pollen from a flower lands on the stigma of a different plant of the same species. This transfer is called", correct: "Cross-pollination", distractors: ["Self-pollination", "Fertilization", "Translocation"], explanation: "Cross-pollination carries pollen between separate plants of the same species.", difficulty: "EASY" },
  { text: "Insects visit flowers regularly mainly because flowers provide", correct: "Nectar, scent and bright colours", distractors: ["Green sepals and thorns", "Deep woody stems", "Sticky latex"], explanation: "Nectar, fragrance and colour attract insects, which then carry pollen between flowers.", difficulty: "EASY" },
  { text: "After fertilization in a flowering plant, the ovule develops into the", correct: "Seed", distractors: ["Fruit", "Calyx", "Stamen"], explanation: "The fertilized ovule matures into the seed while the ovary enlarges into the fruit.", difficulty: "MEDIUM" },
  { text: "The part of a seed embryo that grows into the first shoot is the", correct: "Plumule", distractors: ["Radicle", "Testa", "Micropyle"], explanation: "The plumule is the embryonic shoot, while the radicle forms the root.", difficulty: "MEDIUM" },
  { text: "In humans, fertilization of the ovum by a sperm normally takes place in the", correct: "Fallopian tube", distractors: ["Uterus", "Ovary", "Vagina"], explanation: "Sperm meet the ovum in the fallopian tube, the usual site of fertilization.", difficulty: "MEDIUM" },
  { text: "The organ through which the developing fetus receives food and oxygen from the mother is the", correct: "Placenta", distractors: ["Amnion", "Cervix", "Scrotum"], explanation: "The placenta allows exchange of nutrients, oxygen and wastes between mother and fetus.", difficulty: "MEDIUM" },
  { text: "A farmer joins the shoot of a sweet orange variety onto the rootstock of a hardy local orange. This vegetative method is", correct: "Grafting", distractors: ["Layering", "Cutting", "Binary fission"], explanation: "Grafting unites a scion with a stock so the two grow as a single plant.", difficulty: "MEDIUM" },
  { text: "Menstruation in a woman indicates that", correct: "Fertilization did not occur in that cycle", distractors: ["A baby is about to be born", "The placenta has just formed", "Ovulation will never occur again"], explanation: "When fertilization fails, the thickened uterine lining breaks down and is discharged monthly.", difficulty: "MEDIUM" },
  { text: "New cassava plants are raised by planting mature stem pieces in moist soil. This method of propagation is", correct: "Use of cuttings", distractors: ["Grafting", "Layering", "Budding"], explanation: "A detached stem cutting develops adventitious roots and grows into a complete plant.", difficulty: "MEDIUM" },
  { text: "A potato plant produces new plants from swollen underground stems bearing buds. These organs are", correct: "Tubers", distractors: ["Bulbs", "Runners", "Corms"], explanation: "Potato tubers are swollen underground stems whose buds sprout into new shoots.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 12. Genetics and Heredity
// ═══════════════════════════════════════════════════════════════════════
const P_GEN = [
  ["Genetics", "the study of heredity and variation in living things"],
  ["Heredity", "the transmission of characters from parents to offspring"],
  ["Variation", "the differences among members of the same species"],
  ["Continuous variation", "variation showing a full range of intermediate forms, as in height"],
  ["Discontinuous variation", "variation falling into distinct classes with no intermediates, as in blood group"],
  ["Gene", "the unit of inheritance made of DNA that controls a single character"],
  ["Allele", "one of the alternative forms of a gene occupying the same position on a chromosome"],
  ["Dominant allele", "the allele whose effect is shown whether it is paired with itself or not"],
  ["Recessive allele", "the allele whose effect is hidden unless it is the only one present"],
  ["Genotype", "the genetic composition of an organism for a character"],
  ["Phenotype", "the outward appearance of an organism as determined by its genes"],
  ["Homozygous", "having the same two alleles for a character"],
  ["Heterozygous", "having two different alleles for a character"],
  ["Monohybrid cross", "a cross between parents differing in one pair of contrasting characters"],
  ["Punnett square", "the grid used to work out the possible genotypes of a cross"],
  ["Gregor Mendel", "the Austrian monk who established the laws of inheritance using garden peas"],
  ["Law of segregation", "Mendel's law stating that the two alleles of a character separate during gamete formation"],
  ["Law of independent assortment", "Mendel's law stating that different pairs of characters are inherited independently"],
  ["Sex chromosome", "the chromosome pair that determines the sex of an individual"],
  ["Autosome", "any chromosome other than the sex chromosomes"],
  ["DNA", "the molecule in chromosomes that carries genetic information"],
  ["Nucleotide", "the building block of DNA, made of a sugar, a phosphate and a nitrogenous base"],
  ["Mutation", "the sudden permanent change in the genetic material of an organism"],
  ["Sickle cell anaemia", "the inherited disorder in which abnormal haemoglobin makes red cells sickle-shaped"],
  ["Haemophilia", "the sex-linked condition in which blood clots very slowly or not at all"],
  ["Colour blindness", "the sex-linked inability to distinguish certain colours, usually red and green"],
];
const HQ_GEN = [
  { text: "In a cross between two heterozygous tall pea plants (Tt × Tt), the expected phenotypic ratio of tall to short offspring is", correct: "3 : 1", distractors: ["1 : 1", "9 : 3 : 3 : 1", "1 : 3"], explanation: "Tt × Tt gives three tall (TT or Tt) to one short (tt) offspring on average.", difficulty: "MEDIUM" },
  { text: "An organism that shows the dominant character but can pass on the recessive allele has a genotype described as", correct: "Heterozygous", distractors: ["Homozygous dominant", "Homozygous recessive", "Haploid"], explanation: "A heterozygote carries one dominant and one recessive allele for the character.", difficulty: "MEDIUM" },
  { text: "Two parents with sickle cell trait (AS) have a child. The probability, as a percentage, that the child will have sickle cell anaemia (SS) is", correct: 25, wrongs: [50, 75, 0], explanation: "AS × AS gives 1 AA : 2 AS : 1 SS, so 1 in 4 (25 per cent) of the children have the disease.", difficulty: "HARD" },
  { text: "A father of blood group AB has children with a mother of blood group O. The blood groups possible in their children are", correct: "Blood group A or blood group B only", distractors: ["Only blood group AB", "Only blood group O", "Blood group AB or blood group O only"], explanation: "The AB father contributes IA or IB and the O mother contributes i, giving IAi (group A) or IBi (group B) children.", difficulty: "HARD" },
  { text: "Haemophilia and red-green colour blindness are inherited conditions described as", correct: "Sex-linked characters", distractors: ["Autosomal dominant characters", "Continuous variations", "Acquired characters"], explanation: "Both conditions are caused by recessive alleles carried on the X chromosome.", difficulty: "MEDIUM" },
  { text: "The sex of a human baby is determined by", correct: "The sex chromosome carried by the fertilizing sperm", distractors: ["The diet of the mother during pregnancy", "The length of the gestation period", "The number of eggs released"], explanation: "Sperm carry either X or Y while the mother's eggs always carry X, so the sperm decides the sex.", difficulty: "MEDIUM" },
  { text: "A heterozygous black guinea pig (Bb) is crossed with a white one (bb). The expected ratio of black to white offspring is", correct: "1 black : 1 white", distractors: ["3 black : 1 white", "All black", "1 black : 3 white"], explanation: "Bb × bb produces half Bb (black) and half bb (white) offspring.", difficulty: "MEDIUM" },
  { text: "The laws of inheritance were first worked out by Gregor Mendel using", correct: "Garden pea plants", distractors: ["Fruit flies", "Maize plants", "Guinea pigs"], explanation: "Mendel bred garden peas and counted their contrasting characters over many generations.", difficulty: "EASY" },
  { text: "Continuous variation differs from discontinuous variation because continuous variation", correct: "Shows a complete range with intermediates between extremes", distractors: ["Falls into a few distinct classes only", "Is never influenced by the environment", "Is controlled by a single gene"], explanation: "In continuous variation, such as height, individuals grade smoothly from one extreme to the other.", difficulty: "MEDIUM" },
  { text: "In the DNA double helix, adenine on one strand always pairs with", correct: "Thymine", distractors: ["Guanine", "Cytosine", "Uracil"], explanation: "Base pairing in DNA is specific: adenine with thymine and guanine with cytosine.", difficulty: "MEDIUM" },
];
// ═══════════════════════════════════════════════════════════════════════
// 13. Evolution and Adaptation
// ═══════════════════════════════════════════════════════════════════════
const P_EVO = [
  ["Evolution", "the gradual development of new types of organisms from earlier forms over long periods"],
  ["Natural selection", "the process by which organisms better adapted to their environment survive and reproduce"],
  ["Charles Darwin", "the naturalist who proposed evolution by natural selection after his voyage on the Beagle"],
  ["Jean-Baptiste Lamarck", "the biologist who proposed that characters acquired during life are passed to offspring"],
  ["Use and disuse", "the Lamarckian idea that frequently used organs develop while unused ones shrink"],
  ["Acquired character", "a change in the body resulting from use, disuse or environment during a lifetime"],
  ["Fossil", "the preserved remains or trace of an organism that lived in the past"],
  ["Homologous structure", "a body part sharing the same basic plan with another but serving a different function"],
  ["Analogous structure", "a body part performing the same function as another but of different basic structure"],
  ["Vestigial organ", "a small remnant of a structure that was fully developed in ancestral forms"],
  ["Speciation", "the formation of new species from an existing population"],
  ["Adaptive radiation", "the evolution of many species from one ancestor to fill different niches"],
  ["Struggle for existence", "the competition among organisms for limited food, space and mates"],
  ["Survival of the fittest", "the greater success of the best-adapted organisms in leaving offspring"],
  ["Adaptation", "any feature of structure or behaviour that improves an organism's chances of survival"],
  ["Camouflage", "colouring or shape that helps an organism blend into its background"],
  ["Mimicry", "the resemblance of a harmless organism to a dangerous one for protection"],
  ["Xerophyte", "a plant adapted to dry habitats by thick cuticles and water stores"],
  ["Hydrophyte", "a plant adapted to living in water with thin tissues and air spaces"],
  ["Halophyte", "a plant adapted to grow in salty habitats"],
  ["Migration", "the seasonal movement of animals from one region to another"],
  ["Hibernation", "the long dormant rest of some animals through the cold season"],
  ["Aestivation", "the dormant state of some animals during hot dry periods"],
  ["Palaeontology", "the study of fossils as evidence of past life"],
  ["Embryology", "the study of developing embryos, used as evidence of common ancestry"],
];
const HQ_EVO = [
  { text: "Which theory explains evolution as the survival and reproduction of organisms best suited to their environment?", correct: "Natural selection", distractors: ["The theory of use and disuse", "The theory of spontaneous generation", "The cell theory"], explanation: "Darwin's natural selection favours better-adapted individuals, which leave more offspring.", difficulty: "MEDIUM" },
  { text: "Lamarck explained the long neck of the giraffe by claiming that", correct: "Stretching to reach leaves lengthened the neck and the change was inherited", distractors: ["Only the longest-necked giraffes survived and bred", "A sudden mutation created long necks", "Giraffes learned neck stretching from their parents"], explanation: "Lamarck's theory of use and disuse says acquired changes are passed on, an idea now rejected.", difficulty: "HARD" },
  { text: "The forelimb of a bat and the flipper of a whale share the same bone arrangement but do different jobs. They are", correct: "Homologous structures", distractors: ["Analogous structures", "Vestigial organs", "Fossils"], explanation: "Same basic structure but different function defines homologous structures, pointing to common ancestry.", difficulty: "MEDIUM" },
  { text: "The wing of an insect and the wing of a bird both enable flight but differ completely in structure. They are", correct: "Analogous structures", distractors: ["Homologous structures", "Vestigial organs", "Identical genes"], explanation: "Analogous organs have similar functions but different basic structures.", difficulty: "MEDIUM" },
  { text: "The human appendix is a small, apparently useless remnant of a once larger organ. Such a structure is", correct: "Vestigial", distractors: ["Homologous", "Analogous", "Adaptive"], explanation: "Vestigial organs are reduced remains of structures that were functional in ancestral forms.", difficulty: "MEDIUM" },
  { text: "Which adaptation helps a cactus survive in the desert?", correct: "Thick waxy stem that stores water", distractors: ["Broad, thin leaves", "Air spaces in the roots", "Creeping stolons"], explanation: "Xerophytes store water in fleshy stems and reduce water loss with thick waxy cuticles.", difficulty: "MEDIUM" },
  { text: "A lizard basks in the morning sun and hides in a cool burrow at midday. This behaviour helps the lizard to", correct: "Keep its body temperature within a safe range", distractors: ["Attract a mate", "Store food for winter", "Escape enemies under water"], explanation: "Behavioural thermoregulation keeps the cold-blooded lizard active without overheating.", difficulty: "MEDIUM" },
  { text: "Fossils support evolution because they", correct: "Record organisms of the past and show how forms changed over time", distractors: ["Prove that species never change", "Show only organisms alive today", "Are found inside living tissues"], explanation: "Fossils in older rocks show simpler, different organisms, tracing change through time.", difficulty: "MEDIUM" },
  { text: "Mosquito populations that once were killed by an insecticide now survive it well. This happened through", correct: "Natural selection favouring resistant individuals", distractors: ["The insecticide teaching mosquitoes resistance", "Mutation in every mosquito at the same time", "Random drift with no selection pressure"], explanation: "Resistant individuals survived and bred, so their genes became common in the population.", difficulty: "HARD" },
  { text: "Hibernation is an adaptation that helps some mammals to", correct: "Survive long cold periods when food is scarce", distractors: ["Reproduce faster during winter", "Digest food more quickly", "Swim across deep rivers"], explanation: "Hibernating animals lower their metabolism and live on stored fat through the winter.", difficulty: "EASY" },
];

// ═══════════════════════════════════════════════════════════════════════
// 14. Ecology: Organisms and Their Environment
// ═══════════════════════════════════════════════════════════════════════
const P_ECO = [
  ["Ecology", "the study of living things in relation to their environment"],
  ["Habitat", "the natural place where an organism lives"],
  ["Ecosystem", "a community of organisms together with the physical environment affecting them"],
  ["Population", "all the individuals of one species living in a given area at a given time"],
  ["Community", "all the populations of different species living and interacting in a habitat"],
  ["Ecological niche", "the specific role a species plays in its habitat"],
  ["Biosphere", "the zone of air, water and soil on earth that supports life"],
  ["Producer", "the green organism that makes food from simple inorganic substances"],
  ["Consumer", "the organism that feeds on other organisms for energy"],
  ["Primary consumer", "the animal that feeds directly on producers"],
  ["Secondary consumer", "the animal that feeds on primary consumers"],
  ["Tertiary consumer", "the animal that feeds on secondary consumers"],
  ["Decomposer", "the organism that breaks down dead organisms into simple nutrients"],
  ["Food chain", "the sequence showing the passage of energy from producers through consumers"],
  ["Food web", "the complex network of interconnected food chains in an ecosystem"],
  ["Trophic level", "the feeding position an organism occupies in a food chain"],
  ["Ecological pyramid", "the diagram showing numbers, biomass or energy at successive trophic levels"],
  ["Pyramid of energy", "the pyramid that always narrows upward because energy is lost at each level"],
  ["Biomass", "the total dry mass of organisms at a trophic level or in an area"],
  ["Autotroph", "the organism that builds its own food from inorganic raw materials"],
  ["Heterotroph", "the organism that cannot make its own food and feeds on others"],
  ["Energy flow", "the one-way movement of energy from producers through the chain of consumers"],
  ["Nutrient cycle", "the repeated circulation of elements between organisms and their environment"],
  ["Carbon cycle", "the circulation of carbon through the air, plants, animals and the soil"],
  ["Nitrogen cycle", "the circulation of nitrogen between the atmosphere, soil and living things"],
  ["Nitrogen fixation", "the conversion of atmospheric nitrogen into nitrogen compounds by bacteria"],
  ["Nitrification", "the oxidation of ammonia to nitrites and then to nitrates by soil bacteria"],
  ["Denitrification", "the conversion of nitrates back into atmospheric nitrogen by bacteria"],
  ["Ecological succession", "the orderly gradual change in the types of species in an area over time"],
  ["Pioneer species", "the first organisms to colonise a bare or disturbed habitat"],
  ["Climax community", "the stable final community reached at the end of succession"],
];
const HQ_ECO = [
  { text: "In the food chain grass → grasshopper → lizard → hawk, the organism occupying the third trophic level is the", correct: "Lizard", distractors: ["Grass", "Grasshopper", "Hawk"], explanation: "Counting the grass as the first level, the lizard is the third trophic level.", difficulty: "MEDIUM" },
  { text: "If all the hawks in a grassland are removed, the first change expected is that the", correct: "Lizard population will increase", distractors: ["Grass will increase immediately", "Grasshoppers will multiply at once", "Decomposers will die out"], explanation: "Without hawks, fewer lizards are eaten, so lizard numbers rise before grasshoppers fall.", difficulty: "HARD" },
  { text: "The pyramid of energy is always upright because", correct: "Energy is lost at every step along the food chain", distractors: ["Producers are always fewer than consumers", "Consumers are always heavier than producers", "Food chains never branch"], explanation: "Respiration and wastes remove much energy at each transfer, so less reaches higher levels.", difficulty: "MEDIUM" },
  { text: "A producer community stores 10,000 kJ of energy. If only 10 per cent passes to the next level, the energy reaching the primary consumers is", correct: 1000, wrongs: [100, 10000, 100000], explanation: "Ten per cent of 10,000 kJ is 1,000 kJ passed on to the herbivores.", difficulty: "MEDIUM" },
  { text: "Which group of organisms changes dead matter back into nutrients that plants can use again?", correct: "Decomposers", distractors: ["Producers", "Primary consumers", "Top carnivores"], explanation: "Bacteria and fungi decompose dead material, releasing nutrients into the soil.", difficulty: "EASY" },
  { text: "The first organisms to colonise bare rock after a volcanic eruption are usually", correct: "Lichens", distractors: ["Ferns", "Grasses", "Small mammals"], explanation: "Lichens are hardy pioneer species that grow on bare rock and begin soil formation.", difficulty: "MEDIUM" },
  { text: "Bacteria living in the root nodules of bean plants", correct: "Convert atmospheric nitrogen into compounds the plant can use", distractors: ["Convert nitrates into nitrogen gas", "Turn glucose into starch", "Release oxygen into the soil"], explanation: "Nitrogen-fixing bacteria supply the legume with nitrates while receiving food from it.", difficulty: "MEDIUM" },
  { text: "All the populations of different species living together in one habitat form a", correct: "Community", distractors: ["Population", "Biosphere", "Niche"], explanation: "A community consists of all interacting populations within a habitat.", difficulty: "EASY" },
  { text: "Which process removes carbon dioxide from the atmosphere in the carbon cycle?", correct: "Photosynthesis", distractors: ["Respiration", "Combustion", "Decomposition"], explanation: "Green plants take in carbon dioxide during photosynthesis, locking carbon into food.", difficulty: "EASY" },
  { text: "The stable community that finally develops after succession on abandoned farmland is the", correct: "Climax community", distractors: ["Pioneer community", "Sere", "Population"], explanation: "Succession ends in a stable climax community that changes little over time.", difficulty: "MEDIUM" },
];
// ═══════════════════════════════════════════════════════════════════════
// 15. Factors Affecting Ecosystems
// ═══════════════════════════════════════════════════════════════════════
const P_FACT = [
  ["Abiotic factor", "the non-living physical and chemical condition that influences organisms"],
  ["Biotic factor", "the effect other living organisms have on a species in its habitat"],
  ["Edaphic factor", "the soil conditions such as texture, pH and nutrients that affect plants"],
  ["Rainfall", "the precipitation that largely decides the vegetation of an area"],
  ["Temperature", "the heat condition that affects the rate of all metabolic activities"],
  ["Light intensity", "the brightness that controls photosynthesis and the activities of many animals"],
  ["Wind", "the moving air that increases transpiration and carries seeds and spores about"],
  ["Humidity", "the amount of water vapour in the air"],
  ["Relative humidity", "the moisture in the air expressed as a percentage of saturation at that temperature"],
  ["Hygrometer", "the instrument used to measure relative humidity"],
  ["Rain gauge", "the instrument used to measure the amount of rainfall over a period"],
  ["Anemometer", "the instrument used to measure the speed of the wind"],
  ["Light meter", "the instrument used to measure light intensity in a habitat"],
  ["Thermometer", "the instrument used to measure temperature"],
  ["Quadrat", "the square frame used to sample the abundance and distribution of slow organisms"],
  ["Transect", "the line across a habitat along which organisms are sampled systematically"],
  ["pH meter", "the instrument used to measure the acidity or alkalinity of soil or water"],
  ["Turbidity", "the cloudiness of water that reduces light penetration"],
  ["Salinity", "the concentration of dissolved salts in a water body"],
  ["Photoperiod", "the length of the light period in a day that affects flowering and other responses"],
];
const HQ_FACT = [
  { text: "Which instrument measures the relative humidity of the air in a habitat?", correct: "Hygrometer", distractors: ["Anemometer", "Rain gauge", "Barometer"], explanation: "A hygrometer measures the moisture content of the air relative to saturation.", difficulty: "EASY" },
  { text: "A student counts 5 snails in a 1 m² quadrat thrown at random. If the quadrat represents the whole 100 m² field, the estimated snail population is", correct: 500, wrongs: [50, 100, 5000], explanation: "5 snails per square metre times 100 square metres gives an estimate of 500 snails.", difficulty: "MEDIUM" },
  { text: "Which of the following is a biotic factor in a pond ecosystem?", correct: "Fish feeding on insect larvae", distractors: ["Water temperature", "Dissolved oxygen", "Light intensity"], explanation: "Biotic factors are living influences; predation by fish is biotic, while the others are abiotic.", difficulty: "MEDIUM" },
  { text: "Wind speed in a habitat is measured with an", correct: "Anemometer", distractors: ["Hygrometer", "Rain gauge", "Quadrat"], explanation: "The anemometer records how fast air is moving across the habitat.", difficulty: "EASY" },
  { text: "Quadrats must be thrown or placed at random when sampling a habitat in order to", correct: "Avoid bias in choosing what is counted", distractors: ["Catch the biggest animals", "Count only green plants", "Cover the entire field at once"], explanation: "Random placement gives every part of the habitat an equal chance of being sampled.", difficulty: "MEDIUM" },
  { text: "Moving air increases the rate of water loss from leaves mainly by", correct: "Carrying away the moist air that surrounds the stomata", distractors: ["Cooling the soil around the roots", "Breaking open the epidermal cells", "Reducing the light reaching the leaf"], explanation: "Wind removes saturated air from leaf surfaces, steepening the diffusion gradient for water vapour.", difficulty: "MEDIUM" },
  { text: "Which abiotic factor most directly determines the plants that grow in a mangrove swamp?", correct: "The salinity of the water and soil", distractors: ["Night wind speed", "Soil colour", "Air pressure"], explanation: "Mangroves are specially adapted to high salt concentrations, so salinity shapes the community.", difficulty: "HARD" },
  { text: "The length of daylight in each day, which triggers flowering in many plants, is called the", correct: "Photoperiod", distractors: ["Thermoperiod", "Hygroperiod", "Rainfall"], explanation: "Photoperiod is the daily duration of light that influences flowering and other plant responses.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 16. Symbiosis and Biological Interactions
// ═══════════════════════════════════════════════════════════════════════
const P_SYM = [
  ["Symbiosis", "the close living together of two organisms of different species"],
  ["Mutualism", "the association in which both partners benefit"],
  ["Commensalism", "the association in which one partner benefits and the other is unaffected"],
  ["Parasitism", "the association in which one organism lives on or in another and harms it"],
  ["Parasite", "the organism that lives on or in a host and obtains food from it"],
  ["Host", "the organism that is fed on or lived in by a parasite"],
  ["Ectoparasite", "a parasite such as a tick that lives on the outside of its host"],
  ["Endoparasite", "a parasite such as a tapeworm that lives inside its host"],
  ["Predation", "the interaction in which one animal kills and eats another"],
  ["Predator", "the animal that hunts, kills and eats another animal"],
  ["Prey", "the animal that is hunted and eaten by a predator"],
  ["Competition", "the struggle among organisms for limited resources such as food, light and space"],
  ["Intraspecific competition", "competition between members of the same species"],
  ["Interspecific competition", "competition between members of different species"],
  ["Saprophytism", "the feeding of organisms on dead and decaying organic matter"],
  ["Mycorrhiza", "the beneficial association between a fungus and the roots of a plant"],
  ["Rhizobium", "the bacterium in legume root nodules that fixes atmospheric nitrogen"],
  ["Epiphyte", "a plant that grows on another plant for support without taking food from it"],
  ["Vector", "the organism that carries a pathogen from an infected host to a new host"],
  ["Lichen", "the composite organism formed by an alga and a fungus living together"],
];
const HQ_SYM = [
  { text: "Rhizobium bacteria in bean root nodules receive food from the plant and supply it with nitrates. This association is", correct: "Mutualism", distractors: ["Parasitism", "Commensalism", "Predation"], explanation: "Both partners benefit, which defines mutualism.", difficulty: "EASY" },
  { text: "A remora fish rides attached to a shark, feeding on scraps while the shark is neither helped nor harmed. This is", correct: "Commensalism", distractors: ["Mutualism", "Parasitism", "Competition"], explanation: "One partner gains and the other is unaffected in commensalism.", difficulty: "EASY" },
  { text: "In a lichen, the alga supplies the fungus with food made by", correct: "Photosynthesis", distractors: ["Digesting rock", "Absorbing only water", "Producing spores"], explanation: "The alga photosynthesises and shares sugars with the fungus, which in turn shelters it.", difficulty: "MEDIUM" },
  { text: "A tapeworm lives inside the human intestine and absorbs digested food. It is therefore an", correct: "Endoparasite", distractors: ["Ectoparasite", "Epiphyte", "Saprophyte"], explanation: "Endoparasites live inside the host's body and feed at its expense.", difficulty: "EASY" },
  { text: "Mistletoe grows on a cocoa tree, drawing water and minerals from its host while still making some of its own food. It is a", correct: "Partial parasite", distractors: ["Total parasite", "Mutualist", "Commensal"], explanation: "Partial parasites take water and minerals from the host but photosynthesise for themselves.", difficulty: "MEDIUM" },
  { text: "In a typical predator-prey relationship, a rise in the prey population is usually followed by", correct: "A rise in the predator population", distractors: ["A fall in the predator population", "The extinction of both populations", "An immediate fall in plant numbers"], explanation: "More prey provides more food, so predator numbers increase after a short lag.", difficulty: "MEDIUM" },
  { text: "Crowded maize plants compete with one another for light, water and minerals. Competition among members of the same species is", correct: "Intraspecific competition", distractors: ["Interspecific competition", "Saprophytism", "Commensalism"], explanation: "Intraspecific competition occurs between individuals of the same species.", difficulty: "MEDIUM" },
  { text: "The Anopheles mosquito carries the malaria parasite from one person to another. In this relationship the mosquito is a", correct: "Vector", distractors: ["Host", "Predator", "Parasite"], explanation: "A vector transmits a pathogen between hosts without necessarily suffering disease itself.", difficulty: "EASY" },
  { text: "An orchid grows on the branch of a mango tree using it only for support. The association between them is", correct: "Commensalism", distractors: ["Parasitism", "Mutualism", "Predation"], explanation: "The epiphytic orchid benefits while the tree is neither helped nor harmed.", difficulty: "MEDIUM" },
  { text: "Which type of association harms one partner while the other gains?", correct: "Parasitism", distractors: ["Mutualism", "Commensalism", "Saprophytism"], explanation: "In parasitism the parasite benefits while the host is harmed.", difficulty: "EASY" },
];
// ═══════════════════════════════════════════════════════════════════════
// 17. Kingdoms and Classification
// ═══════════════════════════════════════════════════════════════════════
const P_KING = [
  ["Classification", "the sorting of organisms into groups based on their similarities"],
  ["Taxonomy", "the branch of biology that names and classifies organisms"],
  ["Binomial nomenclature", "the system of giving each organism a two-part scientific name"],
  ["Genus", "the rank that groups closely related species together"],
  ["Species", "the group of similar organisms that can interbreed and produce fertile offspring"],
  ["Monera", "the kingdom of single-celled prokaryotes such as bacteria"],
  ["Protista", "the kingdom of mostly single-celled eukaryotes such as Amoeba and Paramecium"],
  ["Fungi", "the kingdom of non-green organisms that absorb food and reproduce by spores"],
  ["Plantae", "the kingdom of multicellular green organisms that manufacture their own food"],
  ["Animalia", "the kingdom of many-celled organisms that feed on other living things"],
  ["Prokaryote", "an organism whose cell lacks a true nucleus and membrane-bound organelles"],
  ["Eukaryote", "an organism whose cells contain a true nucleus enclosed by a membrane"],
  ["Virus", "the tiny particle of nucleic acid and protein that reproduces only inside living cells"],
  ["Bryophyta", "the division of small non-vascular green plants such as mosses and liverworts"],
  ["Pteridophyta", "the division of vascular plants that reproduce by spores, such as ferns"],
  ["Angiospermae", "the group of flowering plants whose seeds are enclosed in an ovary"],
  ["Gymnospermae", "the group of plants with naked seeds, such as pines"],
  ["Pisces", "the class of aquatic vertebrates with fins, scales and gills"],
  ["Amphibia", "the class of vertebrates with aquatic gilled larvae and air-breathing adults"],
  ["Reptilia", "the class of vertebrates with dry scaly skin that lay amniotic eggs"],
  ["Aves", "the class of warm-blooded vertebrates with feathers and a beak"],
  ["Mammalia", "the class of vertebrates that bear live young and suckle them with milk"],
  ["Arthropoda", "the phylum of animals with jointed appendages and an exoskeleton"],
  ["Insecta", "the class of arthropods with three pairs of legs and one pair of antennae"],
  ["Arachnida", "the class of arthropods with four pairs of legs and no antennae, such as spiders"],
  ["Myriapoda", "the class of many-legged arthropods such as centipedes and millipedes"],
  ["Crustacea", "the class of mostly aquatic arthropods with two pairs of antennae, such as crabs"],
  ["Annelida", "the phylum of worms with segmented bodies, such as earthworms"],
  ["Mollusca", "the phylum of soft-bodied unsegmented animals, many with shells"],
  ["Platyhelminthes", "the phylum of dorsoventrally flattened worms such as tapeworms"],
  ["Nematoda", "the phylum of cylindrical roundworms with pointed ends"],
  ["Coelenterata", "the phylum of soft hollow-bodied aquatic animals with stinging cells, such as Hydra"],
  ["Echinodermata", "the phylum of spiny-skinned marine animals such as starfish"],
  ["Chordata", "the phylum of animals possessing a notochord and a dorsal nerve cord"],
];
const HQ_KING = [
  { text: "In the scientific name Panthera leo, the first word, Panthera, names the", correct: "Genus", distractors: ["Species", "Kingdom", "Family"], explanation: "Binomial nomenclature places the genus first, followed by the species name.", difficulty: "EASY" },
  { text: "Bacteria are placed in the kingdom", correct: "Monera", distractors: ["Protista", "Fungi", "Plantae"], explanation: "Prokaryotic organisms such as bacteria belong to kingdom Monera.", difficulty: "EASY" },
  { text: "Which feature separates an insect from a spider?", correct: "An insect has three pairs of legs; a spider has four", distractors: ["An insect has four pairs of legs; a spider has three", "An insect has no antennae; a spider has one pair", "An insect has two body parts; a spider has three"], explanation: "Insects have three pairs of legs and one pair of antennae; spiders have four pairs of legs.", difficulty: "MEDIUM" },
  { text: "Hydra and sea anemones belong to the phylum", correct: "Coelenterata", distractors: ["Annelida", "Mollusca", "Arthropoda"], explanation: "Coelenterates are hollow-bodied aquatic animals with stinging cells.", difficulty: "MEDIUM" },
  { text: "Ferns are placed in a higher group than mosses because ferns possess", correct: "Vascular tissues", distractors: ["Seeds", "Flowers", "Chlorophyll"], explanation: "Pteridophytes have xylem and phloem, which bryophytes such as mosses lack.", difficulty: "HARD" },
  { text: "Which vertebrate class has dry scaly skin and lays eggs with leathery shells on land?", correct: "Reptilia", distractors: ["Amphibia", "Aves", "Pisces"], explanation: "Reptiles are covered with dry scales and lay amniotic eggs on land.", difficulty: "MEDIUM" },
  { text: "A virus is not assigned to any kingdom because it", correct: "Can reproduce only inside the living cell of a host", distractors: ["Has no nucleic acid", "Is invisible to every kind of microscope", "Is made entirely of protein"], explanation: "Viruses show life processes only within host cells, so they sit outside the five kingdoms.", difficulty: "MEDIUM" },
  { text: "The correct sequence of classification ranks from the largest group to the smallest is", correct: "Kingdom → phylum → class → order → family → genus → species", distractors: ["Species → genus → family → order → class → phylum → kingdom", "Kingdom → class → phylum → order → genus → family → species", "Phylum → kingdom → class → species → genus → family → order"], explanation: "Ranks narrow from kingdom down to species, each level grouping more similar organisms.", difficulty: "MEDIUM" },
  { text: "The earthworm, with its long segmented body, belongs to the phylum", correct: "Annelida", distractors: ["Nematoda", "Platyhelminthes", "Mollusca"], explanation: "Annelids are worms whose bodies are divided into repeating segments.", difficulty: "EASY" },
  { text: "Which class of vertebrates suckles its young on milk?", correct: "Mammalia", distractors: ["Aves", "Pisces", "Amphibia"], explanation: "Mammary glands, which produce milk, define the mammals.", difficulty: "EASY" },
];

// ═══════════════════════════════════════════════════════════════════════
// 18. Diseases and Immunity
// ═══════════════════════════════════════════════════════════════════════
const P_DIS = [
  ["Pathogen", "any disease-causing organism or agent"],
  ["Communicable disease", "a disease that spreads from an infected person to others"],
  ["Non-communicable disease", "a disease that cannot be passed directly from person to person"],
  ["Carrier", "a person who harbours a pathogen and can spread it without showing symptoms"],
  ["Incubation period", "the time between infection with a pathogen and the first symptoms"],
  ["Antigen", "the foreign substance that triggers an immune response"],
  ["Antibody", "the protein produced by white blood cells that inactivates a specific antigen"],
  ["Immunity", "the ability of the body to resist infection by particular pathogens"],
  ["Active immunity", "the resistance produced when the body manufactures its own antibodies"],
  ["Passive immunity", "the resistance gained from ready-made antibodies supplied by another body"],
  ["Vaccination", "the giving of a vaccine so that the body develops immunity without the disease"],
  ["First line of defence", "the skin, mucous membranes and other barriers that keep pathogens out"],
  ["Antibiotic", "the drug obtained from micro-organisms that kills or stops bacteria"],
  ["Malaria", "the disease marked by recurring fever, caused by Plasmodium and spread by mosquitoes"],
  ["Plasmodium", "the protozoan parasite that causes malaria"],
  ["Cholera", "the bacterial disease spread by contaminated water, causing severe diarrhoea"],
  ["Typhoid", "the bacterial disease from contaminated food and water, marked by prolonged fever"],
  ["Tuberculosis", "the airborne bacterial disease that mainly damages the lungs"],
  ["Measles", "the highly infectious viral disease of children with rash and high fever"],
  ["Ringworm", "the contagious fungal disease that produces ring-shaped patches on the skin"],
  ["Gonorrhoea", "the sexually transmitted bacterial disease causing discharge and pain on urination"],
  ["Syphilis", "the sexually transmitted bacterial disease that advances from painless sores to organ damage"],
  ["HIV", "the retrovirus that destroys the immune system and causes AIDS"],
  ["AIDS", "the final stage of HIV infection in which the body can no longer fight infections"],
  ["Kwashiorkor", "the nutritional disease of children caused by lack of protein in the diet"],
];
const HQ_DIS = [
  { text: "Malaria is caused by", correct: "Plasmodium, a protozoan transmitted by mosquitoes", distractors: ["A virus spread by houseflies", "A bacterium in contaminated water", "A fungus growing on the skin"], explanation: "Plasmodium, a protozoan parasite, is injected into humans by the female Anopheles mosquito.", difficulty: "EASY" },
  { text: "Cholera spreads fastest through", correct: "Drinking water contaminated with faeces", distractors: ["Mosquito bites at night", "Coughing and sneezing droplets", "Sharing clothes with a patient"], explanation: "Cholera bacteria leave the body in faeces and infect others through contaminated water and food.", difficulty: "EASY" },
  { text: "Vaccination protects a person against a disease by stimulating the body to produce", correct: "Antibodies", distractors: ["Antigens", "Red blood cells", "Platelets"], explanation: "The vaccine's weakened pathogen or antigen triggers antibody production without causing the disease.", difficulty: "EASY" },
  { text: "Antibodies received by a baby through the mother's breast milk give the baby", correct: "Passive immunity", distractors: ["Active immunity", "Permanent lifelong immunity", "No protection at all"], explanation: "Passive immunity uses ready-made antibodies supplied from another body and fades with time.", difficulty: "MEDIUM" },
  { text: "HIV weakens the body's defences mainly by", correct: "Destroying the white blood cells that coordinate immune responses", distractors: ["Digesting the walls of the stomach", "Blocking the air passages", "Thickening the blood in the veins"], explanation: "HIV attacks helper lymphocytes, so the immune system can no longer fight infections.", difficulty: "MEDIUM" },
  { text: "Ringworm of the skin is caused by a", correct: "Fungus", distractors: ["Bacterium", "Virus", "Protozoan"], explanation: "Ringworm is a contagious fungal infection producing ring-shaped itchy patches.", difficulty: "EASY" },
  { text: "A person infected with typhoid who shows no symptoms but spreads the bacteria is called a", correct: "Carrier", distractors: ["Vector", "Parasite", "Patient"], explanation: "Carriers harbour pathogens and spread them while remaining apparently healthy.", difficulty: "MEDIUM" },
  { text: "Antibiotics such as penicillin cure infections caused by", correct: "Bacteria", distractors: ["Viruses", "Protozoa", "Fungi"], explanation: "Antibiotics act on bacteria; they have no effect on viruses such as those causing measles.", difficulty: "MEDIUM" },
  { text: "Gonorrhoea and syphilis are transmitted mainly by", correct: "Sexual intercourse with an infected person", distractors: ["Sharing plates and drinking cups", "Mosquito and tsetse fly bites", "Breathing infected air"], explanation: "Both are sexually transmitted bacterial infections spread through unprotected sex.", difficulty: "EASY" },
  { text: "The body's first line of defence against invading pathogens is", correct: "The skin and mucous membranes", distractors: ["Antibodies circulating in the blood", "Vaccination at birth", "Sweat glands in the armpits"], explanation: "Skin and mucus physically block most pathogens before they reach the blood.", difficulty: "EASY" },
];

// ═══════════════════════════════════════════════════════════════════════
// 19. Growth and Development
// ═══════════════════════════════════════════════════════════════════════
const P_GROW = [
  ["Growth", "the permanent increase in the size or dry mass of an organism"],
  ["Development", "the progressive change in form and function as an organism matures"],
  ["Germination", "the process by which a seed begins to grow into a seedling"],
  ["Dormancy", "the resting state of a viable seed that will not germinate even in favourable conditions"],
  ["Viability", "the ability of a seed to germinate under suitable conditions"],
  ["Epigeal germination", "the germination in which the cotyledons are raised above the soil, as in beans"],
  ["Hypogeal germination", "the germination in which the cotyledons remain below the soil, as in maize"],
  ["Metamorphosis", "the series of striking changes of form during development from young to adult"],
  ["Complete metamorphosis", "the insect development passing through egg, larva, pupa and adult"],
  ["Incomplete metamorphosis", "the insect development passing through egg, nymph and adult"],
  ["Larva", "the feeding and active immature stage of insects with complete metamorphosis"],
  ["Pupa", "the resting stage in which the larva changes into the adult form"],
  ["Nymph", "the immature insect that resembles the adult but lacks fully developed wings"],
  ["Moulting", "the periodic shedding of the exoskeleton that allows growth in arthropods"],
  ["Sigmoid growth curve", "the S-shaped graph of growth against time shown by most organisms"],
  ["Auxin", "the plant hormone produced at shoot tips that promotes cell elongation"],
  ["Phototropism", "the growth response of a plant shoot toward or away from light"],
  ["Geotropism", "the growth response of plant roots and shoots to gravity"],
  ["Senescence", "the phase of ageing in which growth slows and tissues deteriorate"],
  ["Regeneration", "the regrowth of lost or damaged body parts, as in a lizard's tail"],
];
const HQ_GROW = [
  { text: "The young cockroach that hatches from the egg looks like a small adult but lacks wings. This stage is the", correct: "Nymph", distractors: ["Larva", "Pupa", "Imago"], explanation: "Incomplete metamorphosis has a nymph stage that resembles the adult without wings.", difficulty: "MEDIUM" },
  { text: "The correct order of stages in the life history of a butterfly is", correct: "Egg → larva → pupa → adult", distractors: ["Egg → pupa → larva → adult", "Egg → nymph → adult → larva", "Larva → egg → adult → pupa"], explanation: "Butterflies undergo complete metamorphosis through egg, larva, pupa and adult.", difficulty: "EASY" },
  { text: "During germination of a bean seed, the cotyledons are carried above the soil. This type of germination is", correct: "Epigeal", distractors: ["Hypogeal", "Vegetative", "Viviparous"], explanation: "Epigeal germination lifts the cotyledons above ground on an elongating hypocotyl.", difficulty: "MEDIUM" },
  { text: "In maize, germination is hypogeal because", correct: "The cotyledon stays underground while the plumule grows upward", distractors: ["The seed is always planted too deep", "The cotyledon rots away immediately", "The roots pull the seed downward"], explanation: "In hypogeal germination the epicotyl elongates, leaving the cotyledon beneath the soil.", difficulty: "HARD" },
  { text: "A grasshopper must moult several times before it becomes an adult because its", correct: "Exoskeleton cannot stretch as the body grows", distractors: ["Wings must be renewed weekly", "Blood has to be replaced", "Antennae fall off with age"], explanation: "The rigid exoskeleton is shed periodically so the growing insect can enlarge.", difficulty: "MEDIUM" },
  { text: "A shoot tip is removed and a block of agar containing auxin is placed on one side of the stump. The shoot will", correct: "Bend toward the side without the auxin", distractors: ["Grow straight upward", "Die within a few days", "Form flowers at the cut end"], explanation: "Auxin makes the side receiving it elongate faster, curving the shoot toward the opposite side.", difficulty: "HARD" },
  { text: "A viable seed kept in warm moist air with plenty of oxygen still refuses to germinate. The seed is most likely", correct: "Dormant", distractors: ["Dead", "Parasitic", "Fertilised"], explanation: "Dormant seeds hold off germination until internal barriers are overcome, even in good conditions.", difficulty: "MEDIUM" },
  { text: "The S-shaped sigmoid growth curve shows that growth is", correct: "Slow at first, rapid in the middle, then slow near maturity", distractors: ["Steady at the same rate all through life", "Fastest at the very end of life", "Limited to the first year only"], explanation: "Growth accelerates after establishment and slows as the organism approaches adult size.", difficulty: "MEDIUM" },
  { text: "A lizard that loses its tail grows a new one. This replacement of lost parts is called", correct: "Regeneration", distractors: ["Metamorphosis", "Moulting", "Germination"], explanation: "Regeneration is the regrowth of lost or damaged body parts.", difficulty: "EASY" },
  { text: "Most seeds will germinate without which external condition?", correct: "Light", distractors: ["Water", "Oxygen", "Suitable warmth"], explanation: "Most seeds germinate in darkness as long as they have water, air and warmth.", difficulty: "MEDIUM" },
];
// ═══════════════════════════════════════════════════════════════════════
// Subject-wide pair pool (distractor source) and generator
// ═══════════════════════════════════════════════════════════════════════
const ALL_PAIRS = [
  ...P_CELL, ...P_ENV, ...P_DIV, ...P_TISSUE, ...P_NPLANT, ...P_NANIMAL,
  ...P_TRANS, ...P_RESP, ...P_EXCR, ...P_NERV, ...P_REPRO, ...P_GEN,
  ...P_EVO, ...P_ECO, ...P_FACT, ...P_SYM, ...P_KING, ...P_DIS, ...P_GROW,
];

export function generate() {
  const rng = mulberry32(hashSeed("biology"));
  const pool = ALL_PAIRS;
  return [
    ...buildTopic(rng, "Cell Structure and Organization", P_CELL, pool, HQ_CELL),
    ...buildTopic(rng, "The Cell and Its Environment", P_ENV, pool, HQ_ENV),
    ...buildTopic(rng, "Cell Division", P_DIV, pool, HQ_DIV),
    ...buildTopic(rng, "Tissues and Supporting Systems", P_TISSUE, pool, HQ_TISSUE),
    ...buildTopic(rng, "Nutrition in Plants", P_NPLANT, pool, HQ_NPLANT),
    ...buildTopic(rng, "Nutrition in Animals", P_NANIMAL, pool, HQ_NANIMAL),
    ...buildTopic(rng, "Transport Systems", P_TRANS, pool, HQ_TRANS),
    ...buildTopic(rng, "Respiratory System", P_RESP, pool, HQ_RESP),
    ...buildTopic(rng, "Excretory Systems", P_EXCR, pool, HQ_EXCR),
    ...buildTopic(rng, "Nervous Coordination and Hormones", P_NERV, pool, HQ_NERV),
    ...buildTopic(rng, "Reproduction", P_REPRO, pool, HQ_REPRO),
    ...buildTopic(rng, "Genetics and Heredity", P_GEN, pool, HQ_GEN),
    ...buildTopic(rng, "Evolution and Adaptation", P_EVO, pool, HQ_EVO),
    ...buildTopic(rng, "Ecology: Organisms and Their Environment", P_ECO, pool, HQ_ECO),
    ...buildTopic(rng, "Factors Affecting Ecosystems", P_FACT, pool, HQ_FACT),
    ...buildTopic(rng, "Symbiosis and Biological Interactions", P_SYM, pool, HQ_SYM),
    ...buildTopic(rng, "Kingdoms and Classification", P_KING, pool, HQ_KING),
    ...buildTopic(rng, "Diseases and Immunity", P_DIS, pool, HQ_DIS),
    ...buildTopic(rng, "Growth and Development", P_GROW, pool, HQ_GROW),
  ];
}
