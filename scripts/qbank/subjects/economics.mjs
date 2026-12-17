// Economics — WAEC/NECO-standard question bank (Oke Ogun Practice)
// Deterministic: every question is generated from mulberry32(hashSeed("economics")).
// No Math.random anywhere: all sampling flows through the seeded rng.
import { mulberry32, hashSeed, mkQ, numQ, pairQuestions, nfmt } from "../engine.mjs";
import { hardExtra } from "../hard-extra.mjs";

export const slug = "economics";

// ── helpers (same pattern as the other subject banks) ─────────────────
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

// ── canonical curriculum topic titles ─────────────────────────────────
const T1 = "Basic Economic Concepts";
const T2 = "Economic Systems";
const T3 = "Theory of Demand and Supply";
const T4 = "Elasticity";
const T5 = "Theory of Consumer Behaviour";
const T6 = "Theory of Production";
const T7 = "Cost and Revenue Concepts";
const T8 = "Market Structures";
const T9 = "Business Organizations";
const T10 = "Money and Inflation";
const T11 = "Banking and Financial Institutions";
const T12 = "Public Finance and Taxation";
const T13 = "National Income";
const T14 = "Population and Labour Market";
const T15 = "International Trade and Balance of Payments";
const T16 = "Economic Development and Planning";

// ═══════════════════════════════════════════════════════════════════════
// 1. Basic Economic Concepts
// ═══════════════════════════════════════════════════════════════════════
const P_BASIC = [
  ["Scarcity", "the limited availability of resources relative to unlimited human wants"],
  ["Choice", "the act of selecting one alternative from among competing alternatives"],
  ["Scale of preference", "a list of a consumer's wants arranged in order of importance"],
  ["Opportunity cost", "the value of the next best alternative forgone when a choice is made"],
  ["Real cost", "the pain, sacrifice and exertion involved in producing a good"],
  ["Money cost", "the amount of money spent in producing or acquiring a good"],
  ["Wants", "human desires for goods and services"],
  ["Insatiability of wants", "the fact that human wants can never be completely satisfied"],
  ["Resources", "the land, labour, capital and enterprise available for production"],
  ["Economic problem", "the problem of allocating scarce resources among unlimited competing wants"],
  ["Production possibility curve", "a curve showing the maximum combinations of two goods an economy can produce with given resources and technology"],
  ["Production possibility schedule", "a table listing the alternative combinations of two goods an economy can produce"],
  ["What to produce", "the problem of deciding which goods and services to produce and in what quantities"],
  ["How to produce", "the problem of choosing the technique by which goods will be produced"],
  ["For whom to produce", "the problem of deciding how the output of the economy is to be shared"],
  ["Efficiency in production", "producing the greatest output possible from given resources"],
  ["Economic goods", "goods that are scarce and therefore command a price"],
  ["Free goods", "goods supplied by nature in such abundance that no price is paid for them"],
  ["Consumer goods", "goods that satisfy human wants directly"],
  ["Capital goods", "goods used to produce other goods and services"],
  ["Underutilization of resources", "production at a point inside the production possibility curve"],
  ["Rationality", "the assumption that consumers choose so as to get the greatest satisfaction"],
  ["Labour-intensive production", "a technique of production that uses more workers than machines"],
  ["Capital-intensive production", "a technique of production that uses more machines than labour"],
];
const HQ_BASIC = [
  { text: "A student has enough money to buy either a textbook or a shirt, and he chooses the textbook. The value of the shirt he gave up is the", correct: "Opportunity cost", distractors: ["Real cost", "Money cost", "Fixed cost"], explanation: "Opportunity cost is the value of the next best alternative forgone when a choice is made.", difficulty: "EASY" },
  { text: "Which of the following is NOT one of the basic economic problems of society?", correct: "Where to produce", distractors: ["What to produce", "How to produce", "For whom to produce"], explanation: "The basic economic problems are what to produce, how to produce and for whom to produce.", difficulty: "EASY" },
  { text: "An economy produces at a point inside its production possibility curve. This indicates that", correct: "Some resources are idle or used inefficiently", distractors: ["All resources are fully employed", "The economy has grown", "Technology has improved"], explanation: "Points inside the PPC show underutilization of resources; points on the curve show full, efficient use.", difficulty: "MEDIUM" },
  { text: "An economy's production possibility curve shifts outward over time. This best illustrates", correct: "Economic growth", distractors: ["Opportunity cost", "Scarcity", "A movement along the curve"], explanation: "An outward shift means the economy can produce more of both goods — growth in productive capacity.", difficulty: "MEDIUM" },
  { text: "Every economy, rich or poor, must make choices because", correct: "Resources are scarce relative to unlimited wants", distractors: ["Wants are limited", "Money is always in short supply", "Governments insist on planning"], explanation: "Scarcity — limited resources against unlimited wants — makes choice unavoidable in every society.", difficulty: "EASY" },
  { text: "Air in its natural state is regarded as a free good because", correct: "It exists in such abundance that no price is paid for it", distractors: ["It is produced by the government", "It has no use to consumers", "It cannot be moved from place to place"], explanation: "Free goods are supplied by nature in unlimited quantities, so no price is charged for them.", difficulty: "EASY" },
  { text: "A farmer's land can grow either maize or cassava. He plants cassava and harvests 200 bags. The opportunity cost of the cassava is", correct: "The maize that could have been grown on the same land", distractors: ["The cost of the cassava stems", "The labour used in weeding", "The money realized from selling the cassava"], explanation: "Opportunity cost is measured in the forgone alternative — the maize the same land could have produced.", difficulty: "MEDIUM" },
  { text: "Moving along a production possibility curve from more butter to more guns shows", correct: "The opportunity cost of the extra guns in terms of butter forgone", distractors: ["That the economy is producing inside the curve", "That resources are unlimited", "That both goods can increase at once"], explanation: "Along the PPC more of one good can be obtained only by sacrificing some of the other.", difficulty: "HARD" },
  { text: "A production possibility curve drawn as a straight line implies that", correct: "The rate at which one good can be exchanged for the other is constant", distractors: ["The opportunity cost of one good rises as more of it is produced", "The economy cannot reach full employment", "Only one good can be produced at a time"], explanation: "A straight-line PPC has a constant slope, so the amount of one good sacrificed per extra unit of the other never changes.", difficulty: "HARD" },
  { text: "A consumer writes out her needs starting from the most pressing to the least pressing before spending her income. The list she prepares is called", correct: "A scale of preference", distractors: ["A demand schedule", "A budget line", "An indifference map"], explanation: "A scale of preference ranks wants in order of importance and guides the spending of scarce income.", difficulty: "EASY" },
];
function calcBasic(rng) {
  const out = [];
  const rows = [[200, 2, 0.5], [300, 3, 0.5], [400, 4, 0.75], [500, 2, 0.6]];
  for (const [rice, rate, frac] of rows) {
    const beansMax = rice * rate;
    const chosen = rice * frac;
    const cost = chosen * rate;
    out.push(numQ({
      rng, topic: T1,
      text: `A farm can produce either ${nfmt(rice)} bags of rice or ${nfmt(beansMax)} bags of beans with the same resources. If it uses the resources to produce ${nfmt(chosen)} bags of rice, the opportunity cost of the rice, in bags of beans, is`,
      correct: cost,
      wrongs: [chosen, beansMax - chosen, beansMax / 2, cost * 2],
      explanation: `The PPC trades ${nfmt(beansMax)} beans for ${nfmt(rice)} rice, i.e. ${rate} beans per bag of rice. Producing ${nfmt(chosen)} bags of rice therefore forgoes ${nfmt(chosen)} × ${rate} = ${nfmt(cost)} bags of beans.`,
      difficulty: "MEDIUM",
    }));
  }
  const scaleRows = [[80000, 60000, 30000], [60000, 45000, 20000]];
  for (const [first, second, third] of scaleRows) {
    out.push(numQ({
      rng, topic: T1,
      text: `A trader's scale of preference lists a freezer at ₦${nfmt(first)}, a generator at ₦${nfmt(second)} and a bicycle at ₦${nfmt(third)}. She can afford only one item and buys the freezer. Her opportunity cost is`,
      correct: second,
      wrongs: [third, first - second, second + third, first + second],
      explanation: `Opportunity cost is the next best alternative forgone. Having chosen the freezer (₦${nfmt(first)}), the generator at ₦${nfmt(second)} — the next item on her scale of preference — is the opportunity cost.`,
      difficulty: "MEDIUM",
    }));
  }
  return out;
}

// ═══════════════════════════════════════════════════════════════════════
// 2. Economic Systems
// ═══════════════════════════════════════════════════════════════════════
const P_SYSTEMS = [
  ["Economic system", "the way a society organizes the production, distribution and consumption of goods and services"],
  ["Capitalism", "an economic system based on private ownership of the means of production and the profit motive"],
  ["Socialism", "an economic system in which the means of production are owned and controlled by the state"],
  ["Mixed economy", "an economic system in which private and public enterprises operate side by side"],
  ["Command economy", "an economy in which a central authority decides what, how and for whom to produce"],
  ["Market economy", "an economy in which resources are allocated through the price mechanism"],
  ["Traditional economy", "an economy in which production and exchange follow customs, with little use of money"],
  ["Price mechanism", "the system by which changes in demand and supply allocate resources and fix prices in a market"],
  ["Consumer sovereignty", "the power of consumers' spending decisions to determine what is produced"],
  ["Private property", "the right of individuals to own, use and bequeath assets"],
  ["Freedom of enterprise", "the right of individuals to start and run any lawful business they choose"],
  ["Competition", "rivalry among sellers to attract buyers and win their patronage"],
  ["Profit motive", "the desire for gain that drives private enterprise"],
  ["Laissez-faire", "the doctrine that government should not interfere in economic activity"],
  ["Nationalization", "the transfer of private businesses into public ownership"],
  ["Privatization", "the sale of government-owned businesses to private investors"],
  ["Deregulation", "the removal of government controls and restrictions from an industry"],
  ["Collective ownership", "ownership of productive resources by the community or the state as a whole"],
  ["Resource allocation", "the sharing out of scarce resources among their competing uses"],
  ["Central planning", "the direction of the whole economy by a government planning authority"],
  ["Adam Smith", "the Scottish economist whose Wealth of Nations (1776) is the classic defence of free markets"],
  ["Karl Marx", "the philosopher whose ideas on class struggle and common ownership inspired socialism"],
  ["Welfare state", "a state that guarantees its citizens basic social services and social security"],
  ["Market forces", "the interacting pressures of demand and supply that determine prices"],
  ["Economic freedom", "the right of individuals to choose their occupations, purchases and investments"],
  ["Public sector", "the part of the economy owned and controlled by the government"],
];
const HQ_SYSTEMS = [
  { text: "In Zuland, the government owns the steel mills and railways, while bakeries and tailoring shops are run by private individuals. Zuland operates", correct: "A mixed economy", distractors: ["A pure command economy", "A traditional economy", "A purely capitalist economy"], explanation: "A mixed economy combines state-owned enterprises with private enterprise, as in Nigeria.", difficulty: "EASY" },
  { text: "Which of the following is NOT a feature of capitalism?", correct: "State ownership of all the means of production", distractors: ["Private property rights", "Competition among sellers", "The profit motive"], explanation: "Capitalism rests on private ownership; state ownership of all the means of production is a feature of socialism.", difficulty: "EASY" },
  { text: "The main advantage claimed for socialism over capitalism is", correct: "A more equitable distribution of income", distractors: ["Faster invention of new products", "Wider choice of consumer goods", "Stronger price competition"], explanation: "Public ownership aims to share output more evenly and reduce inequality.", difficulty: "MEDIUM" },
  { text: "A major disadvantage of the capitalist system is that it leads to", correct: "Wide inequality of income and wealth", distractors: ["The disappearance of private property", "The absence of any incentive to work", "Excessive government planning"], explanation: "Because rewards follow ownership and ability, capitalism tends to distribute income and wealth unevenly.", difficulty: "MEDIUM" },
  { text: "In a command economy, the decision on what to produce is taken by", correct: "The central planning authority", distractors: ["Individual consumers only", "The forces of demand and supply", "Traditional rulers"], explanation: "Command economies assign the what, how and for whom decisions to a state planning body.", difficulty: "EASY" },
  { text: "Consumer sovereignty operates most strongly under", correct: "A free market economy", distractors: ["A command economy", "A war economy", "A traditional economy"], explanation: "In free markets, consumers' spending determines what firms produce; planners or customs dominate elsewhere.", difficulty: "MEDIUM" },
  { text: "Nigeria's economy, in which government and private businesses both operate, is best described as", correct: "A mixed economy", distractors: ["A command economy", "A subsistence economy", "A purely socialist economy"], explanation: "Nigeria has public corporations alongside a large private sector — the hallmark of a mixed economy.", difficulty: "EASY" },
  { text: "The government of a country sells its controlling shares in a national airline to private investors. This policy is called", correct: "Privatization", distractors: ["Nationalization", "Deregulation", "Central planning"], explanation: "Privatization transfers public enterprises to private ownership; deregulation only removes controls.", difficulty: "MEDIUM" },
  { text: "In which economic system are prices determined mainly by the forces of demand and supply?", correct: "A capitalist (free market) economy", distractors: ["A command economy", "A socialist economy", "A subsistence economy"], explanation: "Under capitalism the price mechanism, not planners or custom, fixes prices.", difficulty: "MEDIUM" },
  { text: "The classic defence of free markets, The Wealth of Nations (1776), was written by", correct: "Adam Smith", distractors: ["Karl Marx", "David Ricardo", "John Maynard Keynes"], explanation: "Adam Smith argued that self-interest and competition serve society through the invisible hand of the market.", difficulty: "EASY" },
];

// ═══════════════════════════════════════════════════════════════════════
// 3. Theory of Demand and Supply
// ═══════════════════════════════════════════════════════════════════════
const P_DEMSUP = [
  ["Demand", "the quantity of a good consumers are willing and able to buy at a given price over a given period"],
  ["Effective demand", "the desire for a good backed by the willingness and ability to pay for it"],
  ["Demand schedule", "a table showing the quantities of a good demanded at different prices"],
  ["Demand curve", "the graph of a demand schedule, normally sloping downward from left to right"],
  ["Law of demand", "the principle that more of a good is bought at a lower price and less at a higher price, other things being equal"],
  ["Abnormal demand", "demand that does not obey the law of demand, as with ostentatious goods"],
  ["Normal goods", "goods whose demand increases when consumers' incomes increase"],
  ["Inferior goods", "goods whose demand falls when consumers' incomes rise"],
  ["Complementary goods", "goods that are used together, such as cars and petrol"],
  ["Substitute goods", "goods that can be used in place of one another, for instance tea in place of coffee"],
  ["Derived demand", "demand for a good that arises from the demand for another good, as labour from the demand for goods"],
  ["Composite demand", "demand for a good that has several uses"],
  ["Competitive demand", "demand for goods that compete to satisfy the same want"],
  ["Supply", "the quantity of a good producers are willing and able to offer for sale at a given price over a period"],
  ["Supply schedule", "a table showing the quantities of a good supplied at different prices"],
  ["Supply curve", "the graph of a supply schedule, normally sloping upward from left to right"],
  ["Law of supply", "the principle that more of a good is supplied at a higher price and less at a lower price, other things being equal"],
  ["Equilibrium price", "the price at which quantity demanded equals quantity supplied"],
  ["Equilibrium quantity", "the quantity bought and sold at the equilibrium price"],
  ["Excess demand", "the amount by which quantity demanded exceeds quantity supplied at a price below the equilibrium price"],
  ["Excess supply", "the amount by which quantity supplied exceeds quantity demanded at a price above the equilibrium price"],
  ["Ceteris paribus", "the assumption that all factors other than the one being studied remain constant"],
  ["Extension of supply", "the rise in quantity supplied caused by a rise in the price of the good alone"],
  ["Contraction of demand", "the fall in quantity demanded caused by a rise in the price of the good alone"],
];
const HQ_DEMSUP = [
  { text: "Which factor will cause the demand curve for a normal good to shift to the right?", correct: "A rise in consumers' incomes", distractors: ["A rise in the price of the good", "A fall in the price of the good", "A fall in the cost of producing the good"], explanation: "A price change of the good itself only moves buyers along the curve; income changes shift the whole curve.", difficulty: "MEDIUM" },
  { text: "A change in the price of a good itself causes", correct: "A movement along the demand curve", distractors: ["A shift of the demand curve", "A change in consumers' tastes", "An increase in consumers' incomes"], explanation: "Own-price changes cause extension or contraction (movement along the curve); other factors shift the curve.", difficulty: "MEDIUM" },
  { text: "An improvement in the technology of producing a good will", correct: "Shift the supply curve to the right", distractors: ["Shift the demand curve to the right", "Leave supply unchanged", "Shift the supply curve to the left"], explanation: "Better technology lowers costs, so more is supplied at every price — a rightward shift of supply.", difficulty: "EASY" },
  { text: "When the ruling price is below the equilibrium price, there will be", correct: "A shortage, and the price will rise", distractors: ["A surplus, and the price will fall", "A surplus, and the price will rise", "A shortage, and the price will fall"], explanation: "Below equilibrium, quantity demanded exceeds quantity supplied; the shortage pushes the price up.", difficulty: "MEDIUM" },
  { text: "When the market price is above the equilibrium price, sellers will", correct: "Accumulate unsold stock and reduce the price", distractors: ["Raise the price further", "Sell everything immediately", "Increase their demand"], explanation: "Above equilibrium, supply exceeds demand; the resulting surplus forces sellers to cut the price.", difficulty: "MEDIUM" },
  { text: "In a free market, excess demand for a good causes its price to", correct: "Rise, rationing the good among buyers", distractors: ["Fall until it reaches zero", "Remain fixed by law", "Fall, attracting more buyers"], explanation: "The price mechanism rations scarce goods: buyers competing for the short supply bid the price up.", difficulty: "MEDIUM" },
  { text: "Demand for expensive jewellery that signals wealth may rise as its price rises. This is an example of", correct: "Abnormal (exceptional) demand", distractors: ["Effective demand", "Derived demand", "Composite demand"], explanation: "Ostentatious goods violate the law of demand — higher prices can increase the appeal, giving abnormal demand.", difficulty: "MEDIUM" },
  { text: "An increase in demand is shown graphically by", correct: "A rightward shift of the whole demand curve", distractors: ["A movement down the same demand curve", "A leftward shift of the demand curve", "A movement up the same demand curve"], explanation: "An increase in demand from factors other than price shifts the entire curve to the right.", difficulty: "MEDIUM" },
  { text: "A fall in the price of raw materials used in making furniture will", correct: "Increase the supply of furniture", distractors: ["Decrease the supply of furniture", "Increase the demand for furniture", "Have no effect on the furniture market"], explanation: "Lower input costs raise profit margins, so producers supply more at each price — supply shifts right.", difficulty: "MEDIUM" },
  { text: "A sharp rise in the price of cars is likely to", correct: "Reduce the demand for petrol, a complementary good", distractors: ["Increase the demand for petrol", "Leave the demand for petrol unchanged", "Turn petrol into a substitute for cars"], explanation: "Complements are consumed together, so a price rise for one cuts demand for the other.", difficulty: "MEDIUM" },
];
function calcDemandSupply(rng) {
  const out = [];
  const eqRows = [[20, 100, 20, 10], [30, 150, 30, 15], [40, 200, 40, 20], [50, 250, 25, 20]];
  for (const [pStar, qStar, a, b] of eqRows) {
    const prices = [pStar - 10, pStar - 5, pStar, pStar + 5];
    const rows = prices.map((p) => {
      const d = (pStar - p) / 5;
      return `at ₦${nfmt(p)}, demand ${nfmt(qStar + a * d)} and supply ${nfmt(qStar - b * d)}`;
    });
    out.push(mkQ({
      topic: T3,
      text: `The market schedule for bags of garri is: ${rows.join("; ")}. The equilibrium price is`,
      correct: `₦${nfmt(pStar)}`,
      distractors: [`₦${nfmt(prices[0])}`, `₦${nfmt(prices[1])}`, `₦${nfmt(prices[3])}`],
      explanation: `Equilibrium is where quantity demanded equals quantity supplied. Only at ₦${nfmt(pStar)} do demand and supply both equal ${nfmt(qStar)} bags.`,
      difficulty: "HARD",
    }));
  }
  const exRows = [[20, 100, 20, 20, 5], [40, 200, 40, 40, 10], [50, 300, 60, 20, 5]];
  for (const [pStar, qStar, a, b, below] of exRows) {
    const qd = qStar + (a / 5) * below;
    const qs = qStar - (b / 5) * below;
    out.push(numQ({
      rng, topic: T3,
      text: `At the equilibrium price of ₦${nfmt(pStar)}, ${nfmt(qStar)} units of a good are bought and sold. When the price falls to ₦${nfmt(pStar - below)}, quantity demanded rises to ${nfmt(qd)} while quantity supplied falls to ${nfmt(qs)}. The excess demand at ₦${nfmt(pStar - below)} is`,
      correct: qd - qs,
      wrongs: [qd, qs, qd + qs, (qd - qs) / 2],
      explanation: `Excess demand = quantity demanded − quantity supplied = ${nfmt(qd)} − ${nfmt(qs)} = ${nfmt(qd - qs)} units. A price below equilibrium creates a shortage that pushes the price back up.`,
      difficulty: "MEDIUM",
    }));
  }
  const linRows = [[120, 4, 10], [150, 5, 10], [200, 10, 12]];
  for (const [a, b, p] of linRows) {
    const q = a - b * p;
    out.push(numQ({
      rng, topic: T3,
      text: `The market demand for a good is Qd = ${a} − ${b}P, where P is the price in naira. When P = ₦${p}, the quantity demanded is`,
      correct: q,
      wrongs: [a + b * p, a, q + b, q - b],
      explanation: `From Qd = ${a} − ${b}P: Qd = ${a} − ${b} × ${p} = ${q} units. The minus sign reflects the law of demand — higher prices cut quantity demanded.`,
      difficulty: "MEDIUM",
    }));
  }
  return out;
}

// ═══════════════════════════════════════════════════════════════════════
// 4. Elasticity
// ═══════════════════════════════════════════════════════════════════════
const P_ELAST = [
  ["Elasticity", "the degree of responsiveness of one economic variable to a change in another"],
  ["Price elasticity of demand", "the degree of responsiveness of quantity demanded to a change in the price of the good"],
  ["Price elasticity of supply", "the degree of responsiveness of quantity supplied to a change in price"],
  ["Income elasticity of demand", "the degree of responsiveness of demand to a change in consumers' income"],
  ["Cross elasticity of demand", "the degree of responsiveness of demand for one good to a change in the price of another good"],
  ["Elastic demand", "demand whose price elasticity coefficient is greater than one"],
  ["Inelastic demand", "demand whose price elasticity coefficient is less than one"],
  ["Unitary elasticity", "the case in which the elasticity coefficient is exactly one"],
  ["Perfectly inelastic demand", "demand that does not change at all when price changes, shown by a vertical demand curve"],
  ["Perfectly elastic demand", "demand that exists only at one price, shown by a horizontal demand curve"],
  ["Perfectly elastic supply", "supply that exists only at one price, shown by a horizontal supply curve"],
  ["Perfectly inelastic supply", "supply that does not respond at all to price changes, shown by a vertical supply curve"],
  ["Elastic supply", "supply whose price elasticity coefficient is greater than one"],
  ["Inelastic supply", "supply whose price elasticity coefficient is less than one"],
  ["Luxury goods", "goods with high income elasticity, bought much more when incomes rise"],
  ["Necessities", "essential goods like salt whose demand changes little when prices change"],
  ["Zero income elasticity", "the case of goods like salt whose demand does not change at all when income changes"],
  ["Total revenue test", "the use of changes in total revenue to judge whether demand is elastic or inelastic"],
  ["Availability of substitutes", "the chief determinant of how elastic the demand for a good is"],
  ["Proportion of income spent", "the share of a consumer's income taken by a good; a large share makes demand more elastic"],
  ["Negative income elasticity", "the sign of the income elasticity of an inferior good"],
  ["Positive income elasticity", "the sign of the income elasticity of a normal good"],
  ["Determinants of price elasticity", "the factors, such as substitutes, income share and time, that decide how elastic demand is"],
  ["Time and elasticity", "the tendency for demand to become more elastic the longer the period considered"],
];
const HQ_ELAST = [
  { text: "If the price elasticity of demand for a good is 2.5, a 10% rise in its price will cause quantity demanded to", correct: "Fall by 25%", distractors: ["Rise by 25%", "Fall by 10%", "Fall by 2.5%"], explanation: "PED = %ΔQd ÷ %ΔP, so %ΔQd = 2.5 × 10% = 25%, and quantity moves opposite to price.", difficulty: "MEDIUM" },
  { text: "A perfectly elastic demand curve is represented by", correct: "A horizontal straight line", distractors: ["A vertical straight line", "A curve sloping downward to the right", "A curve sloping upward to the right"], explanation: "Perfectly elastic demand means buyers will take any quantity at one price only — a horizontal line.", difficulty: "EASY" },
  { text: "Which of the following is likely to have the most inelastic demand?", correct: "Table salt", distractors: ["Designer handbags", "Holiday air travel", "Restaurant meals"], explanation: "Cheap necessities with no close substitutes, like salt, have highly inelastic demand.", difficulty: "EASY" },
  { text: "If demand for a good is elastic, a reduction in its price will", correct: "Increase total revenue", distractors: ["Decrease total revenue", "Leave total revenue unchanged", "Make revenue equal to cost"], explanation: "With elastic demand the percentage rise in quantity sold outweighs the percentage fall in price, so revenue rises.", difficulty: "MEDIUM" },
  { text: "A good whose income elasticity of demand is negative is", correct: "An inferior good", distractors: ["A normal good", "A luxury good", "A free good"], explanation: "A negative income elasticity means demand falls as income rises — the mark of an inferior good.", difficulty: "MEDIUM" },
  { text: "The cross elasticity of demand between two substitutes is", correct: "Positive", distractors: ["Negative", "Zero", "Always equal to one"], explanation: "A price rise for one substitute increases demand for the other, so the coefficient is positive.", difficulty: "MEDIUM" },
  { text: "The demand for a good with no close substitutes tends to be", correct: "Inelastic", distractors: ["Perfectly elastic", "Highly elastic", "Unitary elastic"], explanation: "Without substitutes buyers have little choice when price rises, so demand is inelastic.", difficulty: "MEDIUM" },
  { text: "The daily supply of fresh fish brought to market by a fisherman is fixed for that day, so its supply curve for the day is", correct: "Perfectly inelastic", distractors: ["Perfectly elastic", "Elastic", "Downward sloping"], explanation: "A fixed quantity that cannot respond to price is shown by a vertical (perfectly inelastic) supply curve.", difficulty: "HARD" },
  { text: "Which of these goods is most likely to have elastic demand?", correct: "A luxury car", distractors: ["A staple food like garri", "Table salt", "Matchboxes"], explanation: "Dear luxuries with many substitutes take a large share of income, so demand is elastic.", difficulty: "MEDIUM" },
  { text: "If the price elasticity of supply of a good is 0.4, supply is described as", correct: "Inelastic", distractors: ["Elastic", "Perfectly elastic", "Unitary elastic"], explanation: "A coefficient below one means quantity supplied responds less than proportionately to price.", difficulty: "MEDIUM" },
];
function calcElasticity(rng) {
  const out = [];
  const pedRows = [[10, 2, 0], [20, 3, 1], [25, 2, 1]];
  for (const [dp, c, dir] of pedRows) {
    const dq = c * dp;
    const [pTxt, qTxt] = dir === 1
      ? [`falls by ${dp}%`, `rises by ${dq}%`]
      : [`rises by ${dp}%`, `falls by ${dq}%`];
    out.push(numQ({
      rng, topic: T4,
      text: `The price of a good ${pTxt} and the quantity demanded ${qTxt}. The price elasticity of demand, ignoring the negative sign, is`,
      correct: c,
      wrongs: [dq, c + 1, Math.max(0.5, c - 1), dp],
      explanation: `PED = %ΔQd ÷ %ΔP = ${dq}% ÷ ${dp}% = ${nfmt(c)}. Price and quantity demanded move in opposite directions, so the sign is negative; ${c > 1 ? `a magnitude of ${nfmt(c)} shows elastic demand` : c === 1 ? "a magnitude of 1 shows unitary elasticity" : `a magnitude of ${nfmt(c)} shows inelastic demand`}.`,
      difficulty: "MEDIUM",
    }));
  }
  const ptRows = [[10, 2, 100, 2], [20, 5, 200, 2], [40, 10, 400, 1]];
  for (const [p0, dp, q0, c] of ptRows) {
    const p1 = p0 - dp;
    const pctP = (dp / p0) * 100;
    const dq = (q0 * c * pctP) / 100;
    const q1 = q0 + dq;
    out.push(numQ({
      rng, topic: T4,
      text: `When the price of a good fell from ₦${nfmt(p0)} to ₦${nfmt(p1)}, the quantity demanded rose from ${nfmt(q0)} to ${nfmt(q1)} units. The price elasticity of demand (ignoring the negative sign) is`,
      correct: c,
      wrongs: [dq / dp, c + 1, Math.max(0.5, c - 1), dq / p0],
      explanation: `%ΔQd = ${nfmt(dq)}/${nfmt(q0)} × 100 = ${nfmt(c * pctP)}%; %ΔP = ${dp}/${p0} × 100 = ${nfmt(pctP)}%. PED = ${nfmt(c * pctP)}% ÷ ${nfmt(pctP)}% = ${nfmt(c)}.`,
      difficulty: "HARD",
    }));
  }
  const pesRows = [[10, 2], [25, 3]];
  for (const [dp, c] of pesRows) {
    const dq = c * dp;
    out.push(numQ({
      rng, topic: T4,
      text: `The price of a commodity rises by ${dp}% and the quantity supplied rises by ${dq}%. The price elasticity of supply is`,
      correct: c,
      wrongs: [dq, dp, c + 1, c / 2],
      explanation: `PES = %ΔQs ÷ %ΔP = ${dq}% ÷ ${dp}% = ${nfmt(c)}. Both move together, so PES is positive; ${c > 1 ? "supply is elastic" : c === 1 ? "supply has unitary elasticity" : "supply is inelastic"}.`,
      difficulty: "MEDIUM",
    }));
  }
  {
    const inc = 10, k = 2, f = k * inc;
    out.push(numQ({
      rng, topic: T4,
      text: `When consumers' incomes rose by ${inc}%, the demand for garri fell by ${f}%. The income elasticity of demand for garri is`,
      correct: -k,
      wrongs: [k, -(k + 1), f, k + 2],
      explanation: `Income elasticity = %ΔQd ÷ %ΔY = −${f}% ÷ ${inc}% = ${nfmt(-k)}. The negative sign marks garri as an inferior good: demand falls as income rises.`,
      difficulty: "HARD",
    }));
  }
  {
    const p = 10, c = 3, d = c * p;
    out.push(numQ({
      rng, topic: T4,
      text: `The price of tea rose by ${p}% and the quantity of coffee demanded rose by ${d}%. The cross elasticity of demand for coffee with respect to the price of tea is`,
      correct: c,
      wrongs: [d, -c, c + 1, c * 2],
      explanation: `Cross elasticity = %ΔQd of coffee ÷ %ΔP of tea = ${d}% ÷ ${p}% = ${nfmt(c)}. A positive cross elasticity identifies substitutes — buyers switched from dearer tea to coffee.`,
      difficulty: "MEDIUM",
    }));
  }
  return out;
}

// ═══════════════════════════════════════════════════════════════════════
// 5. Theory of Consumer Behaviour
// ═══════════════════════════════════════════════════════════════════════
const P_CONSUMER = [
  ["Utility", "the satisfaction a consumer derives from consuming a good or service"],
  ["Total utility", "the overall satisfaction from consuming a given number of units of a good"],
  ["Average utility", "total utility divided by the number of units consumed"],
  ["Marginal utility", "the addition to total utility from consuming one more unit of a good"],
  ["Law of diminishing marginal utility", "the principle that the extra satisfaction from successive units of a good declines as more units are consumed"],
  ["Exceptions to the law of diminishing marginal utility", "unusual cases such as money, alcohol and hobbies where extra units may give increasing satisfaction"],
  ["Cardinal utility", "the view that utility can be measured in numerical units"],
  ["Ordinal utility", "the view that utility can only be ranked in order of preference"],
  ["Util", "the imaginary unit in which cardinal utility is measured"],
  ["Disutility", "the dissatisfaction or loss of satisfaction associated with a good"],
  ["Saturation point", "the level of consumption at which total utility is at its maximum and marginal utility is zero"],
  ["Consumer equilibrium", "the situation in which a consumer's spending pattern yields the greatest possible satisfaction"],
  ["Equi-marginal principle", "the rule that utility is maximized when the marginal utility per naira spent is the same for all goods"],
  ["Consumer surplus", "the difference between what a consumer is willing to pay and what he actually pays"],
  ["Indifference curve", "a curve joining combinations of two goods that give a consumer equal satisfaction"],
  ["Budget line", "the line showing all combinations of two goods a consumer can buy with a given income at given prices"],
  ["Marginal rate of substitution", "the amount of one good a consumer gives up for one more unit of another good while keeping satisfaction constant"],
  ["Diamond-water paradox", "the puzzle that water, though essential, is cheaper than diamonds because of marginal valuation"],
  ["Negative marginal utility", "the fall in total utility that follows consumption beyond the saturation point"],
  ["Marginal utility schedule", "a table showing the marginal utility of each successive unit of a good"],
  ["Marginal utility of money", "the satisfaction a consumer obtains from the last naira of his income"],
  ["Income effect", "the change in consumption of a good that results from a change in the consumer's real income"],
];
const HQ_CONSUMER = [
  { text: "The second cup of tea gives a man less satisfaction than the first. This illustrates", correct: "The law of diminishing marginal utility", distractors: ["The law of supply", "Consumer surplus", "The equi-marginal principle"], explanation: "Successive units of the same good yield smaller additions to satisfaction — diminishing marginal utility.", difficulty: "EASY" },
  { text: "Total utility is at its maximum when marginal utility is", correct: "Zero", distractors: ["At its maximum", "Negative", "Equal to price"], explanation: "TU rises while MU is positive, flattens when MU = 0, and falls once MU turns negative.", difficulty: "MEDIUM" },
  { text: "When marginal utility becomes negative, total utility", correct: "Begins to fall", distractors: ["Begins to rise", "Remains constant", "Reaches its maximum"], explanation: "Beyond the saturation point extra units reduce satisfaction, so total utility declines.", difficulty: "MEDIUM" },
  { text: "A consumer buying two goods is in equilibrium when", correct: "MUx/Px = MUy/Py", distractors: ["MUx = MUy", "Px = Py", "TUx = TUy"], explanation: "The equi-marginal principle: the last naira spent on each good must yield equal marginal utility.", difficulty: "HARD" },
  { text: "The difference between what a consumer is willing to pay for a good and what he actually pays is called", correct: "Consumer surplus", distractors: ["Producer surplus", "Economic rent", "Normal profit"], explanation: "Consumer surplus measures the extra satisfaction gained because market price is below willingness to pay.", difficulty: "MEDIUM" },
  { text: "Cardinal utility analysis assumes that utility can be", correct: "Measured in numerical units", distractors: ["Only ranked in order", "Compared easily between different people", "Avoided by rational consumers"], explanation: "Cardinal theory treats utility as measurable in utils; ordinal theory only ranks bundles.", difficulty: "MEDIUM" },
  { text: "An indifference curve shows all combinations of two goods that", correct: "Give the consumer the same level of satisfaction", distractors: ["Cost the same amount of money", "Are equally cheap in the market", "Use the same factors of production"], explanation: "Every point on one indifference curve yields equal satisfaction, so the consumer is indifferent among them.", difficulty: "MEDIUM" },
  { text: "Water is essential for life yet cheap, while diamonds are useless yet dear. This puzzle is explained by", correct: "Marginal utility, since water is abundant and its marginal utility is low", distractors: ["The total utility of diamonds being low", "The high total utility of water", "The equal prices of both goods"], explanation: "Prices reflect marginal, not total, utility: water's abundance makes its marginal utility small.", difficulty: "HARD" },
  { text: "A consumer's budget line will shift outward, parallel to the old one, when", correct: "His income rises while prices are unchanged", distractors: ["The price of one good rises", "His income falls", "His tastes change"], explanation: "With unchanged prices, higher income allows more of both goods — an outward parallel shift of the budget line.", difficulty: "MEDIUM" },
  { text: "A consumer will buy an additional unit of a good so long as", correct: "Its marginal utility is greater than the price he must pay", distractors: ["Its total utility is falling", "Its marginal utility is negative", "Its price is above its average utility"], explanation: "Buying continues while the satisfaction from the extra unit exceeds the satisfaction given up in money (its price).", difficulty: "HARD" },
];
function calcUtility(rng) {
  const out = [];
  const tuRows = [
    { mus: [40, 30, 20, 10], n: 3 },
    { mus: [30, 25, 20, 15], n: 4 },
  ];
  for (const { mus, n } of tuRows) {
    const tu = mus.slice(0, n).reduce((a, b) => a + b, 0);
    out.push(numQ({
      rng, topic: T5,
      text: `The marginal utilities of the 1st to 4th cups of tea a man drinks are ${mus.join(", ")} utils. His total utility from ${n} cups is`,
      correct: tu,
      wrongs: [mus[n - 1], mus.reduce((a, b) => a + b, 0), tu + mus[n - 1], tu - mus[n - 1]],
      explanation: `Total utility is the sum of marginal utilities: ${mus.slice(0, n).join(" + ")} = ${tu} utils. The falling marginal utilities illustrate diminishing marginal utility.`,
      difficulty: "MEDIUM",
    }));
  }
  const muRows = [
    { tus: [40, 70, 90], n: 2 },
    { tus: [50, 75, 90], n: 3 },
  ];
  for (const { tus, n } of muRows) {
    const mu = tus[n - 1] - tus[n - 2];
    const ord = n === 2 ? "2nd" : "3rd";
    out.push(numQ({
      rng, topic: T5,
      text: `A consumer's total utility from 1, 2 and 3 units of a good is ${tus.join(", ")} utils. The marginal utility of the ${ord} unit is`,
      correct: mu,
      wrongs: [tus[n - 1], tus[0], mu + 5, mu - 5],
      explanation: `Marginal utility = ${tus[n - 1]} − ${tus[n - 2]} = ${mu} utils — the addition to total utility from that unit.`,
      difficulty: "MEDIUM",
    }));
  }
  const auRows = [[60, 3], [120, 4]];
  for (const [tu, n] of auRows) {
    out.push(numQ({
      rng, topic: T5,
      text: `A consumer obtains a total utility of ${tu} utils from ${n} units of a good. The average utility per unit is`,
      correct: tu / n,
      wrongs: [tu, tu - n, (tu / n) * 2, (tu / n) / 2],
      explanation: `Average utility = total utility ÷ units = ${tu} ÷ ${n} = ${nfmt(tu / n)} utils per unit.`,
      difficulty: "EASY",
    }));
  }
  const csRows = [[90, 10], [120, 15]];
  for (const [w0, d] of csRows) {
    const ws = [w0, w0 - d, w0 - 2 * d];
    const p = ws[2];
    const cs = 3 * d;
    out.push(numQ({
      rng, topic: T5,
      text: `Three buyers are willing to pay ₦${nfmt(ws[0])}, ₦${nfmt(ws[1])} and ₦${nfmt(ws[2])} for a unit of a good that sells at ₦${nfmt(p)}. Their total consumer surplus is`,
      correct: cs,
      wrongs: [2 * d, d, w0, 4 * d],
      explanation: `Consumer surplus = total willingness to pay − actual payment = (${nfmt(ws[0])} + ${nfmt(ws[1])} + ${nfmt(ws[2])}) − (3 × ${nfmt(p)}) = ₦${nfmt(cs)}. The third buyer pays exactly his valuation, so he earns no surplus.`,
      difficulty: "HARD",
    }));
  }
  return out;
}

// ═══════════════════════════════════════════════════════════════════════
// 6. Theory of Production
// ═══════════════════════════════════════════════════════════════════════
const P_PROD = [
  ["Production", "the creation of goods and services to satisfy human wants"],
  ["Factors of production", "the resources of land, labour, capital and enterprise combined to produce goods and services"],
  ["Land", "all free gifts of nature used in production, including soil, forests, minerals and water"],
  ["Labour", "the physical and mental effort of human beings used in production"],
  ["Fixed capital", "man-made assets such as machines, tools and buildings used repeatedly in production"],
  ["Entrepreneur", "the factor that organizes the other factors, takes decisions and bears the risks of production"],
  ["Rent", "the reward for the use of land"],
  ["Wages", "the reward for the services of labour"],
  ["Interest", "the reward for the use of capital"],
  ["Reward for enterprise", "profit, what remains for the entrepreneur after all other factors have been paid"],
  ["Division of labour", "the breaking down of production into stages, each performed by a different worker"],
  ["Specialisation", "the concentration of a worker, firm or country on what it can produce best"],
  ["Total product", "the total output produced by a given number of units of a variable factor"],
  ["Average product", "total product divided by the number of units of the variable factor employed"],
  ["Marginal product", "the addition to total product from using one more unit of the variable factor"],
  ["Law of variable proportions", "the law that as more units of a variable factor are added to fixed factors, marginal product eventually declines"],
  ["Fixed factor", "a factor whose quantity cannot be changed in the short run"],
  ["Variable factor", "a factor whose quantity can be varied with the level of output"],
  ["Short run", "the period of production in which at least one factor is fixed"],
  ["Long run", "the period of production in which all factors can be varied"],
  ["Economies of scale", "the reductions in average cost that come from producing on a larger scale"],
  ["Diseconomies of scale", "the rises in average cost that come when a firm becomes too large to manage efficiently"],
  ["Internal economies", "cost savings enjoyed by a firm as a result of its own expansion"],
  ["External economies", "cost savings that all firms in an industry enjoy as the industry grows"],
];
const HQ_PROD = [
  { text: "Which of the following is NOT regarded as a factor of production in economics?", correct: "Money", distractors: ["Land", "Labour", "Capital"], explanation: "Money is only a means of exchange; the factors are land, labour, capital and enterprise.", difficulty: "MEDIUM" },
  { text: "One major advantage of division of labour is that it", correct: "Increases output and saves time", distractors: ["Makes work monotonous", "Reduces the use of machines", "Increases the cost of training"], explanation: "Repeating one task builds speed and skill, raising total output — though it can make work monotonous.", difficulty: "EASY" },
  { text: "A major disadvantage of division of labour is that workers", correct: "May become bored repeating one task", distractors: ["Become highly skilled in many trades", "Produce goods of lower quality", "Take longer to finish goods"], explanation: "Endless repetition of one operation causes monotony and loss of job satisfaction.", difficulty: "EASY" },
  { text: "Which factor of production earns interest as its reward?", correct: "Capital", distractors: ["Land", "Labour", "Entrepreneurship"], explanation: "The factor rewards are rent (land), wages (labour), interest (capital) and profit (enterprise).", difficulty: "EASY" },
  { text: "When the marginal product of a variable factor becomes negative, total product", correct: "Is falling", distractors: ["Is rising", "Is at its maximum", "Is constant"], explanation: "A negative MP means each extra worker reduces output, so TP must be declining.", difficulty: "HARD" },
  { text: "An improvement in roads and electricity that lowers costs for all firms in an industrial estate is an example of", correct: "External economies of scale", distractors: ["Internal economies of scale", "Diseconomies of scale", "Diminishing returns"], explanation: "External economies benefit every firm in the area as the industry or region grows.", difficulty: "HARD" },
  { text: "In the short run, which of the following is fixed?", correct: "The size of the factory building", distractors: ["The number of workers hired", "The quantity of raw materials", "The amount of electricity used"], explanation: "The short run is defined by at least one fixed factor — typically plant size; labour and materials can vary.", difficulty: "MEDIUM" },
  { text: "Nigeria is a major exporter of crude oil mainly because it", correct: "Is relatively abundantly endowed with petroleum deposits", distractors: ["Has the world's largest labour force", "Has the best technology in the world", "Subsidizes all imports"], explanation: "Countries tend to specialize in goods based on the natural resources they possess in relative abundance.", difficulty: "MEDIUM" },
  { text: "The law of variable proportions (diminishing returns) applies only in the", correct: "Short run, when at least one factor is fixed", distractors: ["Long run, when all factors vary", "Market period", "Household rather than the firm"], explanation: "Diminishing returns arise because a variable factor is added to a fixed factor — a short-run situation.", difficulty: "HARD" },
  { text: "The extent to which division of labour can be practised is limited mainly by", correct: "The size of the market for the product", distractors: ["The age of the entrepreneur", "The number of public holidays", "The colour of the firm's products"], explanation: "Adam Smith showed that specialization can only go as far as the market demand for the output allows.", difficulty: "HARD" },
];
function calcProduction(rng) {
  const out = [];
  const incSets = [[10, 20, 40, 20, 10], [20, 40, 70, 40, 20], [10, 30, 60, 30, 10]];
  const tpsOf = (incs) => {
    const tps = [];
    let s = 0;
    for (const inc of incs) { s += inc; tps.push(s); }
    return tps;
  };
  const mpNs = [4, 4, 3];
  for (let i = 0; i < 3; i++) {
    const incs = incSets[i];
    const n = mpNs[i];
    const tps = tpsOf(incs);
    const mp = tps[n - 1] - tps[n - 2];
    out.push(numQ({
      rng, topic: T6,
      text: `A farm's total output with 1, 2, 3, 4 and 5 workers is ${tps.join(", ")} bags respectively. The marginal product of the ${n}th worker is`,
      correct: mp,
      wrongs: [tps[n - 1], incs[n - 2], incs[n], tps[n - 2]],
      explanation: `Marginal product = change in total product = ${tps[n - 1]} − ${tps[n - 2]} = ${mp} bags — the extra output from the ${n}th worker.`,
      difficulty: "MEDIUM",
    }));
  }
  for (let i = 0; i < 3; i++) {
    const incs = incSets[i];
    const tps = tpsOf(incs);
    const ap = tps[4] / 5;
    out.push(numQ({
      rng, topic: T6,
      text: `With 1, 2, 3, 4 and 5 workers a firm's total product is ${tps.join(", ")} units. The average product of the 5 workers is`,
      correct: ap,
      wrongs: [tps[4], incs[4], ap + 4, ap - 4],
      explanation: `Average product = total product ÷ number of workers = ${tps[4]} ÷ 5 = ${ap} units per worker.`,
      difficulty: "MEDIUM",
    }));
  }
  const tpRows = [[10, 20, 30, 20, 10], [20, 30, 50, 40, 30]];
  for (const mps of tpRows) {
    const tp3 = mps[0] + mps[1] + mps[2];
    out.push(numQ({
      rng, topic: T6,
      text: `The marginal products of the 1st to 5th workers hired by a firm are ${mps.join(", ")} units. The total product of 3 workers is`,
      correct: tp3,
      wrongs: [mps[0] + mps[1], mps[2], mps[0] + mps[1] + mps[2] + mps[3], mps[1] + mps[2]],
      explanation: `Total product is the sum of marginal products: ${mps[0]} + ${mps[1]} + ${mps[2]} = ${tp3} units.`,
      difficulty: "MEDIUM",
    }));
  }
  const apLists = [
    { tps: [60, 140, 240, 300], n: 3 },
    { tps: [50, 120, 210, 280], n: 4 },
  ];
  for (const { tps, n } of apLists) {
    out.push(numQ({
      rng, topic: T6,
      text: `A workshop's total product with 1, 2, 3 and 4 workers is ${tps.join(", ")} units. The average product of ${n} workers is`,
      correct: tps[n - 1] / n,
      wrongs: [tps[n - 1], tps[n - 1] - tps[n - 2], (tps[n - 1] / n) * 2, tps[0]],
      explanation: `Average product = total product ÷ workers = ${tps[n - 1]} ÷ ${n} = ${nfmt(tps[n - 1] / n)} units per worker.`,
      difficulty: "MEDIUM",
    }));
  }
  return out;
}

// ═══════════════════════════════════════════════════════════════════════
// 7. Cost and Revenue Concepts
// ═══════════════════════════════════════════════════════════════════════
const P_COSTREV = [
  ["Fixed cost", "a cost that does not change with the level of output in the short run"],
  ["Variable cost", "a cost that rises as more units of output are produced"],
  ["Total cost", "the sum of total fixed cost and total variable cost at each level of output"],
  ["Total fixed cost", "the spending on fixed inputs such as rent and machinery, incurred even when output is zero"],
  ["Total variable cost", "the total spending on inputs such as labour and raw materials that varies with output"],
  ["Average cost", "total cost divided by the number of units produced"],
  ["Average fixed cost", "total fixed cost divided by the number of units produced"],
  ["Average variable cost", "total variable cost divided by the number of units produced"],
  ["Marginal cost", "the addition to total cost of producing one more unit of output"],
  ["Total revenue", "the total receipts of a firm from selling its output, price multiplied by quantity sold"],
  ["Average revenue", "total revenue divided by the quantity sold, which equals the price of the good"],
  ["Marginal revenue", "the addition to total revenue from selling one more unit of output"],
  ["Profit", "the excess of total revenue over total cost"],
  ["Loss", "the shortfall that occurs when total cost exceeds total revenue"],
  ["Normal profit", "the minimum profit required to keep an entrepreneur in a particular line of business"],
  ["Abnormal profit", "profit earned above the normal level, also called supernormal profit"],
  ["Break-even point", "the level of output at which total revenue exactly equals total cost"],
  ["Explicit cost", "actual monetary payments a firm makes to outside suppliers of inputs"],
  ["Implicit cost", "the opportunity cost of using resources the firm already owns"],
  ["Semi-variable cost", "a cost that has a fixed element and also a variable element, such as an electricity bill"],
  ["Overhead costs", "another name for fixed costs such as rent, insurance and permanent staff salaries"],
  ["Depreciation", "the fall in the value of a fixed asset through wear and tear over time"],
  ["Unit cost", "another name for average cost, the cost of producing a single unit of output"],
  ["Revenue", "the money a firm receives from the sale of its goods and services"],
];
const HQ_COSTREV = [
  { text: "Which of the following is a fixed cost to a baker?", correct: "The monthly rent of the bakery shop", distractors: ["The cost of flour used daily", "Wages of casual workers hired per batch", "The cost of firewood used in the oven"], explanation: "Rent must be paid regardless of how many loaves are baked, so it is a fixed (overhead) cost.", difficulty: "EASY" },
  { text: "Which of the following costs is zero when a firm produces no output at all?", correct: "Total variable cost", distractors: ["Total fixed cost", "Rent on the factory", "Insurance premium"], explanation: "Variable costs like raw materials are only incurred when production takes place; fixed costs must still be paid.", difficulty: "EASY" },
  { text: "The marginal cost of the 10th unit is best described as", correct: "The addition to total cost of producing that 10th unit", distractors: ["The total cost of all 10 units divided by 10", "The cost of the fixed inputs only", "The fall in average revenue from selling it"], explanation: "Marginal cost = change in total cost when one more unit is produced, not an average over all units.", difficulty: "MEDIUM" },
  { text: "When all units of a good sell at the same price, average revenue is always equal to", correct: "The price of the good", distractors: ["Marginal cost", "Average fixed cost", "Total profit"], explanation: "AR = total revenue ÷ quantity = (price × quantity) ÷ quantity = price.", difficulty: "MEDIUM" },
  { text: "A firm maximizes profit by producing the level of output at which", correct: "Marginal revenue equals marginal cost", distractors: ["Total revenue is highest", "Average cost is lowest", "Fixed cost is fully covered"], explanation: "Beyond MR = MC, extra units cost more than they earn; before it, extra units add more revenue than cost.", difficulty: "HARD" },
  { text: "At the break-even level of output, a firm earns", correct: "Normal profit only", distractors: ["Abnormal profit", "A loss equal to fixed cost", "Zero revenue"], explanation: "When total revenue exactly covers total cost, the entrepreneur earns just the minimum reward to stay in business.", difficulty: "MEDIUM" },
  { text: "As output increases, average fixed cost", correct: "Falls continuously because fixed cost is spread over more units", distractors: ["Rises continuously with output", "Stays the same at all outputs", "First rises and then falls"], explanation: "AFC = TFC ÷ Q; with TFC constant, a larger denominator always gives a smaller average.", difficulty: "MEDIUM" },
  { text: "A trader uses his own shop instead of renting it out for ₦200,000 a year. The ₦200,000 forgone is an example of", correct: "An implicit cost", distractors: ["An explicit cost", "A semi-variable cost", "An overhead cost"], explanation: "Implicit costs are opportunity costs of self-owned resources; no money actually changes hands.", difficulty: "MEDIUM" },
  { text: "A firm sells every unit of its product at a constant price of ₦50. Its marginal revenue from selling one more unit is", correct: "₦50", distractors: ["₦25", "₦100", "₦0"], explanation: "With a constant price, each extra unit adds exactly the price to total revenue, so MR = AR = ₦50.", difficulty: "MEDIUM" },
  { text: "Which of the following distinguishes explicit from implicit costs?", correct: "Explicit costs involve direct money payments while implicit costs do not", distractors: ["Explicit costs are always larger than implicit costs", "Implicit costs appear in the account book as outlays", "Explicit costs vary with output while implicit costs never change"], explanation: "Explicit costs are recorded payments to outsiders; implicit costs are forgone returns on self-owned resources.", difficulty: "HARD" },
];
function calcCostRevenue(rng) {
  const out = [];
  const tvcRows = [[9000, 4000, 3], [14000, 6000, 4], [21000, 9000, 5]];
  for (const [tc, tfc, units] of tvcRows) {
    out.push(numQ({
      rng, topic: T7,
      text: `A firm's total cost of producing ${units} units is ₦${nfmt(tc)}, and its total fixed cost is ₦${nfmt(tfc)}. Its total variable cost is`,
      correct: tc - tfc,
      wrongs: [tc, tfc, tc + tfc, tc - tfc * 2],
      explanation: `TVC = TC − TFC = ${nfmt(tc)} − ${nfmt(tfc)} = ₦${nfmt(tc - tfc)}. Fixed cost must be paid anyway; the rest of total cost varies with output.`,
      difficulty: "MEDIUM",
    }));
  }
  const acRows = [[12000, 300], [24000, 400], [9000, 200]];
  for (const [tc, q] of acRows) {
    out.push(numQ({
      rng, topic: T7,
      text: `The total cost of producing ${nfmt(q)} units of a product is ₦${nfmt(tc)}. The average cost per unit is`,
      correct: tc / q,
      wrongs: [tc, (tc / q) * 2, tc - q, tc / (q / 2)],
      explanation: `Average cost = total cost ÷ output = ${nfmt(tc)} ÷ ${nfmt(q)} = ₦${nfmt(tc / q)} per unit.`,
      difficulty: "EASY",
    }));
  }
  const mcRows = [[5000, 5450, 10, 11], [8000, 8420, 20, 21]];
  for (const [tc1, tc2, n1, n2] of mcRows) {
    out.push(numQ({
      rng, topic: T7,
      text: `A firm's total cost of producing ${n1} units is ₦${nfmt(tc1)}, and of producing ${n2} units is ₦${nfmt(tc2)}. The marginal cost of the ${n2}th unit is`,
      correct: tc2 - tc1,
      wrongs: [tc1, tc2, tc1 / n1, tc2 / n2],
      explanation: `Marginal cost = change in total cost = ${nfmt(tc2)} − ${nfmt(tc1)} = ₦${nfmt(tc2 - tc1)}, the cost of that one extra unit.`,
      difficulty: "MEDIUM",
    }));
  }
  const afcRows = [[6000, 200], [8000, 320]];
  for (const [tfc, q] of afcRows) {
    out.push(numQ({
      rng, topic: T7,
      text: `A factory pays a total fixed cost of ₦${nfmt(tfc)} and produces ${nfmt(q)} units. Its average fixed cost per unit is`,
      correct: tfc / q,
      wrongs: [tfc, (tfc / q) * 2, tfc / (q * 2), tfc - q],
      explanation: `AFC = TFC ÷ output = ${nfmt(tfc)} ÷ ${nfmt(q)} = ₦${nfmt(tfc / q)}. Fixed cost per unit falls as output rises.`,
      difficulty: "MEDIUM",
    }));
  }
  const trRows = [[250, 40], [180, 60]];
  for (const [p, q] of trRows) {
    out.push(numQ({
      rng, topic: T7,
      text: `A trader sells ${nfmt(q)} bags of rice at ₦${nfmt(p)} per bag. His total revenue is`,
      correct: p * q,
      wrongs: [p, q, p * q / 2, p + q],
      explanation: `Total revenue = price × quantity sold = ${nfmt(p)} × ${nfmt(q)} = ₦${nfmt(p * q)}.`,
      difficulty: "EASY",
    }));
  }
  const profitRows = [[18000, 14500], [25600, 21000]];
  for (const [tr, tc] of profitRows) {
    out.push(numQ({
      rng, topic: T7,
      text: `A firm's total revenue is ₦${nfmt(tr)} and its total cost is ₦${nfmt(tc)}. Its profit is`,
      correct: tr - tc,
      wrongs: [tr, tc, tr + tc, tr - tc * 2],
      explanation: `Profit = total revenue − total cost = ${nfmt(tr)} − ${nfmt(tc)} = ₦${nfmt(tr - tc)}.`,
      difficulty: "EASY",
    }));
  }
  {
    const tr = 9000, tc = 10500;
    out.push(mkQ({
      topic: T7,
      text: `A farmer's total revenue from his poultry is ₦${nfmt(tr)} while total cost is ₦${nfmt(tc)}. The farmer makes`,
      correct: `A loss of ₦${nfmt(tc - tr)}`,
      distractors: [`A profit of ₦${nfmt(tc - tr)}`, `A loss of ₦${nfmt(tc)}`, `A profit of ₦${nfmt(tr)}`],
      explanation: `Total cost (${nfmt(tc)}) exceeds total revenue (${nfmt(tr)}) by ₦${nfmt(tc - tr)}, so the firm suffers a loss.`,
      difficulty: "MEDIUM",
    }));
  }
  const mrRows = [[6000, 6900, 5, 6], [5000, 5600, 8, 9]];
  for (const [tr1, tr2, n1, n2] of mrRows) {
    out.push(numQ({
      rng, topic: T7,
      text: `A firm's total revenue from selling ${n1} units is ₦${nfmt(tr1)}, and from selling ${n2} units is ₦${nfmt(tr2)}. The marginal revenue of the ${n2}th unit is`,
      correct: tr2 - tr1,
      wrongs: [tr1, tr2, tr2 / n2, tr1 / n1],
      explanation: `Marginal revenue = ΔTR = ${nfmt(tr2)} − ${nfmt(tr1)} = ₦${nfmt(tr2 - tr1)}, the addition to revenue from that unit.`,
      difficulty: "MEDIUM",
    }));
  }
  return out;
}

// ═══════════════════════════════════════════════════════════════════════
// 8. Market Structures
// ═══════════════════════════════════════════════════════════════════════
const P_MARKET = [
  ["Perfect competition", "a market with many buyers and sellers of an identical product, perfect knowledge and free entry"],
  ["Monopoly", "a market in which a single seller controls the supply of a good that has no close substitutes"],
  ["Monopolistic competition", "a market with many sellers of slightly differentiated products and easy entry of new firms"],
  ["Oligopoly", "a market dominated by a few large interdependent firms"],
  ["Price taker", "a firm too small to influence the market price, which must accept the ruling price"],
  ["Price maker", "a firm with enough market power to set its own price"],
  ["Barriers to entry", "obstacles such as huge capital requirements that keep new firms out of an industry"],
  ["Homogeneous goods", "products that are identical in every respect, so buyers have no preference among sellers"],
  ["Product differentiation", "making a product appear different from rivals' products through branding, quality or packaging"],
  ["Non-price competition", "rivalry through advertising, packaging and after-sales service rather than price cuts"],
  ["Collusion", "agreement among firms, open or secret, to fix prices or share the market"],
  ["Cartel", "a formal association of producers that agrees on common prices and output quotas"],
  ["Duopoly", "a market with only two sellers"],
  ["Monopsony", "a market with only one buyer of a good or service"],
  ["Natural monopoly", "an industry in which one firm can supply the whole market more cheaply than several firms could"],
  ["Price discrimination", "charging different prices to different buyers for the same good or service"],
  ["Perfect knowledge", "the assumption that all buyers and sellers in a market know every ruling price"],
  ["Freedom of entry and exit", "the absence of obstacles preventing firms from entering or leaving an industry"],
  ["Interdependence", "the situation in oligopoly where each firm's decisions depend on its rivals' likely reactions"],
  ["Price leadership", "the oligopoly practice in which one dominant firm sets the price and the others follow"],
  ["Market structure", "the organizational characteristics of a market, such as the number of sellers and ease of entry"],
  ["Advertising", "paid communication used to persuade consumers to buy a firm's product"],
  ["Monopoly profit", "the supernormal profit a monopolist can earn even in the long run because entry is blocked"],
  ["Conglomerate", "a large firm made up of several businesses in unrelated industries"],
];
const HQ_MARKET = [
  { text: "Which of the following is NOT a feature of perfect competition?", correct: "Each firm advertises heavily to distinguish its brand", distractors: ["A large number of buyers and sellers", "Homogeneous products", "Free entry and exit of firms"], explanation: "Under perfect competition products are identical and buyers know all prices, so advertising by individual firms is pointless.", difficulty: "MEDIUM" },
  { text: "A farmer growing maize can sell any quantity he wishes at the ruling market price. He is therefore a", correct: "Price taker", distractors: ["Price maker", "Monopolist", "Oligopolist"], explanation: "With many sellers of an identical product, one farmer's output cannot affect the price — he simply takes it.", difficulty: "EASY" },
  { text: "The demand curve (AR curve) facing an individual firm under perfect competition is", correct: "Perfectly elastic (horizontal)", distractors: ["Perfectly inelastic (vertical)", "Downward sloping like the market demand", "Upward sloping"], explanation: "The firm can sell any quantity at the market price but nothing above it, so its AR curve is horizontal.", difficulty: "MEDIUM" },
  { text: "A situation in which one firm supplies the whole market for electricity transmission in a country is an example of", correct: "Monopoly", distractors: ["Oligopoly", "Monopolistic competition", "Perfect competition"], explanation: "A single supplier with no close substitutes and high barriers to entry is a monopoly, typical of public utilities.", difficulty: "EASY" },
  { text: "A monopolist can continue to earn abnormal profit in the long run mainly because", correct: "Barriers prevent new firms from entering the industry", distractors: ["He produces at the lowest possible cost", "Government fixes his selling price", "His product has many close substitutes"], explanation: "Under monopoly, entry barriers such as patents and huge capital keep rivals out, protecting long-run supernormal profit.", difficulty: "MEDIUM" },
  { text: "A key feature of oligopoly is that each firm", correct: "Takes account of its rivals' likely reactions when setting price or output", distractors: ["Produces a perfectly homogeneous product with no branding", "Is too small to affect the market price", "Earns only normal profit always"], explanation: "With few large sellers, each firm's best decision depends on how competitors respond — the essence of interdependence.", difficulty: "MEDIUM" },
  { text: "Firms in monopolistic competition compete mainly through", correct: "Product differentiation and advertising", distractors: ["Uniform pricing fixed by the government", "Perfect homogeneity of their products", "Complete absence of substitutes"], explanation: "Each seller gives its product a distinct identity — branding, quality, packaging — so buyers do not see them as identical.", difficulty: "MEDIUM" },
  { text: "OPEC, which agrees on crude oil prices and output quotas among member countries, is an example of", correct: "A cartel", distractors: ["A trade union", "A monopsony", "A consumers' cooperative"], explanation: "A cartel is a formal agreement among independent producers to fix price and output — exactly what OPEC does.", difficulty: "EASY" },
  { text: "Price discrimination is possible only when the seller", correct: "Can separate buyers into groups and prevent resale between them", distractors: ["Faces perfect competition in the market", "Produces a homogeneous product", "Has no knowledge of buyers' demand"], explanation: "Different prices persist only if markets can be kept apart, so cheap buyers cannot resell to dearer buyers.", difficulty: "HARD" },
  { text: "An example of monopolistic competition is", correct: "The market for handkerchiefs sold by many tailors under different brand names", distractors: ["The national electricity transmission network", "The market for crude oil dominated by a few big exporters", "A village with only one borehole for water"], explanation: "Many sellers of broadly similar but branded products with easy entry — the hallmark of monopolistic competition.", difficulty: "MEDIUM" },
];
function calcMarket(rng) {
  const out = [];
  const profitRows = [[12000, 8000], [9500, 7000]];
  for (const [tr, tc] of profitRows) {
    out.push(numQ({
      rng, topic: T8,
      text: `A monopolist sells output worth ₦${nfmt(tr)} total revenue while its total cost is ₦${nfmt(tc)}. Its abnormal profit is`,
      correct: tr - tc,
      wrongs: [tr, tc, tr + tc, (tr - tc) * 2],
      explanation: `Abnormal profit = TR − TC = ${nfmt(tr)} − ${nfmt(tc)} = ₦${nfmt(tr - tc)}. Because entry is blocked, the monopolist keeps such profit in the long run.`,
      difficulty: "MEDIUM",
    }));
  }
  const arRows = [[16000, 200], [18000, 300]];
  for (const [tr, q] of arRows) {
    out.push(numQ({
      rng, topic: T8,
      text: `A firm earns total revenue of ₦${nfmt(tr)} from selling ${nfmt(q)} units. Since all units sold at one price, the price (average revenue) per unit is`,
      correct: tr / q,
      wrongs: [tr, q, (tr / q) * 2, tr - q],
      explanation: `AR = TR ÷ Q = ${nfmt(tr)} ÷ ${nfmt(q)} = ₦${nfmt(tr / q)}. When one price rules, average revenue is that price.`,
      difficulty: "MEDIUM",
    }));
  }
  const mrRows = [[3200, 3800], [5000, 5700]];
  for (const [tr1, tr2] of mrRows) {
    out.push(numQ({
      rng, topic: T8,
      text: `A firm's total revenue from selling 4 units is ₦${nfmt(tr1)} and from selling 5 units is ₦${nfmt(tr2)}. The marginal revenue of the 5th unit is`,
      correct: tr2 - tr1,
      wrongs: [tr1, tr2, tr2 / 5, tr1 / 4],
      explanation: `MR = ΔTR = ${nfmt(tr2)} − ${nfmt(tr1)} = ₦${nfmt(tr2 - tr1)}. A firm maximizes profit where this MR equals marginal cost.`,
      difficulty: "MEDIUM",
    }));
  }
  return out;
}

// ═══════════════════════════════════════════════════════════════════════
// 9. Business Organizations
// ═══════════════════════════════════════════════════════════════════════
const P_BUSINESS = [
  ["Sole proprietorship", "a business owned and controlled by one person who bears all risks and keeps all profits"],
  ["Partnership", "a business owned by between two and twenty persons who share capital, risks and profits"],
  ["Private limited company", "a company whose shares are not offered to the general public for subscription"],
  ["Public limited company", "a company whose shares are freely sold to the public through the stock exchange"],
  ["Limited liability", "the principle that a shareholder can lose only the money he invested, not his personal property"],
  ["Unlimited liability", "the legal position in which an owner's personal property can be used to pay business debts"],
  ["Cooperative society", "a voluntary association of members who pool resources and share surplus according to patronage"],
  ["Public corporation", "a business enterprise owned and controlled by government to provide essential services"],
  ["Deed of partnership", "the written agreement stating the rights, duties and profit shares of partners"],
  ["Memorandum of association", "the document that states a company's name, objectives and authorized share capital"],
  ["Articles of association", "the document containing the internal rules for running a company"],
  ["Shareholder", "a person who owns shares in a company and is entitled to dividends and voting rights"],
  ["Shares", "the units into which the ownership capital of a company is divided"],
  ["Debenture", "a loan certificate issued by a company that pays fixed interest and is secured on its assets"],
  ["Dividend", "the part of a company's profit shared out to shareholders in proportion to their holdings"],
  ["Retained profit", "profit kept in the business instead of being distributed, used to finance expansion"],
  ["Trade credit", "an arrangement allowing a business to obtain goods now and pay the supplier later"],
  ["Bank overdraft", "a facility that lets a current-account holder withdraw more than the balance up to an agreed limit"],
  ["Leasing", "obtaining the use of equipment by paying periodic rent instead of buying it"],
  ["Hire purchase", "paying for goods in instalments while using them, with ownership passing on the final payment"],
  ["Ordinary shares", "shares that carry variable dividends and full voting rights in a company"],
  ["Preference shares", "shares that pay a fixed dividend before ordinary shares and usually carry no voting rights"],
  ["Franchise", "a licence allowing one party to trade under another's name and business system for a fee"],
  ["Legal personality", "the status of a company as an artificial person that can own property, sue and be sued"],
];
const HQ_BUSINESS = [
  { text: "One major advantage of the sole proprietorship is that the owner", correct: "Takes all the profits and makes quick decisions", distractors: ["Enjoys limited liability", "Can raise capital by selling shares", "Is taxed as a limited company"], explanation: "The sole trader keeps all profit and decides alone, giving speed and flexibility in management.", difficulty: "EASY" },
  { text: "The greatest disadvantage of the sole proprietorship is", correct: "Unlimited liability of the owner", distractors: ["Excessive government control", "Delay in decision-making", "The compulsory audit of accounts"], explanation: "If the business fails, the owner's private property can be sold to settle business debts.", difficulty: "EASY" },
  { text: "The maximum number of persons allowed in an ordinary partnership under Nigerian law is", correct: "20", distractors: ["10", "50", "100"], explanation: "Ordinary partnerships may have between 2 and 20 partners; banking partnerships have fewer members.", difficulty: "MEDIUM" },
  { text: "The document that states how profits and losses are to be shared among partners is the", correct: "Deed of partnership", distractors: ["Memorandum of association", "Articles of association", "Certificate of incorporation"], explanation: "The deed of partnership is the agreement covering capital, duties, salaries and the profit-sharing ratio of partners.", difficulty: "MEDIUM" },
  { text: "A distinguishing feature of a cooperative society is that", correct: "Each member has one vote regardless of shares held", distractors: ["Surplus is shared strictly according to capital contributed", "Membership is limited to twenty persons", "It is owned by the government"], explanation: "Cooperatives run democratically on the one-member-one-vote principle, and surplus goes out as patronage dividends.", difficulty: "MEDIUM" },
  { text: "The primary objective of a public corporation is to", correct: "Provide essential services to the public", distractors: ["Maximize profits for shareholders", "Compete with private firms for luxury markets", "Avoid paying taxes"], explanation: "Public corporations supply essential utilities and services, often at subsidized prices, rather than pursuing maximum profit.", difficulty: "EASY" },
  { text: "Which source of finance is available ONLY to a public limited company?", correct: "Selling shares to the general public through the stock exchange", distractors: ["Retained profit", "Trade credit from suppliers", "Bank overdraft"], explanation: "Only a public (quoted) company may invite the general public to subscribe to its shares.", difficulty: "MEDIUM" },
  { text: "Debenture holders of a company are", correct: "Creditors who receive a fixed interest whether or not the company makes profit", distractors: ["Owners who receive dividends out of profit", "Directors elected at the annual general meeting", "Employees paid from revenue"], explanation: "A debenture is a loan to the company; interest must be paid even in loss years, ahead of any dividend.", difficulty: "MEDIUM" },
  { text: "Limited liability encourages people to invest in companies mainly because investors", correct: "Risk losing only the amount they invested", distractors: ["Receive guaranteed dividends every year", "Can directly manage the company's daily affairs", "Pay no taxes on their shares"], explanation: "Because private property is protected beyond the sum invested, shareholders are willing to finance risky ventures.", difficulty: "MEDIUM" },
  { text: "The main difference between a private and a public limited company is that the private company", correct: "Does not offer its shares to the general public", distractors: ["Has no shareholders", "Cannot own property in its own name", "Pays no company tax"], explanation: "A private limited company restricts share transfers to members; a public limited company invites the public to subscribe.", difficulty: "MEDIUM" },
  { text: "A trader buys goods from a wholesaler with an agreement to pay after 60 days. This source of finance is", correct: "Trade credit", distractors: ["Hire purchase", "A bank overdraft", "Leasing"], explanation: "Buying now and paying the supplier later is trade credit, a common short-term source for small businesses.", difficulty: "EASY" },
  { text: "Farmers who pool their resources to buy inputs and sell their produce together have formed a", correct: "Cooperative society", distractors: ["Partnership", "Public corporation", "Franchise"], explanation: "Pooling resources for members' mutual benefit, with surplus shared by patronage, defines a cooperative society.", difficulty: "EASY" },
];

// ═══════════════════════════════════════════════════════════════════════
// 10. Money and Inflation
// ═══════════════════════════════════════════════════════════════════════
const P_MONEY = [
  ["Money", "anything generally accepted in payment for goods and services and in settlement of debts"],
  ["Barter", "the direct exchange of goods for goods without the use of money"],
  ["Double coincidence of wants", "the barter requirement that each trader must want exactly what the other offers"],
  ["Medium of exchange", "the function of money as the accepted intermediary in all transactions"],
  ["Measure of value", "the function of money as the common unit in which prices and values are expressed"],
  ["Store of value", "the function of money that allows purchasing power to be carried from the present to the future"],
  ["Standard of deferred payment", "the function of money that makes contracts for future payment possible"],
  ["Acceptability", "the quality of money that makes everyone willing to take it in settlement"],
  ["Portability", "the quality that money can be carried about conveniently from place to place"],
  ["Durability", "the quality that money lasts long without wearing out"],
  ["Divisibility", "the quality that money can be split into smaller units for small transactions"],
  ["Recognizability", "the quality that money is easily identified and difficult to counterfeit"],
  ["Legal tender", "money that the law requires creditors to accept in settlement of debts within the country"],
  ["Token money", "coins and notes whose face value is greater than the value of the metal or paper they contain"],
  ["Commodity money", "money that has value as a good in itself, such as cowrie shells or gold"],
  ["Inflation", "a persistent rise in the general price level, which reduces the value of money"],
  ["Demand-pull inflation", "inflation caused by total demand rising faster than output, as when too much money chases too few goods"],
  ["Cost-push inflation", "inflation caused by rising production costs such as wages and fuel pushing prices up"],
  ["Imported inflation", "inflation arising from rising prices of imported goods such as fuel and machinery"],
  ["Hyperinflation", "extremely rapid inflation that destroys money's usefulness as a store of value"],
  ["Deflation", "a persistent fall in the general price level"],
  ["Purchasing power of money", "the quantity of goods and services that a unit of money can actually buy"],
  ["Debtors", "those who gain during inflation because the real value of what they repay falls"],
  ["Creditors", "those who lose during inflation because the money they receive buys less than it did"],
];
const HQ_MONEY = [
  { text: "A farmer wants yams and offers rice, while the yam seller wants goats, not rice. Their trade fails because of the lack of", correct: "Double coincidence of wants", distractors: ["Legal tender", "Token money", "A measure of value"], explanation: "Barter succeeds only when each trader wants exactly what the other offers — the basic problem money solves.", difficulty: "EASY" },
  { text: "When prices of goods in a shop are displayed in naira, money is serving as a", correct: "Measure of value", distractors: ["Medium of exchange", "Store of value", "Standard of deferred payment"], explanation: "Expressing prices in a common unit shows money's function as a measure (unit) of value.", difficulty: "EASY" },
  { text: "Which of the following is NOT a function of money?", correct: "Directly satisfying human wants by being consumed", distractors: ["Medium of exchange", "Store of value", "Standard of deferred payment"], explanation: "Money is not a consumer good; its functions are exchange, valuation, storing value and settling deferred payments.", difficulty: "MEDIUM" },
  { text: "A ₦1,000 note can be changed into smaller denominations for market purchases. This illustrates the quality of money known as", correct: "Divisibility", distractors: ["Durability", "Portability", "Acceptability"], explanation: "Divisibility means money can be broken into smaller units to match the value of small transactions.", difficulty: "EASY" },
  { text: "During a period of inflation, the greatest gainers are usually", correct: "Debtors who repay fixed sums of money", distractors: ["Creditors who lent at fixed interest", "Pensioners on fixed incomes", "Savers holding cash"], explanation: "Inflation lowers the real value of money, so money repaid buys less — a gain for debtors and a loss for creditors.", difficulty: "MEDIUM" },
  { text: "People living on fixed pensions are hurt most by inflation because", correct: "The purchasing power of their fixed income keeps falling", distractors: ["Their pensions rise faster than prices", "They hold most of their wealth in real assets", "Inflation raises the real value of fixed payments"], explanation: "With a fixed money income, every price rise reduces the quantity of goods the pension can buy.", difficulty: "MEDIUM" },
  { text: "Government printing large sums of money to finance heavy spending while output hardly grows will most likely cause", correct: "Demand-pull inflation", distractors: ["Cost-push inflation", "Deflation", "Imported inflation"], explanation: "Extra money raises total demand against a nearly fixed output — too much money chasing too few goods.", difficulty: "MEDIUM" },
  { text: "A sharp rise in the prices of fuel and transport that forces traders to raise the prices of their goods is an example of", correct: "Cost-push inflation", distractors: ["Demand-pull inflation", "Deflation", "A fall in the general price level"], explanation: "When production and distribution costs rise, sellers pass them on as higher prices — cost-push inflation.", difficulty: "MEDIUM" },
  { text: "Which measure can the central bank use to control inflation?", correct: "Raising the bank rate to discourage borrowing", distractors: ["Printing more currency notes", "Lowering the cash reserve requirement", "Buying securities in large quantities"], explanation: "A higher bank rate makes credit dearer, cutting demand and slowing the rise in the price level.", difficulty: "MEDIUM" },
  { text: "A persistent fall in the general price level, which discourages production and increases unemployment, is known as", correct: "Deflation", distractors: ["Inflation", "Stagnation without price change", "Revaluation"], explanation: "Deflation raises the real burden of debts and cuts demand, so firms lay off workers — the opposite of inflation.", difficulty: "EASY" },
];
function calcMoney(rng) {
  const out = [];
  const cpiRows = [[120, 150], [200, 240], [80, 92]];
  for (const [c1, c2] of cpiRows) {
    const rate = ((c2 - c1) / c1) * 100;
    out.push(numQ({
      rng, topic: T10,
      text: `The consumer price index in a country rose from ${c1} to ${c2} in one year. The rate of inflation for the year is`,
      correct: rate,
      wrongs: [c2 - c1, rate * 2, (c1 / c2) * 100, rate + 10],
      explanation: `Inflation rate = (change in CPI ÷ old CPI) × 100 = (${c2} − ${c1}) ÷ ${c1} × 100 = ${nfmt(rate)}%.`,
      difficulty: "MEDIUM",
    }));
  }
  const ppRows = [[1000, 25], [1000, 100], [1000, 150]];
  for (const [sum, pct] of ppRows) {
    const value = sum * 100 / (100 + pct);
    out.push(numQ({
      rng, topic: T10,
      text: `The general price level rises by ${pct}%. The purchasing power of ₦${nfmt(sum)} falls to`,
      correct: value,
      wrongs: [sum, sum * (100 + pct) / 100, sum / 2, value * 2],
      explanation: `Purchasing power = money × (100 ÷ new price index). New index = 100 + ${pct} = ${100 + pct}, so value = ${nfmt(sum)} × 100 ÷ ${100 + pct} = ₦${nfmt(value)}.`,
      difficulty: "HARD",
    }));
  }
  const mvptRows = [[4000, 3, 6000], [6000, 4, 8000]];
  for (const [m, v, t] of mvptRows) {
    const p = (m * v) / t;
    out.push(numQ({
      rng, topic: T10,
      text: `The money supply is ₦${nfmt(m)}, each naira is spent ${v} times a year, and ${nfmt(t)} units of goods are traded. Using MV = PT, the average price level P is`,
      correct: p,
      wrongs: [m, v, t, (m + v) / t],
      explanation: `From MV = PT: P = MV ÷ T = (${nfmt(m)} × ${v}) ÷ ${nfmt(t)} = ₦${nfmt(p)}. More money (M) for the same goods (T) raises prices.`,
      difficulty: "HARD",
    }));
  }
  return out;
}

// ═══════════════════════════════════════════════════════════════════════
// 11. Banking and Financial Institutions
// ═══════════════════════════════════════════════════════════════════════
const P_BANKING = [
  ["Commercial bank", "a financial institution that accepts deposits from the public and gives loans mainly for profit"],
  ["Central bank", "the apex institution that issues currency, controls the banking system and advises the government"],
  ["Money market", "the market for short-term funds, dealing in treasury bills, call money and commercial paper"],
  ["Capital market", "the market for long-term funds, dealing in shares, bonds and development stocks"],
  ["Credit creation", "the process by which commercial banks generate deposits many times the cash they receive"],
  ["Liquidity ratio", "the fraction of total deposits a bank must hold as cash to meet customers' withdrawals"],
  ["Bank rate", "the rate at which the central bank lends to commercial banks, which influences all other interest rates"],
  ["Open market operation", "the sale or purchase of government securities by the central bank to expand or contract credit"],
  ["Lender of last resort", "the central bank's role of rescuing commercial banks that are temporarily short of cash"],
  ["Banker to the government", "the central bank's role of keeping government accounts and granting it temporary advances"],
  ["Banker's bank", "the central bank's role of holding commercial banks' reserves and settling their interbank debts"],
  ["Note issue", "the central bank's sole authority to print currency notes and mint coins"],
  ["Treasury bill", "a short-term government security sold at a discount and redeemed at face value"],
  ["Government bond", "a long-term government security that pays fixed interest until it matures"],
  ["Merchant bank", "a bank that specializes in accepting large deposits and arranging medium-term loans for companies"],
  ["Development bank", "a bank that provides long-term finance for projects in agriculture, industry and commerce"],
  ["Mortgage bank", "a financial institution that grants long-term loans for building and house purchase"],
  ["Insurance company", "an institution that collects premiums and compensates policyholders against specified risks"],
  ["Stock exchange", "an organized market where existing shares and other securities are bought and sold"],
  ["Primary market", "the part of the capital market where new securities are sold for the first time"],
  ["Call money", "very short-term funds lent among banks and repayable on demand"],
  ["Cheque", "a written order to a bank to pay a stated sum of money to the person named or to bearer"],
  ["Clearing house", "the system through which cheques drawn on different banks are exchanged and settled daily"],
  ["Moral persuasion", "the central bank's use of appeals and advice, rather than rules, to guide commercial banks"],
];
const HQ_BANKING = [
  { text: "Which of the following is a function of the commercial bank but NOT of the central bank?", correct: "Accepting deposits from the general public", distractors: ["Issuing currency notes", "Acting as banker to the government", "Controlling the money supply"], explanation: "Central banks serve banks and government; dealing directly with the public for profit is a commercial bank's business.", difficulty: "EASY" },
  { text: "The sole authority to print currency notes in Nigeria rests with the", correct: "Central bank", distractors: ["Commercial banks", "Nigerian Customs Service", "Ministry of Trade"], explanation: "Note issue is reserved to the central bank to control the quantity and quality of the currency.", difficulty: "EASY" },
  { text: "Which of the following is an instrument of monetary policy?", correct: "Open market operation", distractors: ["Personal income tax rates", "The national budget speech", "Price control on imported rice"], explanation: "Open market operations, bank rate and reserve requirements are the classic monetary policy tools of the central bank.", difficulty: "MEDIUM" },
  { text: "When the central bank sells government securities to commercial banks and the public, the effect is that", correct: "Credit contracts and the money supply falls", distractors: ["Credit expands and the money supply rises", "Interest rates fall immediately", "Banks gain more cash reserves"], explanation: "Buyers pay for the securities with cash, draining reserves from banks and shrinking their ability to lend.", difficulty: "HARD" },
  { text: "The process of credit creation by commercial banks is limited mainly by", correct: "The cash (liquidity) ratio required by the central bank", distractors: ["The number of bank branches", "The salaries paid to bank staff", "The prices of the goods customers buy"], explanation: "The higher the cash ratio, the smaller the multiplier of any new deposit, so central banks use it to cap credit creation.", difficulty: "HARD" },
  { text: "A company that wishes to raise long-term capital by issuing new shares goes to the", correct: "Capital market", distractors: ["Money market", "Foreign exchange black market", "Retail market"], explanation: "New issues of shares and bonds are floated in the capital market; the money market deals in short-term funds only.", difficulty: "MEDIUM" },
  { text: "Treasury bills are attractive to investors mainly because they", correct: "Are safe short-term government securities", distractors: ["Pay the highest interest of all securities", "Never mature", "Are shares in government companies"], explanation: "Backed by government and sold at a discount, treasury bills combine safety with a short holding period.", difficulty: "MEDIUM" },
  { text: "The main difference between the money market and the capital market is the", correct: "Period of the funds traded, short-term in the money market and long-term in the capital market", distractors: ["Location of the two markets", "Currency used in each market", "Type of buyers only"], explanation: "The money market supplies working capital for weeks or months; the capital market finances fixed investment for years.", difficulty: "MEDIUM" },
  { text: "When a commercial bank in temporary difficulty borrows from the central bank, the central bank is acting as", correct: "Lender of last resort", distractors: ["Banker to the government", "Issuer of currency", "Clearing house agent"], explanation: "Standing ready to lend cash to banks no one else will fund keeps the banking system stable.", difficulty: "MEDIUM" },
  { text: "One important role of the stock exchange in an economy is that it", correct: "Turns long-term investments into liquid assets investors can sell", distractors: ["Fixes the prices of all goods in the country", "Lends money directly to farmers", "Prints shares for companies"], explanation: "By providing a ready market for securities, the exchange encourages savers to supply long-term capital.", difficulty: "MEDIUM" },
];
function calcBanking(rng) {
  const out = [];
  const ccRows = [[10000, 10], [50000, 20], [20000, 25]];
  for (const [dep, r] of ccRows) {
    const total = dep * 100 / r;
    out.push(numQ({
      rng, topic: T11,
      text: `A commercial bank receives a new cash deposit of ₦${nfmt(dep)} while the central bank requires a cash (liquidity) ratio of ${r}%. The maximum total deposits the banking system can create from this deposit is`,
      correct: total,
      wrongs: [dep, dep * 2, total / 2, total * 1.5],
      explanation: `Total deposits = initial deposit × (100 ÷ liquidity ratio) = ${nfmt(dep)} × (100 ÷ ${r}) = ₦${nfmt(total)}. The lower the ratio, the greater the credit creation.`,
      difficulty: "HARD",
    }));
  }
  const crRows = [[10000, 10], [50000, 20]];
  for (const [dep, r] of crRows) {
    const total = dep * 100 / r;
    out.push(numQ({
      rng, topic: T11,
      text: `With a cash ratio of ${r}%, a bank system receiving ₦${nfmt(dep)} of new cash can create new credit (loans) amounting to`,
      correct: total - dep,
      wrongs: [total, dep, total + dep, (total - dep) / 2],
      explanation: `Total deposits = ${nfmt(dep)} × (100 ÷ ${r}) = ₦${nfmt(total)}; new credit created = total deposits − initial cash = ${nfmt(total)} − ${nfmt(dep)} = ₦${nfmt(total - dep)}.`,
      difficulty: "HARD",
    }));
  }
  const intRows = [[40000, 5, 2], [60000, 4, 3]];
  for (const [p, r, t] of intRows) {
    const interest = (p * r * t) / 100;
    out.push(numQ({
      rng, topic: T11,
      text: `A customer borrows ₦${nfmt(p)} from a bank at ${r}% simple interest per annum for ${t} years. The total interest payable is`,
      correct: interest,
      wrongs: [p, r, p * r * t, interest * 2],
      explanation: `Interest = P × R × T ÷ 100 = ${nfmt(p)} × ${r} × ${t} ÷ 100 = ₦${nfmt(interest)}.`,
      difficulty: "MEDIUM",
    }));
  }
  return out;
}

// ═══════════════════════════════════════════════════════════════════════
// 12. Public Finance and Taxation
// ═══════════════════════════════════════════════════════════════════════
const P_TAX = [
  ["Public finance", "the study of government revenue, expenditure and debt and their effects on the economy"],
  ["Tax", "a compulsory levy paid by individuals and firms to the government without a direct return in exchange"],
  ["Direct tax", "a tax on income or property paid directly by the person on whom it falls, such as PAYE"],
  ["Indirect tax", "a tax on goods and services that is paid indirectly as part of the purchase price"],
  ["Progressive tax", "a tax whose rate rises as the taxpayer's income rises"],
  ["Regressive tax", "a tax that takes a larger share of the income of the poor than of the rich"],
  ["Proportional tax", "a tax levied at the same percentage of income whatever the size of that income"],
  ["Tax evasion", "the illegal refusal or failure to pay taxes that are due"],
  ["Tax avoidance", "the lawful arrangement of one's affairs to reduce the tax payable"],
  ["Fiscal policy", "the use of government spending and taxation to influence the level of economic activity"],
  ["Budget", "a statement of a government's expected revenue and expenditure for a financial year"],
  ["Balanced budget", "a budget in which expected expenditure exactly equals expected revenue"],
  ["Budget surplus", "the excess of government revenue over government expenditure"],
  ["Budget deficit", "the excess of government expenditure over revenue, financed by borrowing"],
  ["Public debt", "the total money owed by a government to lenders within and outside the country"],
  ["Internal debt", "government borrowing from citizens and institutions within the country"],
  ["External debt", "government borrowing from foreign countries and bodies such as the IMF and World Bank"],
  ["Value added tax", "an indirect tax charged at each stage of production on the value added to a good or service"],
  ["Import duty", "a tax charged on goods brought into the country from abroad"],
  ["Excise duty", "a tax charged on goods produced and consumed within the country"],
  ["Incidence of taxation", "the person or group who finally bears the burden of a tax"],
  ["Canon of equity", "the principle that taxes should be based on the taxpayer's ability to pay"],
  ["Canon of certainty", "the principle that a taxpayer should know the amount, time and manner of payment"],
  ["Subsidy", "a payment by government to producers to lower costs and keep prices down"],
];
const HQ_TAX = [
  { text: "Which of the following is a direct tax?", correct: "Personal income tax deducted under PAYE", distractors: ["Value added tax", "Import duty on rice", "Excise duty on cigarettes"], explanation: "Direct taxes are levied on income or property and paid straight to the authority; VAT and duties are indirect.", difficulty: "EASY" },
  { text: "Which of the following is an indirect tax?", correct: "Value added tax charged on a restaurant meal", distractors: ["Company income tax", "Pay-as-you-earn tax", "Property rate"], explanation: "Indirect taxes are collected through the prices of goods and services; the consumer feels them at purchase.", difficulty: "EASY" },
  { text: "A tax system in which the rich pay a higher percentage of their income than the poor is described as", correct: "Progressive", distractors: ["Regressive", "Proportional", "Indirect"], explanation: "Progressive rates rise with income, so the percentage burden increases as ability to pay increases.", difficulty: "EASY" },
  { text: "A flat tax of 10% of every taxpayer's income, rich or poor, is a", correct: "Proportional tax", distractors: ["Progressive tax", "Regressive tax", "Poll tax"], explanation: "One constant percentage of income whatever its size defines a proportional tax.", difficulty: "MEDIUM" },
  { text: "Indirect taxes on basic goods like kerosene are said to be regressive because they", correct: "Take a larger share of the poor man's income than of the rich man's", distractors: ["Are charged only on luxury goods", "Are paid only by companies", "Rise automatically with income"], explanation: "Everyone pays the same tax per unit bought, so the burden weighs heaviest on those with small incomes.", difficulty: "MEDIUM" },
  { text: "Which of the following is NOT a reason why governments impose taxes?", correct: "To increase the profits of private firms", distractors: ["To raise revenue for public spending", "To redistribute income between rich and poor", "To discourage the consumption of harmful goods"], explanation: "Taxation funds government, redistributes income and shapes consumption; enriching private firms is not its aim.", difficulty: "MEDIUM" },
  { text: "When government expenditure exceeds its revenue, the budget is said to be in", correct: "Deficit, which must be financed by borrowing", distractors: ["Surplus, which is saved for later", "Balance, since borrowing cancels spending", "Equilibrium automatically"], explanation: "A deficit budget is covered by borrowing from banks, the public or abroad, adding to public debt.", difficulty: "MEDIUM" },
  { text: "A shopkeeper who collects value added tax from customers and remits it to the tax authority is acting as", correct: "A collection agent for the government", distractors: ["The final bearer of the tax", "A direct taxpayer", "An exporter of the tax"], explanation: "The seller collects VAT on behalf of the state; the burden finally falls on the consumer who pays it.", difficulty: "MEDIUM" },
  { text: "The canon of equity in taxation requires that", correct: "Taxpayers contribute according to their ability to pay", distractors: ["Every citizen pays exactly the same amount", "Taxes must change every year", "Only firms above a certain size are taxed"], explanation: "Equity means fairness: those with greater income or wealth should bear a proportionally heavier tax.", difficulty: "MEDIUM" },
  { text: "A businessman deliberately makes false returns so that less tax is assessed against him. This is", correct: "Tax evasion", distractors: ["Tax avoidance", "Tax exemption", "Tax shifting"], explanation: "Evasion is the illegal hiding or misstating of taxable income; avoidance uses lawful allowances to reduce tax.", difficulty: "MEDIUM" },
];
function calcTax(rng) {
  const out = [];
  const bracket = (income) => {
    let tax = 0;
    if (income > 20000) tax += 20000 * 0.05; else tax += income * 0.05;
    if (income > 40000) tax += 20000 * 0.10; else if (income > 20000) tax += (income - 20000) * 0.10;
    if (income > 40000) tax += (income - 40000) * 0.15;
    return tax;
  };
  for (const income of [40000, 60000, 50000]) {
    const tax = bracket(income);
    out.push(numQ({
      rng, topic: T12,
      text: `Under a progressive tax, the first ₦20,000 of income is taxed at 5%, the next ₦20,000 at 10% and any income above ₦40,000 at 15%. The tax payable on an income of ₦${nfmt(income)} is`,
      correct: tax,
      wrongs: [income * 0.05, income * 0.15, tax - 500, tax + 500],
      explanation: `Tax = (20,000 × 5%) + (20,000 × 10%) + (${nfmt(income - 40000)} × 15%) = 1,000 + 2,000 + ${nfmt((income - 40000) * 0.15)} = ₦${nfmt(tax)}. Higher slices pay higher rates — the progressive principle.`,
      difficulty: "HARD",
    }));
  }
  for (const goods of [20000, 40000]) {
    const vat = goods * 0.075;
    out.push(numQ({
      rng, topic: T12,
      text: `Value added tax is charged at 7.5% in a shop. The VAT collected on goods worth ₦${nfmt(goods)} is`,
      correct: vat,
      wrongs: [goods, goods * 0.05, goods * 0.10, vat * 2],
      explanation: `VAT = 7.5% × value of goods = 0.075 × ${nfmt(goods)} = ₦${nfmt(vat)}, remitted by the seller to the tax authority.`,
      difficulty: "MEDIUM",
    }));
  }
  {
    const income = 80000, tax = 16000;
    out.push(numQ({
      rng, topic: T12,
      text: `A civil servant pays ₦${nfmt(tax)} tax on an annual income of ₦${nfmt(income)}. His average tax rate (percentage of income paid as tax) is`,
      correct: (tax / income) * 100,
      wrongs: [income, tax, income / tax, 25],
      explanation: `Average tax rate = tax ÷ income × 100 = ${nfmt(tax)} ÷ ${nfmt(income)} × 100 = ${nfmt((tax / income) * 100)}%.`,
      difficulty: "MEDIUM",
    }));
  }
  for (const [income, rate] of [[45000, 10], [120000, 5]]) {
    const tax = income * rate / 100;
    out.push(numQ({
      rng, topic: T12,
      text: `A country levies a proportional tax of ${rate}% on all incomes. The tax payable on an income of ₦${nfmt(income)} is`,
      correct: tax,
      wrongs: [income, income * 0.15, income * 0.02, tax * 2],
      explanation: `Proportional tax = rate × income = ${rate}% × ${nfmt(income)} = ₦${nfmt(tax)}. The same percentage applies at every income level.`,
      difficulty: "MEDIUM",
    }));
  }
  return out;
}

// ═══════════════════════════════════════════════════════════════════════
// 13. National Income
// ═══════════════════════════════════════════════════════════════════════
const P_NATINC = [
  ["National income", "the total money value of all goods and services produced by a country in a year, including net factor income from abroad"],
  ["Gross domestic product", "the total money value of all final goods and services produced within a country's borders in a year"],
  ["Gross national product", "GDP plus net factor income earned from the rest of the world"],
  ["Net national product", "GNP after deducting depreciation of capital goods during the year"],
  ["Capital consumption", "the portion of national output that must be set aside to replace worn-out capital goods"],
  ["Per capita income", "national income divided by the population, giving an average income per head"],
  ["Net factor income from abroad", "income residents earn from abroad minus the income foreigners earn in the country"],
  ["Output method", "measuring national income by adding the value added by all productive enterprises"],
  ["Income method", "measuring national income by adding the rents, wages, interest and profits paid to all factors"],
  ["Expenditure method", "measuring national income by adding all spending on final goods and services in the economy"],
  ["Circular flow of income", "the continuous movement of income and spending between households and firms"],
  ["Leakages", "flows such as savings, taxes and imports that remove spending from the circular flow"],
  ["Injections", "flows such as investment, government spending and exports that add spending to the circular flow"],
  ["Transfer payments", "payments such as pensions and unemployment benefits made without any productive service in return"],
  ["Double counting", "the error of including the value of intermediate goods more than once in national income"],
  ["Intermediate goods", "goods used up in producing other goods and not counted separately in national income"],
  ["Nominal GDP", "GDP valued at current prices, which may rise simply because prices have risen"],
  ["Real GDP", "GDP valued at constant base-year prices, showing true changes in output"],
  ["Standard of living", "the level of material well-being of a population, often judged by real per capita income"],
  ["Informal sector", "unregistered small-scale activities such as street trading whose output national income figures miss"],
  ["Disposable income", "personal income left after direct taxes, available for spending and saving"],
  ["Factor cost", "the value of output at the prices producers receive, before indirect taxes and subsidies"],
  ["Market prices", "the value of output at the prices buyers actually pay, including indirect taxes"],
  ["Net exports", "exports minus imports, the foreign component of spending in the expenditure method"],
];
const HQ_NATINC = [
  { text: "Which of the following is included in a country's GDP for the year?", correct: "The value of final bread sold by bakeries", distractors: ["The value of the flour bought by the bakeries", "The sale of a second-hand car", "A grandmother's pension payment"], explanation: "GDP counts final goods only; counting flour (intermediate) too would double count, and second-hand sales and transfers create no current output.", difficulty: "MEDIUM" },
  { text: "Gross national product is obtained from GDP by", correct: "Adding net factor income from abroad", distractors: ["Adding depreciation", "Subtracting net factor income from abroad", "Adding transfer payments"], explanation: "GNP = GDP + net factor income from abroad; it measures income of residents wherever they earned it.", difficulty: "MEDIUM" },
  { text: "Net national product equals gross national product minus", correct: "Depreciation (capital consumption)", distractors: ["Transfer payments", "Indirect taxes", "Net exports"], explanation: "NNP = GNP − depreciation, since worn-out capital must be replaced before income is truly 'net'.", difficulty: "MEDIUM" },
  { text: "Per capita income is calculated as", correct: "National income divided by total population", distractors: ["National income multiplied by population", "GDP divided by total exports", "Population divided by national income"], explanation: "Per capita income = national income ÷ population, an average that is only a rough guide to welfare.", difficulty: "EASY" },
  { text: "Which of the following is excluded when measuring national income?", correct: "Transfer payments such as pensions", distractors: ["Rent earned on landed property", "Profits of manufacturing firms", "Wages of factory workers"], explanation: "Transfer payments are not payments for current production, so counting them would inflate national income.", difficulty: "MEDIUM" },
  { text: "National income accountants avoid double counting by", correct: "Counting only the value added at each stage or the value of final goods", distractors: ["Adding the values of intermediate and final goods together", "Counting every transaction in the economy", "Excluding all services from the estimate"], explanation: "Value added or final-goods valuation ensures the same output is not counted twice on its way to the consumer.", difficulty: "MEDIUM" },
  { text: "Under the expenditure approach, national income is measured as", correct: "C + I + G + (X − M)", distractors: ["R + W + I + P", "C − I − G − X", "Exports plus imports only"], explanation: "Total expenditure is consumption plus investment plus government spending plus net exports.", difficulty: "HARD" },
  { text: "Real GDP rather than nominal GDP is used to compare output over time because real GDP", correct: "Is adjusted for changes in the price level", distractors: ["Includes the value of unpaid housework", "Is always larger than nominal GDP", "Excludes government spending"], explanation: "Valuing output at constant prices separates genuine growth in output from mere price increases.", difficulty: "MEDIUM" },
  { text: "A country's per capita income may overstate the standard of living of its people because", correct: "Income may be very unevenly distributed", distractors: ["It is calculated at constant prices", "It includes the informal sector fully", "It excludes subsistence output entirely"], explanation: "An average can hide wide inequality; a few high incomes can raise the mean far above what most people actually receive.", difficulty: "HARD" },
  { text: "In the circular flow of income, households supply firms with factors of production and in return receive", correct: "Rent, wages, interest and profit as incomes", distractors: ["Taxes and subsidies", "Injections and leakages", "Exports and imports"], explanation: "Factor services flow from households to firms, and factor payments flow back — the basic circular flow.", difficulty: "MEDIUM" },
];
function calcNatInc(rng) {
  const out = [];
  const pciRows = [[400000000, 8000000], [560000000, 7000000], [960000000, 10000000]];
  for (const [ni, pop] of pciRows) {
    out.push(numQ({
      rng, topic: T13,
      text: `A country's national income is ₦${nfmt(ni)} and its population is ${nfmt(pop)}. Its per capita income is`,
      correct: ni / pop,
      wrongs: [ni, pop, ni / pop * 2, ni / (pop * 2)],
      explanation: `Per capita income = national income ÷ population = ${nfmt(ni)} ÷ ${nfmt(pop)} = ₦${nfmt(ni / pop)} per head.`,
      difficulty: "MEDIUM",
    }));
  }
  const expRows = [[200, 60, 80, 30, 20], [500, 150, 200, 90, 40], [300, 100, 150, 60, 60]];
  for (const [c, i, g, x, m] of expRows) {
    const gdp = c + i + g + x - m;
    out.push(numQ({
      rng, topic: T13,
      text: `In an economy, consumption (C) = ₦${nfmt(c)}m, investment (I) = ₦${nfmt(i)}m, government spending (G) = ₦${nfmt(g)}m, exports (X) = ₦${nfmt(x)}m and imports (M) = ₦${nfmt(m)}m. By the expenditure approach, GDP is`,
      correct: gdp,
      wrongs: [c + i + g, c + i + g + x + m, gdp * 2, gdp - x],
      explanation: `GDP = C + I + G + (X − M) = ${nfmt(c)} + ${nfmt(i)} + ${nfmt(g)} + (${nfmt(x)} − ${nfmt(m)}) = ₦${nfmt(gdp)}m.`,
      difficulty: "HARD",
    }));
  }
  const gnpRows = [[800, 50], [1200, -80]];
  for (const [gdp, nfia] of gnpRows) {
    const gnp = gdp + nfia;
    const nfiaTxt = nfia >= 0 ? `+₦${nfmt(nfia)}m` : `−₦${nfmt(-nfia)}m`;
    const story = nfia >= 0
      ? `residents earned ₦${nfmt(nfia)}m more from abroad than foreigners earned here`
      : `residents earned ₦${nfmt(60)}m from abroad while foreigners took ₦${nfmt(60 + -nfia)}m here`;
    out.push(numQ({
      rng, topic: T13,
      text: `A country's GDP is ₦${nfmt(gdp)}m and ${story}, giving net factor income from abroad of ${nfiaTxt}. Its GNP is`,
      correct: gnp,
      wrongs: [gdp, nfia, gdp - nfia, gnp * 2],
      explanation: `GNP = GDP + net factor income from abroad = ${nfmt(gdp)} + (${nfiaTxt}) = ₦${nfmt(gnp)}m.`,
      difficulty: "HARD",
    }));
  }
  const nnpRows = [[900, 60], [1500, 120]];
  for (const [gnp, dep] of nnpRows) {
    out.push(numQ({
      rng, topic: T13,
      text: `A country's GNP is ₦${nfmt(gnp)}m and depreciation of capital goods for the year is ₦${nfmt(dep)}m. Its NNP is`,
      correct: gnp - dep,
      wrongs: [gnp, dep, gnp + dep, (gnp - dep) * 2],
      explanation: `NNP = GNP − depreciation = ${nfmt(gnp)} − ${nfmt(dep)} = ₦${nfmt(gnp - dep)}m.`,
      difficulty: "MEDIUM",
    }));
  }
  const growthRows = [[800, 880], [1200, 1380]];
  for (const [g1, g2] of growthRows) {
    const rate = ((g2 - g1) / g1) * 100;
    out.push(numQ({
      rng, topic: T13,
      text: `A country's real GDP grew from ₦${nfmt(g1)}m to ₦${nfmt(g2)}m in a year. Its rate of economic growth is`,
      correct: rate,
      wrongs: [g2 - g1, rate * 2, (g1 / g2) * 100, rate + 5],
      explanation: `Growth rate = (ΔGDP ÷ initial GDP) × 100 = (${nfmt(g2)} − ${nfmt(g1)}) ÷ ${nfmt(g1)} × 100 = ${nfmt(rate)}%.`,
      difficulty: "MEDIUM",
    }));
  }
  return out;
}

// ═══════════════════════════════════════════════════════════════════════
// 14. Population and Labour Market
// ═══════════════════════════════════════════════════════════════════════
const P_POPULATION = [
  ["Census", "an official count of the population of a country conducted at a given time"],
  ["Birth rate", "the number of live births per thousand of the population per year"],
  ["Death rate", "the number of deaths per thousand of the population per year"],
  ["Optimum population", "the population size that yields the maximum output per head with the country's resources"],
  ["Over-population", "a population too large for the available resources, giving low output per head"],
  ["Under-population", "a population too small to make full use of a country's resources"],
  ["Malthusian theory", "the prediction that population grows faster than food supply, ending in misery, famine and vice"],
  ["Migration", "the movement of people from one place to another with the intention of settling"],
  ["Immigration", "the movement of people into a country from other countries"],
  ["Emigration", "the movement of people out of their own country to settle elsewhere"],
  ["Rural–urban migration", "the drift of people from villages into towns and cities, swelling urban unemployment"],
  ["Population structure", "the composition of a population by age, sex and occupation"],
  ["Dependent population", "those below working age and the elderly who rely on the working-age group for support"],
  ["Dependency ratio", "the ratio of the dependent population to the working-age population"],
  ["Labour force", "all persons of working age who are willing and able to work, whether employed or not"],
  ["Unemployment", "the situation in which people able and willing to work cannot find jobs"],
  ["Underemployment", "a situation in which workers are employed below their skills or for fewer hours than they wish"],
  ["Frictional unemployment", "short-term unemployment that occurs while workers move between jobs"],
  ["Structural unemployment", "joblessness caused by long-term changes in demand or technology that wipe out some industries"],
  ["Seasonal unemployment", "unemployment due to the seasonal nature of work, as in farming after harvest"],
  ["Cyclical unemployment", "unemployment caused by a downturn in overall economic activity during a trade slump"],
  ["Disguised unemployment", "the situation where more workers are engaged in a task than are actually needed"],
  ["Trade union", "an association of workers formed to protect and improve members' wages and working conditions"],
  ["Collective bargaining", "negotiation between a trade union and employers over wages and conditions of work"],
];
const HQ_POPULATION = [
  { text: "One important use of a national census is that it", correct: "Guides planning and the allocation of resources to areas", distractors: ["Determines the prices of consumer goods", "Fixes the exchange rate of the naira", "Replaces the need for national income figures"], explanation: "Census figures show how many people live where, helping planners target schools, clinics and revenue sharing.", difficulty: "EASY" },
  { text: "Which of the following is a common problem of census exercise in Nigeria?", correct: "Deliberate inflation of figures for political or financial gain", distractors: ["Excessive accuracy of the figures", "Too few people to count", "Complete absence of any counting officials"], explanation: "Communities inflate headcounts to attract amenities and revenue, making censuses costly and disputed.", difficulty: "MEDIUM" },
  { text: "Malthus predicted that population, growing geometrically, would outstrip food supply. The main criticism of his theory is that", correct: "Modern technology has raised food production far beyond his forecast", distractors: ["Population actually grows arithmetically", "Food supply always falls over time", "Migration has been abolished in modern states"], explanation: "Improved seeds, mechanization and trade have multiplied food output, contradicting Malthus's gloomy arithmetic.", difficulty: "MEDIUM" },
  { text: "A country has reached its optimum population when its", correct: "Output per head is at a maximum", distractors: ["Total population is the largest in the world", "Birth rate equals zero", "Land area per person is greatest"], explanation: "Optimum population is defined by maximum output per person, not by headcount or land area alone.", difficulty: "MEDIUM" },
  { text: "The movement of young school leavers from villages to Lagos and other cities is mainly caused by", correct: "The belief that cities offer better jobs and social amenities", distractors: ["Shortage of land in the cities", "Higher wages paid to farm workers", "Government policy forcing people to move"], explanation: "Urban job prospects, schools and amenities pull migrants from rural areas, often swelling city unemployment.", difficulty: "EASY" },
  { text: "Harvest workers on a cocoa farm who are idle for the rest of the year are an example of", correct: "Seasonal unemployment", distractors: ["Frictional unemployment", "Structural unemployment", "Disguised unemployment"], explanation: "Work tied to seasons of the year leaves workers jobless between seasons — seasonal unemployment.", difficulty: "MEDIUM" },
  { text: "Typists who cannot find jobs because offices now use computers and voice recorders illustrate", correct: "Structural unemployment", distractors: ["Frictional unemployment", "Seasonal unemployment", "Cyclical unemployment"], explanation: "When technology or demand permanently kills an occupation, workers displaced suffer structural unemployment until they retrain.", difficulty: "MEDIUM" },
  { text: "Which of the following persons belongs to the labour force?", correct: "A driver actively looking for work after losing his previous job", distractors: ["A full-time undergraduate student", "A housewife who does not seek paid work", "A retired judge who no longer wishes to work"], explanation: "The labour force includes the employed plus the unemployed who are willing and actively seeking work.", difficulty: "MEDIUM" },
  { text: "A high dependency ratio in a country means that", correct: "A large share of the population must be supported by relatively few workers", distractors: ["Almost everyone is in the labour force", "The population is mostly of working age", "Factories depend on imported machines"], explanation: "Many children and elderly people per worker strain incomes, savings and public services.", difficulty: "MEDIUM" },
  { text: "The main function of a trade union is to", correct: "Negotiate better wages and conditions for its members", distractors: ["Fix the prices its members' products sell at", "Employ all its members directly", "Collect taxes for the government"], explanation: "Through collective bargaining, unions press employers for higher pay, safety and fair treatment.", difficulty: "EASY" },
];
function calcPopulation(rng) {
  const out = [];
  const unempRows = [[2, 20], [3, 25], [4, 50]];
  for (const [u, lf] of unempRows) {
    const rate = (u / lf) * 100;
    out.push(numQ({
      rng, topic: T14,
      text: `In a country with a labour force of ${nfmt(lf)} million, ${nfmt(u)} million are unemployed. The unemployment rate is`,
      correct: rate,
      wrongs: [u, lf, rate * 2, rate + 2],
      explanation: `Unemployment rate = unemployed ÷ labour force × 100 = ${nfmt(u)} ÷ ${nfmt(lf)} × 100 = ${nfmt(rate)}%.`,
      difficulty: "MEDIUM",
    }));
  }
  const densityRows = [[200000, 500], [900000, 1500], [150000, 600]];
  for (const [pop, area] of densityRows) {
    out.push(numQ({
      rng, topic: T14,
      text: `A state has a population of ${nfmt(pop)} people living on an area of ${nfmt(area)} square kilometres. Its population density is`,
      correct: pop / area,
      wrongs: [pop, area, (pop / area) * 2, area / pop],
      explanation: `Population density = population ÷ land area = ${nfmt(pop)} ÷ ${nfmt(area)} = ${nfmt(pop / area)} persons per square kilometre.`,
      difficulty: "EASY",
    }));
  }
  const growthRows = [[50000, 2], [200000, 3], [120000, 5]];
  for (const [pop, rate] of growthRows) {
    const newPop = pop * (1 + rate / 100);
    out.push(numQ({
      rng, topic: T14,
      text: `A town's population of ${nfmt(pop)} grows at ${rate}% per year. Its population after one year will be`,
      correct: newPop,
      wrongs: [pop, pop * rate / 100, pop * (1 + rate / 100) * 2, pop * (1 - rate / 100)],
      explanation: `New population = old × (1 + growth rate) = ${nfmt(pop)} × 1.${rate < 10 ? "0" + rate : rate} = ${nfmt(newPop)} people.`,
      difficulty: "MEDIUM",
    }));
  }
  const depRows = [[50000, 100000], [90000, 60000]];
  for (const [dep, work] of depRows) {
    const ratio = (dep / work) * 100;
    out.push(numQ({
      rng, topic: T14,
      text: `A country has ${nfmt(dep)} dependants and ${nfmt(work)} people of working age. Its dependency ratio (dependants per 100 workers) is`,
      correct: ratio,
      wrongs: [dep, work, (work / dep) * 100, ratio * 2],
      explanation: `Dependency ratio = dependants ÷ working-age population × 100 = ${nfmt(dep)} ÷ ${nfmt(work)} × 100 = ${nfmt(ratio)} dependants per 100 workers.`,
      difficulty: "MEDIUM",
    }));
  }
  return out;
}

// ═══════════════════════════════════════════════════════════════════════
// 15. International Trade and Balance of Payments
// ═══════════════════════════════════════════════════════════════════════
const P_TRADE = [
  ["International trade", "the exchange of goods and services across national boundaries"],
  ["Comparative advantage", "the principle that a country should specialize in goods it can produce at relatively lower opportunity cost"],
  ["Absolute advantage", "the ability of a country to produce a good using fewer real resources than another country"],
  ["Terms of trade", "the ratio of a country's export price index to its import price index, showing how much imports one unit of exports buys"],
  ["Balance of trade", "the difference between the money value of a country's visible exports and visible imports"],
  ["Balance of payments", "a systematic record of all economic transactions between a country and the rest of the world in a year"],
  ["Visible trade", "trade in tangible goods such as cocoa, crude oil and machinery"],
  ["Invisible trade", "trade in services such as banking, insurance, shipping and tourism"],
  ["Current account", "the balance of payments section recording trade in goods and services and income flows"],
  ["Capital account", "the balance of payments section recording investment flows, loans and movements of reserves"],
  ["Exchange rate", "the price of one currency expressed in terms of another currency"],
  ["Currency depreciation", "a fall in the external value of a currency, making imports dearer and exports cheaper"],
  ["Currency appreciation", "a rise in the external value of a currency, making imports cheaper and exports dearer"],
  ["Devaluation", "an official lowering of the value of a country's currency under a fixed exchange rate system"],
  ["Tariff", "a tax imposed on imported goods to raise revenue or protect local producers"],
  ["Quota", "a physical limit on the quantity of a good that may be imported during a period"],
  ["Embargo", "a complete ban on trade with a particular country or in a particular good"],
  ["Exchange control", "government rationing of scarce foreign exchange among importers"],
  ["Protectionism", "the policy of shielding home industries from foreign competition by trade barriers"],
  ["Dumping", "selling goods abroad at prices lower than those charged in the home market, often below cost"],
  ["Favourable balance of trade", "the position in which visible exports exceed visible imports, also called a trade surplus"],
  ["Unfavourable balance of trade", "the position in which visible imports exceed visible exports, also called a trade deficit"],
  ["Economic integration", "the process of removing trade barriers among member countries, as in ECOWAS"],
  ["Infant industry", "a new home industry that needs temporary protection until it can compete with foreign producers"],
];
const HQ_TRADE = [
  { text: "The main basis for international trade is that countries", correct: "Differ in their endowments of resources and costs of production", distractors: ["Use the same currency for trade", "Produce exactly the same goods at the same cost", "Have identical climates and soils"], explanation: "Differences in resources, skills and costs make specialization and exchange between nations mutually beneficial.", difficulty: "MEDIUM" },
  { text: "By the principle of comparative advantage, a country should specialize in producing the good in which it has", correct: "The lower opportunity cost relative to other countries", distractors: ["The largest absolute output of every good", "The highest import bill", "No production costs at all"], explanation: "Even a country worse at producing everything gains by making the good it sacrifices least to produce.", difficulty: "HARD" },
  { text: "The balance of trade differs from the balance of payments in that the balance of trade covers", correct: "Visible goods only, while the balance of payments covers all transactions", distractors: ["Services only, ignoring goods", "Only capital movements", "Only government transactions"], explanation: "The BOT compares visible exports with visible imports; the BOP records goods, services, income and capital flows.", difficulty: "MEDIUM" },
  { text: "A country's terms of trade will improve when", correct: "Export prices rise relative to import prices", distractors: ["Import prices rise faster than export prices", "The volume of exports falls", "The exchange rate is abolished"], explanation: "Favourable terms of trade mean each unit of exports buys more imports — export prices up or import prices down.", difficulty: "MEDIUM" },
  { text: "A depreciation of the naira against the dollar will most likely", correct: "Make imports more expensive and discourage importation", distractors: ["Make imports cheaper and encourage importation", "Reduce the naira price of foreign goods", "Have no effect on trade"], explanation: "More naira are needed per dollar after depreciation, so foreign goods cost more in the Nigerian market.", difficulty: "MEDIUM" },
  { text: "A government imposes a tariff on imported rice mainly to", correct: "Protect local rice farmers by making imported rice dearer", distractors: ["Reduce the price of imported rice", "Encourage unlimited importation", "Abolish trade between countries entirely"], explanation: "A tariff raises the domestic price of imports, shifting demand towards home producers — a protectionist tool.", difficulty: "EASY" },
  { text: "The main difference between a tariff and a quota is that a tariff", correct: "Is a tax on imports while a quota limits their physical quantity", distractors: ["Bans trade while a quota taxes it", "Applies only to services", "Is set by the World Bank directly"], explanation: "Tariffs work through price, quotas through quantity; both restrict imports by different means.", difficulty: "MEDIUM" },
  { text: "When a country's total payments to other nations exceed its total receipts from them, it has a balance of payments", correct: "Deficit, which must be covered by borrowing or running down reserves", distractors: ["Surplus, which builds up reserves", "Equilibrium automatically", "Balance of trade surplus"], explanation: "A BOP deficit drains foreign reserves or forces borrowing to settle the excess of payments over receipts.", difficulty: "MEDIUM" },
  { text: "One major benefit a country derives from international trade is", correct: "Access to a wider market and a greater variety of goods", distractors: ["Complete independence from other countries", "The end of all domestic competition", "Guaranteed higher prices for everything it sells"], explanation: "Trade lets countries specialize, enjoy economies of scale, and consume goods they cannot produce at home.", difficulty: "EASY" },
  { text: "Protecting an infant industry too long is dangerous because the industry may", correct: "Remain inefficient and never learn to compete", distractors: ["Grow faster than foreign rivals immediately", "Lower the country's import bill automatically", "Force the government to abolish tariffs on all goods"], explanation: "Permanent protection removes the pressure to cut costs, so sheltered industries stay uncompetitive.", difficulty: "HARD" },
];
function calcTrade(rng) {
  const out = [];
  for (const [x, m] of [[80, 50], [120, 95]]) {
    out.push(numQ({
      rng, topic: T15,
      text: `A country's visible exports are worth ₦${nfmt(x)}m and its visible imports ₦${nfmt(m)}m in a year. Its balance of trade is a surplus of`,
      correct: x - m,
      wrongs: [x, m, x + m, (x - m) * 2],
      explanation: `Balance of trade = visible exports − visible imports = ${nfmt(x)} − ${nfmt(m)} = ₦${nfmt(x - m)}m surplus (favourable).`,
      difficulty: "MEDIUM",
    }));
  }
  for (const [x, m] of [[30, 45], [60, 82]]) {
    out.push(numQ({
      rng, topic: T15,
      text: `A country's visible imports are worth ₦${nfmt(m)}m while visible exports are only ₦${nfmt(x)}m. Its unfavourable balance of trade (deficit) is`,
      correct: m - x,
      wrongs: [x, m, x + m, (m - x) * 2],
      explanation: `Trade deficit = visible imports − visible exports = ${nfmt(m)} − ${nfmt(x)} = ₦${nfmt(m - x)}m, an unfavourable balance of trade.`,
      difficulty: "MEDIUM",
    }));
  }
  const totRows = [[120, 80], [90, 100], [110, 100]];
  for (const [px, pm] of totRows) {
    const tot = (px / pm) * 100;
    out.push(numQ({
      rng, topic: T15,
      text: `A country's export price index is ${px} and its import price index is ${pm}. Its terms of trade are`,
      correct: tot,
      wrongs: [px, pm, (pm / px) * 100, tot * 2],
      explanation: `Terms of trade = (export price index ÷ import price index) × 100 = ${px} ÷ ${pm} × 100 = ${nfmt(tot)}. ${tot > 100 ? "Above 100, the terms of trade are favourable." : tot < 100 ? "Below 100, the terms of trade are unfavourable." : "At 100, the terms of trade are unchanged from the base year."}`,
      difficulty: "HARD",
    }));
  }
  for (const [vis, inv] of [[20, -5], [30, -40]]) {
    const bal = vis + inv;
    const invTxt = inv >= 0 ? `₦${nfmt(inv)}m` : `−₦${nfmt(-inv)}m`;
    out.push(numQ({
      rng, topic: T15,
      text: `On a country's current account, the visible balance is ₦${nfmt(vis)}m and the invisible balance is ${invTxt}. The overall current account balance is`,
      correct: bal,
      wrongs: [vis, inv, vis - inv, bal * 2],
      explanation: `Current account balance = visible balance + invisible balance = ${nfmt(vis)} + (${invTxt}) = ₦${nfmt(bal)}m. ${bal >= 0 ? "The account is in surplus." : "The account is in deficit."}`,
      difficulty: "HARD",
    }));
  }
  return out;
}

// ═══════════════════════════════════════════════════════════════════════
// 16. Economic Development and Planning
// ═══════════════════════════════════════════════════════════════════════
const P_PLAN = [
  ["Economic growth", "a sustained increase in a country's real output of goods and services over time"],
  ["Economic development", "economic growth accompanied by structural change and improvements in living standards"],
  ["Underdevelopment", "a state of low income, low productivity and dependence marked by poverty and poor infrastructure"],
  ["Development plan", "a government document setting out economic targets and projects for a period of years"],
  ["National development plan", "one of Nigeria's medium-term plans, such as the 1962–68 plan, directing public investment"],
  ["Structural Adjustment Programme", "the 1986 reform package of deregulation, devaluation and privatization adopted by Nigeria"],
  ["Vision 20:2020", "Nigeria's development blueprint aimed at becoming one of the twenty largest economies by 2020"],
  ["Capital formation", "the addition to a country's stock of productive capital goods such as machines, roads and factories"],
  ["Human capital", "the skills, education and health embodied in a country's workforce"],
  ["Vicious circle of poverty", "the situation in which low income causes low savings, low investment and continued low income"],
  ["Savings gap", "the shortfall between the savings needed to finance planned investment and the savings actually available"],
  ["Mono-product economy", "an economy that depends on one commodity for most of its export earnings, as Nigeria depends on crude oil"],
  ["Debt burden", "the heavy strain that servicing debts places on a country's budget and development efforts"],
  ["Debt relief", "the cancellation or rescheduling of a country's debts, as Nigeria obtained from its Paris Club creditors in 2005"],
  ["Obstacles to development", "barriers to progress such as corruption, poor infrastructure and political instability"],
  ["Technology transfer", "the spread of modern production techniques from advanced to developing countries"],
  ["Free trade area", "a group of countries that abolish tariffs among themselves while keeping their own external tariffs"],
  ["Customs union", "an integration scheme whose members adopt a common external tariff in addition to free internal trade"],
  ["Common market", "an integration scheme allowing free movement of goods, services, capital and labour among members"],
  ["ECOWAS", "the Economic Community of West African States, founded in 1975 to promote regional integration in West Africa"],
  ["AfCFTA", "the African Continental Free Trade Area, launched in 2021 to create a single market for Africa"],
  ["Indicators of development", "measures such as per capita income, literacy, life expectancy and access to safe water"],
  ["Dual economy", "an economy with a small modern sector existing alongside a large traditional subsistence sector"],
  ["Infrastructure", "the basic facilities of roads, power, water and communication that support production"],
];
const HQ_PLAN = [
  { text: "The main difference between economic growth and economic development is that development includes", correct: "Improvements in living standards and structural change, not just higher output", distractors: ["Only changes in the price level", "Only the quantity of money in circulation", "Only the size of the population"], explanation: "Growth is more output; development adds better health, education, distribution and structure of the economy.", difficulty: "MEDIUM" },
  { text: "Which of the following is NOT a common characteristic of developing countries?", correct: "A highly industrialized export sector", distractors: ["High birth rates and falling death rates", "Dependence on agricultural exports", "Low levels of literacy"], explanation: "Developing economies typically farm heavily and export few manufactures; industrial strength marks developed economies.", difficulty: "MEDIUM" },
  { text: "Real GDP may rise year after year while most people's welfare hardly improves because", correct: "The extra income may go mainly to a small elite", distractors: ["GDP figures are adjusted for inflation", "Population growth raises per capita income always", "Development planning automatically spreads income"], explanation: "Growth measured in aggregates can bypass the masses when income distribution is very unequal.", difficulty: "HARD" },
  { text: "The main purpose of a national development plan is to", correct: "Set priorities and allocate scarce resources to chosen projects", distractors: ["Guarantee profits for private companies", "Replace the annual budget entirely", "Fix the exchange rate for the plan period"], explanation: "Plans list targets and projects so government spending follows agreed priorities instead of chance.", difficulty: "MEDIUM" },
  { text: "A major reason many development plans in Nigeria failed to achieve their targets is", correct: "Corruption, poor implementation and inadequate data", distractors: ["Excessive achievement of set targets", "Too much private capital available", "The absence of any public projects"], explanation: "Plans on paper were often underfunded, badly monitored or diverted, so targets were missed.", difficulty: "MEDIUM" },
  { text: "Under the Structural Adjustment Programme adopted by Nigeria in 1986, the naira was", correct: "Devalued to make exports cheaper and encourage local production", distractors: ["Revalued upward to make imports cheaper", "Replaced by a new currency", "Fixed permanently against the dollar"], explanation: "SAP devalued the naira, removed subsidies and controls, and privatized some public enterprises.", difficulty: "MEDIUM" },
  { text: "The vicious circle of poverty operates because poor countries", correct: "Earn little, save little, invest little and therefore produce little", distractors: ["Save so much that investment collapses", "Borrow nothing and grow quickly", "Invest heavily but consume nothing"], explanation: "Low income breeds low savings, which starves investment, which keeps output and income low — the circle continues.", difficulty: "MEDIUM" },
  { text: "The aim of ECOWAS is to", correct: "Promote economic integration and free movement among West African states", distractors: ["Create a single army for the whole of Africa", "Replace national governments in West Africa", "Fix a common price for crude oil worldwide"], explanation: "ECOWAS seeks a common market in West Africa — free trade, free movement and joint projects among members.", difficulty: "EASY" },
  { text: "AfCFTA, which came into force in 2021, is best described as", correct: "A continental free trade area creating a single African market for goods and services", distractors: ["A common West African currency", "A military alliance of African states", "A plan to close African borders"], explanation: "The African Continental Free Trade Area removes tariffs on most goods among member states to boost intra-African trade.", difficulty: "MEDIUM" },
  { text: "A heavy debt burden slows development mainly because", correct: "Debt servicing diverts funds away from education, health and infrastructure", distractors: ["It increases the funds available for services", "It forces creditors to build schools", "It has no effect on the national budget"], explanation: "Interest and repayments claim scarce foreign exchange and revenue that development projects would otherwise use.", difficulty: "MEDIUM" },
];
function calcPlan(rng) {
  const out = [];
  const growthRows = [[400, 440], [2000, 2200]];
  for (const [g1, g2] of growthRows) {
    const rate = ((g2 - g1) / g1) * 100;
    out.push(numQ({
      rng, topic: T16,
      text: `A country's real national income rose from ₦${nfmt(g1)}m to ₦${nfmt(g2)}m in one year. Its rate of economic growth is`,
      correct: rate,
      wrongs: [g2 - g1, rate * 2, (g1 / g2) * 100, rate + 5],
      explanation: `Growth rate = (change ÷ initial income) × 100 = (${nfmt(g2)} − ${nfmt(g1)}) ÷ ${nfmt(g1)} × 100 = ${nfmt(rate)}%.`,
      difficulty: "MEDIUM",
    }));
  }
  const gapRows = [[200, 140], [350, 245]];
  for (const [inv, sav] of gapRows) {
    out.push(numQ({
      rng, topic: T16,
      text: `A development plan requires ₦${nfmt(inv)}m of investment but domestic savings provide only ₦${nfmt(sav)}m. The savings-investment gap that must be filled by foreign capital is`,
      correct: inv - sav,
      wrongs: [inv, sav, inv + sav, (inv - sav) * 2],
      explanation: `Savings gap = required investment − available savings = ${nfmt(inv)} − ${nfmt(sav)} = ₦${nfmt(inv - sav)}m, often financed by foreign aid or borrowing.`,
      difficulty: "MEDIUM",
    }));
  }
  return out;
}

// ═══════════════════════════════════════════════════════════════════════
// Subject-wide pair pool (distractor source) and generator
// ═══════════════════════════════════════════════════════════════════════
const ALL_PAIRS = [
  ...P_BASIC, ...P_SYSTEMS, ...P_DEMSUP, ...P_ELAST, ...P_CONSUMER, ...P_PROD,
  ...P_COSTREV, ...P_MARKET, ...P_BUSINESS, ...P_MONEY, ...P_BANKING,
  ...P_TAX, ...P_NATINC, ...P_POPULATION, ...P_TRADE, ...P_PLAN,
];

export function generate() {
  const rng = mulberry32(hashSeed("economics"));
  const pool = ALL_PAIRS;
  return [
    ...buildTopic(rng, T1, P_BASIC, pool, HQ_BASIC),
    ...calcBasic(rng),
    ...buildTopic(rng, T2, P_SYSTEMS, pool, HQ_SYSTEMS),
    ...buildTopic(rng, T3, P_DEMSUP, pool, HQ_DEMSUP),
    ...calcDemandSupply(rng),
    ...buildTopic(rng, T4, P_ELAST, pool, HQ_ELAST),
    ...calcElasticity(rng),
    ...buildTopic(rng, T5, P_CONSUMER, pool, HQ_CONSUMER),
    ...calcUtility(rng),
    ...buildTopic(rng, T6, P_PROD, pool, HQ_PROD),
    ...calcProduction(rng),
    ...buildTopic(rng, T7, P_COSTREV, pool, HQ_COSTREV),
    ...calcCostRevenue(rng),
    ...buildTopic(rng, T8, P_MARKET, pool, HQ_MARKET),
    ...calcMarket(rng),
    ...buildTopic(rng, T9, P_BUSINESS, pool, HQ_BUSINESS),
    ...buildTopic(rng, T10, P_MONEY, pool, HQ_MONEY),
    ...calcMoney(rng),
    ...buildTopic(rng, T11, P_BANKING, pool, HQ_BANKING),
    ...calcBanking(rng),
    ...buildTopic(rng, T12, P_TAX, pool, HQ_TAX),
    ...calcTax(rng),
    ...buildTopic(rng, T13, P_NATINC, pool, HQ_NATINC),
    ...calcNatInc(rng),
    ...buildTopic(rng, T14, P_POPULATION, pool, HQ_POPULATION),
    ...calcPopulation(rng),
    ...buildTopic(rng, T15, P_TRADE, pool, HQ_TRADE),
    ...calcTrade(rng),
    ...buildTopic(rng, T16, P_PLAN, pool, HQ_PLAN),
    ...calcPlan(rng),
    ...hardExtra("economics", rng),
  ];
}
