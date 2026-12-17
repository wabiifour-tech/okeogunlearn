// Government — WAEC/NECO-standard question bank (Oke Ogun Practice)
// Deterministic: every question is generated from mulberry32(hashSeed("government")).
// No Math.random anywhere: all sampling flows through the seeded rng.
import { mulberry32, hashSeed, mkQ, numQ, pairQuestions } from "../engine.mjs";
import { hardExtra } from "../hard-extra.mjs";

export const slug = "government";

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

// ═══════════════════════════════════════════════════════════════════════
// 1. Basic Concepts of Government
// ═══════════════════════════════════════════════════════════════════════
const P_BASIC = [
  ["State", "a political community occupying a defined territory with a government and full sovereignty"],
  ["Nation", "a people bound together by common descent, language and culture"],
  ["Society", "an organised community of people living together under common institutions"],
  ["Government", "the body through which the will of the state is formulated and carried out"],
  ["Sovereignty", "the supreme and final authority of the state to make and enforce laws"],
  ["Internal sovereignty", "the supreme authority of the state over all persons and bodies within its territory"],
  ["External sovereignty", "the independence of a state in its dealings with other states"],
  ["Legal sovereignty", "the organ with the legal right to make the final law of the state"],
  ["Political sovereignty", "the ultimate power of the electorate that stands behind legal authority"],
  ["De jure sovereignty", "sovereignty that is recognised in law"],
  ["De facto sovereignty", "sovereignty based on the actual possession of power"],
  ["Power", "the ability to make others act even against their will"],
  ["Authority", "legitimate power accepted as the right to give commands"],
  ["Legitimacy", "popular acceptance of a government's right to rule"],
  ["Charismatic authority", "authority resting on the personal appeal of a leader"],
  ["Traditional authority", "authority founded on long-standing custom and inheritance"],
  ["Legal-rational authority", "authority rooted in laws, rules and offices rather than in persons"],
  ["Political culture", "the sum of attitudes, beliefs and values a people hold about their political system"],
  ["Parochial political culture", "a political culture in which citizens take little notice of national politics"],
  ["Subject political culture", "a political culture in which citizens accept orders but take no part in politics"],
  ["Participant political culture", "a political culture of citizens who actively take part in politics"],
  ["Political socialization", "the process by which people learn political values, beliefs and roles"],
  ["Population", "the human inhabitants that form one essential element of the state"],
  ["Territory", "the defined land, water and airspace over which a state exercises authority"],
];
const HQ_BASIC = [
  { text: "A country is free to sign or reject treaties because no other state can command it. This aspect of its statehood is called", correct: "External sovereignty", distractors: ["Internal sovereignty", "Legal sovereignty", "Political sovereignty"], explanation: "External sovereignty is independence from outside control; internal sovereignty is supremacy within the territory.", difficulty: "MEDIUM" },
  { text: "Which of the following is NOT an essential element of a state?", correct: "A common political party", distractors: ["A defined territory", "A permanent population", "A sovereign government"], explanation: "The essential elements of a state are population, territory, government and sovereignty.", difficulty: "EASY" },
  { text: "A hereditary king rules exactly as age-old customs prescribe, and his people accept this as right. Max Weber would classify his authority as", correct: "Traditional authority", distractors: ["Charismatic authority", "Legal-rational authority", "De facto authority"], explanation: "Weber identified three sources of authority: traditional, charismatic and legal-rational.", difficulty: "MEDIUM" },
  { text: "Citizens obey a president not because they admire him personally but because the constitution invests his office with power. This is", correct: "Legal-rational authority", distractors: ["Charismatic authority", "Traditional authority", "Raw power"], explanation: "Legal-rational authority flows from rules and offices rather than from the person of the ruler.", difficulty: "MEDIUM" },
  { text: "A crowd accepts a young leader simply because of his personal magnetism and inspiring speeches. Weber calls this basis of rule", correct: "Charismatic authority", distractors: ["Traditional authority", "Legal-rational authority", "Bureaucratic authority"], explanation: "Charismatic authority rests on the personal gifts and appeal of the leader.", difficulty: "MEDIUM" },
  { text: "A junta seized power by force and actually controls the country, yet many citizens deny its right to rule. The junta lacks", correct: "Legitimacy", distractors: ["Coercive power", "A defined territory", "A government"], explanation: "Legitimacy is popular acceptance of the right to rule; force alone does not confer it.", difficulty: "MEDIUM" },
  { text: "Nigeria, the United States and Ghana are described as states rather than nations mainly because their peoples", correct: "Are not all bound by one common culture and descent", distractors: ["Have no defined territories", "Lack governments", "Are not sovereign"], explanation: "A nation is united by common descent and culture; a state may contain many nations.", difficulty: "MEDIUM" },
  { text: "The key difference between a state and a government is that the state", correct: "Is permanent while governments come and go", distractors: ["Is elected every four years", "Has no sovereignty", "Is made up of lawmakers only"], explanation: "The state is a continuing political community; governments are only its changing agents.", difficulty: "MEDIUM" },
  { text: "Villagers see politics as business for the capital city and never discuss national issues or vote. Their political culture is best described as", correct: "Parochial", distractors: ["Participant", "Subject", "Civic"], explanation: "A parochial political culture shows little awareness of or interest in the national system.", difficulty: "MEDIUM" },
  { text: "A child learns to respect the national flag and anthem at home and in school. This process is called", correct: "Political socialization", distractors: ["Political apathy", "Naturalization", "Nationalization"], explanation: "Political socialization transmits political values through the family, school, media and other agents.", difficulty: "EASY" },
  { text: "Sovereignty is described as inalienable because it", correct: "Cannot be permanently surrendered or transferred away", distractors: ["Can be shared with the United Nations", "Belongs to the president alone", "Ends when governments change"], explanation: "Inalienability means the state cannot permanently give away its supreme authority.", difficulty: "HARD" },
  { text: "Rebels have overthrown a government and now actually control the whole territory. In political terms the rebels hold", correct: "De facto sovereignty", distractors: ["De jure sovereignty", "Internal legality", "Popular mandate"], explanation: "De facto sovereignty is sovereignty in fact; de jure sovereignty is sovereignty recognised in law.", difficulty: "HARD" },
  { text: "The parliament of a country has the constitutional right to make the final law of the land. It is said to possess", correct: "Legal sovereignty", distractors: ["Political sovereignty", "External sovereignty", "Charismatic authority"], explanation: "Legal sovereignty belongs to the body empowered to make the ultimate law.", difficulty: "MEDIUM" },
  { text: "An order from a lawful court is obeyed because citizens accept the judge's right to command. This acceptance of the right to command is called", correct: "Authority", distractors: ["Coercion", "Tyranny", "Diplomacy"], explanation: "Authority is power that is accepted as legitimate and rightful.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 2. Political Ideologies
// ═══════════════════════════════════════════════════════════════════════
const P_IDEOLOGY = [
  ["Political ideology", "a body of ideas explaining how society should be organised and governed"],
  ["Capitalism", "an ideology based on private ownership of the means of production and the profit motive"],
  ["Socialism", "an ideology advocating public or communal ownership of the means of production"],
  ["Communism", "the ideology of a classless, stateless society with common ownership of all property"],
  ["Liberalism", "an ideology stressing individual freedom, rights and limited government"],
  ["Fascism", "a dictatorial ideology of extreme nationalism that crushes individual liberties"],
  ["Laissez-faire", "the doctrine that government should not interfere in economic activity"],
  ["Free market economy", "an economy in which prices are fixed by demand and supply"],
  ["Command economy", "an economy in which the state plans production and fixes prices"],
  ["Mixed economy", "an economy in which private and public enterprise operate side by side"],
  ["Means of production", "the land, factories, machines and tools used to produce goods and services"],
  ["Profit motive", "the desire for gain that drives private enterprise"],
  ["Karl Marx", "the German philosopher whose Das Kapital laid the basis of communism"],
  ["Adam Smith", "the economist whose Wealth of Nations defended free-market capitalism"],
  ["Vladimir Lenin", "the Bolshevik leader who established the first communist state in Russia in 1917"],
  ["Benito Mussolini", "the Italian dictator who founded the first fascist state in 1922"],
  ["Adolf Hitler", "the leader of German Nazism, a racist variant of fascism"],
  ["One-party state", "a state in which only one political party is legally allowed to rule"],
  ["Class struggle", "the Marxian idea that history is driven by conflict between economic classes"],
  ["Nationalization", "the transfer of private enterprises into public ownership"],
  ["Privatization", "the sale of public enterprises to private owners"],
  ["Welfare state", "a state that guarantees its citizens basic social services and security"],
];
const HQ_IDEOLOGY = [
  { text: "A country where factories, banks and shops are owned mainly by private individuals who compete for profit practises", correct: "Capitalism", distractors: ["Communism", "Socialism", "Fascism"], explanation: "Capitalism rests on private ownership of the means of production and the profit motive.", difficulty: "EASY" },
  { text: "In the former Soviet Union the state owned all factories and decided what to produce and at what price. Such an economy is", correct: "A command economy", distractors: ["A free market economy", "A mixed economy", "A feudal economy"], explanation: "In a command economy the state plans production and fixes prices.", difficulty: "MEDIUM" },
  { text: "A government sells its majority shares in a national airline to private investors. This policy is", correct: "Privatization", distractors: ["Nationalization", "Socialization", "Mercantilism"], explanation: "Privatization transfers public enterprises into private hands.", difficulty: "EASY" },
  { text: "A government takes over private banks and puts them under public ownership. This policy is", correct: "Nationalization", distractors: ["Privatization", "Liberalization", "Deregulation"], explanation: "Nationalization is the transfer of private enterprises into public ownership.", difficulty: "EASY" },
  { text: "Adam Smith argued that markets work best when the state", correct: "Leaves business free to operate", distractors: ["Owns all the factories", "Fixes all prices", "Abolishes private property"], explanation: "Smith's laissez-faire doctrine holds that government interference in the market should be minimal.", difficulty: "MEDIUM" },
  { text: "Mussolini banned opposition parties, glorified the state and crushed dissent in Italy from 1922. His ideology was", correct: "Fascism", distractors: ["Liberalism", "Communism", "Capitalism"], explanation: "Fascism combines dictatorial rule with extreme nationalism and the crushing of liberties.", difficulty: "EASY" },
  { text: "Karl Marx predicted that the workers would overthrow the owners of capital. This central Marxian idea is called", correct: "Class struggle", distractors: ["Laissez-faire", "The profit motive", "Federalism"], explanation: "Marx taught that history moves through the struggle between economic classes.", difficulty: "MEDIUM" },
  { text: "Which ideology places the least value on individual freedom and the most on the glory of the state?", correct: "Fascism", distractors: ["Liberalism", "Socialism", "Capitalism"], explanation: "Fascism subordinates the individual entirely to the glorified nation-state.", difficulty: "MEDIUM" },
  { text: "A country allows private shops and farms but keeps electricity, water and railways in public hands. Its economy is", correct: "A mixed economy", distractors: ["A command economy", "A free market economy", "A subsistence economy"], explanation: "A mixed economy blends private enterprise with public ownership of key sectors.", difficulty: "EASY" },
  { text: "Nkrumah and Nyerere led their countries toward state-led welfare and communal ownership, an ideology known as", correct: "Socialism", distractors: ["Fascism", "Capitalism", "Liberalism"], explanation: "Socialism advocates public or communal ownership and state provision of welfare.", difficulty: "MEDIUM" },
  { text: "In Nazi Germany the state controlled the press, schools and even private life completely. Such a system is best called", correct: "Totalitarianism", distractors: ["Liberalism", "Federalism", "Pluralism"], explanation: "Totalitarianism means total state control over public and private life.", difficulty: "HARD" },
  { text: "The Wealth of Nations, published in 1776, which praised the free market, was written by", correct: "Adam Smith", distractors: ["Karl Marx", "Vladimir Lenin", "Benito Mussolini"], explanation: "Adam Smith's Wealth of Nations (1776) is the classic defence of free-market capitalism.", difficulty: "EASY" },
  { text: "Which pair of thinkers is most closely linked with communism?", correct: "Karl Marx and Friedrich Engels", distractors: ["Adam Smith and David Ricardo", "John Locke and John Stuart Mill", "Niccolo Machiavelli and Thomas Hobbes"], explanation: "Marx and Engels together developed the theory of scientific communism.", difficulty: "HARD" },
  { text: "A one-party state is typically associated with", correct: "Authoritarian rule", distractors: ["Competitive elections", "Press freedom", "Judicial independence"], explanation: "Legalising only one party removes electoral choice and encourages authoritarianism.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 3. Democracy and the Rule of Law
// ═══════════════════════════════════════════════════════════════════════
const P_DEMO = [
  ["Democracy", "government by the people, exercised directly or through elected representatives"],
  ["Direct democracy", "a system in which citizens themselves decide issues at assemblies or referenda"],
  ["Representative democracy", "a system in which citizens elect others to govern on their behalf"],
  ["Majority rule", "the principle that decisions are taken by more than half of those voting"],
  ["Minority rights", "the protections that stop the majority from crushing smaller groups"],
  ["Rule of law", "the principle that everyone, including rulers, is subject to the law"],
  ["Supremacy of the law", "Dicey's first principle that law, not arbitrary power, is the ultimate authority"],
  ["Equality before the law", "the principle that the same law applies to everyone regardless of status"],
  ["Predominance of legal spirit", "Dicey's third principle that ordinary courts protect citizens' rights"],
  ["A.V. Dicey", "the British jurist who stated the three principles of the rule of law"],
  ["Separation of powers", "the division of governmental functions among the legislature, executive and judiciary"],
  ["Checks and balances", "the arrangement by which each organ of government limits the others"],
  ["Montesquieu", "the French thinker who systematised the doctrine of separation of powers"],
  ["Referendum", "a direct vote by the electorate on a single public issue"],
  ["Plebiscite", "a direct vote of a people on their political status, such as joining or leaving a state"],
  ["Fundamental human rights", "the basic freedoms guaranteed to citizens in a constitution"],
  ["Accountability", "the duty of public officers to answer for their actions to the people"],
  ["Transparency", "the openness of government decisions and processes to public scrutiny"],
  ["Political apathy", "the indifference of citizens to political participation"],
  ["Secret ballot", "a voting method that keeps each voter's choice hidden"],
  ["Sovereignty of the people", "the idea that ultimate political authority rests with the people"],
  ["Political participation", "the activities by which citizens take part in choosing and shaping their government"],
];
const HQ_DEMO = [
  { text: "In ancient Athens citizens gathered at the assembly to vote on laws themselves. This is an example of", correct: "Direct democracy", distractors: ["Representative democracy", "Military rule", "Oligarchy"], explanation: "Direct democracy exists when citizens personally decide issues in mass assemblies or referenda.", difficulty: "EASY" },
  { text: "Nigeria's National Assembly makes laws for citizens who elected its members. The country practises", correct: "Representative democracy", distractors: ["Direct democracy", "Absolute monarchy", "Theocracy"], explanation: "In representative democracy the people govern through elected representatives like legislators.", difficulty: "EASY" },
  { text: "A serving minister is arrested and tried in court like any ordinary citizen for embezzlement. Which rule-of-law principle does this show?", correct: "Equality before the law", distractors: ["Separation of powers", "Majority rule", "Political culture"], explanation: "Equality before the law means no one, however highly placed, is above the law.", difficulty: "MEDIUM" },
  { text: "The police detain a citizen indefinitely although no law permits detention without trial. Which Dicean principle is violated?", correct: "Supremacy of the law", distractors: ["Separation of powers", "Federalism", "Political culture"], explanation: "Supremacy of the law forbids punishment or detention except for a clear breach of established law.", difficulty: "HARD" },
  { text: "The legislature passes a motion that forces a prime minister and his cabinet to resign. This is an exercise of", correct: "Checks and balances", distractors: ["Judicial review", "Revenue allocation", "Political socialization"], explanation: "The vote of no confidence is a classic legislative check on the executive.", difficulty: "MEDIUM" },
  { text: "Which theorist argued in The Spirit of the Laws (1748) that liberty survives only where legislative, executive and judicial powers are kept separate?", correct: "Montesquieu", distractors: ["A.V. Dicey", "Karl Marx", "Adam Smith"], explanation: "Montesquieu systematised the doctrine of separation of powers in 1748.", difficulty: "MEDIUM" },
  { text: "A court orders the release of a man held without charge because no law authorises his detention. This action upholds", correct: "The rule of law", distractors: ["Military decree", "Executive supremacy", "Political socialization"], explanation: "When courts free persons unlawfully detained, the rule of law is being enforced against power.", difficulty: "MEDIUM" },
  { text: "Which feature distinguishes democracy from military rule?", correct: "Citizens choose leaders through periodic competitive elections", distractors: ["The army controls the government", "Laws are made by decrees", "One ruler governs for life"], explanation: "Democracy is defined by periodic, competitive elections and accountable rulers.", difficulty: "EASY" },
  { text: "A law forbids members of one ethnic group alone from trading. Which principle does it offend?", correct: "Equality before the law", distractors: ["Separation of powers", "Majority rule", "Checks and balances"], explanation: "A discriminatory law violates the principle that the same law applies to all persons.", difficulty: "MEDIUM" },
  { text: "Voters are asked to approve a new constitution in a nationwide direct vote. This process is a", correct: "Referendum", distractors: ["Primary election", "By-election", "Census"], explanation: "A referendum is a direct vote by the electorate on a single public issue.", difficulty: "EASY" },
  { text: "Why does democracy insist on majority rule?", correct: "Government policies must reflect the will of most of the people", distractors: ["The rich should always rule", "Leaders should rule for life", "Votes should be bought"], explanation: "Majority rule makes government decisions reflect the wishes of most citizens, while minority rights are protected.", difficulty: "EASY" },
  { text: "A governor refuses to publish how public funds allocated to his state were spent. The principle he ignores is", correct: "Transparency", distractors: ["Legitimacy", "Federalism", "Devolution"], explanation: "Transparency demands that government decisions and spending be open to public scrutiny.", difficulty: "MEDIUM" },
  { text: "Which of the following best shows accountability in government?", correct: "Ministers answer legislators' questions about their ministries", distractors: ["The army dismisses parliament", "A king rules without consultation", "Auditors are never appointed"], explanation: "Accountability means public officers must explain and answer for their actions.", difficulty: "MEDIUM" },
  { text: "Under Dicey's rule of law, a person can be punished only when", correct: "A court has found him guilty of breaking an existing law", distractors: ["Officials merely suspect him", "The executive dislikes him", "He belongs to a small party"], explanation: "Dicey's supremacy of the law punishes only for breaches of law established before the ordinary courts.", difficulty: "HARD" },
  { text: "Political apathy endangers democracy mainly because", correct: "Rulers become unaccountable when citizens do not vote or scrutinise them", distractors: ["Elections become too frequent", "Government becomes too rich", "Courts become too powerful"], explanation: "When citizens withdraw from politics, leaders face no electoral check and can rule unaccountably.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 4. Constitution and Constitutionalism
// ═══════════════════════════════════════════════════════════════════════
const P_CONST = [
  ["Constitution", "the fundamental law setting out the principles by which a state is governed"],
  ["Constitutionalism", "adherence to the principle of limited government under a constitution"],
  ["Written constitution", "a constitution whose main provisions are contained in one formal document"],
  ["Unwritten constitution", "a constitution made up of customs, conventions and scattered statutes"],
  ["Rigid constitution", "a constitution amended only by special and difficult procedures"],
  ["Flexible constitution", "a constitution amended by the ordinary lawmaking process"],
  ["Federal constitution", "a constitution that shares power between central and regional governments"],
  ["Unitary constitution", "a constitution that concentrates power in one central government"],
  ["Supremacy of the constitution", "the status of the constitution as the highest law of the land"],
  ["Constitutional convention", "an established custom of government followed although not legally enforceable"],
  ["Common law", "judge-made law developed through centuries of court decisions"],
  ["Judicial precedent", "a past court decision accepted as a guide for later cases"],
  ["Statute", "a law passed by the legislature"],
  ["Custom", "a long-standing practice of a people that can feed into constitutional law"],
  ["Preamble", "the introductory statement of aims at the head of a constitution"],
  ["Entrenched clause", "a constitutional provision protected from ordinary amendment"],
  ["Amendment", "the formal process of changing the provisions of a constitution"],
  ["Bill of rights", "the chapter of a constitution listing citizens' fundamental rights"],
  ["Constituent assembly", "a body elected or appointed to draft a new constitution"],
  ["Constitutional monarchy", "a system in which a hereditary monarch reigns under the constitution"],
  ["Republic", "a state whose head of state is elected rather than hereditary"],
  ["Constitutional crisis", "a serious breakdown that occurs when constitutional rules conflict or fail"],
];
const HQ_CONST = [
  { text: "Britain's constitution is described as unwritten mainly because its rules", correct: "Are not contained in one single formal document", distractors: ["Have never been studied", "Were written in Latin", "Change every single year"], explanation: "The British constitution exists in statutes, conventions and court decisions rather than one document.", difficulty: "EASY" },
  { text: "The 1999 Constitution of Nigeria can be altered only through special majorities of the National Assembly and approval by state houses of assembly. This makes it a", correct: "Rigid constitution", distractors: ["Flexible constitution", "Unwritten constitution", "Unitary constitution"], explanation: "A rigid constitution requires special, harder procedures than ordinary lawmaking for amendment.", difficulty: "MEDIUM" },
  { text: "A constitution that can be amended in the same way as any ordinary law is", correct: "A flexible constitution", distractors: ["A rigid constitution", "A federal constitution", "An unwritten constitution"], explanation: "Flexibility means ordinary legislative procedure suffices for amendment, as in Britain.", difficulty: "EASY" },
  { text: "A federal constitution is one that shares power between", correct: "The central government and the component states", distractors: ["The president and his family", "Traditional rulers only", "The courts alone"], explanation: "Federal constitutions divide power between the centre and the regions or states.", difficulty: "EASY" },
  { text: "Which of the following operates a unitary constitution?", correct: "Britain", distractors: ["Nigeria", "United States", "Canada"], explanation: "Britain has one centre of power; Nigeria, the USA and Canada are federations.", difficulty: "MEDIUM" },
  { text: "The claim that the constitution is the supreme law means that any law or action inconsistent with it", correct: "Is void to the extent of the inconsistency", distractors: ["Stands as valid law", "Goes to the Queen for approval", "Becomes a convention"], explanation: "Supremacy makes the constitution override every inconsistent law or conduct.", difficulty: "MEDIUM" },
  { text: "The custom that the British monarch always assents to bills passed by parliament is an example of a", correct: "Constitutional convention", distractors: ["Statutory duty", "Entrenched clause", "Judicial precedent"], explanation: "Conventions are binding habits of government that no law formally compels.", difficulty: "MEDIUM" },
  { text: "Which of the following is a function of a constitution?", correct: "It defines how leaders are chosen and removed", distractors: ["It runs daily ministry business", "It settles quarrels between neighbours", "It fixes market prices"], explanation: "A constitution establishes organs of government, allocates powers and sets the rules for choosing and removing leaders.", difficulty: "EASY" },
  { text: "Many British constitutional rules have grown through court decisions over the centuries. This body of judge-made law is called", correct: "Common law", distractors: ["Statute law", "Convention", "Decree"], explanation: "Common law is law developed by judges through decided cases.", difficulty: "MEDIUM" },
  { text: "The introductory statement that expresses the goals of a constitution is the", correct: "Preamble", distractors: ["Appendix", "Schedule", "Marginal note"], explanation: "The preamble states the purposes and values at the head of a constitution.", difficulty: "EASY" },
  { text: "A provision that cannot be changed by the ordinary amendment procedure alone is described as", correct: "Entrenched", distractors: ["Redundant", "Residual", "Concurrent"], explanation: "Entrenchment shields key provisions from easy alteration.", difficulty: "MEDIUM" },
  { text: "Which body is typically set up to draft a brand-new constitution?", correct: "A constituent assembly", distractors: ["A court martial", "A revenue commission", "An electoral college"], explanation: "Constituent assemblies are elected or appointed specifically to draft constitutions.", difficulty: "EASY" },
  { text: "A state whose head of state is elected rather than hereditary is a", correct: "Republic", distractors: ["Monarchy", "Colony", "Federation"], explanation: "A republic has an elected head of state, such as Nigeria after 1963.", difficulty: "EASY" },
  { text: "Constitutionalism requires that those who govern", correct: "Exercise power only within the limits set by the constitution", distractors: ["Rule without any limits", "Obey only public opinion", "Follow their parties blindly"], explanation: "Constitutionalism is the practice of limited, law-bound government.", difficulty: "MEDIUM" },
  { text: "Which of the following is NOT a source of the Nigerian constitution?", correct: "Directives of the United Nations Secretary-General", distractors: ["Acts of the National Assembly", "Judicial decisions of Nigerian courts", "Constitutional conventions"], explanation: "Nigerian constitutional sources include the constitution, statutes, case law, customs and conventions, not UN officials' directives.", difficulty: "HARD" },
  { text: "A rigid constitution is often criticised because it", correct: "Delays needed changes and may become outdated", distractors: ["Is too easily changed", "Has no supreme law", "Contains no bill of rights"], explanation: "Rigidity can freeze a constitution while society moves on.", difficulty: "MEDIUM" },
  { text: "The American constitution, contained in one document adopted in 1787, is a classic example of a", correct: "Written constitution", distractors: ["Unwritten constitution", "Customary constitution", "Oral constitution"], explanation: "The US constitution is the classic written constitution in a single document.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 5. Organs of Government
// ═══════════════════════════════════════════════════════════════════════
const P_ORGANS = [
  ["Legislature", "the organ of government that makes laws"],
  ["Executive", "the organ that implements laws and runs the administration"],
  ["Judiciary", "the organ that interprets laws and settles disputes"],
  ["Bicameral legislature", "a legislature with two chambers"],
  ["Unicameral legislature", "a legislature with a single chamber"],
  ["Senate", "the upper chamber of Nigeria's National Assembly"],
  ["House of Representatives", "the lower chamber of Nigeria's National Assembly"],
  ["Bill", "a proposal for a new law before it is passed"],
  ["Assent", "the approval a president or governor gives to make a bill law"],
  ["Veto", "the power to reject a bill passed by the legislature"],
  ["Speaker", "the presiding officer of a lower chamber of the legislature"],
  ["Constituency", "the area a legislator represents"],
  ["Oversight function", "the legislature's duty to monitor the activities of the executive"],
  ["Committee", "a small group of legislators that examines bills and issues in detail"],
  ["Impeachment", "the process by which a legislature removes a president or judge for misconduct"],
  ["Vote of no confidence", "a legislature's formal statement that it has lost trust in the government"],
  ["Presidential executive", "an executive elected separately from, and not responsible to, the legislature"],
  ["Parliamentary executive", "an executive drawn from and responsible to the legislature"],
  ["Cabinet", "the body of senior ministers that heads government departments"],
  ["Prime Minister", "the head of government in a parliamentary system"],
  ["Head of state", "the first citizen who formally represents the nation"],
  ["Judicial review", "the power of courts to declare unconstitutional laws or actions invalid"],
  ["Judicial independence", "the freedom of the courts from control by the other organs"],
  ["Security of tenure", "the guarantee that judges cannot be removed arbitrarily"],
  ["Delegated legislation", "rules made by persons or bodies authorised by the legislature"],
  ["Bye-law", "a local rule made by a local council under delegated power"],
  ["Ministerial responsibility", "the requirement that ministers answer to parliament for their departments"],
  ["Collective responsibility", "the convention that the cabinet stands together on major decisions"],
];
const HQ_ORGANS = [
  { text: "A country where the executive is drawn from and responsible to the legislature is practising", correct: "A parliamentary system", distractors: ["A presidential system", "A monarchical system", "A military system"], explanation: "In parliamentary systems ministers come from parliament and must retain its confidence.", difficulty: "EASY" },
  { text: "A country whose president is elected directly by the people and cannot be removed by a vote of no confidence practises", correct: "A presidential system", distractors: ["A parliamentary system", "A confederal system", "A one-party system"], explanation: "Presidential executives are elected on their own mandate and serve fixed terms.", difficulty: "EASY" },
  { text: "The National Assembly summons a minister to explain how funds for a road project were spent. This is an exercise of", correct: "The oversight function", distractors: ["Judicial review", "Revenue allocation", "Electoral college"], explanation: "Oversight is the legislature's monitoring of how the executive spends public money and runs programmes.", difficulty: "MEDIUM" },
  { text: "A minister signs regulations fixing factory safety standards under powers granted by an Act of parliament. These regulations are", correct: "Delegated legislation", distractors: ["Constitutional amendments", "Judicial precedents", "Conventions"], explanation: "When parliament authorises a minister or body to make detailed rules, the result is delegated legislation.", difficulty: "MEDIUM" },
  { text: "A local government council makes a rule prohibiting street trading on market days. The rule is a", correct: "Bye-law", distractors: ["Decree", "Treaty", "Edict of a governor"], explanation: "Councils make bye-laws under powers delegated by superior lawmaking bodies.", difficulty: "EASY" },
  { text: "The Supreme Court declares a federal law unconstitutional. This power is", correct: "Judicial review", distractors: ["Judicial precedent", "Impeachment", "Assent"], explanation: "Judicial review lets courts test laws and official actions against the constitution.", difficulty: "MEDIUM" },
  { text: "Judges' salaries are charged on a special fund and they can be removed only for proven misconduct. These provisions guarantee", correct: "Judicial independence", distractors: ["Executive supremacy", "Legislative veto", "Political patronage"], explanation: "Security of salaries and tenure shields judges from intimidation by other organs.", difficulty: "MEDIUM" },
  { text: "Which function belongs to the judiciary?", correct: "Interpreting the meaning of laws", distractors: ["Passing the national budget", "Commanding the armed forces", "Registering voters"], explanation: "The judiciary interprets laws and adjudicates disputes; budgets belong to the legislature, commands to the executive.", difficulty: "EASY" },
  { text: "A bill becomes law in Nigeria when", correct: "Both chambers pass it and the president assents", distractors: ["The Senate passes it alone", "The president writes it himself", "The Supreme Court approves it"], explanation: "A bill must pass the Senate and House of Representatives and receive presidential assent.", difficulty: "MEDIUM" },
  { text: "Why do parliaments delegate lawmaking powers?", correct: "Some rules need technical detail and parliament has little time", distractors: ["The constitution forbids parliament to make laws", "The courts demand all detailed rules", "The executive wants to abolish parliament"], explanation: "Delegation saves parliamentary time and uses the expertise of ministers, councils and agencies.", difficulty: "MEDIUM" },
  { text: "A president may be removed for gross misconduct through", correct: "Impeachment by the legislature", distractors: ["A court martial of voters", "Assent of the Chief Justice", "A referendum of civil servants"], explanation: "Impeachment is the constitutional process by which the legislature removes a president for gross misconduct.", difficulty: "EASY" },
  { text: "Which organ of government performs the day-to-day administration of the state?", correct: "The executive", distractors: ["The legislature", "The judiciary", "The electorate"], explanation: "The executive implements laws and manages ministries and agencies daily.", difficulty: "EASY" },
  { text: "The convention that all ministers resign together when the cabinet loses a major vote in parliament is", correct: "Collective responsibility", distractors: ["Ministerial responsibility", "Security of tenure", "Judicial independence"], explanation: "Collective responsibility binds the whole cabinet to stand or fall together on major decisions.", difficulty: "MEDIUM" },
  { text: "Which chamber of Nigeria's National Assembly has the same number of members for every state?", correct: "The Senate", distractors: ["The House of Representatives", "The State House of Assembly", "The Supreme Court"], explanation: "The Senate has three members per state, making it the equal chamber of the federation.", difficulty: "EASY" },
];

// ═══════════════════════════════════════════════════════════════════════
// 6. Citizenship and Nationalism
// ═══════════════════════════════════════════════════════════════════════
const P_CITIZEN = [
  ["Citizenship", "full membership of a state with all its rights and duties"],
  ["Citizen", "a legal member of a state who owes it allegiance and enjoys its rights"],
  ["Alien", "a person resident in a state without being its citizen"],
  ["Dual citizenship", "holding the citizenship of two states at the same time"],
  ["Naturalization", "the legal process by which a long-resident alien becomes a citizen"],
  ["Registration", "the mode of acquiring citizenship, for example by a foreign woman married to a Nigerian"],
  ["Citizenship by birth", "citizenship acquired by being born to parents of the state or on its soil"],
  ["Jus soli", "citizenship by place of birth"],
  ["Jus sanguinis", "citizenship by blood or descent"],
  ["Expatriation", "the voluntary renunciation of citizenship"],
  ["Deportation", "the forced removal of an alien from a state"],
  ["Civic duty", "an obligation a citizen owes to the state, such as obeying its laws"],
  ["Nationalism", "the love and loyalty that lead a people to protect their nation's interests"],
  ["National consciousness", "the awareness of belonging to one nation above smaller loyalties"],
  ["Patriotism", "devotion to and readiness to defend one's country"],
  ["Ethnicity", "identification with and loyalty to one's ethnic group"],
  ["Civic education", "the teaching that prepares citizens for their rights and responsibilities"],
  ["Indigeneship", "the status of belonging originally to a particular community or state"],
  ["Stateless person", "a person recognised as a citizen by no state at all"],
  ["Passport", "a document certifying citizenship and permitting international travel"],
  ["Refugee", "a person who flees to another country for fear of persecution"],
  ["Discrimination", "the unfair treatment of people on grounds of ethnicity, religion or gender"],
];
const HQ_CITIZEN = [
  { text: "A French woman who marries a Nigerian and applies through the prescribed process may obtain Nigerian citizenship by", correct: "Registration", distractors: ["Naturalization", "Filiation", "Indigenization"], explanation: "Registration is the mode open, for example, to foreign women married to Nigerian men.", difficulty: "MEDIUM" },
  { text: "An American investor has lived and worked in Lagos for fifteen years and now applies to become a Nigerian citizen. His mode of acquisition is", correct: "Naturalization", distractors: ["Birth", "Registration", "Descent"], explanation: "Naturalization confers citizenship on aliens after long residence and good character.", difficulty: "EASY" },
  { text: "Which right do citizens enjoy that aliens do not?", correct: "The right to vote and be voted for", distractors: ["The right to own property", "The right to fair hearing", "The right to work"], explanation: "Political rights like voting and contesting elections belong to citizens alone.", difficulty: "MEDIUM" },
  { text: "A man holds Nigerian and British passports and is recognised as a citizen by both states. This status is", correct: "Dual citizenship", distractors: ["Statelessness", "Expatriation", "Naturalization"], explanation: "Dual citizenship means simultaneous citizenship of two states.", difficulty: "EASY" },
  { text: "Which duty does a citizen owe the state?", correct: "Paying taxes as assessed by law", distractors: ["Serving only one's ethnic group", "Ignoring elections", "Opposing all governments"], explanation: "Obeying laws and paying taxes are core obligations of citizenship.", difficulty: "EASY" },
  { text: "A man formally renounces his Nigerian citizenship in order to take up another one exclusively. This act is", correct: "Expatriation", distractors: ["Naturalization", "Registration", "Indigenization"], explanation: "Expatriation is the voluntary renunciation of citizenship.", difficulty: "HARD" },
  { text: "An alien who commits serious offences in Nigeria may face", correct: "Deportation", distractors: ["Enfranchisement", "Naturalization", "Immunity"], explanation: "Deportation is the forced removal of an alien from the state.", difficulty: "EASY" },
  { text: "Tunde was born in Nigeria to Nigerian parents. His citizenship is by", correct: "Birth", distractors: ["Naturalization", "Registration", "Purchase"], explanation: "Citizenship by birth arises from birth to Nigerian parents or on Nigerian soil.", difficulty: "EASY" },
  { text: "Which measure best promotes national consciousness among Nigerians?", correct: "Civic education and national symbols such as the flag and anthem", distractors: ["Promoting only one ethnic language", "Separate armies for each state", "Banning inter-ethnic marriage"], explanation: "Civic education and shared symbols build attachment to the one nation.", difficulty: "MEDIUM" },
  { text: "Herbert Macaulay, Nnamdi Azikiwe and Obafemi Awolowo are remembered in Nigerian history chiefly as", correct: "Nationalists", distractors: ["Colonial governors", "Missionaries", "Military rulers"], explanation: "The three led the agitation that freed Nigeria from colonial rule.", difficulty: "EASY" },
  { text: "Why is ethnicity a problem in Nigerian politics?", correct: "It divides loyalty and breeds discrimination in appointments", distractors: ["It increases national income", "It strengthens the armed forces", "It simplifies election administration"], explanation: "Ethnic loyalty competes with national loyalty and fuels discrimination and mistrust.", difficulty: "MEDIUM" },
  { text: "A refugee differs from an alien mainly because a refugee", correct: "Left his country out of fear of persecution", distractors: ["Enjoys full political rights", "Holds two passports", "Is always a citizen by birth of the host state"], explanation: "Refugees are forced out by fear of persecution; aliens move for ordinary reasons.", difficulty: "MEDIUM" },
  { text: "A naturalized citizen of Nigeria may lose his citizenship if he", correct: "Is convicted of an act of disloyalty to Nigeria", distractors: ["Travels abroad twice a year", "Marries a foreigner", "Criticises a government policy"], explanation: "Naturalized citizens can be deprived of citizenship for disloyalty or serious convictions; citizens by birth cannot.", difficulty: "HARD" },
];

// ═══════════════════════════════════════════════════════════════════════
// 7. Political Parties and Pressure Groups
// ═══════════════════════════════════════════════════════════════════════
const P_PARTY = [
  ["Political party", "an organised group seeking to win power and form the government"],
  ["Party system", "the pattern of parties competing for power in a state"],
  ["One-party system", "a system in which only a single party is legally permitted"],
  ["Two-party system", "a system in which two major parties dominate the competition for power"],
  ["Multi-party system", "a system in which several parties compete for power"],
  ["Party manifesto", "a party's published programme of policies and promises"],
  ["Party primaries", "internal elections by which parties choose their candidates"],
  ["Opposition party", "the party out of power that criticises the government and offers alternatives"],
  ["Ruling party", "the party that controls the government"],
  ["Coalition government", "a government formed by agreement of two or more parties"],
  ["Pressure group", "an organised group that seeks to influence public policy without seeking power"],
  ["Economic pressure group", "a group defending the economic interests of its members, such as trade unions"],
  ["Professional pressure group", "a group of trained professionals such as doctors or lawyers"],
  ["Institutional pressure group", "a group based inside government institutions, such as the army"],
  ["Promotional pressure group", "a group pursuing causes for the wider society, such as environmentalists"],
  ["Anomic pressure group", "a spontaneously formed group such as rioters or demonstrators"],
  ["Lobbying", "persuading lawmakers to support a group's interests"],
  ["Strike", "the withdrawal of labour by workers to press their demands"],
  ["Demonstration", "a public street protest to press a demand"],
  ["Boycott", "the refusal to buy or use a firm's goods as a form of pressure"],
  ["Propaganda", "the organised spreading of information to win public support"],
  ["Trade union", "an association of workers that negotiates wages and conditions"],
  ["Ideological party", "a party organised around a distinct set of ideas, such as socialism"],
  ["Mass party", "a party built on a large nationwide membership"],
];
const HQ_PARTY = [
  { text: "Which statement correctly distinguishes a political party from a pressure group?", correct: "A party seeks to form a government while a pressure group only seeks to influence those in power", distractors: ["Parties never have members", "Pressure groups always win elections", "There is no difference at all"], explanation: "Parties contest elections to govern; pressure groups merely influence policy.", difficulty: "MEDIUM" },
  { text: "The Nigerian Labour Congress orders workers nationwide to stop work until a new minimum wage is agreed. This technique is", correct: "A strike", distractors: ["A boycott", "Lobbying", "Canvassing"], explanation: "Withdrawing labour until demands are met is the strike weapon of trade unions.", difficulty: "EASY" },
  { text: "The Nigerian Medical Association petitions the National Assembly over doctors' welfare. As a body of trained professionals it is a", correct: "Professional pressure group", distractors: ["Promotional pressure group", "Anomic pressure group", "Political party"], explanation: "Groups of doctors, lawyers and engineers are classic professional pressure groups.", difficulty: "MEDIUM" },
  { text: "A students' union blocks the Lagos-Ibadan expressway to protest a fuel price increase. This technique is", correct: "A demonstration", distractors: ["A primary election", "A referendum", "Lobbying"], explanation: "Street protests and marches are demonstrations used to publicise demands.", difficulty: "EASY" },
  { text: "Which party system did Nigeria operate between 1979 and 1983?", correct: "A multi-party system", distractors: ["A one-party system", "A two-party system", "A no-party system"], explanation: "The Second Republic had several parties, including NPN, UPN, NPP, GNPP and PRP.", difficulty: "MEDIUM" },
  { text: "In Britain the Conservative and Labour parties alternate in power with smaller parties rarely winning. This is a", correct: "Two-party system", distractors: ["One-party system", "Multi-party system", "Military system"], explanation: "Two dominant parties exchanging power define the two-party system.", difficulty: "EASY" },
  { text: "Why is a one-party system criticised?", correct: "It denies voters a real choice and encourages authoritarian rule", distractors: ["It makes elections too frequent", "It creates too many parties", "It abolishes taxation"], explanation: "Without competing parties, elections lose meaning and power goes unchallenged.", difficulty: "EASY" },
  { text: "Which function does a political party perform that a pressure group does not?", correct: "Sponsoring candidates to contest and win elections", distractors: ["Making public speeches", "Writing letters to newspapers", "Holding meetings"], explanation: "Seeking and exercising governmental power through elections is unique to parties.", difficulty: "MEDIUM" },
  { text: "A party's printed programme promising free education and rural roads is its", correct: "Manifesto", distractors: ["Constitution", "Hymn book", "Court judgment"], explanation: "The manifesto is the party's published programme of policies and promises.", difficulty: "EASY" },
  { text: "Senior army officers quietly press the government on defence budgets. As a group based inside a government institution, they form", correct: "An institutional pressure group", distractors: ["A promotional pressure group", "An anomic pressure group", "An economic pressure group"], explanation: "Institutional groups arise within government bodies such as the army or civil service.", difficulty: "HARD" },
  { text: "Environmentalists campaign against oil spillage in the Niger Delta for the benefit of the whole society. They are a", correct: "Promotional pressure group", distractors: ["Professional pressure group", "Trade union", "Political party"], explanation: "Promotional or cause groups pursue goals for the wider society, not just members.", difficulty: "MEDIUM" },
  { text: "A rioting crowd spontaneously attacks a government office over a fuel hike. In pressure-group terms this is", correct: "An anomic pressure group", distractors: ["An institutional pressure group", "A professional pressure group", "A trade union"], explanation: "Anomic groups are spontaneous, unorganised outbursts such as riots.", difficulty: "HARD" },
  { text: "A pressure group meets legislators privately to persuade them to support a bill. This technique is", correct: "Lobbying", distractors: ["Boycott", "Demonstration", "Propaganda"], explanation: "Lobbying is direct persuasion of lawmakers in support of a group's interests.", difficulty: "EASY" },
  { text: "A key function of political parties is that they", correct: "Recruit and train future leaders", distractors: ["Adjudicate court cases", "Print the currency", "Command the army"], explanation: "Parties aggregate interests, educate voters and supply political leaders.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 8. Elections and Electoral Systems
// ═══════════════════════════════════════════════════════════════════════
const P_ELECTION = [
  ["Election", "the process of choosing leaders by vote"],
  ["Franchise", "the constitutional right to vote in elections"],
  ["Restricted franchise", "a voting right limited by property, income, gender or education"],
  ["Electorate", "the body of qualified voters in an election"],
  ["By-election", "an election held to fill a single vacant seat between general elections"],
  ["General election", "a nationwide election held across the country at the same time"],
  ["Primary election", "an internal party election to choose candidates for the main election"],
  ["Run-off election", "a second election between the top candidates when no one wins a majority"],
  ["Electoral commission", "the body that organises and conducts public elections"],
  ["Voter registration", "the compilation of the list of qualified voters"],
  ["Ballot paper", "the paper on which a voter marks his choice"],
  ["Accreditation", "the verification of a voter's identity and registration before voting"],
  ["Canvassing", "persuading voters to support a candidate before an election"],
  ["Campaign", "the organised effort by parties to win votes before an election"],
  ["First-past-the-post", "the electoral system in which the candidate with the most votes wins the seat"],
  ["Proportional representation", "the system that allocates seats in proportion to votes cast"],
  ["Rigging", "dishonest manipulation of the electoral process"],
  ["Independent National Electoral Commission", "Nigeria's federal electoral body under the 1999 Constitution"],
  ["Returning officer", "the official who collates and declares election results"],
  ["Election petition", "a court challenge to the result of an election"],
  ["Mandate", "the authority voters give an elected government to carry out its programme"],
  ["Voting age", "the minimum age at which a citizen may vote"],
  ["Free and fair election", "an election conducted impartially with equal opportunity for all parties"],
];
const HQ_ELECTION = [
  { text: "In a first-past-the-post constituency, a candidate needs", correct: "More votes than any other single candidate", distractors: ["An absolute majority of all votes cast", "The approval of the courts", "Every registered voter behind him"], explanation: "First-past-the-post rewards a plurality; a mere majority of votes cast is not required.", difficulty: "MEDIUM" },
  { text: "No candidate wins fifty per cent in a presidential poll, so a second election is arranged between the top two. This second election is a", correct: "Run-off election", distractors: ["By-election", "Primary election", "Plebiscite"], explanation: "A run-off decides between the leading candidates when nobody wins an outright majority.", difficulty: "EASY" },
  { text: "Which body registers voters, delimits constituencies and conducts federal elections in Nigeria?", correct: "The Independent National Electoral Commission", distractors: ["The Supreme Court", "The Nigerian Labour Congress", "The Code of Conduct Bureau"], explanation: "INEC is Nigeria's federal electoral commission under the 1999 Constitution.", difficulty: "EASY" },
  { text: "A member of the House of Representatives dies two years into his term. His seat is filled through", correct: "A by-election", distractors: ["A general election", "A run-off election", "A referendum"], explanation: "Vacancies between general elections are filled by by-elections.", difficulty: "EASY" },
  { text: "Which condition is essential for a free and fair election?", correct: "An independent electoral commission", distractors: ["Only one candidate on the ballot", "Soldiers counting the votes", "Results announced before voting ends"], explanation: "An impartial commission, secret voting and open counting are basic to free and fair elections.", difficulty: "MEDIUM" },
  { text: "Voters queue, are checked against the register and then vote secretly. The checking step is called", correct: "Accreditation", distractors: ["Collation", "Canvassing", "Adjudication"], explanation: "Accreditation verifies that each voter is registered before a ballot is issued.", difficulty: "MEDIUM" },
  { text: "The minimum voting age in Nigeria's general elections is", correct: 18, wrongs: [16, 21, 25], explanation: "Nigerians aged eighteen and above may vote in general elections.", difficulty: "EASY" },
  { text: "A defeated candidate alleges ballot stuffing and asks a court to cancel the result. He files", correct: "An election petition", distractors: ["An appeal to the Queen", "A no-confidence motion", "An impeachment notice"], explanation: "Challenges to election results are brought by election petitions to election tribunals.", difficulty: "MEDIUM" },
  { text: "Which of these is a function of an electoral commission?", correct: "Compiling and revising the voters' register", distractors: ["Passing the national budget", "Trying criminal cases", "Appointing judges"], explanation: "The commission registers voters, delimits constituencies, conducts elections and declares results.", difficulty: "EASY" },
  { text: "Under proportional representation, a party that wins forty per cent of the votes will get roughly", correct: "Forty per cent of the seats", distractors: ["All the seats", "No seats at all", "Twice the seats"], explanation: "Proportional representation allocates seats in proportion to votes won.", difficulty: "MEDIUM" },
  { text: "In early Nigerian elections the franchise was NOT universal mainly because of", correct: "Property, income and gender qualifications", distractors: ["Absence of ballot boxes", "Foreign interference", "Too many political parties"], explanation: "Clifford-era voting was limited to taxpaying adult males with property, so most adults were excluded.", difficulty: "HARD" },
  { text: "A polling official secretly marks ballot papers for his preferred candidate. This act is", correct: "Electoral rigging", distractors: ["Accreditation", "Canvassing", "Collation"], explanation: "Filling ballots for voters is a form of rigging, a criminal manipulation of the process.", difficulty: "EASY" },
  { text: "The authority the people give an elected government to implement its promised programme is called a", correct: "Mandate", distractors: ["Decree", "Warrant", "Pardon"], explanation: "Winning an election confers a mandate to carry out the manifesto.", difficulty: "EASY" },
  { text: "Which election chooses a party's candidate before the main contest?", correct: "A primary election", distractors: ["A general election", "A by-election", "A run-off"], explanation: "Primaries are internal party elections that select the candidates the party will sponsor.", difficulty: "EASY" },
];

// ═══════════════════════════════════════════════════════════════════════
// 9. Public Opinion and the Mass Media
// ═══════════════════════════════════════════════════════════════════════
const P_MEDIA = [
  ["Public opinion", "the collective views of citizens on matters of public concern"],
  ["Opinion poll", "a survey that samples citizens' views on public issues"],
  ["Sampling", "selecting a representative fraction of a population for study"],
  ["Agenda setting", "the media's power to decide which issues the public talks about"],
  ["Mass media", "channels such as newspapers, radio and television that reach a mass audience"],
  ["Press", "the print media of newspapers and magazines"],
  ["Broadcast media", "radio and television"],
  ["Censorship", "official control that restricts what the media may publish"],
  ["Freedom of the press", "the right of the media to publish without government interference"],
  ["Watchdog role", "the media's duty to scrutinise government on behalf of the public"],
  ["Mobilization", "rousing citizens to take part in public causes and action"],
  ["Iwe Irohin", "the first newspaper in Nigeria, founded at Abeokuta in 1859"],
  ["West African Pilot", "the nationalist newspaper founded by Nnamdi Azikiwe in 1937"],
  ["Yellow journalism", "sensational, exaggerated reporting intended to excite readers"],
  ["Editor", "the officer responsible for the content and policy of a newspaper"],
  ["Social media", "internet platforms on which users create and share content"],
  ["National Broadcasting Commission", "the regulator of radio and television in Nigeria"],
  ["Editorial", "an unsigned article stating a newspaper's official position"],
  ["State-owned media", "media houses financed and controlled by government"],
  ["Privately-owned media", "media run by individuals or companies independent of government"],
];
const HQ_MEDIA = [
  { text: "The first newspaper published in Nigeria, founded at Abeokuta in 1859, was", correct: "Iwe Irohin", distractors: ["West African Pilot", "Daily Times", "Lagos Weekly Record"], explanation: "Rev. Henry Townsend founded Iwe Irohin, Nigeria's first newspaper, in 1859.", difficulty: "EASY" },
  { text: "Dr Nnamdi Azikiwe demanded an end to colonial rule largely through his newspaper, the", correct: "West African Pilot", distractors: ["Iwe Irohin", "Lagos Daily News", "Daily Sketch"], explanation: "Azikiwe's West African Pilot (1937) became the voice of nationalism.", difficulty: "EASY" },
  { text: "A government stops newspapers from reporting a war scandal. This control is called", correct: "Censorship", distractors: ["Agenda setting", "Privatization", "Socialization"], explanation: "Censorship is official restriction of what the media may publish.", difficulty: "EASY" },
  { text: "The media exposes corruption in a ministry and the officials involved are probed. The media is playing", correct: "The watchdog role", distractors: ["Yellow journalism", "Censorship", "Entertainment"], explanation: "As watchdog, the press scrutinises and exposes the misdeeds of those in power.", difficulty: "MEDIUM" },
  { text: "Television and radio news decide which national issues people discuss every day. This influence is called", correct: "Agenda setting", distractors: ["Censorship", "Sampling", "Reciprocity"], explanation: "Agenda setting is the media's power to shape the issues the public considers important.", difficulty: "MEDIUM" },
  { text: "Which of these is an example of the print media?", correct: "Newspapers", distractors: ["Radio", "Television", "Cinema"], explanation: "The press (newspapers and magazines) is the print media.", difficulty: "EASY" },
  { text: "How do governments measure public opinion scientifically?", correct: "By conducting sample opinion polls", distractors: ["By counting ministers' opinions", "By asking only traditional rulers", "By guessing after elections"], explanation: "Opinion polls question a representative sample of citizens about public issues.", difficulty: "MEDIUM" },
  { text: "Colonial authorities feared the nationalist press mainly because it", correct: "Educated and mobilised Nigerians to demand self-rule", distractors: ["Printed foreign currencies", "Controlled the railways", "Paid colonial taxes"], explanation: "Newspapers like the Pilot spread nationalist ideas and united Nigerians against colonialism.", difficulty: "MEDIUM" },
  { text: "The body that licenses and regulates radio and television stations in Nigeria is the", correct: "National Broadcasting Commission", distractors: ["Nigerian Union of Journalists", "Federal Civil Service Commission", "Public Complaints Commission"], explanation: "The NBC regulates broadcasting in Nigeria.", difficulty: "MEDIUM" },
  { text: "An unsigned article stating a newspaper's official stand on an issue is", correct: "An editorial", distractors: ["A by-line", "A headline", "An obituary"], explanation: "Editorials express the newspaper's institutional position on public issues.", difficulty: "EASY" },
  { text: "Thousands of citizens phone radio stations to oppose a fuel price hike, and the Senate postpones the vote. This illustrates", correct: "Public opinion influencing government decisions", distractors: ["Electoral rigging", "Censorship", "Federalism"], explanation: "The expression of citizens' views pushed lawmakers to change course, showing public opinion at work.", difficulty: "MEDIUM" },
  { text: "A danger of relying on social media for political information is", correct: "The rapid spread of fake news", distractors: ["Too much official censorship", "The impossibility of carrying pictures", "Its reach limited to the elderly"], explanation: "Unverified posts on social platforms can spread false information widely and quickly.", difficulty: "EASY" },
];

// ═══════════════════════════════════════════════════════════════════════
// 10. Pre-colonial Political Systems in Nigeria
// ═══════════════════════════════════════════════════════════════════════
const P_PRECOLONIAL = [
  ["Emirate system", "the centralized theocratic system of government of the Hausa/Fulani"],
  ["Emir", "the supreme ruler of a Hausa/Fulani emirate"],
  ["Waziri", "the emir's chief adviser, similar to a prime minister"],
  ["Galadima", "the official who administered the emirate's capital for the emir"],
  ["Madawaki", "the commander of the emirate's army"],
  ["Alkali", "the judge who applied Islamic law in emirate courts"],
  ["Jakada", "the emir's emissary who supervised district and village heads"],
  ["Usman dan Fodio", "the Fulani scholar whose 1804 jihad founded the Sokoto Caliphate"],
  ["Zakka", "the Islamic alms tax paid in the emirates"],
  ["Jangali", "the cattle tax collected in the emirates"],
  ["Oba", "the paramount king in the traditional Yoruba system"],
  ["Alaafin", "the supreme ruler of the Oyo Empire"],
  ["Oyo Mesi", "the council of seven kingmakers that advised and checked the Alaafin"],
  ["Bashorun", "the head of the Oyo Mesi"],
  ["Ogboni", "the Oyo society of elders that checked the Oyo Mesi and venerated the earth"],
  ["Are-Ona-Kakanfo", "the field marshal of Oyo who had to win every war or die"],
  ["Ilari", "the Alaafin's titled palace messengers with half-shaved heads"],
  ["Iyalode", "the titled leader of women in Yoruba traditional administration"],
  ["Acephalous", "describing a society with no single centralized ruler"],
  ["Age grade", "a group of people of the same age band who perform communal duties"],
  ["Ndichie", "the council of titled elders in an Igbo village"],
  ["Ozo title", "a prestigious Igbo title that conferred status and council influence"],
  ["Ofo", "the ritual staff symbolising authority and justice in Igboland"],
  ["Umuada", "the married daughters of a lineage who advised and disciplined their home village"],
];
const HQ_PRECOLONIAL = [
  { text: "Who held supreme political and religious authority in the Hausa/Fulani emirate system?", correct: "The Emir", distractors: ["The Waziri", "The Alkali", "The Jakada"], explanation: "The emir combined political power with religious leadership in the emirate.", difficulty: "EASY" },
  { text: "An emir suspects a distant district head of disloyalty. Which official does he send to inspect the district?", correct: "The Jakada", distractors: ["The Dogari", "The Madawaki", "The Alkali"], explanation: "Jakada were the emir's emissaries who supervised district and village heads.", difficulty: "MEDIUM" },
  { text: "Which emirate official commanded the army?", correct: "The Madawaki", distractors: ["The Galadima", "The Waziri", "The Alkali"], explanation: "The Madawaki was the commander of the emirate's forces.", difficulty: "EASY" },
  { text: "Court cases in the emirates were judged by alkali courts according to", correct: "Islamic (Sharia) law", distractors: ["Customary oral law alone", "English common law", "Roman law"], explanation: "Alkali courts administered Islamic law throughout the emirates.", difficulty: "MEDIUM" },
  { text: "The 1804 jihad of Usman dan Fodio established", correct: "The Sokoto Caliphate", distractors: ["The Oyo Empire", "The Benin Kingdom", "The Kanem-Bornu Empire"], explanation: "Usman dan Fodio's jihad created the Sokoto Caliphate, a theocratic state of emirates.", difficulty: "EASY" },
  { text: "If the Alaafin of Oyo governed badly, the Oyo Mesi under the Bashorun could", correct: "Reject his policies and, with the oracle's sanction, order him to commit suicide", distractors: ["Imprison him for life", "Replace him with the Kakanfo", "Exile him to Dahomey"], explanation: "By rejecting his decisions and presenting parrot's eggs after consulting the oracle, the Oyo Mesi could force a bad Alaafin to take his own life.", difficulty: "HARD" },
  { text: "Which institution checked the Oyo Mesi and could save an Alaafin from their sanctions?", correct: "The Ogboni society", distractors: ["The Ilari", "The Umuada", "The Are-Ona-Kakanfo"], explanation: "The Ogboni, the earth-venerating society of elders, checked the Oyo Mesi's abuse of power.", difficulty: "MEDIUM" },
  { text: "The Are-Ona-Kakanfo of Oyo was bound by the rule that he", correct: "Must win every war and could not return home defeated", distractors: ["Must judge all palace cases", "Must collect the cattle tax", "Must lead the Oyo Mesi"], explanation: "The Kakanfo led Oyo's armies and, as field marshal, could never return defeated.", difficulty: "MEDIUM" },
  { text: "The Igbo political system is described as acephalous because", correct: "It operated without a single centralized king", distractors: ["It had no laws at all", "It was ruled by Portugal", "It banned age grades"], explanation: "Igbo villages were leaderless republics in which authority was shared by assemblies, elders and title holders.", difficulty: "EASY" },
  { text: "In Igbo villages, final major decisions were taken by", correct: "The general assembly of adult citizens", distractors: ["The Alaafin alone", "The Oyo Mesi", "A hereditary emir"], explanation: "The village assembly of adult males debated and settled major issues in direct democracy.", difficulty: "EASY" },
  { text: "Who enforced community laws and organised communal labour in Igbo villages?", correct: "The age grades", distractors: ["The Ogboni", "Warrant chiefs", "The Ilari"], explanation: "Age grades executed communal tasks and enforced sanctioned decisions.", difficulty: "MEDIUM" },
  { text: "The Ozo title was significant in Igbo society because it", correct: "Conferred high status and a voice in the council of elders", distractors: ["Made its holder a slave", "Exempted its holder from all laws", "Granted foreign citizenship"], explanation: "Ozo title holders joined the Ndichie and gained honour and influence.", difficulty: "MEDIUM" },
  { text: "Which institution represented women in the traditional Yoruba administration?", correct: "The Iyalode", distractors: ["The Bashorun", "The Ogboni", "The Umuada"], explanation: "The Iyalode spoke for women in Yoruba councils; the Umuada served this role among the Igbo.", difficulty: "MEDIUM" },
  { text: "A key similarity among the Hausa/Fulani, Yoruba and Igbo systems is that all of them", correct: "Had established institutions for maintaining law and order", distractors: ["Each had an emir at the top", "Each practised direct democracy", "Each was completely stateless"], explanation: "Despite different structures, all three systems had organs for justice, defence and administration.", difficulty: "MEDIUM" },
  { text: "A major difference between the Hausa/Fulani and Igbo systems is that", correct: "The emirate was centralized while Igbo society was decentralized", distractors: ["Both were stateless societies", "The Igbo had an emir", "The emirate banned Islam"], explanation: "The emirate concentrated power in the emir; Igbo authority was dispersed across assemblies and grades.", difficulty: "MEDIUM" },
  { text: "Revenue in the Hausa/Fulani emirates came chiefly from", correct: "Taxes such as zakka and jangali", distractors: ["Oil royalties", "Commonwealth grants", "Sales of colonial ordinances"], explanation: "Zakka (alms tax) and jangali (cattle tax) were major emirate revenues.", difficulty: "EASY" },
  { text: "Who was the religious and political head of the Sokoto Caliphate?", correct: "The Sultan (Sarkin Musulmi)", distractors: ["The Alaafin", "The Bashorun", "The Oba of Benin"], explanation: "The Sultan, Sarkin Musulmi, headed the Caliphate and received allegiance from the emirs.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 11. Nigerian Constitutional Development
// ═══════════════════════════════════════════════════════════════════════
const P_CONSTDEV = [
  ["Amalgamation", "the joining of Nigeria's Northern and Southern Protectorates in 1914"],
  ["Frederick Lugard", "the first Governor-General of amalgamated Nigeria"],
  ["Clifford Constitution of 1922", "the constitution that first introduced the elective principle into Nigeria"],
  ["Elective principle", "the 1922 right of Nigerians in Lagos and Calabar to elect members of the Legislative Council"],
  ["Nigerian National Democratic Party", "Nigeria's first political party, founded by Herbert Macaulay in 1923"],
  ["Legislative Council", "the colonial lawmaking body created for the south by the Clifford Constitution"],
  ["Richards Constitution of 1946", "the constitution that introduced regionalism into Nigeria"],
  ["Regionalism", "the division of Nigeria into North, West and East under the 1946 constitution"],
  ["House of Chiefs", "the upper regional chamber that accommodated traditional rulers"],
  ["Macpherson Constitution of 1951", "the constitution that introduced the Council of Ministers and stronger regional legislatures"],
  ["Council of Ministers", "the central executive body created by the Macpherson Constitution"],
  ["Quasi-federalism", "the partly federal arrangement of the 1951 constitution"],
  ["Lyttleton Constitution of 1954", "the constitution that made Nigeria a federation with autonomous regions"],
  ["Self-government", "internal autonomy granted to a region or colony"],
  ["Constitutional conference", "a meeting of Nigerian and British leaders to settle constitutional changes"],
  ["Independence Constitution of 1960", "the constitution under which Nigeria became sovereign on 1 October 1960"],
  ["Governor-General", "the monarch's representative and ceremonial head of state of Nigeria, 1960-1963"],
  ["Republican Constitution of 1963", "the constitution that replaced the Queen with a Nigerian President"],
  ["Privy Council", "the British court that heard Nigeria's final appeals until 1963"],
  ["1979 Constitution", "the constitution that introduced the presidential Second Republic"],
  ["1999 Constitution", "the constitution of the Fourth Republic, in force today"],
  ["Ordinance", "a colonial law made for Nigeria by the British administration"],
  ["Fundamental rights provisions", "the human rights chapter first included in the 1960 Independence Constitution"],
  ["Constitution Drafting Committee of 1975", "the F.R.A. Williams committee that drafted the 1979 Constitution"],
];
const HQ_CONSTDEV = [
  { text: "The Northern and Southern Protectorates of Nigeria were amalgamated in", correct: 1914, wrongs: [1900, 1922, 1946], explanation: "Lord Lugard amalgamated the two protectorates on 1 January 1914.", difficulty: "EASY" },
  { text: "The Clifford Constitution introduced into Nigeria the", correct: "Elective principle", distractors: ["Principle of regionalism", "Federal principle", "Universal adult suffrage"], explanation: "1922 saw the first elective principle, allowing limited elections in Lagos and Calabar.", difficulty: "EASY" },
  { text: "Under the Clifford Constitution, Nigerians could vote for Legislative Council members only in", correct: "Lagos and Calabar", distractors: ["Kano and Sokoto", "All regional capitals", "Abuja and Enugu"], explanation: "The elective principle applied only to the south: three seats for Lagos and one for Calabar.", difficulty: "MEDIUM" },
  { text: "Nigeria's first political party, the NNDP, was founded in 1923 by", correct: "Herbert Macaulay", distractors: ["Nnamdi Azikiwe", "Obafemi Awolowo", "Ahmadu Bello"], explanation: "Herbert Macaulay formed the Nigerian National Democratic Party to contest the new elective seats.", difficulty: "EASY" },
  { text: "The Richards Constitution was widely criticised mainly because", correct: "It was imposed on Nigerians without consultation", distractors: ["It created too many states", "It abolished the Legislative Council", "It gave women the vote"], explanation: "Richards introduced regionalism in 1946 without consulting Nigerians, provoking NCNC protests.", difficulty: "MEDIUM" },
  { text: "Which constitution first divided Nigeria into North, West and East regions?", correct: "The Richards Constitution of 1946", distractors: ["The Clifford Constitution of 1922", "The Lyttleton Constitution of 1954", "The 1963 Republican Constitution"], explanation: "The Richards Constitution created the regional houses of assembly in 1946.", difficulty: "MEDIUM" },
  { text: "The Macpherson Constitution differed from Richards because it was preceded by", correct: "Consultations with Nigerians at village, district, provincial and regional levels", distractors: ["A referendum held in Britain", "Orders of the Governor alone", "The resolutions of the United Nations"], explanation: "Macpherson's constitution (1951) was praised as the product of widespread Nigerian consultation.", difficulty: "MEDIUM" },
  { text: "The Macpherson Constitution collapsed partly after the 1953 crisis triggered by", correct: "Anthony Enahoro's motion for self-government in 1953", distractors: ["A military coup in 1953", "The creation of twelve states", "The abolition of the House of Chiefs"], explanation: "The quarrel over Enahoro's 1953 self-government motion led to the Kano riots and constitutional conferences.", difficulty: "HARD" },
  { text: "Which constitution first made Nigeria a federation?", correct: "The Lyttleton Constitution of 1954", distractors: ["The Clifford Constitution of 1922", "The Richards Constitution of 1946", "The Macpherson Constitution of 1951"], explanation: "The Lyttleton Constitution of 1954 established Nigeria as a true federation.", difficulty: "MEDIUM" },
  { text: "Under the Lyttleton Constitution, the regions were made", correct: "Autonomous, each with its own public service and judiciary", distractors: ["Abolished completely", "Merged into provinces", "Placed under the emirs"], explanation: "1954 gave the regions their own constitutions, public services and judiciaries.", difficulty: "MEDIUM" },
  { text: "The Eastern and Western Regions attained internal self-government in", correct: 1957, wrongs: [1954, 1959, 1960], explanation: "The East and West achieved internal self-government in 1957.", difficulty: "MEDIUM" },
  { text: "The Northern Region attained internal self-government in", correct: 1959, wrongs: [1954, 1957, 1963], explanation: "The North, moving later, attained self-government in 1959.", difficulty: "MEDIUM" },
  { text: "Nigeria gained independence from Britain in", correct: 1960, wrongs: [1959, 1963, 1979], explanation: "Nigeria became independent on 1 October 1960.", difficulty: "EASY" },
  { text: "Under the Independence Constitution, Nigeria's head of state was", correct: "The British monarch, represented by a Governor-General", distractors: ["An elected President", "The Prime Minister", "The Chief Justice"], explanation: "Until 1963 the Queen, represented by the Governor-General, was Nigeria's ceremonial head of state.", difficulty: "MEDIUM" },
  { text: "Nigeria's first Governor-General was", correct: "Nnamdi Azikiwe", distractors: ["Abubakar Tafawa Balewa", "Frederick Lugard", "Olusegun Obasanjo"], explanation: "Azikiwe became Governor-General in 1960 and President when Nigeria became a republic in 1963.", difficulty: "EASY" },
  { text: "Nigeria became a republic in", correct: 1963, wrongs: [1960, 1966, 1979], explanation: "On 1 October 1963 the Republican Constitution replaced the Queen with a Nigerian President.", difficulty: "EASY" },
  { text: "The 1963 Republican Constitution ended the last colonial link by", correct: "Making a Nigerian President head of state and abolishing appeals to the Privy Council", distractors: ["Making the army head of state", "Abolishing parliament", "Joining the Commonwealth"], explanation: "1963 introduced an indigenous President and the Supreme Court as the final court of appeal.", difficulty: "MEDIUM" },
  { text: "The 1979 Constitution changed Nigeria's system of government from", correct: "Parliamentary to presidential", distractors: ["Presidential to parliamentary", "Unitary to confederal", "Monarchy to theocracy"], explanation: "The Westminster (parliamentary) model of the First Republic gave way to an executive presidential system.", difficulty: "MEDIUM" },
  { text: "The Constitution Drafting Committee that produced the 1979 draft constitution was chaired by", correct: "Chief F.R.A. Williams", distractors: ["Justice Udo Udoma", "Chief Obafemi Awolowo", "Justice Taslim Elias"], explanation: "The 1975 Constitution Drafting Committee was chaired by the distinguished lawyer F.R.A. (Rotimi) Williams.", difficulty: "HARD" },
  { text: "The 1999 Constitution came into force when civil rule returned on 29 May", correct: 1999, wrongs: [1993, 1979, 1998], explanation: "The Fourth Republic began on 29 May 1999 under the 1999 Constitution.", difficulty: "EASY" },
  { text: "Which constitution first contained a chapter on fundamental human rights?", correct: "The 1960 Independence Constitution", distractors: ["The Clifford Constitution", "The Richards Constitution", "The Macpherson Constitution"], explanation: "The 1958 London conference agreed to include fundamental rights in the 1960 Independence Constitution.", difficulty: "HARD" },
  { text: "Between 1960 and 1963, appeals from Nigeria's Supreme Court went to", correct: "The Privy Council in London", distractors: ["The International Court of Justice", "The Federal High Court", "The ECOWAS Court"], explanation: "Until the Republican Constitution of 1963, the British Privy Council was Nigeria's final court of appeal.", difficulty: "MEDIUM" },
  { text: "Under the 1979 Constitution, a presidential candidate had to win", correct: "At least a quarter of votes cast in two-thirds of all states", distractors: ["A simple nationwide majority only", "All the votes in every state", "The approval of the Supreme Court"], explanation: "The 1979 federal character rule demanded at least 25 per cent in two-thirds of the states to avoid purely regional victories.", difficulty: "HARD" },
  { text: "The 1953 London conference and 1954 Lagos conference produced", correct: "The Lyttleton Constitution of 1954", distractors: ["The Richards Constitution", "The 1963 Republican Constitution", "The 1999 Constitution"], explanation: "The conferences convened after the 1953 crisis led to the Lyttleton Constitution.", difficulty: "MEDIUM" },
  { text: "Under the 1999 Constitution, sovereignty belongs to", correct: "The people of the Federal Republic of Nigeria", distractors: ["The President alone", "The Armed Forces", "The National Assembly"], explanation: "Section 14 vests sovereignty in the people, from whom government derives its authority.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 12. Nationalism and the Independence Movement
// ═══════════════════════════════════════════════════════════════════════
const P_NATIONALISM = [
  ["Pan-Africanism", "the movement for the unity and liberation of Africans everywhere"],
  ["West African Students' Union", "the London students' body founded by Ladipo Solanke that nurtured nationalism"],
  ["Herbert Macaulay", "the Lagos politician remembered as the father of Nigerian nationalism"],
  ["Nnamdi Azikiwe", "the nationalist journalist who led the NCNC and became Nigeria's first President"],
  ["Obafemi Awolowo", "the nationalist leader of the Action Group and first Premier of the Western Region"],
  ["Ahmadu Bello", "the Sardauna of Sokoto who led the NPC and governed the Northern Region"],
  ["National Council of Nigeria and the Cameroons", "the nationalist party founded in 1944 with Azikiwe as its first leader"],
  ["Northern People's Congress", "the conservative northern party that led the First Republic government"],
  ["Action Group", "the western-based party formed in 1951 by Obafemi Awolowo"],
  ["Egbe Omo Oduduwa", "the Yoruba cultural association from which the Action Group grew"],
  ["Nigerian Youth Movement", "the nationalist organisation of the 1930s, Nigeria's first truly national party"],
  ["Aba Women's Riot", "the 1929 protest of eastern women against taxation"],
  ["Iva Valley shooting", "the 1949 Enugu colliery incident in which miners were killed"],
  ["Zikist Movement", "the radical youth movement of 1946 inspired by Azikiwe's writings"],
  ["Michael Imoudu", "the labour leader known as the father of Nigerian trade unionism"],
  ["General Strike of 1945", "the nationwide colonial workers' strike that strengthened nationalism"],
  ["Federal election of 1959", "the pre-independence election won by the NPC"],
  ["Abubakar Tafawa Balewa", "Nigeria's first Prime Minister"],
  ["Princess Alexandra", "the British royal who represented the Queen at Nigeria's independence ceremony"],
  ["Taiwo Akinkunmi", "the student who designed Nigeria's national flag in 1959"],
  ["Self-determination", "the right of a people to choose their own government"],
  ["Northern Elements Progressive Union", "the radical northern opposition party led by Aminu Kano"],
];
const HQ_NATIONALISM = [
  { text: "The date of Nigeria's independence, 1 October 1960, was fixed at", correct: "The London constitutional conference of 1958", distractors: ["The Berlin Conference of 1884", "The Abuja talks of 1999", "The Lagos summit of 1950"], explanation: "The 1958 London conference settled the federal structure and fixed 1 October 1960 for independence.", difficulty: "HARD" },
  { text: "Which nationalist is called the father of Nigerian nationalism?", correct: "Herbert Macaulay", distractors: ["Nnamdi Azikiwe", "Ahmadu Bello", "Michael Imoudu"], explanation: "Macaulay, founder of the NNDP, pioneered political agitation in Lagos from the 1920s.", difficulty: "EASY" },
  { text: "The NCNC delegation that toured Britain in 1947 to protest the Richards Constitution was led by", correct: "Nnamdi Azikiwe", distractors: ["Herbert Macaulay", "Aminu Kano", "Anthony Enahoro"], explanation: "Macaulay had died in 1946, so Azikiwe led the 1947 protest delegation.", difficulty: "HARD" },
  { text: "Which party won the largest number of seats in the 1959 federal elections?", correct: "The Northern People's Congress", distractors: ["The NCNC", "The Action Group", "The NEPU"], explanation: "The NPC won the 1959 elections and formed the First Republic government in coalition with the NCNC.", difficulty: "MEDIUM" },
  { text: "Who became Nigeria's first Prime Minister?", correct: "Abubakar Tafawa Balewa", distractors: ["Nnamdi Azikiwe", "Obafemi Awolowo", "Frederick Lugard"], explanation: "Balewa, leader of the NPC's federal wing, was Prime Minister from 1957 to 1966.", difficulty: "EASY" },
  { text: "The Aba Women's Riot of 1929 was directed mainly against", correct: "The plan to tax women", distractors: ["A new national flag", "The elective principle", "A military coup"], explanation: "Eastern women revolted against reported plans to tax them and against warrant chiefs' abuses.", difficulty: "EASY" },
  { text: "Which 1949 event inflamed nationalist feeling when striking miners were shot in Enugu?", correct: "The Iva Valley shooting", distractors: ["The Aba Women's Riot", "The Kano riot", "The Ekumeku war"], explanation: "The shooting of Iva Valley miners in Enugu in 1949 aroused nationwide protest.", difficulty: "MEDIUM" },
  { text: "The 1945 general strike was led by", correct: "Michael Imoudu", distractors: ["Herbert Macaulay", "Obafemi Awolowo", "Ahmadu Bello"], explanation: "Michael Imoudu, the labour leader, spearheaded the 1945 nationwide strike.", difficulty: "MEDIUM" },
  { text: "Which cultural association gave birth to the Action Group?", correct: "Egbe Omo Oduduwa", distractors: ["The Zikist Movement", "The West African Students' Union", "The NNDP"], explanation: "Awolowo transformed Egbe Omo Oduduwa into the Action Group in 1951.", difficulty: "MEDIUM" },
  { text: "The Action Group was formed in 1951 by", correct: "Obafemi Awolowo", distractors: ["Nnamdi Azikiwe", "Ahmadu Bello", "Aminu Kano"], explanation: "Awolowo founded the Action Group, which dominated the Western Region.", difficulty: "EASY" },
  { text: "The Northern Elements Progressive Union, a radical northern opposition party, was led by", correct: "Aminu Kano", distractors: ["Obafemi Awolowo", "Nnamdi Azikiwe", "Abubakar Tafawa Balewa"], explanation: "Aminu Kano's NEPU challenged the NPC from the left in the North.", difficulty: "MEDIUM" },
  { text: "Nigeria's national flag, adopted before independence, was designed by", correct: "Taiwo Akinkunmi", distractors: ["Ben Enwonwu", "Herbert Macaulay", "Tai Solarin"], explanation: "Taiwo Akinkunmi's green-white-green entry won the 1959 flag competition.", difficulty: "EASY" },
  { text: "Which factor contributed MOST to the growth of Nigerian nationalism after 1945?", correct: "The rise of an educated elite and the nationalist press", distractors: ["The oil wealth of the 1950s", "The office of President created in 1963", "The abolition of indirect rule"], explanation: "Educated Nigerians and newspapers like the Pilot led the campaign for self-rule.", difficulty: "MEDIUM" },
  { text: "At Nigeria's independence ceremony, the British royal who represented the Queen was", correct: "Princess Alexandra", distractors: ["Queen Elizabeth II herself", "Prince Philip", "The Duke of Kent"], explanation: "Princess Alexandra represented the Queen at the 1 October 1960 ceremonies.", difficulty: "MEDIUM" },
  { text: "The West African Students' Union (WASU) helped Nigerian nationalism by", correct: "Bringing West African students together in London to demand independence", distractors: ["Training colonial civil servants", "Funding the colonial army", "Publishing colonial laws"], explanation: "WASU, founded by Ladipo Solanke, became a seedbed of West African nationalism.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 13. Military Rule in Nigeria
// ═══════════════════════════════════════════════════════════════════════
const P_MILITARY = [
  ["Military coup", "the forceful seizure of government by the armed forces"],
  ["Counter-coup", "a second coup staged to overthrow the first coup makers"],
  ["Decree", "the supreme law made by a federal military government"],
  ["Edict", "the law made by a military state governor"],
  ["Supreme Military Council", "the highest decision and lawmaking body of the early military regimes"],
  ["Armed Forces Ruling Council", "the ruling body of the Babangida regime"],
  ["Provisional Ruling Council", "the ruling body of the Abacha and Abdulsalami regimes"],
  ["Transition to civil rule", "the planned programme of returning government to elected civilians"],
  ["State creation", "the carving of new states out of existing ones by military regimes"],
  ["January 1966 coup", "the coup led by Major Nzeogwu that ended the First Republic"],
  ["Aguiyi-Ironsi", "the general who became head of state after the January 1966 coup"],
  ["Unification Decree No. 34", "the 1966 decree that converted Nigeria into a unitary state"],
  ["Yakubu Gowon", "the head of state who led Nigeria through the civil war and created twelve states"],
  ["Nigerian Civil War", "the 1967-1970 war fought to keep Nigeria one"],
  ["Murtala Mohammed", "the general who seized power in 1975 and launched the return-to-civil-rule programme"],
  ["Olusegun Obasanjo", "the military head of state who handed power to civilians on 1 October 1979"],
  ["Muhammadu Buhari", "the military ruler of 1984-1985 who launched the War Against Indiscipline"],
  ["Ibrahim Babangida", "the military president who ruled 1985-1993 and annulled the June 12 election"],
  ["Sani Abacha", "the military ruler of 1993-1998 under whom Ken Saro-Wiwa was executed"],
  ["Abdulsalami Abubakar", "the head of state whose transition programme produced the 1999 Constitution"],
  ["June 12 1993 election", "the presidential election won by M.K.O. Abiola but annulled"],
  ["Interim National Government", "the short-lived government of Ernest Shonekan in 1993"],
];
const HQ_MILITARY = [
  { text: "The first military coup in Nigeria took place in", correct: 1966, wrongs: [1960, 1963, 1975], explanation: "The first coup struck on 15 January 1966 and ended the First Republic.", difficulty: "EASY" },
  { text: "Who led the January 1966 coup?", correct: "Major Chukwuma Kaduna Nzeogwu", distractors: ["General Aguiyi-Ironsi", "General Yakubu Gowon", "Colonel Odumegwu Ojukwu"], explanation: "Major Nzeogwu led the January 1966 coup, in which top political leaders were killed.", difficulty: "MEDIUM" },
  { text: "The July 1966 counter-coup brought to power", correct: "Yakubu Gowon", distractors: ["Aguiyi-Ironsi", "Chukwuma Nzeogwu", "Murtala Mohammed"], explanation: "The July 1966 counter-coup toppled Ironsi and installed Colonel Gowon.", difficulty: "MEDIUM" },
  { text: "Decree No. 34 of 1966, which converted Nigeria into a unitary state, was promulgated by", correct: "General Aguiyi-Ironsi", distractors: ["General Gowon", "General Murtala Mohammed", "General Obasanjo"], explanation: "Ironsi's Unification Decree abolished federalism and renamed the country the Republic of Nigeria.", difficulty: "MEDIUM" },
  { text: "How many states did General Gowon create in May 1967?", correct: 12, wrongs: [3, 6, 21], explanation: "Gowon's state creation of May 1967 replaced the four regions with twelve states.", difficulty: "MEDIUM" },
  { text: "Nigeria was divided into nineteen states in 1976 under the regime of", correct: "Murtala Mohammed", distractors: ["Yakubu Gowon", "Muhammadu Buhari", "Sani Abacha"], explanation: "Murtala created seven more states in February 1976, bringing the total to nineteen.", difficulty: "MEDIUM" },
  { text: "The 1976 local government reforms were carried out under the regime of", correct: "Olusegun Obasanjo", distractors: ["Yakubu Gowon", "Murtala Mohammed", "Ibrahim Babangida"], explanation: "The uniform local government system of 1976 was implemented by the Obasanjo administration that followed Murtala.", difficulty: "MEDIUM" },
  { text: "The military ruler who handed power to the civilian government of Shehu Shagari on 1 October 1979 was", correct: "Olusegun Obasanjo", distractors: ["Murtala Mohammed", "Yakubu Gowon", "Abdulsalami Abubakar"], explanation: "Obasanjo completed Murtala's transition programme and became the first African military ruler to hand power voluntarily to civilians.", difficulty: "EASY" },
  { text: "The Second Republic ended when", correct: "The military seized power on 31 December 1983", distractors: ["Shagari won the 1983 election", "The Senate was dissolved by court order", "Nigeria became a republic"], explanation: "General Buhari's coup of 31 December 1983 toppled the Shagari government.", difficulty: "MEDIUM" },
  { text: "The War Against Indiscipline (WAI) was launched by", correct: "Muhammadu Buhari's regime", distractors: ["Gowon's regime", "Babangida's regime", "Abacha's regime"], explanation: "The Buhari regime launched WAI in 1984 to restore public discipline and cleanliness.", difficulty: "MEDIUM" },
  { text: "The presidential election of 12 June 1993 was won by", correct: "Moshood Abiola", distractors: ["Bashir Tofa", "Olusegun Obasanjo", "Ernest Shonekan"], explanation: "Abiola of the SDP was the acknowledged winner of the 12 June 1993 poll.", difficulty: "EASY" },
  { text: "The outcome of the June 12 1993 election was that it was", correct: "Annulled by the Babangida regime", distractors: ["Upheld by the Supreme Court", "Honoured, and Abiola became president", "Repeated in August 1993"], explanation: "Babangida's government annulled the election, triggering a national crisis.", difficulty: "EASY" },
  { text: "Ernest Shonekan headed which government?", correct: "The Interim National Government of 1993", distractors: ["The Supreme Military Council", "The Provisional Ruling Council", "The Federal Executive Council of 1979"], explanation: "After the annulment, Shonekan briefly headed the Interim National Government until Abacha removed him.", difficulty: "MEDIUM" },
  { text: "The head of state whose transition programme produced the 1999 Constitution was", correct: "General Abdulsalami Abubakar", distractors: ["General Sani Abacha", "General Ibrahim Babangida", "General Yakubu Gowon"], explanation: "Abdulsalami's short transition ended military rule and handed over on 29 May 1999.", difficulty: "MEDIUM" },
  { text: "Which body was the supreme lawmaking organ under the Gowon regime?", correct: "The Supreme Military Council", distractors: ["The National Assembly", "The Federal Executive Council", "The Senate"], explanation: "The SMC, chaired by the Head of State, made decrees under military rule.", difficulty: "EASY" },
  { text: "Under military rule, laws made by state military governors were called", correct: "Edicts", distractors: ["Decrees", "Acts", "Ordinances"], explanation: "Federal military law took the form of decrees; state governors made edicts.", difficulty: "MEDIUM" },
  { text: "Why did the military intervene in Nigerian politics in January 1966?", correct: "Political crisis, corruption and alleged election rigging in the First Republic", distractors: ["An order from the United Nations", "The demand of traditional rulers", "The civil war of 1967"], explanation: "The crises of the First Republic, from census controversy to rigged elections, invited the coup.", difficulty: "MEDIUM" },
  { text: "A feature of military government is that it", correct: "Suspends the constitution and rules by decree", distractors: ["Holds frequent elections", "Freely shares power with the judiciary", "Derives power from the electorate"], explanation: "Military rulers suspend constitutional order and legislate through decrees.", difficulty: "EASY" },
];

// ═══════════════════════════════════════════════════════════════════════
// 14. Federalism in Nigeria
// ═══════════════════════════════════════════════════════════════════════
const P_FEDERALISM = [
  ["Federalism", "a system in which power is constitutionally shared between central and regional governments"],
  ["Federation", "a union of regions that keep autonomy within one sovereign state"],
  ["Confederation", "a loose union of states that retain their own sovereignty"],
  ["Exclusive list", "the list of subjects on which only the federal government can legislate"],
  ["Concurrent list", "the list of subjects on which federal and state governments can both legislate"],
  ["Residual powers", "powers over matters not listed, exercised by the states"],
  ["Revenue allocation", "the sharing of national income among the tiers of government"],
  ["Derivation principle", "the rule giving producing areas a share of revenue from their resources"],
  ["Phillipson Commission", "the 1946 commission that stressed the derivation principle"],
  ["Raisman Commission", "the 1958 fiscal commission whose formula served until 1966"],
  ["Aboyade Committee", "the 1977 committee on revenue allocation"],
  ["Okigbo Commission", "the presidential commission on revenue allocation of 1979-1980"],
  ["Revenue Mobilisation Allocation and Fiscal Commission", "the statutory body that recommends Nigeria's revenue sharing"],
  ["Thirteen per cent derivation", "the minimum constitutional share of resource revenue paid to producing states"],
  ["Federal character", "the principle that appointments reflect Nigeria's plural composition"],
  ["Fiscal federalism", "the financial relations among the tiers of government"],
  ["Fear of domination", "the anxiety of smaller groups that larger ones would control them"],
  ["Autonomy", "the freedom of each level of government to act within its own sphere"],
  ["Resource control", "the agitation of producing states for a greater share of their resources"],
  ["Minority question", "the fear of ethnic minorities of domination by majority groups within the regions"],
  ["Mid-West Region", "the region carved out of the Western Region in 1963"],
  ["Federal Capital Territory", "the territory created in 1976 for a new capital at Abuja"],
  ["Lagos", "Nigeria's federal capital until 1976"],
  ["Revenue sharing formula", "the agreed percentages for dividing national revenue among the tiers"],
];
const HQ_FEDERALISM = [
  { text: "Which factor contributed MOST to the adoption of federalism in Nigeria?", correct: "Fear of the domination of smaller groups by the large ethnic groups", distractors: ["Oil discovered at Oloibiri", "A UN directive of 1950", "A demand of the British Labour Party"], explanation: "Nigeria's size and diversity, and the fear of domination, made federalism the safe constitutional choice.", difficulty: "MEDIUM" },
  { text: "The list of subjects on which ONLY the federal government can make laws is the", correct: "Exclusive List", distractors: ["Concurrent List", "Residual List", "Common List"], explanation: "Matters like defence, currency and foreign affairs are on the exclusive list.", difficulty: "EASY" },
  { text: "Education and agriculture appear on Nigeria's", correct: "Concurrent List", distractors: ["Exclusive List", "Residual List", "Union List"], explanation: "On concurrent subjects both federal and state governments may legislate, federal law prevailing on conflict.", difficulty: "EASY" },
  { text: "Matters not listed in the constitution are legislated by", correct: "The states under residual powers", distractors: ["The local courts", "The United Nations", "Nobody at all"], explanation: "Residual matters fall to the states, which are closer to the people.", difficulty: "MEDIUM" },
  { text: "The constitutional rule that oil-producing states receive at least thirteen per cent of revenue derived from their area reflects", correct: "The derivation principle", distractors: ["The federal character principle", "The population principle", "The need principle"], explanation: "Derivation returns a share of resource revenue to the states that produce it.", difficulty: "MEDIUM" },
  { text: "The Raisman Fiscal Commission reviewed Nigeria's revenue allocation in", correct: 1958, wrongs: [1946, 1953, 1977], explanation: "Sir Jeremy Raisman's commission of 1958 set the allocation formula used at independence.", difficulty: "HARD" },
  { text: "The 1977 committee on revenue allocation was chaired by", correct: "Professor Aboyade", distractors: ["P.N.C. Okigbo", "Jeremy Raisman", "Sydney Phillipson"], explanation: "The Aboyade Committee (1977) reviewed revenue allocation before the 1979 Constitution.", difficulty: "MEDIUM" },
  { text: "Which principle requires federal appointments to reflect Nigeria's diversity?", correct: "The federal character principle", distractors: ["The derivation principle", "The reciprocity principle", "The majority rule principle"], explanation: "Federal character guards against the domination of government by one region or group.", difficulty: "EASY" },
  { text: "The Mid-West Region was carved out of the Western Region in", correct: 1963, wrongs: [1954, 1960, 1967], explanation: "After a 1963 referendum, the Mid-West became Nigeria's fourth region.", difficulty: "MEDIUM" },
  { text: "The Federal Capital Territory of Abuja was created by decree in", correct: 1976, wrongs: [1975, 1991, 1966], explanation: "Decree No. 6 of 1976 created the FCT; the government formally moved from Lagos in 1991.", difficulty: "MEDIUM" },
  { text: "A feature of federalism is that", correct: "Each level of government controls its own affairs within its constitutional sphere", distractors: ["The centre can cancel any state law at will", "There is only one level of government", "States keep full separate sovereignty"], explanation: "Constitutionally guaranteed autonomy for each level is the heart of federalism.", difficulty: "MEDIUM" },
  { text: "A major problem of Nigerian federalism is", correct: "Over-concentration of power and revenue at the centre", distractors: ["Too many federal capitals", "Absence of a constitution", "The equality of all states in size"], explanation: "Fiscal and political centralisation weakens the states and breeds agitation for true federalism.", difficulty: "MEDIUM" },
  { text: "Agitation for resource control is strongest among", correct: "The oil-producing states of the Niger Delta", distractors: ["Landlocked northern states", "Lagos market traders", "Federal civil servants"], explanation: "Oil-producing states demand a larger derivation share of the wealth their land yields.", difficulty: "EASY" },
  { text: "A confederation differs from a federation because in a confederation", correct: "Member states retain their sovereignty", distractors: ["The centre controls everything", "There is only one legislature", "Member states have no constitutions"], explanation: "Confederations are loose unions whose members remain sovereign; federations create one sovereign state.", difficulty: "MEDIUM" },
  { text: "Which body currently recommends revenue allocation formulas in Nigeria?", correct: "The Revenue Mobilisation Allocation and Fiscal Commission", distractors: ["The Code of Conduct Bureau", "The Federal Civil Service Commission", "The National Population Commission"], explanation: "RMAFC, established by the 1999 Constitution, proposes revenue sharing formulas.", difficulty: "MEDIUM" },
  { text: "Ethnic minorities demanded the creation of states in the First Republic mainly because of", correct: "Fear of domination by majority groups within their regions", distractors: ["A desire for more football clubs", "A rule of the Commonwealth", "The wish to join ECOWAS"], explanation: "Minorities in each region feared majority domination and sought states of their own.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 15. Local Government in Nigeria
// ═══════════════════════════════════════════════════════════════════════
const P_LOCALGOV = [
  ["Local government", "government at the grassroots, closest to the people"],
  ["Indirect rule", "the colonial system of governing through traditional rulers"],
  ["Warrant Chief", "a colonial appointee who presided over native courts, mainly in the East"],
  ["Native Authority", "the colonial local government organ built on chiefs and emirs"],
  ["Oba-in-council", "Yoruba local administration in which the oba governs with his chiefs"],
  ["1976 Local Government Reforms", "the reforms that introduced a uniform single-tier council system"],
  ["Dasuki Committee", "the 1976 panel whose report produced the unified local government system"],
  ["Single-tier system", "a local government structure with only one level of councils"],
  ["Chairman", "the elected head of a local government council after 1976"],
  ["Local Government Service Commission", "the body that manages the recruitment and welfare of council staff"],
  ["Statutory allocation", "the constitutionally guaranteed share of national revenue paid to councils"],
  ["Community development", "the process by which local people improve their own conditions with government support"],
  ["Caretaker committee", "an appointed body that runs a council pending fresh elections"],
  ["Ministry of Local Government", "the state ministry that supervises the councils"],
  ["Third tier", "the position of local government in Nigeria's federal structure"],
  ["Traditional rulers", "hereditary monarchs who advise government and preserve customs"],
  ["Local rates", "property taxes collected by local councils"],
  ["Market dues", "fees councils collect from traders in markets"],
  ["Decentralisation", "the transfer of powers from the centre to lower levels"],
  ["Centralisation", "the concentration of powers at the centre"],
  ["Local government autonomy", "the freedom of councils to act without undue state control"],
  ["Local Government Areas", "the official units of local government in Nigeria"],
];
const HQ_LOCALGOV = [
  { text: "The 1976 local government reforms were based on the report of the panel chaired by", correct: "Ibrahim Dasuki", distractors: ["Adebayo Aboyade", "Jeremy Raisman", "P.N.C. Okigbo"], explanation: "The Dasuki panel's report led to the October 1976 Guidelines for local government reform.", difficulty: "MEDIUM" },
  { text: "How many local government areas are recognised in the 1999 Constitution?", correct: 774, wrongs: [764, 784, 574], explanation: "The First Schedule of the 1999 Constitution lists 774 local government areas.", difficulty: "MEDIUM" },
  { text: "Which colonial policy governed Nigerians through their traditional rulers?", correct: "Indirect rule", distractors: ["Direct rule", "Assimilation", "Apartheid"], explanation: "Indirect rule, associated with Lugard, administered the people through their chiefs and emirs.", difficulty: "EASY" },
  { text: "Warrant chiefs were appointed mainly in", correct: "Eastern Nigeria", distractors: ["The Sokoto Caliphate", "Lagos Colony", "The Middle Belt"], explanation: "Where no suitable traditional rulers existed, as in the East, the British created warrant chiefs.", difficulty: "MEDIUM" },
  { text: "A central weakness of indirect rule in Eastern Nigeria was that", correct: "Warrant chiefs had no traditional legitimacy", distractors: ["Emirs were too powerful", "There were no courts at all", "Councils had too much money"], explanation: "Imposed warrant chiefs lacked customary authority, which helped spark the 1929 women's revolt.", difficulty: "MEDIUM" },
  { text: "After the 1976 reforms, the head of a local government council is the", correct: "Elected chairman", distractors: ["District officer", "Emir", "State governor"], explanation: "The reforms introduced elected chairmen to head councils.", difficulty: "EASY" },
  { text: "In Nigeria's federal structure, local government is", correct: "The third tier", distractors: ["The first tier", "The second tier", "A foreign agency"], explanation: "Federal, state and local governments are the three tiers, with councils closest to the people.", difficulty: "EASY" },
  { text: "One aim of the 1976 local government reforms was to", correct: "Create uniform elected councils across the country", distractors: ["Abolish local government", "Return to indirect rule", "Merge all councils into emirates"], explanation: "The reforms standardised councils nationwide and made them a recognised third tier.", difficulty: "MEDIUM" },
  { text: "A council builds rural roads with the money it receives from the Federation Account. This money is its", correct: "Statutory allocation", distractors: ["Customs duties", "Oil prospecting licence fees", "Foreign loans only"], explanation: "Statutory allocations guarantee local governments a share of national revenue.", difficulty: "EASY" },
  { text: "Which body handles the appointment, promotion and discipline of council staff in a state?", correct: "The Local Government Service Commission", distractors: ["The Federal Civil Service Commission", "The Public Complaints Commission", "The Code of Conduct Bureau"], explanation: "State LG service commissions manage council staff, a product of the 1976 reforms.", difficulty: "MEDIUM" },
  { text: "A state governor dissolves an elected council and appoints loyalists to run it. This practice undermines", correct: "Local government autonomy", distractors: ["Federal character", "Judicial precedent", "Revenue derivation"], explanation: "Replacing elected councils with appointed caretakers robs the third tier of autonomy.", difficulty: "MEDIUM" },
  { text: "A common problem of local government in Nigeria is", correct: "Inadequate funds and excessive control by state governments", distractors: ["Too much statutory allocation", "Absence from the constitution", "A surplus of qualified staff"], explanation: "Councillors struggle with lean funds, interference and dissolution by state governments.", difficulty: "EASY" },
  { text: "Sources of local government revenue include", correct: "Rates, fees, licences and market dues", distractors: ["Customs duties", "Crude oil exports", "Currency printing"], explanation: "Councils earn from local rates, levies, licences and market dues plus statutory allocations.", difficulty: "EASY" },
  { text: "The military favoured a uniform local government system in 1976 mainly to", correct: "Standardise grassroots administration and spread development evenly", distractors: ["Abolish traditional rulers everywhere", "Cut off funds to rural areas", "Prepare councils for independence"], explanation: "Uniformity was meant to make every council an effective agent of rural development.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 16. Public Administration and the Civil Service
// ═══════════════════════════════════════════════════════════════════════
const P_CIVILSERVICE = [
  ["Public administration", "the implementation of government policies and delivery of public services"],
  ["Civil service", "the body of permanent officials who staff government ministries"],
  ["Civil servant", "an official employed in a government ministry"],
  ["Ministry", "a department of government in charge of an area of policy"],
  ["Permanent Secretary", "the career administrative head of a ministry"],
  ["Federal Civil Service Commission", "the body that recruits civil servants on merit"],
  ["Merit system", "recruitment based on ability and qualifications"],
  ["Neutrality", "the duty of civil servants to serve any government without political bias"],
  ["Anonymity", "the principle that civil servants work behind their ministers"],
  ["Permanence", "the career continuity of civil servants beyond changes of government"],
  ["Hierarchy", "the ranking of offices from the top to the bottom of the service"],
  ["Red tape", "excessive formalism and delay in official procedures"],
  ["Bureaucracy", "a large administrative organisation run by rules, files and hierarchy"],
  ["Policy advice", "the civil service function of advising ministers on policy"],
  ["Public corporation", "a state-owned enterprise providing essential services"],
  ["Board of directors", "the body appointed to direct a public corporation"],
  ["Public Accounts Committee", "the parliamentary committee that examines government accounts"],
  ["Auditor-General", "the official who audits the accounts of government"],
  ["Commercialisation", "running public enterprises to cover costs or profit without transferring ownership"],
  ["NNPC", "Nigeria's state oil company"],
  ["NEPA", "the former state monopoly for electric power"],
  ["Natural monopoly", "an industry where one supplier serves most efficiently, like water or power"],
  ["Public Complaints Commission", "Nigeria's ombudsman that investigates complaints against officials"],
  ["1988 Civil Service Reforms", "the reforms that briefly made ministers chief executives of their ministries"],
];
const HQ_CIVILSERVICE = [
  { text: "Which feature allows the civil service to continue working when governments change?", correct: "Permanence", distractors: ["Anonymity", "Secrecy", "Hierarchy"], explanation: "Civil servants hold career appointments that outlast administrations, ensuring continuity.", difficulty: "EASY" },
  { text: "A top civil servant implements a policy he personally disagrees with, without revealing his views publicly. He is observing", correct: "Neutrality and anonymity", distractors: ["Political partisanship", "Red tape and corruption", "Open rebellion"], explanation: "Neutrality bars political bias; anonymity keeps officials working behind their ministers.", difficulty: "MEDIUM" },
  { text: "Who is the administrative head of a ministry?", correct: "The Permanent Secretary", distractors: ["The Minister", "The Auditor-General", "The Sergeant-at-Arms"], explanation: "The minister is the political head; the permanent secretary is the career administrative head.", difficulty: "MEDIUM" },
  { text: "The civil service is called the engine room of government because it", correct: "Implements policies and keeps the machinery of government running", distractors: ["Makes the country's laws", "Interprets the constitution", "Fights the nation's wars"], explanation: "Ministries execute programmes and supply the continuity that keeps government working.", difficulty: "MEDIUM" },
  { text: "The body that investigates citizens' complaints against public officials, Nigeria's ombudsman, is the", correct: "Public Complaints Commission", distractors: ["Federal Civil Service Commission", "National Population Commission", "Revenue Mobilisation Allocation and Fiscal Commission"], explanation: "The PCC, established in 1975, is Nigeria's ombudsman.", difficulty: "MEDIUM" },
  { text: "NEPA was created to", correct: "Generate, transmit and distribute electricity", distractors: ["Drill and refine crude oil", "Run the seaports", "Print the national currency"], explanation: "The National Electric Power Authority was the state power utility.", difficulty: "EASY" },
  { text: "A well-known problem of public corporations is", correct: "Political interference and mismanagement", distractors: ["Excessive profits", "Too little government attention", "Absence of any employees"], explanation: "Corporations often suffer political appointments, waste and poor accountability.", difficulty: "EASY" },
  { text: "Government directs a corporation to cover its own costs without selling it. This policy is", correct: "Commercialisation", distractors: ["Privatization", "Nationalization", "Amalgamation"], explanation: "Commercialisation demands cost recovery or profit while the state still owns the enterprise.", difficulty: "MEDIUM" },
  { text: "Recruitment into the federal civil service is carried out by", correct: "The Federal Civil Service Commission on merit", distractors: ["The Senate by seniority", "Traditional rulers by birth", "The army by force"], explanation: "The commission recruits through examinations and interviews based on merit.", difficulty: "EASY" },
  { text: "Which committee of the National Assembly examines the Auditor-General's report on government spending?", correct: "The Public Accounts Committee", distractors: ["The Committee on Rules and Business", "The Federal Executive Council", "The Council of State"], explanation: "The PAC scrutinises public accounts to hold the executive financially accountable.", difficulty: "MEDIUM" },
  { text: "Red tape hinders the civil service by", correct: "Causing needless delays through excessive rules", distractors: ["Speeding up all decisions", "Reducing paperwork", "Improving staff welfare"], explanation: "Over-formal procedures tie simple matters in knots and delay services.", difficulty: "EASY" },
  { text: "The 1988 civil service reforms made ministers", correct: "Chief executives of their ministries", distractors: ["Life presidents of the Senate", "Judges of the Supreme Court", "Chairmen of local councils"], explanation: "The 1988 reforms made ministers accounting chief executives, a change later reversed.", difficulty: "HARD" },
  { text: "Functions of the civil service include", correct: "Advising ministers and implementing government policies", distractors: ["Making laws and approving budgets", "Trying cases and passing sentences", "Electing the president directly"], explanation: "The service advises on policy and executes it; lawmaking and adjudication belong to other organs.", difficulty: "EASY" },
];

// ═══════════════════════════════════════════════════════════════════════
// 17. Nigerian Foreign Policy
// ═══════════════════════════════════════════════════════════════════════
const P_FOREIGNPOLICY = [
  ["Foreign policy", "the principles and actions a state adopts in dealing with other states"],
  ["National interest", "the goals a state pursues for its own benefit in world affairs"],
  ["Africa as the centre-piece", "the doctrine that African affairs stand first in Nigerian foreign policy"],
  ["Non-alignment", "refusing permanent membership of either Cold War bloc"],
  ["Non-interference", "the principle of not meddling in the internal affairs of other states"],
  ["Territorial integrity", "the principle that a state's borders must not be violated"],
  ["Peaceful settlement of disputes", "resolving conflicts through negotiation rather than force"],
  ["Diplomacy", "the conduct of relations between states through negotiation"],
  ["Embassy", "the diplomatic mission a state keeps in another state's capital"],
  ["Ambassador", "the highest-ranking diplomatic representative of a state abroad"],
  ["Personalisation", "the tendency of Nigerian leaders to stamp foreign policy with their personal style"],
  ["Economic diplomacy", "foreign policy that emphasises trade, investment and economic benefits"],
  ["ECOMOG", "the ECOWAS ceasefire monitoring force sent to Liberia and Sierra Leone"],
  ["Congo crisis", "the 1960s crisis in which Nigeria first joined UN peacekeeping"],
  ["Technical Aid Corps", "Nigeria's scheme sending professionals to African, Caribbean and Pacific states"],
  ["Apartheid", "South Africa's official policy of racial segregation"],
  ["Good neighbourliness", "the principle of friendly relations with nearby states"],
  ["Frontline states", "the southern African states that bore the brunt of apartheid aggression"],
  ["Bilateral relations", "relations between two states"],
  ["Multilateral relations", "relations conducted within organisations of many states"],
  ["Ministry of Foreign Affairs", "the ministry responsible for Nigeria's external relations"],
  ["Treaty", "a formal written agreement between states"],
];
const HQ_FOREIGNPOLICY = [
  { text: "The centre-piece of Nigeria's foreign policy is", correct: "Africa", distractors: ["Europe", "Asia", "The Americas"], explanation: "From independence Nigeria has placed African affairs at the centre of its foreign policy.", difficulty: "EASY" },
  { text: "Nigeria refused to join NATO or the Warsaw Pact during the Cold War. This policy is", correct: "Non-alignment", distractors: ["Isolationism", "Apartheid", "Federalism"], explanation: "Non-alignment means avoiding permanent attachment to either superpower bloc.", difficulty: "EASY" },
  { text: "Why does Nigeria champion African issues?", correct: "Nigeria's security, trade and prestige are tied to Africa", distractors: ["Nigerians dislike Europeans", "Africa pays Nigeria salaries", "The UN compels every member"], explanation: "Nigeria's fate is bound up with Africa's, so African interests come first.", difficulty: "MEDIUM" },
  { text: "Which factor strengthens Nigeria's claim to leadership in Africa?", correct: "Its population, resources and diplomatic activism", distractors: ["Its distance from the rest of Africa", "Its refusal to join the United Nations", "Its tiny economy"], explanation: "Nigeria's size, oil wealth and peacekeeping record underpin its African leadership role.", difficulty: "EASY" },
  { text: "Nigeria sent troops under ECOMOG to Liberia in 1990 in order to", correct: "Stop the civil war and restore peace in West Africa", distractors: ["Annex Liberia to Nigeria", "Fight the United Nations", "Support the rebels"], explanation: "ECOMOG was ECOWAS's peacekeeping force for the Liberian and Sierra Leonean wars.", difficulty: "MEDIUM" },
  { text: "Nigeria first sent peacekeeping troops abroad during", correct: "The Congo crisis of 1960", distractors: ["The Liberian war of 1990", "The Nigerian Civil War", "The Korean War"], explanation: "Nigerian soldiers joined the UN operation in the Congo soon after independence.", difficulty: "MEDIUM" },
  { text: "Nigeria gave scholarships and support to the ANC and SWAPO because they fought", correct: "White minority rule in southern Africa", distractors: ["The United Nations", "Nigerian traders", "The ECOWAS protocol"], explanation: "Nigeria supported liberation movements against colonialism and apartheid in southern Africa.", difficulty: "MEDIUM" },
  { text: "Which ministry conducts Nigeria's relations with other states?", correct: "The Ministry of Foreign Affairs", distractors: ["The Ministry of Justice", "The Ministry of Trade", "The Ministry of Defence"], explanation: "The Ministry of Foreign Affairs manages embassies and diplomatic relations.", difficulty: "EASY" },
  { text: "The head of a Nigerian embassy abroad is the", correct: "Ambassador", distractors: ["Permanent Secretary", "Attorney-General", "Auditor-General"], explanation: "Ambassadors are the highest-ranking envoys, heading missions in foreign capitals.", difficulty: "EASY" },
  { text: "The Technical Aid Corps scheme sends", correct: "Doctors, teachers and other professionals to developing countries", distractors: ["Soldiers to occupy neighbouring states", "Judges to try foreign leaders", "Farmers to settle in Europe"], explanation: "The TAC, launched in 1987, deploys Nigerian professionals to ACP countries.", difficulty: "MEDIUM" },
  { text: "Under Babangida, Nigerian foreign policy emphasised trade and investment benefits. This was known as", correct: "Economic diplomacy", distractors: ["Gunboat diplomacy", "Shuttle diplomacy", "Secret diplomacy"], explanation: "Economic diplomacy made economic gains the yardstick of external relations.", difficulty: "HARD" },
  { text: "Which of the following is a stated principle of Nigeria's foreign policy?", correct: "Respect for the sovereignty and territorial integrity of other states", distractors: ["The right to annex weaker neighbours", "Permanent alliance with one superpower", "Support for racial segregation"], explanation: "Nigeria respects sovereign equality, territorial integrity and non-interference.", difficulty: "EASY" },
  { text: "Good neighbourliness requires Nigeria to", correct: "Maintain peaceful relations with Benin, Niger, Chad and Cameroon", distractors: ["Close all borders permanently", "Wage war over every boundary", "Buy its neighbours' territory"], explanation: "Nigeria pursues friendship and cooperation with its immediate neighbours.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 18. International Organizations
// ═══════════════════════════════════════════════════════════════════════
const P_INTERNATIONAL = [
  ["International organization", "a permanent body set up by states to pursue common goals"],
  ["United Nations", "the world organization founded in 1945 to maintain peace and security"],
  ["United Nations Charter", "the founding treaty of the United Nations"],
  ["San Francisco Conference", "the 1945 conference at which the UN Charter was adopted"],
  ["General Assembly", "the UN organ in which every member state has one vote"],
  ["Security Council", "the UN organ charged with maintaining international peace and security"],
  ["Veto power", "the power of a permanent member to block a Security Council decision"],
  ["Permanent members", "the five Security Council states with the veto"],
  ["ECOSOC", "the UN organ that promotes economic, social and cultural cooperation"],
  ["Trusteeship Council", "the UN organ that supervised trust territories toward self-government"],
  ["International Court of Justice", "the UN's principal judicial organ, seated at The Hague"],
  ["Secretariat", "the UN's administrative organ headed by the Secretary-General"],
  ["Secretary-General", "the chief administrative officer of the United Nations"],
  ["UNESCO", "the UN agency for education, science and culture"],
  ["WHO", "the UN agency responsible for world health"],
  ["UNICEF", "the UN agency for the welfare of children"],
  ["FAO", "the UN agency for food and agriculture"],
  ["UNHCR", "the UN agency that protects refugees"],
  ["IMF", "the institution that supports states with short-term balance-of-payments problems"],
  ["World Bank", "the institution that finances long-term development projects"],
  ["Organisation of African Unity", "the African body founded in 1963 to promote unity and end colonialism"],
  ["African Union", "the continental union launched at Durban in 2002"],
  ["ECOWAS", "the West African community founded in 1975 to promote economic integration"],
  ["Treaty of Lagos", "the 1975 treaty establishing ECOWAS"],
  ["Commonwealth", "the free association of states mostly drawn from the former British Empire"],
  ["Non-Aligned Movement", "the movement of states that refused to join either Cold War bloc"],
  ["OPEC", "the organisation of oil-exporting countries that coordinates petroleum policies"],
  ["NEPAD", "the African development programme adopted in 2001"],
];
const HQ_INTERNATIONAL = [
  { text: "The United Nations was founded in", correct: 1945, wrongs: [1919, 1940, 1950], explanation: "The UN was founded on 24 October 1945 after the Second World War.", difficulty: "EASY" },
  { text: "The United Nations was established immediately after", correct: "The Second World War", distractors: ["The First World War", "The Nigerian Civil War", "The Cold War"], explanation: "The horrors of 1939-1945 drove the founding of the UN in 1945.", difficulty: "EASY" },
  { text: "Nigeria joined the United Nations in", correct: 1960, wrongs: [1957, 1963, 1971], explanation: "Nigeria was admitted to the UN on 7 October 1960, days after independence.", difficulty: "EASY" },
  { text: "Which UN organ can authorise the use of force against an aggressor?", correct: "The Security Council", distractors: ["The General Assembly", "ECOSOC", "The Trusteeship Council"], explanation: "Only the Security Council may approve enforcement action for international peace.", difficulty: "EASY" },
  { text: "In which UN organ does every member state have one equal vote?", correct: "The General Assembly", distractors: ["The Security Council", "The Secretariat", "The International Court of Justice"], explanation: "The General Assembly gives each member state a single vote.", difficulty: "EASY" },
  { text: "The International Court of Justice sits at", correct: "The Hague", distractors: ["Geneva", "New York", "Vienna"], explanation: "The ICJ sits at The Hague in the Netherlands.", difficulty: "EASY" },
  { text: "How many permanent members sit on the UN Security Council?", correct: 5, wrongs: [10, 15, 7], explanation: "The five permanent members are the USA, UK, France, Russia and China.", difficulty: "MEDIUM" },
  { text: "Which UN agency fights diseases and promotes health worldwide?", correct: "WHO", distractors: ["UNESCO", "FAO", "UNICEF"], explanation: "The World Health Organisation leads global health work.", difficulty: "EASY" },
  { text: "Which UN agency cares for the welfare of children?", correct: "UNICEF", distractors: ["WHO", "UNHCR", "ILO"], explanation: "UNICEF, the children's fund, protects and supports children worldwide.", difficulty: "EASY" },
  { text: "The Organisation of African Unity was founded in 1963 at", correct: "Addis Ababa", distractors: ["Lagos", "Cairo", "Durban"], explanation: "The OAU's founding summit met at Addis Ababa, Ethiopia, on 25 May 1963.", difficulty: "EASY" },
  { text: "The African Union replaced the OAU in", correct: 2002, wrongs: [1999, 2001, 2005], explanation: "The AU was launched at the Durban summit in July 2002.", difficulty: "MEDIUM" },
  { text: "ECOWAS was established in 1975 by", correct: "The Treaty of Lagos", distractors: ["The UN Charter", "The Treaty of Versailles", "The AU Constitutive Act"], explanation: "The Treaty of Lagos of 28 May 1975 created ECOWAS.", difficulty: "EASY" },
  { text: "The headquarters of ECOWAS is located in", correct: "Abuja", distractors: ["Lagos", "Accra", "Dakar"], explanation: "ECOWAS has been headquartered in Abuja, Nigeria.", difficulty: "MEDIUM" },
  { text: "Nigeria was suspended from the Commonwealth in 1995 mainly because of", correct: "The execution of Ken Saro-Wiwa and other activists", distractors: ["Nigeria's withdrawal from the UN", "A trade dispute over cocoa", "Nigeria's hosting of ECOMOG"], explanation: "The Abacha regime's execution of Saro-Wiwa and eight Ogoni activists led to Nigeria's suspension.", difficulty: "HARD" },
  { text: "Which organization groups Britain and most of its former colonies?", correct: "The Commonwealth", distractors: ["The OAU", "ECOWAS", "NATO"], explanation: "The Commonwealth is the free association of mostly former British territories; Nigeria joined in 1960.", difficulty: "EASY" },
  { text: "OPEC was formed to", correct: "Coordinate the oil policies of members and stabilise prices", distractors: ["Promote free trade in West Africa", "Keep world peace", "Educate African children"], explanation: "OPEC, founded in 1960, coordinates petroleum policies to steady the market.", difficulty: "EASY" },
  { text: "Nigeria joined OPEC in", correct: 1971, wrongs: [1960, 1967, 1975], explanation: "Nigeria became an OPEC member in 1971 as its oil output grew.", difficulty: "MEDIUM" },
  { text: "The greatest achievement of the OAU was", correct: "Supporting the liberation of African states from colonial rule", distractors: ["Building a single African army", "Printing a single African currency", "Hosting the Olympic Games"], explanation: "The OAU coordinated support that helped free African territories from colonial and minority rule.", difficulty: "MEDIUM" },
  { text: "The UN organ that supervised trust territories toward self-government was the", correct: "Trusteeship Council", distractors: ["ECOSOC", "The Secretariat", "The General Assembly"], explanation: "The Trusteeship Council guided trust territories until they gained self-government or independence.", difficulty: "MEDIUM" },
  { text: "Which of the following is NOT a principal organ of the United Nations?", correct: "ECOWAS", distractors: ["The General Assembly", "The Security Council", "The Secretariat"], explanation: "ECOWAS is a West African regional body; the UN's principal organs are six, including the Assembly, Council and Secretariat.", difficulty: "EASY" },
];

// ═══════════════════════════════════════════════════════════════════════
// Subject-wide pair pool (distractor source) and generator
// ═══════════════════════════════════════════════════════════════════════
const ALL_PAIRS = [
  ...P_BASIC, ...P_IDEOLOGY, ...P_DEMO, ...P_CONST, ...P_ORGANS, ...P_CITIZEN,
  ...P_PARTY, ...P_ELECTION, ...P_MEDIA, ...P_PRECOLONIAL, ...P_CONSTDEV, ...P_NATIONALISM,
  ...P_MILITARY, ...P_FEDERALISM, ...P_LOCALGOV, ...P_CIVILSERVICE, ...P_FOREIGNPOLICY, ...P_INTERNATIONAL,
];

export function generate() {
  const rng = mulberry32(hashSeed("government"));
  const pool = ALL_PAIRS;
  return [
    ...buildTopic(rng, "Basic Concepts of Government", P_BASIC, pool, HQ_BASIC),
    ...buildTopic(rng, "Political Ideologies", P_IDEOLOGY, pool, HQ_IDEOLOGY),
    ...buildTopic(rng, "Democracy and the Rule of Law", P_DEMO, pool, HQ_DEMO),
    ...buildTopic(rng, "Constitution and Constitutionalism", P_CONST, pool, HQ_CONST),
    ...buildTopic(rng, "Organs of Government", P_ORGANS, pool, HQ_ORGANS),
    ...buildTopic(rng, "Citizenship and Nationalism", P_CITIZEN, pool, HQ_CITIZEN),
    ...buildTopic(rng, "Political Parties and Pressure Groups", P_PARTY, pool, HQ_PARTY),
    ...buildTopic(rng, "Elections and Electoral Systems", P_ELECTION, pool, HQ_ELECTION),
    ...buildTopic(rng, "Public Opinion and the Mass Media", P_MEDIA, pool, HQ_MEDIA),
    ...buildTopic(rng, "Pre-colonial Political Systems in Nigeria", P_PRECOLONIAL, pool, HQ_PRECOLONIAL),
    ...buildTopic(rng, "Nigerian Constitutional Development", P_CONSTDEV, pool, HQ_CONSTDEV),
    ...buildTopic(rng, "Nationalism and the Independence Movement", P_NATIONALISM, pool, HQ_NATIONALISM),
    ...buildTopic(rng, "Military Rule in Nigeria", P_MILITARY, pool, HQ_MILITARY),
    ...buildTopic(rng, "Federalism in Nigeria", P_FEDERALISM, pool, HQ_FEDERALISM),
    ...buildTopic(rng, "Local Government in Nigeria", P_LOCALGOV, pool, HQ_LOCALGOV),
    ...buildTopic(rng, "Public Administration and the Civil Service", P_CIVILSERVICE, pool, HQ_CIVILSERVICE),
    ...buildTopic(rng, "Nigerian Foreign Policy", P_FOREIGNPOLICY, pool, HQ_FOREIGNPOLICY),
    ...buildTopic(rng, "International Organizations", P_INTERNATIONAL, pool, HQ_INTERNATIONAL),
    ...hardExtra("government", rng),
  ];
}
