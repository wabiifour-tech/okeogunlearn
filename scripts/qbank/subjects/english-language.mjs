// ═══════════════════════════════════════════════════════════════════
// English Language — WAEC/NECO-standard question bank (Oke Ogun Practice)
// Deterministic: every question is generated from mulberry32(hashSeed("english-language")).
// No Math.random anywhere: all sampling flows through the seeded rng.
// All comprehension passages are original. Phonetics follow RP, as WAEC uses.
import { mulberry32, hashSeed, pick, sampleN, mkQ, pairQuestions } from "../engine.mjs";
import { hardExtra } from "../hard-extra.mjs";

export const slug = "english-language";
let rng = mulberry32(hashSeed("english-language"));

// ── canonical curriculum topic titles (scripts/qbank/curriculum.mjs) ──
const T_CON = "Concord and Grammar";
const T_TEN = "Tenses and Verb Forms";
const T_PRE = "Prepositions and Phrasal Verbs";
const T_COM = "Sentence Completion and Structure";
const T_SYN = "Antonyms and Synonyms";
const T_IDI = "Sentence Interpretation and Idioms";
const T_REG = "Registers and Vocabulary in Context";
const T_CMP = "Comprehension and Summary";
const T_ESS = "Essay and Letter Writing";
const T_OVW = "Oral English: Vowel and Consonant Sounds";
const T_OSS = "Oral English: Stress and Syllables";
const T_OIR = "Oral English: Intonation and Rhyme";
const T_PUN = "Punctuation and Capitalization";

function diffFor(i) {
  const k = i % 8;
  return k < 2 ? "EASY" : (k === 3 || k === 6 ? "HARD" : "MEDIUM");
}
function rowsToQs(topic, data) {
  return data.map((r, i) =>
    mkQ({ topic, text: r[0], correct: r[1], distractors: r[2], explanation: r[3], difficulty: r[4] ?? diffFor(i) }));
}
// three unique verb-form distractors (some irregulars share base/participle, e.g. "become")
function uniqForms(correct, cands) {
  const seen = new Set([String(correct).toLowerCase()]);
  const out = [];
  for (const c of cands) {
    const k = String(c).toLowerCase();
    if (!seen.has(k)) { seen.add(k); out.push(c); }
    if (out.length === 3) break;
  }
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 1. Concord and Grammar
// ═════════════════════════════════════════════════════════════════════
function concordSet(rows, correct, distractors, expl) {
  return rows.map((r, i) =>
    mkQ({ topic: T_CON, text: r[1], correct, distractors: [...distractors], explanation: expl(r[0]), difficulty: diffFor(i) }));
}
function concordRows(rows) {
  return rows.map((r, i) =>
    mkQ({ topic: T_CON, text: r[0], correct: r[1], distractors: r[2], explanation: r[3], difficulty: diffFor(i) }));
}

const UNC = [
  ["furniture", "The furniture in the new flat ___ quite expensive."],
  ["information", "The information you passed on to me ___ very useful."],
  ["advice", "The advice of my guardian ___ always timely."],
  ["equipment", "All the equipment for the laboratory ___ to arrive today."],
  ["luggage", "The passengers' luggage ___ still on the tarmac."],
  ["machinery", "Most of the machinery on the farm ___ old."],
  ["stationery", "The stationery for the examinations ___ on the top shelf."],
  ["cutlery", "All the cutlery for the banquet ___ laid on the long table."],
  ["jewellery", "Her jewellery ___ kept in the safe."],
  ["baggage", "The baggage for all the pilgrims ___ heavy."],
];
const PLURAL_ONLY = [
  ["trousers", "My new trousers ___ lying on the bed."],
  ["scissors", "The tailor's scissors ___ blunt after years of use."],
  ["spectacles", "The optician's spectacles ___ arranged neatly on the shelf."],
  ["pliers", "The mechanic's pliers ___ rusted after the rainy season."],
  ["jeans", "Those jeans ___ too tight for me now."],
  ["shorts", "The boys' shorts ___ hung out to dry."],
  ["binoculars", "The hunter's binoculars ___ always within reach."],
  ["tongs", "The sugar tongs ___ kept in the kitchen drawer."],
  ["overalls", "The painters' overalls ___ covered with drying paint."],
  ["sunglasses", "Her sunglasses ___ lying on the car seat."],
];
const S_SINGULAR = [
  ["Mathematics", "Mathematics ___ my best subject."],
  ["Physics", "Physics ___ the most challenging subject for many students."],
  ["Economics", "Economics ___ offered to all SS3 students."],
  ["news", "The news on the radio this morning ___ encouraging."],
  ["measles", "Measles ___ a highly contagious disease."],
  ["athletics", "Athletics ___ very popular in our school."],
  ["politics", "Politics ___ not a game for the faint-hearted."],
  ["linguistics", "Linguistics ___ the scientific study of language."],
  ["statistics", "Statistics ___ a branch of mathematics."],
  ["gymnastics", "Gymnastics ___ part of our physical education lessons."],
  ["billiards", "Billiards ___ a game of skill and patience."],
];
const COLLECTIVE = [
  ["committee", "The committee ___ united in its decision.", "is", ["are", "were", "have been"]],
  ["team", "The winning team ___ received its trophy already.", "has", ["have", "are", "were"]],
  ["jury", "The jury ___ reached its verdict after long deliberation.", "has", ["have", "are", "were"]],
  ["crew", "The crew ___ assembling on deck for the safety drill.", "is", ["are", "were", "have been"]],
  ["family", "My family ___ moving to Enugu next month.", "is", ["are", "were", "have been"]],
  ["staff", "The hospital staff ___ attending an emergency meeting now.", "is", ["are", "were", "were being"]],
  ["audience", "The audience ___ waiting patiently for the play to begin.", "is", ["are", "were", "were being"]],
  ["choir", "The church choir ___ rehearsing for the Easter service.", "is", ["are", "were", "were being"]],
  ["congregation", "The congregation ___ risen for the opening hymn.", "has", ["have", "are", "were"]],
  ["army", "The army ___ marching past the grand stand at the moment.", "is", ["are", "were", "were being"]],
];
const INDEFINITE = [
  ["Each of the candidates has been screened.", "has", ["have", "is", "are"], "“Each of + plural noun” takes a singular verb."],
  ["Each of the girls has a new uniform.", "has", ["have", "are", "were"], "“Each of + plural noun” takes a singular verb."],
  ["Neither of the two routes is safe at night.", "is", ["are", "were", "have been"], "“Neither of …” takes a singular verb."],
  ["Neither of the boys is willing to apologise.", "is", ["are", "were", "were being"], "“Neither of …” takes a singular verb."],
  ["Either of the two pens writes well.", "writes", ["write", "writing", "written"], "“Either of + plural noun” is singular, so the verb takes -s."],
  ["Every one of the students is present today.", "is", ["are", "were", "have been"], "“Every one of …” is singular and takes a singular verb."],
  ["Everyone in the hall is excited about the result.", "is", ["are", "were", "have been"], "Indefinite pronouns like “everyone” take singular verbs."],
  ["Nobody in the class knows the answer.", "knows", ["know", "knowing", "known"], "“Nobody” is singular, so the verb takes -s."],
  ["Each boy is given a task every morning.", "is", ["are", "were", "have been"], "“Each” as subject takes a singular verb."],
  ["Everything in the room has been rearranged.", "has", ["have", "is", "are"], "“Everything” is singular and takes “has”."],
  ["Neither of the answers is correct.", "is", ["are", "were", "were being"], "“Neither of …” takes a singular verb."],
  ["Either of you is free to leave now.", "is", ["are", "were", "have been"], "“Either of …” takes a singular verb."],
];
const PROXIMITY = [
  ["Either the principal or the teachers are attending the workshop.", "are", ["is", "was", "have been"], "With “either … or” and “neither … nor”, the verb agrees with the nearer subject — here “teachers”."],
  ["Either the teachers or the principal is attending the workshop.", "is", ["are", "were", "have been"], "With “either … or”, the verb agrees with the nearer subject — here “principal”."],
  ["Neither the boy nor his friends are ready for the journey.", "are", ["is", "was", "were"], "The verb agrees with the nearer subject “friends”, which is plural."],
  ["Neither the friends nor the boy is ready for the journey.", "is", ["are", "were", "were being"], "The verb agrees with the nearer subject “boy”, which is singular."],
  ["Not only the students but also their teacher is going on the excursion.", "is", ["are", "were", "have been"], "With “not only … but also”, the verb agrees with the nearer subject “teacher”."],
  ["Not only the teacher but also the students are going on the excursion.", "are", ["is", "was", "was being"], "The verb agrees with the nearer subject “students”, which is plural."],
  ["Either Kemi or her sisters are washing the plates.", "are", ["is", "was", "were"], "The verb agrees with the nearer subject “sisters”."],
  ["Either her sisters or Kemi is washing the plates.", "is", ["are", "were", "were being"], "The verb agrees with the nearer subject “Kemi”."],
];
const AS_WELL_AS = [
  ["The captain, as well as his players, is confident of victory.", "is", ["are", "were", "have been"], "“As well as”, “together with” and “along with” do not change the number of the subject."],
  ["The teacher, together with her pupils, is in the laboratory.", "is", ["are", "were", "were being"], "The subject is “the teacher” (singular); the intervening phrase does not affect the verb."],
  ["The governor, along with his aides, is due at the venue soon.", "is", ["are", "were", "have been"], "“Along with” does not make the subject plural; the verb stays singular."],
  ["The boy, as well as his brothers, is usually punctual.", "is", ["are", "were", "were being"], "Expressions like “as well as” are parenthetical; the verb agrees with “the boy”."],
  ["The farmers, in addition to their children, are harvesting yams.", "are", ["is", "was", "has been"], "“In addition to” does not change the subject; “farmers” is plural, so the verb is plural."],
  ["The headmistress, accompanied by her assistants, is at the gate already.", "is", ["are", "were", "were being"], "The real subject is “the headmistress”, so the verb is singular."],
  ["The nurse, as well as the doctors, is on duty tonight.", "is", ["are", "were", "have been"], "The verb agrees with “the nurse”, not with “the doctors”."],
  ["The boys, together with their coach, are training on the field now.", "are", ["is", "was", "was being"], "The subject “the boys” is plural; the parenthetical phrase does not change it."],
];
const ONE_OF = [
  ["Bola is one of the girls who speak fluent Igbo.", "speak", ["speaks", "speaking", "spoken"], "The relative pronoun “who” refers to “the girls” (plural), so the verb is plural."],
  ["He is one of the boys who come to school early every day.", "come", ["comes", "coming", "came"], "“Who” refers to “the boys”, so the plural verb “come” is required."],
  ["Tunde is one of the choristers who sing every Sunday.", "sing", ["sings", "sung", "singing"], "The antecedent of “who” is “choristers” (plural), so “sing” agrees."],
  ["Mrs Ade is one of the tutors who teach further mathematics.", "teach", ["teaches", "taught", "teaching"], "“Who” refers to “tutors” (plural); the verb must be plural."],
  ["She is one of the writers who write for the school magazine.", "write", ["writes", "wrote", "writing"], "The relative clause modifies “writers”, so the verb is plural."],
  ["One of my friends lives in Lagos.", "lives", ["live", "living", "lived"], "“One of + plural noun” is singular, so the main verb takes -s."],
  ["One of the boys has won the debate prize.", "has", ["have", "are", "were"], "The subject is “one”, so the singular “has” is correct."],
  ["One of the laptops is faulty.", "is", ["are", "were", "were being"], "“One of the laptops” is a singular subject."],
];
const AMOUNTS = [
  ["Ten thousand naira is a lot of money.", "is", ["are", "were", "have been"], "A sum of money is treated as a single unit and takes a singular verb."],
  ["Five kilometres is a long distance to trek.", "is", ["are", "were", "were being"], "A measurement of distance is a single unit and takes a singular verb."],
  ["Three hours is enough for the objective test.", "is", ["are", "were", "have been"], "A period of time viewed as a whole takes a singular verb."],
  ["Two hundred dollars is needed for the visa fee.", "is", ["are", "were", "were being"], "The amount of money is regarded as one sum."],
  ["Sixty percent of the work has been done.", "has", ["have", "is", "are"], "“Percent of + uncountable noun” takes a singular verb."],
  ["Sixty percent of the students are absent today.", "are", ["is", "was", "has been"], "“Percent of + plural noun” takes a plural verb."],
  ["Two hours of practice is sufficient for today.", "is", ["are", "were", "were being"], "A time period as a single unit takes a singular verb."],
  ["Fifty metres is the length of the swimming pool.", "is", ["are", "were", "have been"], "A measured length is treated as one unit."],
];
const PRONOUN_CONCORD = [
  ["The committee divided itself into three subcommittees.", "itself", ["themselves", "himself", "oneself"], "A collective noun acting as one unit takes the singular reflexive “itself”."],
  ["The boys blamed themselves for the failure.", "themselves", ["himself", "ourselves", "theirselves"], "“Themselves” is the correct plural reflexive; “theirselves” is nonstandard."],
  ["The cat licked itself clean after the meal.", "itself", ["themselves", "himself", "herself"], "A singular animal takes the neuter reflexive “itself”."],
  ["We organised the send-off ourselves.", "ourselves", ["himself", "themselves", "theirselves"], "The subject “we” takes the reflexive “ourselves”."],
  ["She completed the assignment by herself.", "herself", ["himself", "itself", "theirselves"], "“By herself” means alone; the reflexive agrees with “she”."],
  ["The boys were quarrelling among themselves.", "themselves", ["himself", "ourselves", "theirselves"], "A plural subject takes “themselves”; “theirselves” is nonstandard."],
  ["The dog wagged its tail happily.", "its", ["it's", "his", "their"], "“Its” shows possession; “it's” is the contraction of “it is”."],
  ["The keys on the table are theirs.", "theirs", ["their's", "their", "them"], "“Theirs” is a possessive pronoun and is never written with an apostrophe."],
];

function buildConcord() {
  const out = [];
  out.push(...concordSet(UNC, "is", ["are", "were", "have been"],
    (n) => `"${n}" is an uncountable noun, so it takes a singular verb.`));
  out.push(...concordSet(PLURAL_ONLY, "are", ["is", "was", "has been"],
    (n) => `"${n}" is a plural-only noun (it has no singular form in ordinary use), so it takes a plural verb.`));
  out.push(...concordSet(S_SINGULAR, "is", ["are", "were", "have been"],
    (n) => `"${n}" ends in -s but is singular in meaning, so it takes a singular verb.`));
  out.push(...COLLECTIVE.map((r, i) =>
    mkQ({ topic: T_CON, text: r[1], correct: r[2], distractors: r[3],
      explanation: `A collective noun takes a singular verb when the members act as one body, as the phrase "its" shows.`,
      difficulty: diffFor(i) })));
  out.push(...concordRows(INDEFINITE));
  out.push(...concordRows(PROXIMITY));
  out.push(...concordRows(AS_WELL_AS));
  out.push(...concordRows(ONE_OF));
  out.push(...concordRows(AMOUNTS));
  out.push(...concordRows(PRONOUN_CONCORD));
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 2. Tenses and Verb Forms
// ═════════════════════════════════════════════════════════════════════
const IRREG = [
  ["go", "went", "gone", "the trader", "to Onitsha"],
  ["eat", "ate", "eaten", "the boy", "his lunch"],
  ["take", "took", "taken", "Bola", "her certificate to the bank"],
  ["see", "saw", "seen", "the principal", "the new laboratory"],
  ["write", "wrote", "written", "the secretary", "three letters"],
  ["drive", "drove", "driven", "my uncle", "us to the airport"],
  ["break", "broke", "broken", "the footballer", "his ankle during the match"],
  ["choose", "chose", "chosen", "the panel", "the best essay for the prize"],
  ["speak", "spoke", "spoken", "the guest speaker", "for nearly an hour"],
  ["steal", "stole", "stolen", "the thief", "a purse at the motor park"],
  ["wear", "wore", "worn", "the bride", "a lace gown"],
  ["tear", "tore", "torn", "the wind", "the banner from the pole"],
  ["throw", "threw", "thrown", "the goalkeeper", "the ball to the defender"],
  ["grow", "grew", "grown", "the farmer", "maize on that ridge"],
  ["know", "knew", "known", "the candidate", "the correct answer"],
  ["fly", "flew", "flown", "the pilot", "over the lagoon"],
  ["ring", "rang", "rung", "the bell", "twice for assembly"],
  ["sing", "sang", "sung", "the soloist", "the school anthem"],
  ["drink", "drank", "drunk", "the athlete", "two bottles of water"],
  ["swim", "swam", "swum", "the boy", "across the stream"],
  ["begin", "began", "begun", "the ceremony", "late because of the rain"],
  ["give", "gave", "given", "the chief", "the prizes at the ceremony"],
  ["fall", "fell", "fallen", "the bucket", "into the well"],
  ["become", "became", "become", "Ade", "the captain of the team"],
  ["forget", "forgot", "forgotten", "the guard", "to lock the gate"],
  ["rise", "rose", "risen", "the moon", "above the hills"],
  ["ride", "rode", "ridden", "Musa", "his father's bicycle"],
  ["bite", "bit", "bitten", "the dog", "the postman"],
  ["hide", "hid", "hidden", "the tailor", "the pattern under the cloth"],
  ["forgive", "forgave", "forgiven", "the master", "the apprentice's mistake"],
  ["freeze", "froze", "frozen", "the harmattan", "the water in the bucket"],
  ["shake", "shook", "shaken", "the earthquake", "the whole village"],
  ["wake", "woke", "woken", "the mother", "the children before dawn"],
];
const REGULARISH = [
  ["keep", "kept", "the librarian", "the magazines on the top shelf"],
  ["lose", "lost", "the traveller", "his wallet on the way"],
  ["make", "made", "the carpenter", "a stool from the old plank"],
  ["meet", "met", "the delegates", "at the secretariat last Tuesday"],
  ["pay", "paid", "the father", "the fees in full"],
  ["sell", "sold", "the trader", "her goods before noon"],
  ["send", "sent", "the prefect", "the parcels to the office"],
  ["sit", "sat", "the umpire", "under the shade all afternoon"],
  ["sleep", "slept", "the baby", "through the thunderstorm"],
  ["stand", "stood", "the soldiers", "at attention during the parade"],
  ["catch", "caught", "the shepherd", "the stray goat at last"],
  ["buy", "bought", "mother", "vegetables from the hawker"],
  ["bring", "brought", "the messenger", "the files this morning"],
  ["think", "thought", "the judge", "carefully before ruling"],
  ["teach", "taught", "the corps member", "us typing last session"],
  ["build", "built", "the mason", "the fence within two weeks"],
  ["lead", "led", "the captain", "the team onto the field"],
  ["spend", "spent", "the traveller", "three nights in Kano"],
  ["lend", "lent", "the neighbour", "us his grinding machine"],
  ["mean", "meant", "the principal", "no harm in her remark"],
  ["hear", "heard", "the villagers", "the news before dawn"],
  ["hold", "held", "the association", "its meeting last Saturday"],
  ["win", "won", "the relay team", "the gold medal"],
];
const TENSE_EXTRA = [
  ["She ___ reading her notes since four o'clock this afternoon.", "has been", ["is being", "was been", "had being"], "The present perfect continuous (\"has been + -ing\") shows an action that began in the past and is still continuing."],
  ["Bola ___ in this school since 2019.", "has been", ["is", "was", "has gone"], "\"Since + a point in time\" goes with the present perfect tense."],
  ["The prefects ___ their badges on Monday.", "wore", ["worn", "wearing", "have worn"], "A finished past time (\"on Monday\") requires the simple past \"wore\"."],
  ["By the time the police arrived, the thieves had fled.", "had fled", ["have fled", "fled", "were fleeing"], "The past perfect shows the earlier of two past actions."],
  ["He said that he ___ come the next day.", "would", ["will", "shall", "can"], "In reported speech, \"will\" becomes \"would\" (backshift of tense)."],
  ["The road to the stadium ___ two years ago.", "was tarred", ["is tarred", "has tarred", "tarred"], "The passive past (\"was tarred\") is used because the road receives the action."],
  ["By next December, the engineers ___ the bridge.", "will have completed", ["will complete", "would complete", "have completed"], "The future perfect shows an action that will be finished before a future point."],
  ["My parents ___ to see the dentist last Saturday.", "went", ["gone", "go", "have gone"], "\"Went\" is the past form of \"go\"; \"gone\" needs \"has/have\"."],
  ["When we were young, we ___ swim in this river.", "used to", ["use to", "are used to", "will use to"], "\"Used to\" (with -d) expresses a past habit that no longer exists."],
  ["The boy had better ___ the truth now.", "confess", ["to confess", "confessing", "confessed"], "\"Had better\" is followed by the base form of the verb without \"to\"."],
  ["The teacher made the boy ___ the whole poem.", "recite", ["recited", "to recite", "reciting"], "After \"make + object\", the bare infinitive (without \"to\") is used."],
];

function buildTenses() {
  const out = [];
  const adv = ["Yesterday", "Last night", "Last week", "Last Friday", "That morning", "During the holidays", "On Sunday", "Two days ago"];
  IRREG.forEach((r, i) => {
    const [base, past, part, subj, obj] = r;
    const a = adv[i % adv.length];
    out.push(mkQ({ topic: T_TEN, text: `${a}, ${subj} ___ ${obj}.`, correct: past,
      distractors: uniqForms(past, [part, base, `${base}ing`, `${base}ed`, `${past}ing`]),
      explanation: `The simple past form of "${base}" is "${past}".`, difficulty: diffFor(i) }));
    out.push(mkQ({ topic: T_TEN, text: `${subj} has ___ ${obj}.`, correct: part,
      distractors: uniqForms(part, [past, base, `${base}ing`, `${base}ed`, `${part}ing`]),
      explanation: `The past participle of "${base}" is "${part}".`, difficulty: diffFor(i) }));
  });
  const adv2 = ["Yesterday", "Last week", "On Friday", "That evening", "Last month", "On Monday"];
  REGULARISH.forEach((r, i) => {
    const [base, past, subj, obj] = r;
    out.push(mkQ({ topic: T_TEN, text: `${adv2[i % adv2.length]}, ${subj} ___ ${obj}.`, correct: past,
      distractors: [`${base}ed`, base, `${base}s`],
      explanation: `The past form of "${base}" is "${past}"; forms like "${base}ed" are incorrect.`,
      difficulty: diffFor(i) }));
  });
  out.push(...rowsToQs(T_TEN, TENSE_EXTRA));
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 3. Prepositions and Phrasal Verbs
// ═════════════════════════════════════════════════════════════════════
const PREP_ROWS = [
  ["The candidate is very good ___ Mathematics.", "at", ["in", "on", "for"], "The adjective \"good\" collocates with \"at\"."],
  ["Chidi is afraid ___ dogs.", "of", ["from", "with", "about"], "\"Afraid\" collocates with \"of\"."],
  ["The trader was angry ___ his apprentice.", "with", ["on", "for", "to"], "\"Angry with\" is used for a person."],
  ["Bola has been married ___ a doctor for five years.", "to", ["with", "for", "of"], "\"Married\" collocates with \"to\", not \"with\"."],
  ["The new laptop is similar ___ mine.", "to", ["with", "as", "of"], "\"Similar\" collocates with \"to\"."],
  ["The fabric is different ___ the sample.", "from", ["than", "with", "of"], "\"Different\" collocates with \"from\" in standard British usage."],
  ["The boy is capable ___ winning the race.", "of", ["for", "to", "in"], "\"Capable\" collocates with \"of\"."],
  ["The children are fond ___ their grandmother.", "of", ["with", "for", "to"], "\"Fond\" collocates with \"of\"."],
  ["The judge was jealous ___ his rival's success.", "of", ["for", "with", "to"], "\"Jealous\" collocates with \"of\"."],
  ["We are aware ___ the consequences of our actions.", "of", ["about", "with", "for"], "\"Aware\" collocates with \"of\"."],
  ["I am grateful ___ you for your help.", "to", ["for", "with", "of"], "One is grateful \"to\" a person and grateful \"for\" a thing."],
  ["The committee deprived him ___ his title.", "of", ["from", "with", "for"], "\"Deprive\" collocates with \"of\"."],
  ["The principal congratulated us ___ our success.", "on", ["for", "about", "with"], "One congratulates someone \"on\" an achievement."],
  ["The worker insisted ___ full payment.", "on", ["for", "to", "about"], "\"Insist\" collocates with \"on\"."],
  ["The boy depends ___ his uncle for school fees.", "on", ["at", "from", "to"], "\"Depend\" collocates with \"on\"."],
  ["The customer complained ___ the poor service.", "about", ["on", "for", "with"], "\"Complain\" collocates with \"about\" (or \"of\")."],
  ["Bola apologised ___ her lateness.", "for", ["of", "with", "to"], "One apologises \"for\" a fault."],
  ["Water consists ___ hydrogen and oxygen.", "of", ["in", "from", "with"], "\"Consist\" collocates with \"of\"."],
  ["The plane arrived ___ the airport at noon.", "at", ["in", "on", "to"], "One arrives \"at\" a specific place such as an airport."],
  ["The delegation arrived ___ Lagos on Monday.", "in", ["at", "on", "to"], "One arrives \"in\" a city or country."],
  ["The students listened ___ the lecture patiently.", "to", ["at", "for", "on"], "\"Listen\" collocates with \"to\"."],
  ["Please wait ___ me outside the hall.", "for", ["on", "with", "to"], "\"Wait\" collocates with \"for\"."],
  ["The boy agreed ___ me at once.", "with", ["to", "on", "for"], "One agrees \"with\" a person."],
  ["The two brothers quarrelled ___ their father's land.", "over", ["on", "for", "with"], "\"Quarrel over\" means to dispute about something."],
  ["The firm deals ___ building materials.", "in", ["with", "at", "on"], "\"Deal in\" means to trade in goods."],
  ["The lawyer will deal ___ the case tomorrow.", "with", ["in", "at", "for"], "\"Deal with\" means to handle or attend to a matter."],
  ["The old man suffers ___ arthritis.", "from", ["of", "with", "in"], "\"Suffer\" collocates with \"from\"."],
  ["The patient has recovered ___ malaria.", "from", ["of", "about", "against"], "\"Recover\" collocates with \"from\"."],
  ["The memo is reminiscent ___ last year's circular.", "of", ["about", "from", "to"], "\"Reminiscent\" collocates with \"of\"."],
  ["Chidi is conversant ___ the new syllabus.", "with", ["of", "about", "to"], "\"Conversant\" collocates with \"with\"."],
  ["The chairman is averse ___ flattery.", "to", ["from", "of", "with"], "\"Averse\" collocates with \"to\"."],
  ["The riverine area is prone ___ flooding.", "to", ["for", "of", "with"], "\"Prone\" collocates with \"to\"."],
  ["Children are susceptible ___ measles.", "to", ["for", "of", "against"], "\"Susceptible\" collocates with \"to\"."],
  ["The clerk is envious ___ his colleague's promotion.", "of", ["for", "about", "to"], "\"Envious\" collocates with \"of\"."],
  ["The mechanic is responsible ___ the repairs.", "for", ["of", "on", "with"], "\"Responsible\" collocates with \"for\"."],
  ["I am acquainted ___ the customs officer.", "with", ["to", "of", "for"], "\"Acquainted\" collocates with \"with\"."],
  ["The athlete is indifferent ___ praise or blame.", "to", ["of", "for", "about"], "\"Indifferent\" collocates with \"to\"."],
  ["The report is consistent ___ the findings.", "with", ["to", "of", "for"], "\"Consistent\" collocates with \"with\"."],
  ["The boys are ashamed ___ their conduct.", "of", ["for", "with", "about"], "\"Ashamed\" collocates with \"of\"."],
  ["The woman is partial ___ her first son.", "to", ["for", "with", "of"], "\"Partial to\" means favouring or fond of."],
  ["The quiet library is conducive ___ reading.", "to", ["for", "of", "with"], "\"Conducive\" collocates with \"to\"."],
  ["The essay is devoid ___ originality.", "of", ["from", "with", "in"], "\"Devoid\" collocates with \"of\"."],
  ["The new guard is wary ___ strangers.", "of", ["about", "with", "for"], "\"Wary\" collocates with \"of\"."],
];
const PHRASAL_FILL = [
  ["The rally was called ___ because of the rain.", "off", ["out", "down", "of"], "\"Call off\" means to cancel."],
  ["The meeting has been put ___ till Friday.", "off", ["down", "away", "out"], "\"Put off\" means to postpone."],
  ["The bank turned ___ her loan application.", "down", ["off", "out", "in"], "\"Turn down\" means to reject."],
  ["We expected fifty guests, but only ten turned ___.", "up", ["on", "over", "in"], "\"Turn up\" means to arrive or appear."],
  ["The police promised to look ___ the matter.", "into", ["at", "on", "up"], "\"Look into\" means to investigate."],
  ["A nurse looks ___ the aged in that home.", "after", ["on", "for", "up"], "\"Look after\" means to take care of."],
  ["I am looking ___ my missing dictionary.", "for", ["at", "after", "on"], "\"Look for\" means to search for."],
  ["Look ___ the word in your dictionary.", "up", ["for", "at", "out"], "\"Look up\" means to find information in a reference book."],
  ["They brought ___ the child sternly.", "up", ["down", "out", "on"], "\"Bring up\" means to rear or train a child."],
  ["I came ___ an old friend at the market.", "across", ["over", "with", "on"], "\"Come across\" means to meet by chance."],
  ["After hours of argument, the boy gave ___ to his sister's demands.", "in", ["up", "off", "out"], "\"Give in to\" means to yield or surrender."],
  ["Do not give ___; the examinations are near.", "up", ["in", "off", "away"], "\"Give up\" means to stop trying."],
  ["Our car broke ___ on the expressway.", "down", ["out", "in", "off"], "\"Break down\" means (of a machine) to stop working."],
  ["Cholera broke ___ in the camp last month.", "out", ["down", "in", "off"], "\"Break out\" means to start suddenly (of war, disease, fire)."],
  ["The laboratory is equipped to carry ___ such tests.", "out", ["on", "off", "away"], "\"Carry out\" means to perform or conduct."],
  ["Carry ___ with your work; do not mind them.", "on", ["out", "up", "off"], "\"Carry on\" means to continue."],
  ["I cannot put up ___ this noise any longer.", "with", ["to", "for", "against"], "\"Put up with\" means to tolerate."],
  ["We have run out ___ cooking gas.", "of", ["off", "from", "in"], "\"Run out of\" means to have no more of something."],
  ["Ngozi takes ___ her mother in looks.", "after", ["on", "for", "up"], "\"Take after\" means to resemble a relative."],
  ["The plane took ___ smoothly at dawn.", "off", ["up", "over", "in"], "\"Take off\" means (of an aircraft) to leave the ground."],
  ["He gets on well ___ his in-laws.", "with", ["to", "of", "for"], "\"Get on with\" means to have a good relationship with."],
  ["It took Bola months to get ___ the malaria.", "over", ["off", "away", "down"], "\"Get over\" means to recover from."],
  ["The government will do away ___ fuel subsidies.", "with", ["of", "from", "on"], "\"Do away with\" means to abolish."],
  ["The doctor advised him to cut down ___ sugar.", "on", ["in", "of", "from"], "\"Cut down on\" means to reduce the amount of."],
  ["Armed robbers held ___ the bank for hours.", "up", ["off", "down", "in"], "\"Hold up\" means to rob using the threat of force."],
  ["The coach never lets his team ___.", "down", ["off", "out", "up"], "\"Let down\" means to disappoint."],
  ["The teacher pointed ___ my spelling errors.", "out", ["at", "to", "on"], "\"Point out\" means to draw attention to."],
  ["The drama club was set ___ in 1998.", "up", ["off", "out", "on"], "\"Set up\" means to establish."],
  ["Over two hundred delegates showed ___ at the congress.", "up", ["off", "in", "out"], "\"Show up\" means to arrive or appear."],
  ["The soldiers stood ___ their wounded commander.", "by", ["up", "for", "off"], "\"Stand by\" means to support or remain loyal to."],
  ["The parcel turned ___ to be a fake.", "out", ["up", "in", "on"], "\"Turn out\" means to prove to be in the end."],
  ["Please bear ___ me while I check the records.", "with", ["up", "on", "for"], "\"Bear with\" means to be patient with."],
  ["The firm laid ___ twenty workers last month.", "off", ["down", "out", "on"], "\"Lay off\" means to dismiss workers temporarily or permanently."],
  ["Uncle Chike passed ___ last night.", "away", ["out", "on", "off"], "\"Pass away\" means to die."],
  ["She put ___ her best attire for the occasion.", "on", ["up", "off", "in"], "\"Put on\" means to dress oneself in."],
  ["I ran ___ Chidi at the motor park yesterday.", "into", ["over", "on", "at"], "\"Run into\" means to meet by chance."],
  ["The auditor saw ___ the fraudster's tricks.", "through", ["off", "to", "up"], "\"See through\" means to detect the truth about."],
  ["The fireworks were set ___ at midnight.", "off", ["out", "up", "in"], "\"Set off\" means to cause to explode or begin."],
  ["The committee sorted ___ the applications quickly.", "out", ["up", "in", "off"], "\"Sort out\" means to resolve or arrange."],
  ["What does WAEC stand ___?", "for", ["up", "on", "by"], "\"Stand for\" means to represent."],
  ["The eldest son took ___ the family business.", "over", ["up", "off", "on"], "\"Take over\" means to assume control of."],
  ["Those broken chairs should be thrown ___.", "away", ["off", "down", "in"], "\"Throw away\" means to discard."],
  ["She tried ___ three gowns before choosing one.", "on", ["out", "up", "in"], "\"Try on\" means to put on to test the fit."],
  ["The old engine was worn ___ by constant use.", "out", ["off", "in", "on"], "\"Wear out\" means to become unusable through use."],
  ["The army wiped ___ the insurgents in that zone.", "out", ["off", "away", "down"], "\"Wipe out\" means to destroy completely."],
];
const PHRASAL_MEANING = [
  ["The strike was called off. This means that it was", "cancelled", ["postponed", "extended", "reduced"], "\"Call off\" means to cancel an event."],
  ["The examinations were put off. This means that they were", "postponed", ["cancelled", "shortened", "abolished"], "\"Put off\" means to postpone to a later time."],
  ["My application was turned down. This means that it was", "rejected", ["approved", "delayed", "reviewed"], "\"Turn down\" means to reject."],
  ["Bola turned up at the party unexpectedly. This means that she", "appeared", ["disappeared", "refused", "complained"], "\"Turn up\" means to appear or arrive."],
  ["The senate will look into the complaint. This means that they will", "investigate it", ["ignore it", "publish it", "amend it"], "\"Look into\" means to investigate."],
  ["The matron looks after the orphans. This means that she", "takes care of them", ["punishes them", "avoids them", "teaches them"], "\"Look after\" means to take care of."],
  ["Uche has given up smoking. This means that he has", "stopped it", ["reduced it", "enjoyed it", "resumed it"], "\"Give up\" means to stop doing something."],
  ["The besieged troops finally gave in. This means that they", "surrendered", ["retreated in good order", "attacked again", "regrouped"], "\"Give in\" means to yield or surrender."],
  ["The lorry broke down on the bridge. This means that it", "stopped working", ["fell apart", "lost its load", "skidded"], "\"Break down\" means (of a machine) to stop working."],
  ["A fire broke out in the market. This means that it", "started suddenly", ["was quenched quickly", "was prevented", "spread slowly for months"], "\"Break out\" means to begin suddenly."],
  ["The surgeons carried out the operation. This means that they", "performed it", ["postponed it", "abandoned it", "repeated it"], "\"Carry out\" means to perform."],
  ["The warden cannot put up with the noise. This means that he cannot", "tolerate it", ["produce it", "record it", "enjoy it"], "\"Put up with\" means to tolerate."],
  ["The bus has run out of fuel. This means that there is", "no more fuel", ["extra fuel", "cheap fuel", "spare fuel"], "\"Run out of\" means to exhaust the supply of."],
  ["Ngozi takes after her aunt. This means that she", "resembles her", ["dislikes her", "replaces her", "follows her about"], "\"Take after\" means to resemble."],
  ["The aircraft took off at noon. This means that it", "left the ground", ["was cleaned", "was repaired", "landed safely"], "\"Take off\" means (of an aircraft) to leave the ground."],
  ["The board did away with the quota system. This means that it", "abolished it", ["revised it", "enforced it", "explained it"], "\"Do away with\" means to abolish."],
  ["The robbers held up the van. This means that they", "stopped it by force", ["repaired it", "followed it", "insured it"], "\"Hold up\" means to rob by threatening with force."],
  ["The judge let the accused down. This means that he", "disappointed him", ["freed him", "praised him", "protected him"], "\"Let down\" means to disappoint."],
  ["Grandpa passed away peacefully. This means that he", "died", ["travelled", "recovered", "retired"], "\"Pass away\" is a polite expression for dying."],
  ["The manager sorted out the dispute. This means that he", "resolved it", ["reported it", "started it", "recorded it"], "\"Sort out\" means to resolve or settle."],
  ["The clerk saw through the forged documents. This means that she", "detected the fraud", ["approved them", "filed them", "copied them"], "\"See through\" means to detect the true nature of."],
  ["Please bear with the new clerk. This means that you should", "be patient with her", ["scold her", "avoid her", "promote her"], "\"Bear with\" means to be patient with."],
  ["The chairman set up a committee. This means that he", "established it", ["dismissed it", "praised it", "adjourned it"], "\"Set up\" means to establish."],
  ["The club cut down on expenses. This means that it", "reduced them", ["increased them", "shared them", "audited them"], "\"Cut down on\" means to reduce."],
];

function buildPrepositions() {
  return [...rowsToQs(T_PRE, PREP_ROWS), ...rowsToQs(T_PRE, PHRASAL_FILL), ...rowsToQs(T_PRE, PHRASAL_MEANING)];
}

// ═════════════════════════════════════════════════════════════════════
// 4. Sentence Completion and Structure
// ═════════════════════════════════════════════════════════════════════
const TAG_ROWS = [
  ["The boys are playing football, ___?", "aren't they", ["are they", "isn't it", "don't they"], "A positive statement takes a negative tag: \"aren't they\"."],
  ["She has finished her chores, ___?", "hasn't she", ["has she", "didn't she", "isn't she"], "\"She has\" (positive) takes the tag \"hasn't she\"."],
  ["You were at the meeting, ___?", "weren't you", ["were you", "isn't it", "haven't you"], "\"You were\" (positive, past) takes \"weren't you\"."],
  ["They haven't paid the dues, ___?", "have they", ["haven't they", "did they", "are they"], "A negative statement takes a positive tag: \"have they\"."],
  ["Bola can drive, ___?", "can't she", ["can she", "couldn't she", "doesn't she"], "\"Bola can\" (positive) takes \"can't she\"."],
  ["The train leaves at six, ___?", "doesn't it", ["does it", "isn't it", "won't it"], "\"The train leaves\" (simple present) takes \"doesn't it\"."],
  ["I am next on the list, ___?", "aren't I", ["am I", "amn't I", "isn't it"], "The tag for \"I am\" is \"aren't I\"; \"amn't I\" is nonstandard."],
  ["Let's take a break, ___?", "shall we", ["will we", "won't we", "do we"], "After \"Let's ...\", the tag is \"shall we\"."],
  ["Do not be late, ___?", "will you", ["won't you", "do you", "are you"], "A negative imperative takes the tag \"will you\"."],
  ["Nothing was said about the money, ___?", "was it", ["wasn't it", "did it", "is it"], "\"Nothing\" makes the statement negative, so a positive tag is used."],
  ["Nobody came for the parcel, ___?", "did they", ["didn't they", "was he", "do they"], "\"Nobody\" is negative; the positive tag \"did they\" follows (with \"they\")."],
  ["He would rather sleep now, ___?", "wouldn't he", ["hadn't he", "would he", "won't he"], "\"He would rather\" (positive) takes \"wouldn't he\"."],
  ["She had better apologise, ___?", "hadn't she", ["wouldn't she", "didn't she", "mustn't she"], "\"Had better\" takes the tag \"hadn't she\"."],
  ["You have never been to Kano, ___?", "have you", ["haven't you", "weren't you", "did you"], "\"Never\" makes the statement negative, so the tag is positive."],
  ["There is enough food for everybody, ___?", "isn't there", ["isn't it", "is there", "wasn't it"], "With \"there is\", the tag repeats \"there\": \"isn't there\"."],
  ["The pupils did well, ___?", "didn't they", ["did they", "don't they", "wasn't it"], "\"Did well\" (positive past) takes \"didn't they\"."],
];
const COND_ROWS = [
  ["If I ___ earlier, I would have met her at the park.", "had come", ["came", "come", "would come"], "The third conditional is \"if + past perfect, would have + participle\"."],
  ["If it ___ tomorrow, the match will be postponed.", "rains", ["will rain", "rained", "would rain"], "The first conditional takes \"if + simple present, will + base form\"."],
  ["If Bola had studied harder, she ___ the scholarship.", "would have won", ["will win", "would win", "had won"], "A past unreal condition takes \"would have + participle\" in the main clause."],
  ["If I were you, I ___ the offer.", "would accept", ["will accept", "accept", "would have accepted"], "The subjunctive \"if I were\" goes with \"would + base form\"."],
  ["Unless you hurry, you ___ the bus.", "will miss", ["would miss", "missed", "will have missed"], "\"Unless\" introduces a present real condition: \"you will miss\"."],
  ["If the crops had failed, the farmers would have gone hungry.", "would have gone", ["will go", "would go", "go"], "Past unreal condition: \"would have gone hungry\"."],
  ["Had I known you were coming, I ___ a seat for you.", "would have kept", ["will keep", "would keep", "kept"], "\"Had I known ...\" is the inverted third conditional, followed by \"would have kept\"."],
  ["If the tailor finishes today, the gown ___ ready by Friday.", "will be", ["would be", "is being", "was"], "First conditional: \"if + present simple, will + base\"."],
  ["She would pass if she ___ more diligent.", "were", ["is", "was", "will be"], "Unreal present condition: the subjunctive \"were\" is preferred in formal usage."],
  ["If you ___ me, I would have helped you.", "had told", ["told", "tell", "would tell"], "The past perfect in the if-clause shows the help was not given."],
  ["We would travel by air if the tickets ___ cheaper.", "were", ["are", "will be", "would be"], "Unreal present condition with \"were\"."],
  ["If they had left at dawn, they ___ in Abuja before noon yesterday.", "would have been", ["would be", "will be", "had been"], "Past unreal condition with a past result: \"would have been\"."],
  ["You will succeed only if you ___ harder.", "work", ["worked", "will work", "would work"], "After \"only if\" in a future condition, the present simple is used."],
  ["The patient would have recovered if he ___ the drugs.", "had taken", ["took", "takes", "has taken"], "Third conditional: \"if + had + participle\"."],
];
const STRUCTURE_ROWS = [
  ["The harder you train, ___ you become.", "the stronger", ["stronger", "strongest", "the strongest"], "The comparative correlative pattern is \"the + comparative ..., the + comparative ...\"."],
  ["The sooner you apologise, ___ for you.", "the better it will be", ["better it will be", "the best it will be", "it will be better"], "Correlative comparatives require \"the + comparative\" in both clauses."],
  ["No sooner had the bell rung ___ the pupils rushed out.", "than", ["when", "then", "that"], "\"No sooner ... than\" is the fixed correlative pair."],
  ["Hardly had we sat down ___ the lights went off.", "when", ["than", "that", "then"], "\"Hardly ... when\" is the fixed correlative pair."],
  ["Not only did she sing well, ___ she also danced.", "but", ["and", "or", "so"], "\"Not only ... but also\" is the fixed pair; \"but\" is required here."],
  ["He is not only brilliant ___ hardworking.", "but also", ["but", "as well", "and also"], "The full correlative is \"not only ... but also\"."],
  ["Scarcely had the rain stopped ___ we resumed play.", "when", ["than", "that", "then"], "\"Scarcely ... when\" is the fixed pair."],
  ["Such was his haste ___ he forgot his wallet.", "that", ["when", "then", "what"], "\"Such ... that\" expresses result."],
  ["So difficult was the paper ___ many candidates failed it.", "that", ["as", "when", "but"], "\"So + adjective ... that\" expresses result."],
  ["It was such a good film ___ I watched it twice.", "that", ["as", "so", "when"], "\"Such + noun phrase ... that\" expresses result."],
  ["The more he earned, the ___ he spent.", "more", ["most", "much", "many"], "The correlative pattern repeats the comparative: \"the more ..., the more ...\"."],
];
const ARTICLE_ROWS = [
  ["Ola is ___ honest official.", "an", ["a", "the", "any"], "\"Honest\" begins with a vowel sound, so \"an\" is used."],
  ["We waited for ___ hour at the clinic.", "an", ["a", "the", "some"], "\"Hour\" begins with a vowel sound (the \"h\" is silent)."],
  ["The visitor is ___ European.", "a", ["an", "the", "one"], "\"European\" begins with a consonant sound /j/, so \"a\" is used."],
  ["The assembly began with ___ unity song.", "a", ["an", "one", "any"], "\"Unity\" begins with the consonant sound /j/."],
  ["That was ___ unique idea.", "a", ["an", "one", "any"], "\"Unique\" begins with the consonant sound /j/."],
  ["The pilgrims camped near ___ oasis.", "an", ["a", "one", "any"], "\"Oasis\" begins with a vowel sound."],
  ["My father is ___ X-ray technician.", "an", ["a", "the", "one"], "\"X-ray\" begins with the vowel sound /e/ (\"ex\")."],
  ["The committee chose ___ unbiased arbiter.", "an", ["a", "the", "one"], "\"Unbiased\" begins with a vowel sound /ʌ/."],
];
const PRONOUN_ROWS = [
  ["Between you and ___, the plan is risky.", "me", ["I", "myself", "mine"], "After a preposition, the object pronoun \"me\" is used."],
  ["The prize was shared between Tunde and ___.", "me", ["I", "myself", "mine"], "After the preposition \"between\", use the object form \"me\"."],
  ["It was ___ who broke the plate.", "he", ["him", "his", "they"], "After \"it was\", formal grammar uses the subject complement \"he\"."],
  ["The teacher praised Ade and ___ for the project.", "me", ["I", "myself", "mine"], "The pronoun is the object of \"praised\", so \"me\" is correct."],
  ["Each of the women carried ___ own basket.", "her", ["their", "hers", "its"], "\"Each\" is singular, so the singular possessive \"her\" is used."],
  ["The player prides ___ on his dribbling.", "himself", ["itself", "hisself", "oneself"], "\"Pride oneself on\" is the fixed reflexive expression; \"hisself\" is nonstandard."],
  ["The books on the shelf are ___.", "theirs", ["their's", "their", "them"], "\"Theirs\" is the possessive pronoun; it takes no apostrophe."],
  ["A friend of ___ called this morning.", "mine", ["my", "me", "I"], "\"A friend of mine\" uses the double possessive with \"mine\"."],
];
const CONNECTOR_ROWS = [
  ["___ his wealth, the chief is not arrogant.", "Despite", ["Although", "In spite", "Owing to"], "\"Despite\" is followed directly by a noun; \"in spite\" needs \"of\"."],
  ["The crops failed ___ the drought.", "because of", ["although", "despite", "in spite of"], "The failure resulted from the drought, so the causal \"because of\" is correct."],
  ["___ being ill, Bola attended school.", "Despite", ["Although", "Because of", "Even though"], "\"Despite\" is followed by a noun or gerund; \"although\" needs a full clause."],
  ["The old man walked slowly ___ his age.", "because of", ["in spite of", "although", "despite"], "His age caused the slowness, so the causal expression is required."],
  ["He was punished ___ he came late.", "because", ["although", "unless", "so that"], "\"Because\" introduces the reason clause."],
  ["___ you apologise, you will not be forgiven.", "Unless", ["If", "Whether", "Even"], "\"Unless\" means \"if ... not\"."],
  ["The plans were approved ___ their weaknesses.", "in spite of", ["because of", "owing to", "thanks to"], "The approval happened contrary to the weaknesses, so \"in spite of\" is correct."],
  ["The boy ran fast, ___ he missed the bus.", "but", ["so", "because", "and"], "The two clauses contrast: he ran fast yet missed the bus."],
  ["We stayed indoors ___ the heavy downpour.", "because of", ["although", "despite", "since"], "\"Because of\" is followed by a noun phrase; \"although\" and \"since\" need full clauses."],
  ["___ the alarm, the thief escaped with the safe.", "Despite", ["Although", "Because of", "Since"], "The escape happened contrary to the alarm; \"despite\" fits."],
  ["The lecture was ___ interesting that nobody slept.", "so", ["such", "very", "too"], "\"So + adjective + that\" expresses result."],
  ["It was ___ interesting lecture that nobody slept.", "such an", ["so an", "very an", "so a"], "\"Such + a/an + adjective + noun + that\" expresses result."],
  ["The box is ___ heavy for the boy to lift.", "too", ["so", "very", "such"], "\"Too + adjective + for + noun + to-infinitive\" expresses excess."],
  ["The soup was ___ hot for the baby to eat.", "too", ["very", "so", "much"], "\"Too ... to\" shows that the action cannot happen."],
];
function buildCompletion() {
  return [
    ...rowsToQs(T_COM, TAG_ROWS), ...rowsToQs(T_COM, COND_ROWS),
    ...rowsToQs(T_COM, STRUCTURE_ROWS), ...rowsToQs(T_COM, ARTICLE_ROWS),
    ...rowsToQs(T_COM, PRONOUN_ROWS), ...rowsToQs(T_COM, CONNECTOR_ROWS),
  ];
}

// ═════════════════════════════════════════════════════════════════════
// 5. Antonyms and Synonyms — generated from a vocabulary table.
// Each row: [word, sentence-with-WORD-caps, syn1, syn2, syn3, ant1, ant2, ant3]
// ═════════════════════════════════════════════════════════════════════
const VOCAB = [
  ["abate", "The storm began to ABATE towards evening.", "subside", "diminish", "ease", "intensify", "increase", "worsen"],
  ["candid", "The supervisor was CANDID in her assessment of the essay.", "frank", "forthright", "blunt", "evasive", "secretive", "guarded"],
  ["prudent", "It was PRUDENT of him to insure the goods before shipment.", "cautious", "judicious", "sensible", "reckless", "rash", "careless"],
  ["obstinate", "The old man remained OBSTINATE despite our pleas.", "stubborn", "headstrong", "inflexible", "compliant", "yielding", "flexible"],
  ["meticulous", "The auditor is METICULOUS in checking every figure.", "scrupulous", "thorough", "careful", "careless", "negligent", "slapdash"],
  ["exacerbate", "The delay will only EXACERBATE the crisis.", "aggravate", "worsen", "intensify", "alleviate", "relieve", "soothe"],
  ["adamant", "The king was ADAMANT about the ban on hunting.", "unyielding", "resolute", "firm", "wavering", "pliant", "irresolute"],
  ["affable", "The new principal is AFFABLE with every student.", "friendly", "amiable", "courteous", "hostile", "surly", "unkind"],
  ["aloof", "The scholar remained ALOOF from the gossip.", "distant", "detached", "reserved", "sociable", "approachable", "warm"],
  ["ambiguous", "The directive was AMBIGUOUS, so nobody obeyed it.", "unclear", "vague", "equivocal", "explicit", "clear", "definite"],
  ["arduous", "The climb to the peak was ARDUOUS.", "strenuous", "laborious", "demanding", "effortless", "easy", "simple"],
  ["audacious", "The cadet's AUDACIOUS remark shocked the officers.", "daring", "bold", "intrepid", "timid", "cowardly", "fearful"],
  ["benevolent", "The chief is BENEVOLENT towards the orphans.", "generous", "kind", "charitable", "cruel", "unkind", "miserly"],
  ["boisterous", "The pupils were BOISTEROUS after the examinations.", "rowdy", "unruly", "noisy", "calm", "orderly", "quiet"],
  ["callous", "The landlord's CALLOUS remark hurt the widow deeply.", "heartless", "unfeeling", "cruel", "compassionate", "sympathetic", "kind"],
  ["cease", "The firing CEASED at dawn.", "stop", "end", "halt", "continue", "resume", "persist"],
  ["cogent", "The lawyer advanced a COGENT argument in court.", "convincing", "forceful", "compelling", "weak", "unconvincing", "feeble"],
  ["complacent", "Early success made the team COMPLACENT.", "smug", "self-satisfied", "unconcerned", "vigilant", "humble", "diligent"],
  ["concise", "The chairman's response was CONCISE.", "brief", "succinct", "terse", "lengthy", "verbose", "rambling"],
  ["cordial", "The talks were held in a CORDIAL atmosphere.", "warm", "friendly", "gracious", "cold", "hostile", "unfriendly"],
  ["culminate", "The protest march CULMINATED in a violent riot.", "climax", "conclude", "end up", "begin", "originate", "commence"],
  ["cursory", "The inspector gave the files only a CURSORY look.", "hasty", "superficial", "perfunctory", "thorough", "detailed", "careful"],
  ["dearth", "There is a DEARTH of skilled welders in the city.", "scarcity", "shortage", "insufficiency", "abundance", "surplus", "plenty"],
  ["diligent", "The apprentice is DILIGENT and trustworthy.", "hardworking", "industrious", "painstaking", "lazy", "idle", "negligent"],
  ["dubious", "The deal sounds DUBIOUS to the auditors.", "doubtful", "suspicious", "questionable", "certain", "reliable", "trustworthy"],
  ["elated", "The champions were ELATED after the final whistle.", "overjoyed", "exhilarated", "thrilled", "dejected", "despondent", "gloomy"],
  ["eloquent", "The valedictorian's speech was ELOQUENT.", "articulate", "expressive", "fluent", "inarticulate", "halting", "mumbling"],
  ["eminent", "An EMINENT surgeon performed the operation.", "distinguished", "renowned", "notable", "unknown", "obscure", "insignificant"],
  ["futile", "The rescue attempt proved FUTILE.", "useless", "vain", "ineffectual", "useful", "effective", "fruitful"],
  ["genuine", "The pendant is made of GENUINE gold.", "authentic", "real", "original", "fake", "counterfeit", "spurious"],
  ["gigantic", "The corporation built a GIGANTIC warehouse.", "enormous", "immense", "colossal", "tiny", "minute", "diminutive"],
  ["humble", "The champion remained HUMBLE after the victory.", "modest", "unassuming", "meek", "proud", "arrogant", "haughty"],
  ["idle", "The machines lay IDLE during the power outage.", "inactive", "unoccupied", "dormant", "busy", "active", "working"],
  ["immense", "The crowd at the rally was IMMENSE.", "vast", "enormous", "huge", "small", "tiny", "compact"],
  ["indolent", "The INDOLENT apprentice was dismissed.", "lazy", "slothful", "shiftless", "industrious", "diligent", "hardworking"],
  ["inevitable", "Reform became INEVITABLE after the scandal.", "unavoidable", "certain", "inescapable", "avoidable", "uncertain", "preventable"],
  ["lenient", "The examiner was LENIENT with late entries.", "merciful", "tolerant", "forbearing", "harsh", "strict", "severe"],
  ["lucid", "The lecturer gave a LUCID explanation of the theorem.", "clear", "intelligible", "coherent", "confusing", "muddled", "obscure"],
  ["malicious", "The MALICIOUS rumour spread quickly through the school.", "spiteful", "malignant", "vicious", "kindly", "benevolent", "harmless"],
  ["myriad", "The night sky revealed a MYRIAD of stars.", "countless", "numerous", "innumerable", "few", "sparse", "limited"],
  ["naive", "The NAIVE recruit believed every tale he heard.", "gullible", "unsophisticated", "credulous", "shrewd", "cunning", "worldly"],
  ["negligent", "The guard was NEGLIGENT in his duties.", "careless", "remiss", "heedless", "careful", "attentive", "vigilant"],
  ["obsolete", "Manual typewriters are now OBSOLETE.", "outdated", "antiquated", "outmoded", "modern", "current", "up-to-date"],
  ["opulent", "The wedding was held in an OPULENT hall.", "luxurious", "lavish", "rich", "plain", "modest", "austere"],
  ["pompous", "The manager's POMPOUS speech annoyed the staff.", "haughty", "self-important", "grandiose", "humble", "modest", "unassuming"],
  ["perplex", "The riddle PERPLEXED the whole class.", "puzzle", "confuse", "bewilder", "clarify", "enlighten", "explain"],
  ["pliant", "The young apprentice is PLIANT and quick to learn.", "flexible", "yielding", "adaptable", "rigid", "stiff", "unyielding"],
  ["prolific", "The novelist is remarkably PROLIFIC.", "productive", "fertile", "copious", "barren", "unproductive", "infertile"],
  ["reluctant", "The chief was RELUCTANT to sign the agreement.", "unwilling", "hesitant", "disinclined", "willing", "eager", "keen"],
  ["resilient", "The new crop is RESILIENT to drought.", "hardy", "tough", "sturdy", "fragile", "delicate", "frail"],
  ["rigorous", "The selection process is RIGOROUS.", "strict", "stringent", "thorough", "lax", "lenient", "casual"],
  ["scanty", "The harvest was SCANTY because of the drought.", "meagre", "sparse", "insufficient", "abundant", "plentiful", "ample"],
  ["serene", "The lakeside village was SERENE at dusk.", "tranquil", "peaceful", "calm", "turbulent", "noisy", "agitated"],
  ["shrewd", "The trader is SHREWD in her bargaining.", "astute", "sharp", "canny", "naive", "gullible", "foolish"],
  ["sluggish", "The old engine is SLUGGISH on the hills.", "slow", "lethargic", "languid", "brisk", "speedy", "energetic"],
  ["sparse", "The settlement is SPARSELY populated.", "scattered", "thin", "meagre", "dense", "crowded", "thick"],
  ["tenacious", "The young scholar is TENACIOUS in her research.", "persistent", "determined", "dogged", "wavering", "irresolute", "fickle"],
  ["timid", "The TIMID boy hid behind his mother.", "shy", "fearful", "bashful", "bold", "daring", "confident"],
  ["transparent", "Her motives are completely TRANSPARENT.", "obvious", "evident", "manifest", "obscure", "murky", "concealed"],
  ["trivial", "The quarrel was over something TRIVIAL.", "insignificant", "petty", "trifling", "important", "significant", "crucial"],
  ["ubiquitous", "Mobile handsets are UBIQUITOUS nowadays.", "widespread", "pervasive", "omnipresent", "rare", "uncommon", "scarce"],
  ["vague", "The witness gave a VAGUE account of the accident.", "hazy", "indistinct", "imprecise", "precise", "definite", "explicit"],
  ["venerate", "The pupils VENERATE the founding principal.", "revere", "respect", "esteem", "despise", "scorn", "disrespect"],
  ["vivid", "The traveller gave a VIVID description of the falls.", "graphic", "lifelike", "striking", "dull", "drab", "colourless"],
  ["zealous", "The health workers are ZEALOUS about immunisation.", "enthusiastic", "ardent", "fervent", "indifferent", "apathetic", "lukewarm"],
];

function buildSynonyms() {
  const out = [];
  VOCAB.forEach((v, i) => {
    const [word, sentence, s1, s2, s3, a1, a2, a3] = v;
    out.push(mkQ({ topic: T_SYN, text: `${sentence} (nearest in meaning)`, correct: s1,
      distractors: [a1, a2, a3],
      explanation: `"${s1}" is nearest in meaning to "${word}"; "${a1}" is opposite to it.`,
      difficulty: diffFor(i) }));
    out.push(mkQ({ topic: T_SYN, text: `${sentence} (opposite in meaning)`, correct: a1,
      distractors: [s1, s2, s3],
      explanation: `"${a1}" is opposite in meaning to "${word}"; "${s1}" means the same as it.`,
      difficulty: diffFor(i) }));
  });
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 6. Sentence Interpretation and Idioms
// ═════════════════════════════════════════════════════════════════════
const IDIOM_ROWS = [
  ["The chairman turned a deaf ear to our appeal.", "He refused to listen to the appeal.", ["He listened carefully to the appeal.", "He became deaf during the meeting.", "He answered the appeal warmly."], "\"Turn a deaf ear\" means to refuse deliberately to listen."],
  ["Chief Adele is in hot water with the council.", "He is in serious trouble.", ["He is having a warm bath.", "He is enjoying the weather.", "He is standing near a fireplace."], "\"In hot water\" means in trouble or disgrace."],
  ["The students burnt the midnight oil during the revision week.", "They studied late into the night.", ["They set fire to their books.", "They lit lamps in the morning.", "They played throughout the night."], "\"Burn the midnight oil\" means to work or study late at night."],
  ["Bola beat about the bush instead of answering.", "She avoided the main issue.", ["She cleared the farmland.", "She searched for a hidden animal.", "She answered very quickly."], "\"Beat about the bush\" means to avoid coming to the point."],
  ["The clerk let the cat out of the bag.", "He revealed the secret carelessly.", ["He released the pet cat.", "He kept the secret well.", "He bought a new bag."], "\"Let the cat out of the bag\" means to disclose a secret."],
  ["The coach hit the nail on the head with his advice.", "He said exactly the right thing.", ["He damaged the noticeboard with a hammer.", "He fixed the roof perfectly.", "He spoke at great length."], "\"Hit the nail on the head\" means to be exactly right."],
  ["The trader barely makes ends meet.", "She hardly earns enough to cover her needs.", ["She joins two ropes together.", "She earns far more than she needs.", "She refuses to trade again."], "\"Make ends meet\" means to earn just enough to live on."],
  ["The fire brigade arrived at the eleventh hour.", "It came at the last possible moment.", ["It came eleven minutes late.", "It arrived before dawn.", "It came eleven times that day."], "\"At the eleventh hour\" means at the last possible moment."],
  ["Losing that match was a blessing in disguise for us.", "It turned out to be a hidden advantage.", ["It was an open punishment.", "It brought a formal invitation.", "It ended our season early."], "\"A blessing in disguise\" is an apparent misfortune with a good result."],
  ["The governor's visit only added fuel to the fire.", "It made the bad situation worse.", ["It cooled the temper of the crowd.", "It cooked a meal for everybody.", "It ended the crisis at once."], "\"Add fuel to the fire\" means to make a bad situation worse."],
  ["Such opportunities come once in a blue moon.", "They happen very rarely.", ["They come every month.", "They happen twice a day.", "They never occur at all."], "\"Once in a blue moon\" means very rarely."],
  ["Mama Efe was feeling under the weather yesterday.", "She was slightly ill.", ["She stood outside in the rain.", "She enjoyed the cool breeze.", "She hid from the sun."], "\"Under the weather\" means slightly unwell."],
  ["There is no use crying over spilt milk.", "It is pointless to lament what cannot be undone.", ["Spilt milk must be wiped at once.", "Milk is good for crying children.", "Crying helps to recover losses."], "\"Cry over spilt milk\" means to waste time regretting what cannot be changed."],
  ["The two ministers are at daggers drawn over the budget.", "They are openly hostile to each other.", ["They carry weapons to meetings.", "They are close friends.", "They share the same office."], "\"At daggers drawn\" means openly hostile or quarrelling."],
  ["The senator tried to sweep the matter under the carpet.", "He tried to hide the issue.", ["He cleaned the office floor.", "He reported it to the police.", "He discussed it openly."], "\"Sweep under the carpet\" means to conceal a matter."],
  ["The two families decided to bury the hatchet.", "They made peace.", ["They dug a grave for the tool.", "They shared farm tools.", "They bought new weapons."], "\"Bury the hatchet\" means to settle a quarrel and make peace."],
  ["The accountant called a spade a spade.", "He spoke plainly and honestly.", ["He bought garden tools.", "He insulted the gardener.", "He hid the truth gently."], "\"Call a spade a spade\" means to speak bluntly and truthfully."],
  ["The two rivals are in the same boat now.", "They share the same difficult situation.", ["They are sailing for pleasure.", "They own a joint canoe.", "They refuse to travel together."], "\"In the same boat\" means sharing the same predicament."],
  ["The principal asked the prefect to keep an eye on the gate.", "He should watch the gate carefully.", ["He should close one eye.", "He should sleep at the gate.", "He should peep through a hole."], "\"Keep an eye on\" means to watch carefully."],
  ["The manager blew his own trumpet at the meeting.", "He praised himself excessively.", ["He played in the band.", "He damaged his instrument.", "He honoured his staff."], "\"Blow one's own trumpet\" means to boast about oneself."],
  ["The soldier was forced to eat his words.", "He had to withdraw what he had said.", ["He enjoyed a heavy meal.", "He spoke while eating.", "He repeated his claim proudly."], "\"Eat one's words\" means to retract what one has said."],
  ["The minister passed the buck to his deputy.", "He shifted the blame to another person.", ["He gave the deputy some money.", "He congratulated his deputy.", "He accepted the blame fully."], "\"Pass the buck\" means to transfer responsibility or blame."],
  ["Do not rock the boat while we negotiate.", "Do not upset the present situation.", ["Do not travel by canoe.", "Do not repair the boat.", "Do not board any vessel."], "\"Rock the boat\" means to disturb a stable situation."],
  ["The two heads of department finally see eye to eye.", "They now agree completely.", ["They stare at each other.", "They look alike.", "They have swapped positions."], "\"See eye to eye\" means to be in full agreement."],
  ["The recruit showed his true colours during the drill.", "He revealed his real character.", ["He wore his regimental uniform.", "He painted the barracks.", "He changed his clothes twice."], "\"Show one's true colours\" means to reveal one's real character."],
  ["The challenger bit the dust in the final round.", "He was defeated.", ["He fell and cleaned the floor.", "He ate the groundnuts.", "He won the contest easily."], "\"Bit the dust\" means to be defeated or killed."],
  ["The audit has put the bursar on tenterhooks.", "He is anxious and uneasy.", ["He is hanging on a fence.", "He is resting comfortably.", "He is inspecting hooks."], "\"On tenterhooks\" means in a state of anxious suspense."],
  ["The new bursar nipped the fraud in the bud.", "He stopped it at an early stage.", ["He destroyed the flowerbed.", "He allowed it to grow.", "He planted a garden."], "\"Nip in the bud\" means to destroy something at an early stage."],
  ["The registrar poured cold water on our proposal.", "He discouraged the plan.", ["He fetched water for us.", "He approved the plan warmly.", "He sprinkled the office."], "\"Pour cold water on\" means to discourage or reject an idea."],
  ["The visitors shed crocodile tears at the departure.", "They pretended to be sad.", ["They wept bitterly all night.", "They comforted the family truly.", "They laughed at the tears."], "\"Crocodile tears\" are insincere or pretended sorrow."],
  ["The old woman smells a rat in the tenancy agreement.", "She suspects something dishonest.", ["She perceives a bad odour.", "She keeps the rat as a pet.", "She is hungry for supper."], "\"Smell a rat\" means to suspect trickery."],
  ["The captain told the players to take the bull by the horns.", "He urged them to face the difficulty boldly.", ["He asked them to rear cattle.", "He told them to avoid the problem.", "He invited them to the zoo."], "\"Take the bull by the horns\" means to confront a difficulty boldly."],
  ["The shepherd threw dust in the eyes of the inspector.", "He deceived the inspector.", ["He cleaned the office.", "He blinded the man permanently.", "He reported the truth honestly."], "\"Throw dust in someone's eyes\" means to deceive or confuse."],
  ["The politician promised to move heaven and earth for the school.", "He would do everything possible.", ["He would rebuild the sky.", "He would abandon the project.", "He would pray only."], "\"Move heaven and earth\" means to make every possible effort."],
  ["The acquittal made it a red-letter day for the family.", "It was a memorable, happy day.", ["It was a day of mourning.", "The day was written in red ink.", "It was an ordinary Monday."], "\"A red-letter day\" is a memorable or fortunate day."],
  ["The choir sang with flying colours at the festival.", "They performed with great success.", ["They waved flags while singing.", "They failed the competition.", "They dressed in many colours."], "\"With flying colours\" means with outstanding success."],
  ["After the scandal, the director decided to face the music.", "He prepared to accept the consequences.", ["He organised a concert.", "He ran away from the office.", "He blamed his staff openly."], "\"Face the music\" means to accept the unpleasant consequences."],
  ["The chairman ate humble pie after the protests.", "He admitted his error humbly.", ["He ordered a special dish.", "He defended his action proudly.", "He dismissed the protesters."], "\"Eat humble pie\" means to accept humiliation and admit error."],
  ["The two teams are always at loggerheads.", "They are always quarrelling.", ["They always work in harmony.", "They always fell trees together.", "They always share prizes."], "\"At loggerheads\" means in prolonged disagreement."],
  ["The apprentice has his finger in every pie in the workshop.", "He is involved in many activities.", ["He bakes for the whole shop.", "He burns his fingers often.", "He tastes every meal."], "\"Have a finger in every pie\" means to be involved in many things."],
  ["The lawyer's argument hit below the belt.", "It was unfair.", ["It missed the target.", "It struck the abdomen.", "It was accepted by all."], "\"Hit below the belt\" means to act unfairly."],
  ["The pensioner manages to keep body and soul together.", "He survives on very little.", ["He prays morning and evening.", "He feeds his body only.", "He lives in great comfort."], "\"Keep body and soul together\" means to barely survive."],
  ["The rescuers left no stone unturned in the search.", "They tried every possible means.", ["They cleared every boulder.", "They abandoned the search early.", "They turned the stones to gravel."], "\"Leave no stone unturned\" means to try every possible means."],
  ["The critics made a mountain out of a molehill.", "They exaggerated a small matter.", ["They levelled the hills.", "They ignored the complaint entirely.", "They measured the farmland."], "\"Make a mountain out of a molehill\" means to exaggerate."],
  ["He greased the palm of the clerk to get the file.", "He bribed the clerk.", ["He applied lotion to the hand.", "He shook hands warmly.", "He thanked the clerk publicly."], "\"Grease someone's palm\" means to bribe."],
  ["The runaway chose to throw in the towel at last.", "He gave up the struggle.", ["He washed the towels himself.", "He continued the fight with vigour.", "He folded the laundry."], "\"Throw in the towel\" means to admit defeat and give up."],
  ["The teacher put the cart before the horse in the scheme of work.", "She arranged things in the wrong order.", ["She drove a cart into the stable.", "She followed the syllabus strictly.", "She corrected the order at once."], "\"Put the cart before the horse\" means to do things in the wrong order."],
  ["The manager decided to turn over a new leaf.", "He resolved to change for the better.", ["He raked the garden leaves.", "He resigned his appointment.", "He repeated his old mistakes."], "\"Turn over a new leaf\" means to begin afresh and behave better."],
  ["The pupils took to their heels when the bull appeared.", "They ran away quickly.", ["They polished their shoes.", "They stood their ground firmly.", "They walked slowly to school."], "\"Take to one's heels\" means to run away."],
  ["The fine rubbed salt into the wound of the defeated club.", "It worsened their pain.", ["It healed the wound quickly.", "It dressed the injury properly.", "It eased their suffering."], "\"Rub salt into the wound\" means to make a painful matter worse."],
  ["The candidate took the examination in his stride.", "He handled it calmly and confidently.", ["He walked through the hall.", "He panicked during the paper.", "He refused to sit the paper."], "\"Take something in one's stride\" means to cope with it calmly."],
  ["The clerk has been living beyond his means.", "He spends more than he earns.", ["He saves part of his salary.", "He earns far more than he spends.", "He keeps to a strict budget."], "\"Live beyond one's means\" means to spend more than one's income."],
  ["The governor's speech went down well with the crowd.", "It was well received.", ["It caused a stampede.", "It was rejected by all.", "It tasted delicious."], "\"Go down well\" means to be favourably received."],
  ["The accountant cooked the books for years.", "He falsified the records.", ["He prepared meals in the office.", "He kept accurate records.", "He bound the ledgers neatly."], "\"Cook the books\" means to falsify accounts."],
  ["The retired colonel is a chip off the old block.", "He is very much like his father.", ["He resembles no one in his family.", "He quarrels with his father.", "He is a carpenter by training."], "\"A chip off the old block\" means someone very like a parent."],
];
const IDIOM_GLOSS = [
  ["to refuse to listen", "turn a deaf ear"],
  ["to be in serious trouble", "be in hot water"],
  ["to work late into the night", "burn the midnight oil"],
  ["to avoid the main issue", "beat about the bush"],
  ["to reveal a secret", "let the cat out of the bag"],
  ["to say exactly the right thing", "hit the nail on the head"],
  ["to earn just enough to live on", "make ends meet"],
  ["at the last possible moment", "at the eleventh hour"],
  ["a hidden advantage", "a blessing in disguise"],
  ["to make a bad situation worse", "add fuel to the fire"],
  ["very rarely", "once in a blue moon"],
  ["slightly ill", "under the weather"],
  ["openly hostile", "at daggers drawn"],
  ["to hide a matter", "sweep it under the carpet"],
  ["to make peace", "bury the hatchet"],
  ["to speak plainly", "call a spade a spade"],
  ["in the same difficult situation", "in the same boat"],
  ["to watch carefully", "keep an eye on"],
  ["to praise oneself", "blow one's own trumpet"],
  ["to withdraw what one has said", "eat one's words"],
  ["to shift blame to another", "pass the buck"],
  ["to agree completely", "see eye to eye"],
  ["to reveal one's real character", "show one's true colours"],
  ["to be defeated", "bite the dust"],
  ["anxious and uneasy", "on tenterhooks"],
  ["to stop something early", "nip it in the bud"],
  ["to discourage a plan", "pour cold water on it"],
  ["to pretend to be sad", "shed crocodile tears"],
  ["to suspect dishonesty", "smell a rat"],
  ["to face a difficulty boldly", "take the bull by the horns"],
  ["to exaggerate a small matter", "make a mountain out of a molehill"],
  ["to give up the struggle", "throw in the towel"],
  ["to bribe someone", "grease the palm"],
  ["to accept the consequences", "face the music"],
  ["to change for the better", "turn over a new leaf"],
  ["to run away", "take to one's heels"],
  ["to falsify records", "cook the books"],
  ["to be very like a parent", "a chip off the old block"],
];

function buildIdioms() {
  const out = rowsToQs(T_IDI, IDIOM_ROWS);
  const all = IDIOM_GLOSS.map((g) => g[1]);
  IDIOM_GLOSS.forEach((g, i) => {
    const others = sampleN(rng, all.filter((x) => x !== g[1]), 3);
    out.push(mkQ({ topic: T_IDI, text: `Which of these expressions means "${g[0]}"?`, correct: g[1],
      distractors: others, explanation: `"${g[1]}" means ${g[0]}.`, difficulty: diffFor(i) }));
  });
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 7. Registers and Vocabulary in Context
// ═════════════════════════════════════════════════════════════════════
const REG_PAI = [
  ["Diagnosis", "the identification of a disease from its signs and symptoms"],
  ["Prescription", "the written instruction for preparing and dispensing medicine"],
  ["Symptoms", "the signs by which an illness is recognised"],
  ["Ward", "a large room in a hospital where patients are kept"],
  ["Theatre", "the room in a hospital where operations are performed"],
  ["Out-patient", "a patient who visits a hospital without staying overnight"],
  ["Convalescence", "the gradual recovery of health after an illness"],
  ["Pharmacist", "a person trained to prepare and dispense drugs"],
  ["Stethoscope", "the instrument a doctor uses to listen to the chest"],
  ["Transfusion", "the transfer of blood from one person to another"],
  ["Injection", "the act of forcing a drug into the body with a syringe"],
  ["Casualty", "the hospital section that treats urgent emergency cases"],
  ["Plaintiff", "the person who brings a case against another in court"],
  ["Defendant", "the person accused or sued in a court case"],
  ["Verdict", "the decision reached by a jury in a trial"],
  ["Summons", "an official order to appear in court"],
  ["Adjournment", "the suspension of court proceedings to a later date"],
  ["Bail", "the temporary release of an accused person on security"],
  ["Testimony", "the statement a witness gives in court"],
  ["Counsel", "a lawyer engaged to argue a case in court"],
  ["Litigation", "the process of taking legal action in court"],
  ["Germination", "the sprouting of a seed after planting"],
  ["Irrigation", "the supply of water to farmland by artificial means"],
  ["Fertiliser", "a substance added to soil to enrich it for crops"],
  ["Crop rotation", "the practice of growing different crops in succession on the same land"],
  ["Seedling", "a young plant raised from seed"],
  ["Grafting", "the joining of a shoot from one plant onto another"],
  ["Harvest", "the gathering of ripe crops from the field"],
  ["Runway", "the strip of hard ground on which aircraft take off and land"],
  ["Cockpit", "the compartment in which the pilot controls the aircraft"],
  ["Hangar", "the large building in which aircraft are housed or repaired"],
  ["Altitude", "the height of an aircraft above sea level"],
  ["Turbulence", "the violent movement of air that shakes an aircraft in flight"],
  ["Boarding pass", "the document that allows a passenger to enter an aircraft"],
  ["Cabin crew", "the staff who attend to passengers on an aircraft"],
  ["Referee", "the official who enforces the rules in a football match"],
  ["Extra time", "the added minutes played when a knockout match ends in a draw"],
  ["Dribble", "to move the ball past opponents with the feet"],
  ["Tackle", "an attempt to take the ball from an opponent"],
  ["Spectator", "a person who watches a match from the stands"],
  ["Stadium", "the large enclosed ground where sporting events are held"],
  ["Penalty", "a kick awarded for a foul inside the eighteen-yard box"],
  ["Teller", "the bank officer who pays and receives money at the counter"],
  ["Withdrawal", "the act of taking money out of an account"],
  ["Deposit", "money paid into a bank account"],
  ["Overdraft", "money the bank allows a customer to spend beyond the account balance"],
  ["Cheque", "a written order directing a bank to pay money"],
  ["Interest", "the charge paid on borrowed money or earned on savings"],
  ["Loan", "a sum of money borrowed, usually with interest"],
  ["Savings account", "an account on which a customer earns interest on deposits"],
  ["Curriculum vitae", "the summary of a job applicant's qualifications and experience"],
  ["Prospectus", "the booklet that describes a school's courses and admission rules"],
  ["Timetable", "the plan showing the order of lessons for each day"],
  ["Examination malpractice", "any cheating or irregular conduct during an examination"],
];
const REG_CONF = [
  ["The doctor wrote a ___ for the patient's medicine.", "prescription", ["description", "subscription", "inscription"], "The register of medicine: a doctor writes a \"prescription\" for drugs."],
  ["The specialist gave a grim ___ about the disease.", "prognosis", ["diagnosis", "diagnostic", "diagnose"], "A \"prognosis\" is a forecast of how an illness will develop; a \"diagnosis\" identifies the disease."],
  ["The jury returned a ___ of \"not guilty\".", "verdict", ["sentence", "bail", "summons"], "A jury returns a \"verdict\" in court."],
  ["The patient was taken to the operating ___ at once.", "theatre", ["ward", "clinic", "lobby"], "Operations are performed in the operating \"theatre\"."],
  ["The accused was granted ___ and released from custody.", "bail", ["sentence", "warrant", "oath"], "\"Bail\" is security for the temporary release of an accused person."],
  ["The aircraft climbed to a cruising ___ of 35,000 feet.", "altitude", ["latitude", "attitude", "magnitude"], "The register of aviation: an aircraft flies at an \"altitude\"."],
  ["The pilot sat in the ___ and began the checks.", "cockpit", ["cabin", "ward", "hall"], "The pilot controls the aircraft from the \"cockpit\"."],
  ["The bank credited her account after the ___ was confirmed.", "deposit", ["dividend", "deficit", "debtor"], "Money paid into a bank account is a \"deposit\"."],
  ["The company repaid the ___ over five years.", "loan", ["dividend", "profit", "salary"], "Money borrowed from a bank is a \"loan\" and is repaid."],
  ["The team was ___ from the competition for fielding an ineligible player.", "disqualified", ["displaced", "dispatched", "discouraged"], "The register of sports: a team is \"disqualified\" for breaking the rules."],
  ["The referee ___ the goal for offside.", "disallowed", ["dismissed", "disarmed", "discharged"], "A referee \"disallows\" a goal that breaks the rules."],
  ["The farmer stored the grain in a ___.", "silo", ["soil", "saloon", "cellar"], "A \"silo\" is a tall structure for storing grain."],
  ["Water was supplied to the farm through ___ channels.", "irrigation", ["irritation", "immigration", "imitation"], "\"Irrigation\" is the artificial supply of water to farmland."],
  ["The maize ___ in four days after sowing.", "germinated", ["irrigated", "fertilised", "harvested"], "Seeds \"germinate\" — they sprout after sowing."],
];
function buildRegisters() {
  return [
    ...pairQuestions({ rng, topic: T_REG, pairs: REG_PAI, pool: REG_PAI, difficulty: "MEDIUM" }),
    ...rowsToQs(T_REG, REG_CONF),
  ];
}

// ═════════════════════════════════════════════════════════════════════
// 8. Comprehension and Summary — original passages
// ═════════════════════════════════════════════════════════════════════
const PASSAGES = [
  {
    p: "Mama Nkechi arrived at the market before sunrise to secure a space near the main gate. By seven o'clock, her tomatoes and peppers had attracted a crowd of restaurant buyers. Although she sold out before noon, she went home quietly to count her profit.",
    qs: [
      ["The main idea of the passage is that", "an early trader had a successful market day", ["tomatoes are more beautiful than peppers", "restaurant owners never buy at dawn", "sunrise is the best time to sleep"], "The passage traces Mama Nkechi's successful trading day from dawn to noon."],
      ["According to the passage, Mama Nkechi arrived early in order to", "secure a good selling space", ["greet the restaurant buyers", "watch the sunrise", "count her profit"], "The first sentence states she came early \"to secure a space near the main gate\"."],
      ["It can be inferred from the passage that restaurant buyers", "buy in large quantities early in the day", ["sell tomatoes at the market", "arrive after noon", "dislike peppers"], "A \"crowd of restaurant buyers\" had gathered by seven o'clock, suggesting bulk buying early."],
      ["In the passage, \"secure\" means", "obtain", ["guard", "fasten", "shelter"], "Here \"secure\" means to obtain or get hold of a selling space."],
    ],
  },
  {
    p: "The transformer near the estate failed again on Friday, plunging thirty homes into darkness. Residents who had paid their bills queued at the distribution office, but the clerk said repairs would wait for a technician from the state capital. By Sunday night, the children were doing their homework by candlelight.",
    qs: [
      ["The passage is mainly about", "an estate's prolonged power failure", ["the beauty of candlelight", "the honesty of the clerk", "children's love of homework"], "The passage describes a power failure and its consequences over days."],
      ["According to the passage, the clerk told the residents that", "repairs depended on a technician from the capital", ["the transformer was new", "the bills were unpaid", "the power had returned"], "The clerk said repairs \"would wait for a technician from the state capital\"."],
      ["The passage suggests that the residents", "could not get a quick solution despite paying", ["refused to pay their bills", "enjoyed the darkness", "worked in the capital"], "They had paid their bills yet the fault remained unattended for days."],
      ["From the passage, the children studied by candlelight because", "there was no electricity", ["candles were cheaper", "they loved candles", "the moon was bright"], "The homes were \"plunged into darkness\" when the transformer failed."],
    ],
  },
  {
    p: "The inter-house sports final ended in a penalty shoot-out after both teams scored once in regulation time. Ekene, the smallest boy on the pitch, converted the decisive kick. His house erupted in celebration, and even the losing captain embraced him.",
    qs: [
      ["The best summary of the passage is that", "a sports final was decided by one penalty kick", ["penalties are unfair", "the captain lost the match", "small boys cannot play football"], "The passage centres on the penalty shoot-out and Ekene's decisive kick."],
      ["According to the passage, the decisive kick was scored by", "Ekene", ["the losing captain", "the referee", "the tallest player"], "The passage says Ekene \"converted the decisive kick\"."],
      ["The losing captain's embrace of Ekene shows", "good sportsmanship", ["anger", "fear", "disbelief"], "Congratulating the winner who beat you shows grace in defeat."],
      ["In the passage, \"converted\" means", "scored", ["argued", "changed religion", "exchanged"], "In football, to \"convert\" a kick means to score from it."],
    ],
  },
  {
    p: "After the first rains, Pa Ojo planted maize on the ridge behind his compound. He weeded twice before the cobs appeared, and his grandchildren helped to scare the birds away. When the harvest came, he reserved the best cobs as seed for the next planting season.",
    qs: [
      ["The passage describes", "Pa Ojo's maize farming from planting to harvest", ["the importance of birds on the farm", "a seed company's work", "how to cook maize"], "The passage follows the maize from planting to harvest."],
      ["Pa Ojo reserved the best cobs because he wanted", "seed for the next season", ["a bigger barn", "to sell them dearer", "to reward the birds"], "The last sentence states he kept the best cobs \"as seed\"."],
      ["From the passage, Pa Ojo can be described as", "experienced and forward-looking", ["lazy and careless", "rich and boastful", "old and forgetful"], "Weeding twice and saving seed show planning and experience."],
      ["According to the passage, Pa Ojo's grandchildren", "scared birds from the crops", ["planted the maize", "weeded twice", "cooked the harvest"], "They \"helped to scare the birds away\"."],
    ],
  },
  {
    p: "The maternity ward was busy all night as three mothers delivered within two hours. The only doctor on duty moved between the delivery room and the theatre, assisted by two nurses. By morning, all the mothers and their babies had been certified stable.",
    qs: [
      ["The main idea of the passage is", "a busy night of deliveries in a maternity ward", ["the cost of hospital bills", "a doctor's holiday", "the fear of childbirth"], "The passage records three deliveries and the staff's hard work."],
      ["How many mothers delivered that night?", "three", ["two", "four", "five"], "The passage says three mothers delivered within two hours."],
      ["It can be inferred that the staff that night were", "overworked", ["on holiday", "untrained", "unhappy with the babies"], "One doctor moving between two rooms shows the burden on the staff."],
      ["\"Certified stable\" in the passage suggests that the mothers and babies", "were out of danger", ["were still in theatre", "had gone home", "were yet to be examined"], "To be certified stable is to be officially confirmed out of danger."],
    ],
  },
  {
    p: "Three weeks to the WASSCE, Bisi drew up a revision timetable and pinned it above her desk. She covered two subjects each evening and tested herself with past questions on Saturdays. Her elder brother, who had written the examination the previous year, only reminded her to sleep well.",
    qs: [
      ["The passage is mainly about Bisi's", "preparation for an important examination", ["brother's success at school", "hatred of timetables", "weekend parties"], "The passage describes her revision plan weeks before the WASSCE."],
      ["On Saturdays, Bisi", "tested herself with past questions", ["attended extra lessons", "pinned timetables", "slept all day"], "The passage says she tested herself with past questions on Saturdays."],
      ["Her brother's advice shows that he considered", "rest part of good preparation", ["timetables useless", "past questions hard", "the WASSCE easy"], "He only reminded her to sleep well, valuing rest."],
      ["From the passage, Bisi can be described as", "methodical and disciplined", ["careless and noisy", "timid and dull", "proud and lazy"], "Her timetable and systematic revision show discipline."],
    ],
  },
  {
    p: "The harmattan arrived early that year, coating cars with dust before the end of November. Traders of pomade and lip balm did brisk business as lips cracked everywhere. The airport announced delays whenever visibility fell below standard.",
    qs: [
      ["The passage is mainly about", "the effects of the harmattan season", ["a new airport", "beautiful cars", "a medicine shop"], "The passage lists the effects of the harmattan: dust, dryness, poor visibility."],
      ["According to the passage, the traders who profited most sold", "pomade and lip balm", ["cold drinks", "umbrellas", "woollen caps"], "Lips cracked in the dry air, so lip balm sold briskly."],
      ["The passage suggests that the harmattan affects", "both commerce and travel", ["only school children", "only farmers", "only foreigners"], "Traders profited and flights were delayed, touching commerce and travel."],
      ["\"Brisk business\" in the passage means", "quick, busy trade", ["angry arguments", "slow sales", "smuggled goods"], "Brisk trade is fast and lively."],
    ],
  },
  {
    p: "For five years, Emeka served as an apprentice in Chief Udoh's electrical shop. He swept the shop, fetched parts and watched every repair his master carried out. On the day of his freedom, the master gave him a starter kit and a list of customers.",
    qs: [
      ["The passage is mainly about", "the completion of an apprenticeship", ["the laziness of a worker", "a quarrel in a shop", "the price of generators"], "The passage follows Emeka's apprenticeship to the day of his freedom."],
      ["During his apprenticeship, Emeka", "watched and learned from repairs", ["managed the shop alone", "dismissed workers", "travelled abroad"], "He \"watched every repair his master carried out\"."],
      ["It can be inferred that apprenticeship prepares a person to", "set up on his own", ["remain a servant for life", "avoid technical work", "abandon his master"], "The master's starter kit and customer list ready Emeka for independence."],
      ["In the passage, \"freedom\" refers to", "the completion of the apprenticeship", ["escaping from the shop", "a public holiday", "release from prison"], "In the apprenticeship system, \"freedom\" is the ceremony marking completion."],
    ],
  },
  {
    p: "When the community borehole broke down, women and girls resumed the long trek to the stream. The youth chairman called a meeting where every household pledged two hundred naira. Within a month, the repaired pump was gushing again.",
    qs: [
      ["The passage is mainly about", "how a community restored its water supply", ["the joys of trekking", "the wealth of the chairman", "the price of pumps"], "The passage shows the community responding to the borehole's failure."],
      ["Who trekked to the stream while the borehole was broken?", "the women and girls", ["the youth chairman", "the engineers", "the whole town"], "The passage says women and girls resumed the trek."],
      ["The story suggests that the residents", "cooperated to solve their problem", ["refused to pay", "blamed the chairman", "abandoned the pump"], "Every household pledged money and the pump ran again within a month."],
      ["\"Pledged\" in the passage means", "promised", ["refused", "borrowed", "counted"], "To pledge is to promise a contribution."],
    ],
  },
  {
    p: "The new library in Okota seats two hundred readers but opens only on weekdays. Secondary school students fill it after closing hours, though many complain that it shuts before they finish their assignments.",
    qs: [
      ["The best summary of the passage is that", "a popular library serves students for too few hours", ["students dislike reading", "the library is too large", "assignments are easy"], "The passage balances the library's popularity against its short hours."],
      ["According to the passage, the library", "does not open at weekends", ["admits only undergraduates", "seats fifty readers", "closes at dawn"], "It opens only on weekdays."],
      ["It can be inferred that the students", "need longer library hours", ["never do assignments", "own no books", "prefer the market"], "They complain it shuts before assignments are finished."],
      ["\"Fill it\" in the passage means", "occupy its seats", ["repair its shelves", "paint its walls", "pay its bills"], "The students fill the library, i.e. occupy it."],
    ],
  },
  {
    p: "Daddy Idah leaves the jetty before the first ferry crosses, casting his nets where the current slows. On good mornings his canoe returns heavy with tilapia, and his wife trades them fresh at the waterside. When the river floods, he mends nets instead.",
    qs: [
      ["The passage describes", "the daily routine of a fisherman", ["the building of a jetty", "a ferry accident", "a fish market's prices"], "The passage follows Daddy Idah's fishing routine."],
      ["Daddy Idah casts his nets", "where the current slows", ["under the ferry", "in deep whirlpools", "at the fish market"], "The passage says he casts \"where the current slows\"."],
      ["It can be inferred that a good catch depends on", "knowledge of the river", ["the size of the canoe", "the ferry schedule", "the wife's market"], "He fishes where the current slows, showing river knowledge."],
      ["According to the passage, Daddy Idah mends nets when", "the river floods", ["the canoe is full", "tilapia is scarce", "the jetty closes"], "During floods he mends nets instead of fishing."],
    ],
  },
  {
    p: "The tarred road replaced the dusty track that had isolated Umueze for decades. Farmers now transport yams to the city without losing half to bruises, and a daily bus has appeared. The old women still call it \"the new road\" although it is seven years old.",
    qs: [
      ["The passage is mainly about", "how a new road changed life in Umueze", ["the price of yams", "the age of the women", "a bus company's fleet"], "The passage shows the road's benefits to the community."],
      ["According to the passage, the farmers now", "transport yams to the city more easily", ["plant yams only", "carry yams on their heads", "sell to the old women"], "They transport yams \"without losing half to bruises\"."],
      ["The old women's nickname suggests that the change", "still feels remarkable to them", ["happened last week", "was expected by all", "worried the farmers"], "Seven years on, they still call it \"new\", showing its lasting impression."],
      ["From the passage, before the road was built, Umueze was", "difficult to reach", ["a modern city", "famous for buses", "without farmers"], "The dusty track had \"isolated\" the town for decades."],
    ],
  },
  {
    p: "Mr Bassey teaches chemistry without notes, drawing structures on the board from memory. He sets a weekly test and returns the scripts the next day with comments. Students who fail must report to him on Friday afternoons.",
    qs: [
      ["The main idea of the passage is", "a devoted teacher's method of work", ["the fear of chemistry", "a school's timetable", "students' hatred of tests"], "The passage presents Mr Bassey's diligent, disciplined teaching."],
      ["Students who fail Mr Bassey's test must", "report to him on Friday afternoons", ["repeat the class", "buy new textbooks", "change subjects"], "The last sentence states this directly."],
      ["It can be inferred that Mr Bassey", "closely monitors his students' progress", ["rarely marks scripts", "avoids weak students", "teaches without plans"], "Weekly tests, quick returns and Friday clinics show close monitoring."],
      ["According to the passage, the test scripts are returned", "the following day", ["after one month", "never", "during assembly"], "He returns them \"the next day\"."],
    ],
  },
  {
    p: "The traditional marriage held on Saturday drew relatives from three states. The groom's family presented kola nuts, drinks and the bride price before the gathered elders. Music continued until the generator finally surrendered at midnight.",
    qs: [
      ["The passage is mainly about", "a well-attended traditional marriage", ["a generator exhibition", "a family quarrel", "the price of kola"], "The passage describes the marriage ceremony and its scale."],
      ["Before the elders, the groom's family presented", "kola nuts, drinks and the bride price", ["a generator", "musical instruments", "three states"], "This is stated in the second sentence."],
      ["The attendance from three states suggests that the family", "was large and respected", ["was small", "hated music", "refused gifts"], "Relatives travelling from three states point to wide connections."],
      ["\"Surrendered\" in the passage suggests that the generator", "stopped working", ["was repaired", "was stolen", "worked harder"], "The generator \"surrendered\" — it gave up and cut off the music."],
    ],
  },
  {
    p: "Touts at the motor park \"assist\" passengers to vehicles for a fee that drivers never see. A conductor whistles, shouts the destination and hauls luggage onto the roof. By evening, the park empties, and the touts scatter to their homes in Shomolu.",
    qs: [
      ["The passage is mainly about", "activities at a busy motor park", ["the building of a park", "a conductor's wages", "the history of Shomolu"], "The passage describes the park's daily bustle."],
      ["Who hauls luggage onto the roof?", "the conductor", ["the touts", "the drivers", "the passengers"], "The passage says the conductor hauls the luggage."],
      ["It can be inferred that the touts earn their fee", "from the passengers", ["from the drivers", "from the government", "from the conductor"], "It is \"a fee that drivers never see\", so it comes from passengers."],
      ["\"Hauls\" in the passage means", "pulls with effort", ["hides", "counts", "buys"], "To haul is to drag or pull heavily."],
    ],
  },
  {
    p: "The agricultural club converted the fallow plot behind the classroom into a vegetable garden. Members planted ugwu and okra, and the biology teacher supplied manure from the school poultry. The first harvest was sold to the staff, and the proceeds bought watering cans.",
    qs: [
      ["The passage is mainly about", "a school project that became self-supporting", ["the failures of a farm", "the price of ugwu", "a biology examination"], "The garden's proceeds bought equipment, making it self-supporting."],
      ["The manure came from", "the school poultry", ["the staff room", "the market", "the biology laboratory"], "The biology teacher supplied manure \"from the school poultry\"."],
      ["It can be inferred that the club", "planned for future seasons", ["hoped to disband", "disliked watering", "ate all the harvest"], "Reinvesting proceeds in watering cans shows planning."],
      ["\"Fallow\" in the passage means", "uncultivated", ["fertile", "fenced", "flooded"], "Fallow land is left unplanted for a time."],
    ],
  },
  {
    p: "A commercial driver found a wallet left behind by a passenger. He traced the owner through the identity card inside and returned every naira. The owner, a student, offered him a reward, but the driver shook his head.",
    qs: [
      ["The passage is mainly about", "an honest driver who returned a lost wallet", ["a careless student", "the cost of transport", "a stolen vehicle"], "The driver's honesty is the heart of the passage."],
      ["The owner was traced through", "the identity card in the wallet", ["the driver's memory", "the police", "the motor park"], "The passage says he traced the owner through the identity card."],
      ["The driver refused the reward, which shows that he", "acted from honesty, not gain", ["feared the student", "had taken enough", "did not need money"], "Returning all the money and refusing reward show pure honesty."],
      ["\"Traced\" in the passage means", "followed the track of", ["burned", "counted", "photographed"], "To trace is to find someone by following clues."],
    ],
  },
  {
    p: "The first heavy rain of May lifted the dust off the roofs and sent children dancing outside. Farmers rushed to their ridges the same evening, while city dwellers complained about the flooded gutters. By June, the crops were already knee-high.",
    qs: [
      ["The passage is mainly about", "reactions to the first rains of the season", ["the dangers of flooding", "children's games", "city plumbing"], "The passage shows different groups reacting to the early rains."],
      ["What did the farmers do on the evening of the first rain?", "They rushed to their ridges", ["They danced outside", "They cleaned the gutters", "They measured the crops"], "The passage says farmers rushed to their ridges."],
      ["The different reactions in the passage show that", "the same event means different things to different people", ["farmers hate rain", "children fear floods", "cities need no rain"], "Children danced, farmers rejoiced, city dwellers complained."],
      ["\"Flooded\" suggests that the gutters were", "overflowing with water", ["being repaired", "well drained", "completely dry"], "A flooded gutter overflows."],
    ],
  },
  {
    p: "Every Sunday evening, the local station broadcasts a phone-in programme on farming. Listeners ask about pests, fertiliser prices and tractor hire, and an agronomist answers on air. Calls from villages without electricity come through whenever a generator hums in the background.",
    qs: [
      ["The passage is mainly about", "a radio service for farmers", ["the price of generators", "a Sunday service", "the life of an agronomist"], "The passage describes the farming phone-in programme."],
      ["Who answers the listeners' questions?", "an agronomist", ["the pastor", "the station manager", "a tractor dealer"], "The passage says an agronomist answers on air."],
      ["The passage suggests that the programme", "serves farmers in remote villages too", ["is meant for city dwellers", "charges listeners", "runs every day"], "Even villages without electricity call in."],
      ["According to the passage, listeners ask about", "pests, fertiliser prices and tractor hire", ["livestock diseases only", "radio jobs", "the weather only"], "The three topics are listed in the passage."],
    ],
  },
  {
    p: "The principal warned the SS3 class that any candidate caught with smuggled answers would be disgraced publicly. She reminded them of a former student who lost his admission when his results were withheld. The class listened in silence, and afterwards many returned quietly to their books.",
    qs: [
      ["The main idea of the passage is", "a principal's warning against examination malpractice", ["the joy of results", "a student's admission", "the silence of libraries"], "The passage centres on the warning and its effect."],
      ["The consequence threatened for cheating was", "public disgrace", ["a fine of two hundred naira", "immediate expulsion", "a re-sit"], "The principal said such a candidate would be disgraced publicly."],
      ["The students' silent, sober reaction shows that the warning", "had its effect", ["was ignored", "caused laughter", "was unheard"], "They listened in silence and returned to their books."],
      ["\"Withheld\" in the passage means", "not released", ["cancelled", "upgraded", "photocopied"], "Withheld results are held back and not released."],
    ],
  },
];
function buildComprehension() {
  const out = [];
  PASSAGES.forEach(({ p, qs }) => {
    qs.forEach((q) => {
      out.push(mkQ({ topic: T_CMP, text: `Read this passage: "${p}" — ${q[0]}`, correct: q[1],
        distractors: q[2], explanation: q[3], difficulty: "MEDIUM" }));
    });
  });
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 9. Essay and Letter Writing
// ═════════════════════════════════════════════════════════════════════
const ESS_PAI = [
  ["Formal letter", "a letter written to an official or a stranger in a formal tone"],
  ["Informal letter", "a letter written to a friend or relative in a familiar tone"],
  ["Narrative essay", "an essay that tells a story in the order it happened"],
  ["Descriptive essay", "an essay that paints a vivid picture of a person, place or object"],
  ["Argumentative essay", "an essay that weighs opposing views on an issue"],
  ["Expository essay", "an essay that explains a subject step by step"],
  ["Salutation", "the opening greeting of a letter"],
  ["Subscription", "the closing farewell of a letter before the signature"],
  ["Introduction", "the opening paragraph that leads into the subject of an essay"],
  ["Conclusion", "the final paragraph that sums up an essay"],
  ["Body", "the middle paragraphs that develop the main points of an essay"],
  ["Article", "a piece of writing meant for publication in a newspaper or magazine"],
  ["Speech", "a formal talk prepared for delivery to an audience"],
  ["Tone", "the writer's attitude revealed by the choice of words"],
  ["Audience", "the person or group for whom a piece of writing is meant"],
  ["Heading", "the title that announces the subject of an essay or article"],
];
const ESS_ROWS = [
  ["A formal letter to the commissioner should open with the salutation", "Dear Sir,", ["Dear Bola,", "Hello Sir,", "Dear Commissioner Sir,"], "\"Dear Sir,\" or \"Dear Madam,\" is the standard salutation in a formal letter to an official whose name is unknown."],
  ["The suitable subscription for a formal letter that begins \"Dear Sir,\" is", "Yours faithfully,", ["Yours sincerely,", "Yours affectionately,", "Best wishes,"], "\"Yours faithfully,\" is used when the recipient is not addressed by name."],
  ["When a formal letter is addressed to a named recipient, e.g. \"Dear Mrs Ade,\", the proper subscription is", "Yours sincerely,", ["Yours faithfully,", "Yours loving son,", "Cheers,"], "\"Yours sincerely,\" is used when the recipient is addressed by name."],
  ["An informal letter to a classmate should open with", "Dear Bola,", ["Dear Sir,", "Dear Mr Bola,", "To the classmate,"], "An informal letter to a friend uses the first name: \"Dear Bola,\"."],
  ["The number of addresses required in a formal letter is", "two", ["one", "three", "none"], "A formal letter carries both the writer's and the recipient's addresses."],
  ["An informal letter requires how many addresses?", "one", ["two", "three", "four"], "An informal letter carries only the writer's address."],
  ["In a formal letter, the writer's address is placed at the", "top right-hand corner of the page", ["top left-hand corner of the page", "bottom left-hand corner of the page", "centre of the page"], "The writer's address goes above the date at the top right."],
  ["In a formal letter, the recipient's address is placed", "on the left-hand margin below the date", ["at the top right-hand corner", "after the signature", "in the middle of the page"], "The recipient's address sits on the left, below the writer's address and date."],
  ["The correct order of the parts of a formal letter is", "addresses, date, salutation, heading, body, subscription, signature", ["salutation, addresses, date, body, signature, heading", "heading, addresses, salutation, date, body, subscription", "date, body, salutation, addresses, subscription, heading"], "A formal letter runs from the addresses and date through the salutation, heading and body to the subscription and signature."],
  ["A good paragraph contains", "one main idea developed with supporting details", ["as many ideas as possible", "only a single sentence", "no more than two words"], "A paragraph develops one main idea with its supporting details."],
  ["The first paragraph of a formal letter usually", "states the purpose of the letter", ["records the day's weather", "narrates a childhood memory", "apologises for writing"], "The opening paragraph introduces the writer and states the reason for writing."],
  ["An essay on the topic 'Should Corporal Punishment Be Abolished?' is best written as an", "argumentative essay", ["expository essay", "narrative essay", "descriptive essay"], "An argumentative essay weighs opposing views on an issue."],
  ["An essay describing the harmattan to a reader who has never experienced it should be mainly", "descriptive", ["argumentative", "narrative", "dramatic"], "A descriptive essay paints a sensory picture of its subject."],
  ["An account of 'The Day I Will Never Forget' is best written as a", "narrative", ["debate", "expository essay", "report of findings"], "A narrative essay tells a story in sequence."],
  ["An essay that explains how to control soil erosion is", "expository", ["narrative", "descriptive", "epistolary"], "An expository essay explains a process or subject step by step."],
  ["The tone of a letter to your school principal should be", "respectful and formal", ["playful and teasing", "abusive and rude", "careless and slangy"], "Letters to officials demand respect and formality."],
  ["The tone of a letter to your best friend can be", "friendly and personal", ["cold and impersonal", "official and stiff", "hostile and formal"], "Informal letters use a warm, personal tone."],
  ["A speech meant for the school assembly should begin by", "greeting the audience appropriately", ["telling a private joke", "reading the writer's address", "signing off at once"], "A speech opens with a salutation suited to the audience."],
  ["An article for publication must carry a", "heading and the writer's name", ["recipient's address", "postal stamp", "reply coupon"], "Articles carry a title (heading) and the writer's by-line."],
  ["Which feature is found in a formal letter but not in an informal letter?", "the recipient's address", ["the salutation", "the body", "the signature"], "Only formal letters carry the recipient's address."],
  ["The heading of a formal letter is written", "below the salutation, centred and underlined", ["before the writer's address", "after the signature", "at the foot of the letter"], "The title sits under the salutation, centred and underlined."],
  ["Slang and colloquialisms should be avoided in", "a formal essay", ["a chat with classmates", "a private diary", "a birthday text message"], "Formal writing avoids slang and colloquial expressions."],
  ["The conclusion of a good essay", "sums up the discussion without raising fresh arguments", ["introduces a brand-new argument", "repeats the heading only", "stops abruptly midway"], "A conclusion rounds off the essay; new points belong in the body."],
  ["Which of these openings suits a speech delivered before the principal, staff and students?", "The principal, staff and students, good morning.", ["Dear Sir, good morning.", "Hello everybody,", "What's up, guys,"], "A speech salutes the most senior person first, then the others."],
  ["In a narrative essay, events are presented", "in the order in which they occurred", ["in reverse order only", "by the importance of names", "alphabetically"], "Narratives follow a chronological sequence."],
  ["The salutation 'Dear Sir,' ends with a", "comma", ["full stop", "question mark", "colon"], "Salutations end with a comma."],
  ["'Yours faithfully,' at the end of a letter is immediately followed by", "the writer's signature and full name", ["the recipient's initials", "the date", "the salutation"], "The subscription precedes the signature and the writer's full name."],
  ["Which of these is the best title (heading) for a formal letter requesting a testimonial?", "Request for a Testimonial", ["My Life Story", "The Cost of Cement in Lagos", "How to Rear Chickens"], "The heading states exactly what the letter is about."],
];
function buildEssay() {
  return [
    ...pairQuestions({ rng, topic: T_ESS, pairs: ESS_PAI, pool: ESS_PAI, difficulty: "MEDIUM" }),
    ...rowsToQs(T_ESS, ESS_ROWS),
  ];
}

// ═════════════════════════════════════════════════════════════════════
// 10. Oral English: Vowel and Consonant Sounds (RP, as WAEC uses)
// ═════════════════════════════════════════════════════════════════════
const VOWEL_GROUPS = [
  ["/iː/", ["seat", "beat", "leaf", "chief", "key", "piece", "field", "receive"]],
  ["/ɪ/", ["sit", "ship", "rich", "build", "women"]],
  ["/e/", ["set", "head", "bread", "friend", "said", "best", "bell"]],
  ["/æ/", ["cat", "man", "back", "plait", "sang", "hat"]],
  ["/ɑː/", ["farm", "heart", "laugh", "calm", "aunt", "palm"]],
  ["/ɒ/", ["hot", "watch", "yacht", "what", "swan", "knot"]],
  ["/ɔː/", ["bought", "court", "law", "board", "war", "taught"]],
  ["/ʊ/", ["book", "put", "bush", "would", "wolf", "full"]],
  ["/uː/", ["moon", "fruit", "shoe", "blue", "soup", "rule"]],
  ["/ʌ/", ["cup", "blood", "young", "come", "touch", "flood"]],
  ["/ɜː/", ["bird", "learn", "work", "turn", "hurt", "journey"]],
  ["/eɪ/", ["day", "rain", "break", "weight", "gauge", "veil"]],
  ["/aɪ/", ["time", "sign", "eye", "fly", "high", "buy"]],
  ["/ɔɪ/", ["boy", "coin", "toy", "noise", "joy", "choice"]],
  ["/əʊ/", ["road", "boat", "know", "though", "home", "coat"]],
  ["/aʊ/", ["house", "cow", "out", "plough", "now", "loud"]],
  ["/ɪə/", ["ear", "dear", "beer", "fear", "here", "career"]],
  ["/eə/", ["hair", "care", "bear", "there", "pear", "air"]],
  ["/ʊə/", ["tour", "cure", "pure", "endure", "curious", "rural"]],
];
const CONS_GROUPS = [
  ["/k/", ["chemistry", "school", "character", "king", "quarter", "choir"]],
  ["/tʃ/", ["chair", "church", "cheese", "chant", "chapter", "cheek"]],
  ["/ʃ/", ["sugar", "shine", "show", "shelf", "shadow", "shake"]],
  ["/s/", ["sun", "city", "science", "scent", "psychology", "cinema"]],
  ["/θ/", ["think", "thank", "thick", "thief", "thread", "thirty"]],
  ["/ð/", ["this", "that", "these", "those", "they", "though"]],
  ["/ʒ/", ["vision", "measure", "pleasure", "division", "garage"]],
  ["/j/", ["yellow", "yeast", "yoke", "yawn", "youth", "university"]],
  ["/w/", ["wait", "wine", "one", "wood", "wool", "west"]],
  ["/m/", ["make", "man", "moment", "manner", "mouth", "market"]],
  ["/f/", ["photo", "phone", "fish", "fan", "farmer", "ferry"]],
  ["/h/", ["house", "horse", "hat", "hungry", "helmet", "hammer"]],
];
const VOWEL_ODD_SETS = [0, 3, 5, 8, 9, 13];
function buildVowels() {
  const out = [];
  let k = 0;
  VOWEL_GROUPS.forEach(([sym, words]) => {
    out.push(mkQ({ topic: T_OVW, text: `The vowel sound in the word "${words[0]}" is`, correct: sym,
      distractors: sampleN(rng, VOWEL_GROUPS.map((g) => g[0]).filter((s) => s !== sym), 3),
      explanation: `In RP, "${words[0]}" is pronounced with the vowel ${sym}.`, difficulty: diffFor(k++) }));
    for (let r = 0; r < 2; r++) {
      const stim = words[r % words.length];
      const corr = pick(rng, words.filter((w) => w !== stim));
      const dis = sampleN(rng, VOWEL_GROUPS.filter((g) => g[0] !== sym), 3).map((g) => pick(rng, g[1]));
      out.push(mkQ({ topic: T_OVW, text: `Which word contains the same vowel sound as "${stim}"?`, correct: corr,
        distractors: dis,
        explanation: `"${stim}" and "${corr}" both contain the vowel ${sym}; the other options contain different vowel sounds.`,
        difficulty: diffFor(k++) }));
    }
  });
  VOWEL_ODD_SETS.forEach((gi, j) => {
    const [sym, words] = VOWEL_GROUPS[gi];
    const trio = words.slice(0, 3);
    const corr = pick(rng, pick(rng, VOWEL_GROUPS.filter((g) => g[0] !== sym))[1]);
    const dis = sampleN(rng, words.filter((w) => !trio.includes(w)), 3);
    out.push(mkQ({ topic: T_OVW,
      text: `Which word does NOT contain the same vowel sound as the others: "${trio.join('", "')}"?`,
      correct: corr, distractors: dis,
      explanation: `"${trio.join('", "')}" and the three like options all contain ${sym}; "${corr}" does not.`,
      difficulty: diffFor(j) }));
  });
  CONS_GROUPS.forEach(([sym, words]) => {
    if (sym === "/ʒ/") {
      out.push(mkQ({ topic: T_OVW, text: "The consonant sound /ʒ/ occurs in", correct: words[0],
        distractors: sampleN(rng, CONS_GROUPS.filter((g) => g[0] !== sym), 3).map((g) => pick(rng, g[1])),
        explanation: `/ʒ/ is heard in the middle of "${words[0]}", as in "vi${'-'}sion".`,
        difficulty: diffFor(k++) }));
      return;
    }
    out.push(mkQ({ topic: T_OVW, text: `The consonant sound at the beginning of "${words[0]}" is`, correct: sym,
      distractors: sampleN(rng, CONS_GROUPS.map((g) => g[0]).filter((s) => s !== sym), 3),
      explanation: `"${words[0]}" begins with the consonant ${sym}.`, difficulty: diffFor(k++) }));
    for (let r = 0; r < 2; r++) {
      const stim = words[r % words.length];
      const corr = pick(rng, words.filter((w) => w !== stim));
      const dis = sampleN(rng, CONS_GROUPS.filter((g) => g[0] !== sym), 3).map((g) => pick(rng, g[1]));
      out.push(mkQ({ topic: T_OVW, text: `Which word begins with the same consonant sound as "${stim}"?`, correct: corr,
        distractors: dis,
        explanation: `"${stim}" and "${corr}" both begin with the consonant ${sym}.`,
        difficulty: diffFor(k++) }));
    }
  });
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 11. Oral English: Stress and Syllables
// ═════════════════════════════════════════════════════════════════════
const SYL_WORDS = [
  ["cat", 1], ["judge", 1], ["strength", 1], ["school", 1], ["laugh", 1],
  ["teacher", 2], ["garden", 2], ["money", 2], ["pencil", 2], ["kitchen", 2],
  ["brother", 2], ["language", 2], ["business", 2], ["table", 2],
  ["banana", 3], ["tomorrow", 3], ["hospital", 3], ["national", 3], ["family", 3], ["library", 3],
  ["education", 4], ["mathematics", 4], ["dictionary", 4], ["television", 4], ["punctuation", 4], ["agriculture", 4],
  ["examination", 5], ["university", 5], ["opportunity", 5], ["immediately", 5],
];
const STRESS_MULTI = [
  ["banana", 2], ["photographer", 2], ["education", 3], ["development", 2], ["examination", 4],
  ["important", 2], ["beautiful", 1], ["understand", 3], ["computer", 2], ["competition", 3],
  ["government", 1], ["poverty", 1], ["horizon", 2], ["mechanic", 2], ["industry", 1],
  ["successful", 2], ["determine", 2], ["agriculture", 1], ["argument", 1], ["condition", 2],
  ["emergency", 2], ["opportunity", 3], ["television", 1], ["director", 2], ["festival", 1],
  ["ambition", 2], ["necessity", 3],
];
const STRESS_POOL_1F = ["airport", "football", "table", "sister", "biscuit", "jungle", "carbon", "money", "summer", "dinner"];
const STRESS_POOL_2S = ["again", "alone", "today", "perhaps", "career", "control", "success", "machine", "debate", "police", "because", "away"];
const EMPH_ROWS = [
  [["Bola bought a new dress.", "new", ["Bola", "bought", "dress"], "that the dress was new and not old"]],
  [["Bola bought a new dress.", "dress", ["Bola", "bought", "new"], "that the thing bought was a dress and not something else"]],
  [["Bola bought a new dress.", "Bola", ["bought", "new", "dress"], "that Bola, and nobody else, bought the dress"]],
  [["Ade sent the parcel by air.", "air", ["Ade", "sent", "parcel"], "that the parcel went by air and not by road"]],
  [["Ade sent the parcel by air.", "parcel", ["Ade", "sent", "air"], "that it was the parcel that was sent, not a letter"]],
  [["Ade sent the parcel by air.", "Ade", ["sent", "parcel", "air"], "that Ade, and no one else, sent the parcel"]],
  [["Musa drives a lorry to Kano.", "lorry", ["Musa", "drives", "Kano"], "that the vehicle is a lorry and not a bus"]],
  [["Musa drives a lorry to Kano.", "Kano", ["Musa", "drives", "lorry"], "that the destination is Kano and not Lagos"]],
  [["Musa drives a lorry to Kano.", "Musa", ["drives", "lorry", "Kano"], "that Musa, and not his brother, does the driving"]],
  [["Tunde reads at night.", "night", ["Tunde", "reads", "at"], "that the reading is done at night, not in the daytime"]],
  [["Tunde reads at night.", "Tunde", ["reads", "night", "at"], "that Tunde, and not another person, reads at night"]],
  [["The chief planted yams last year.", "yams", ["chief", "planted", "year"], "that the crop planted was yams and not maize"]],
  [["The chief planted yams last year.", "chief", ["planted", "yams", "year"], "that the chief, and not anybody else, planted the yams"]],
  [["The chief planted yams last year.", "last", ["chief", "planted", "yams"], "that the planting was done last year and not this year"]],
];
function buildStress() {
  const out = [];
  let k = 0;
  SYL_WORDS.forEach(([w, n]) => {
    const cands = [n - 2, n - 1, n + 1, n + 2, n + 3].filter((x) => x >= 1 && x !== n);
    out.push(mkQ({ topic: T_OSS, text: `How many syllables are in the word "${w}"?`, correct: String(n),
      distractors: sampleN(rng, cands, 3).map(String),
      explanation: `"${w}" is pronounced in ${n} syllable${n > 1 ? "s" : ""} when said carefully.`,
      difficulty: diffFor(k++) }));
  });
  const ORD = ["the first syllable", "the second syllable", "the third syllable", "the fourth syllable"];
  STRESS_MULTI.forEach(([w, p]) => {
    out.push(mkQ({ topic: T_OSS, text: `In which syllable does the stress fall in the word "${w}"?`,
      correct: ORD[p - 1], distractors: ORD.filter((x) => x !== ORD[p - 1]),
      explanation: `"${w}" carries its strongest stress on ${ORD[p - 1]}.`, difficulty: diffFor(k++) }));
  });
  for (let i = 0; i < 8; i++) {
    const c = STRESS_POOL_1F[i];
    const d = [STRESS_POOL_2S[i % 12], STRESS_POOL_2S[(i + 1) % 12], STRESS_POOL_2S[(i + 2) % 12]];
    out.push(mkQ({ topic: T_OSS,
      text: `Which of these words is stressed on the first syllable: "${d[0]}", "${d[1]}", "${c}", "${d[2]}"?`,
      correct: c, distractors: d,
      explanation: `"${c}" is stressed on the first syllable; "${d[0]}", "${d[1]}" and "${d[2]}" are stressed on the second.`,
      difficulty: diffFor(k++) }));
  }
  for (let i = 0; i < 8; i++) {
    const c = STRESS_POOL_2S[i];
    const d = [STRESS_POOL_1F[i], STRESS_POOL_1F[(i + 3) % 10], STRESS_POOL_1F[(i + 6) % 10]];
    out.push(mkQ({ topic: T_OSS,
      text: `Which of these words is stressed on the second syllable: "${d[0]}", "${c}", "${d[1]}", "${d[2]}"?`,
      correct: c, distractors: d,
      explanation: `"${c}" is stressed on the second syllable; "${d[0]}", "${d[1]}" and "${d[2]}" are stressed on the first.`,
      difficulty: diffFor(k++) }));
  }
  EMPH_ROWS.forEach(([r], i) => {
    const [sent, target, dis, gloss] = r;
    out.push(mkQ({ topic: T_OSS, text: `Which word in "${sent}" should receive emphatic stress to show ${gloss}?`,
      correct: target, distractors: dis,
      explanation: `Emphatic stress falls on "${target}" to show ${gloss}.`, difficulty: diffFor(i) }));
  });
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 12. Oral English: Intonation and Rhyme
// ═════════════════════════════════════════════════════════════════════
const OIR_PAI = [
  ["Intonation", "the rise and fall of the voice in speaking"],
  ["Rising intonation", "a tune that indicates a question or uncertainty"],
  ["Falling intonation", "a tune that indicates a statement or a completed thought"],
  ["Rhyme", "the identity of end sounds between words"],
  ["Rhythm", "the regular pattern of stressed and unstressed syllables in speech"],
  ["Sentence stress", "the extra force given to content words in a sentence"],
  ["Pitch", "the highness or lowness of the voice in speech"],
  ["Tune", "the melodic pattern of an utterance"],
];
const INTON_ROWS = [
  ["Which intonation is appropriate at the end of a yes/no question such as 'Did you come yesterday?'", "rising intonation", ["falling intonation", "level intonation", "falling-rising intonation"], "Yes/no questions normally take rising intonation."],
  ["Which intonation is appropriate at the end of a wh-question such as 'Where are you going?'", "falling intonation", ["rising intonation", "level intonation", "falling-rising intonation"], "Wh-questions normally take falling intonation."],
  ["A simple statement such as 'Ngozi sells fabrics.' ends with", "falling intonation", ["rising intonation", "level tone", "falling-rising tone"], "Statements end with falling intonation."],
  ["A command such as 'Shut the door.' is normally spoken with", "falling intonation", ["rising intonation", "rising-falling tone", "level tone"], "Commands take falling intonation."],
  ["Polite requests such as 'Could you help me, please?' are usually spoken with", "rising intonation", ["falling intonation", "level intonation", "no intonation"], "Polite requests take rising intonation."],
  ["'You are coming, aren't you?' spoken to confirm what the speaker already believes takes", "falling intonation on the tag", ["rising intonation on the tag", "level tone on the tag", "rising-falling tone on the tag"], "A tag question expecting agreement takes falling intonation."],
  ["'You locked the gate, didn't you?' asked in genuine doubt takes", "rising intonation on the tag", ["falling intonation on the tag", "level tone on the tag", "falling-rising tone on the tag"], "A tag asked in real uncertainty takes rising intonation."],
  ["In the list 'apples, oranges and pears', the tone on the first two items is", "rising", ["falling", "level", "falling-rising"], "Non-final list items take rising tone; the last item takes falling tone."],
  ["An exclamation such as 'What a beautiful dress!' ends with", "falling intonation", ["rising intonation", "level tone", "rising-falling tone"], "Exclamations take falling intonation."],
  ["Greetings such as 'Good morning.' are normally spoken with", "falling intonation", ["rising intonation", "level tone", "falling-rising tone"], "Greetings take falling intonation."],
  ["The tune that expresses doubt or hesitation on a single word like 'Well ...' is", "falling-rising", ["falling", "rising", "level"], "The fall-rise tune expresses doubt or reservation."],
  ["'Is that your bag?' differs from 'What is your name?' in that the first normally takes", "rising intonation", ["falling intonation", "level intonation", "falling-rising intonation"], "The yes/no question rises; the wh-question falls."],
  ["Which of these sentences would normally be spoken with rising intonation?", "Are the results out?", ["The results are out.", "When were the results released?", "Publish the results at once."], "Only the yes/no question takes rising intonation."],
  ["Which of these sentences would normally end with falling intonation?", "Wash the plates.", ["Are you washing the plates?", "Will you wash the plates?", "Can you wash the plates?"], "The command takes falling tone; the yes/no questions rise."],
  ["Emphasis in speech is conveyed mainly through", "changes in pitch, loudness and length", ["whispering every word", "removing all stress", "spelling the words out"], "Speakers mark emphasis through pitch, loudness and length."],
  ["In natural speech, sentence stress falls mainly on", "nouns, main verbs, adjectives and adverbs", ["articles and prepositions", "conjunctions only", "auxiliary verbs only"], "Content words carry sentence stress; structure words are weakly stressed."],
  ["In the answer to 'Who is playing football?', the sentence 'The boys are playing football' stresses", "boys", ["are", "playing", "football"], "The answer to 'who' stresses the subject 'boys'."],
  ["A question expressing surprise, such as 'He won?', is spoken with", "rising intonation", ["falling intonation", "level intonation", "falling-rising intonation"], "Surprise questions rise."],
  ["'Whose book is this?' normally ends with", "falling intonation", ["rising intonation", "level tone", "falling-rising tone"], "Wh-questions take falling intonation."],
];
const RHYME_GROUPS = [
  ["cat", ["cat", "hat", "mat", "bat", "fat"]],
  ["sing", ["sing", "ring", "king", "wing", "bring"]],
  ["day", ["day", "say", "pay", "tray", "clay"]],
  ["moon", ["moon", "soon", "spoon", "noon", "tune"]],
  ["book", ["book", "look", "cook", "took", "hook"]],
  ["light", ["light", "night", "fight", "right", "sight"]],
  ["house", ["house", "mouse", "louse", "spouse"]],
  ["pain", ["pain", "rain", "main", "brain", "chain"]],
  ["dear", ["dear", "fear", "near", "year", "hear"]],
  ["hair", ["hair", "fair", "pair", "care", "dare"]],
  ["cold", ["cold", "bold", "fold", "gold", "hold"]],
  ["bag", ["bag", "flag", "drag", "brag", "tag"]],
  ["get", ["get", "set", "net", "wet", "jet"]],
  ["true", ["true", "blue", "few", "crew", "flew"]],
  ["stone", ["stone", "phone", "bone", "tone", "lone"]],
  ["loud", ["loud", "cloud", "proud", "crowd"]],
];
const RHYME_ODD_SETS = [0, 1, 2, 5, 7, 13];
function buildIntonation() {
  const out = [
    ...pairQuestions({ rng, topic: T_OIR, pairs: OIR_PAI, pool: OIR_PAI, difficulty: "MEDIUM" }),
    ...rowsToQs(T_OIR, INTON_ROWS),
  ];
  let k = 0;
  RHYME_GROUPS.forEach(([stim0, words]) => {
    for (let r = 0; r < 2; r++) {
      const stim = words[r % words.length];
      const corr = pick(rng, words.filter((w) => w !== stim));
      const dis = sampleN(rng, RHYME_GROUPS.filter((g) => g[0] !== stim0), 3).map((g) => pick(rng, g[1]));
      out.push(mkQ({ topic: T_OIR, text: `Which of the following words rhymes with "${stim}"?`, correct: corr,
        distractors: dis,
        explanation: `"${corr}" ends with the same sound as "${stim}"; the other options end with different sounds.`,
        difficulty: diffFor(k++) }));
    }
  });
  RHYME_ODD_SETS.forEach((gi, j) => {
    const words = RHYME_GROUPS[gi][1];
    const trio = words.slice(0, 3);
    const corr = pick(rng, pick(rng, RHYME_GROUPS.filter((g) => !g[1].includes(words[0])))[1]);
    const dis = [...words.slice(3), trio[2]];
    out.push(mkQ({ topic: T_OIR,
      text: `Which of these words does NOT rhyme with the others: "${trio.join('", "')}"?`,
      correct: corr, distractors: dis,
      explanation: `"${dis.join('", "')}" all end with the same sound as "${trio[0]}"; "${corr}" does not rhyme with them.`,
      difficulty: diffFor(j) }));
  });
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 13. Punctuation and Capitalization
// ═════════════════════════════════════════════════════════════════════
const PUN_PAI = [
  ["Full stop", "the mark that ends a declarative sentence or an abbreviation"],
  ["Comma", "the mark that separates items in a list or clauses in a sentence"],
  ["Apostrophe", "the mark that shows possession or the omission of letters"],
  ["Colon", "the mark that introduces a list, an explanation or a quotation"],
  ["Semicolon", "the mark that joins two closely related independent clauses"],
  ["Question mark", "the mark that ends a direct question"],
  ["Exclamation mark", "the mark that ends an emphatic or surprising statement"],
  ["Quotation marks", "the marks that enclose direct speech or a quotation"],
  ["Hyphen", "the mark that joins the parts of a compound word"],
  ["Dash", "the mark that marks an abrupt break or emphasis in a sentence"],
  ["Capital letter", "the form used to begin sentences and proper nouns"],
  ["Parentheses", "the marks that enclose an aside or extra information in a sentence"],
];
const PUN_ROWS = [
  ["Which sentence is correctly punctuated?", "We bought yams, rice and beans.", ["We bought yams rice and beans.", "We bought, yams rice and beans.", "We bought yams, rice and, beans."], "Commas separate the items in a list."],
  ["The book belonging to Bola is written", "Bola's book", ["Bolas' book", "Bola book's", "Bolas book"], "The singular possessive takes an apostrophe before the s: \"Bola's\"."],
  ["The hostel belonging to the boys (many boys) is written", "the boys' hostel", ["the boys hostel", "the boys's hostel", "the boy's hostel"], "For a plural already ending in s, the apostrophe comes after the s: \"the boys'\"."],
  ["The contracted form of \"do not\" is", "don't", ["dont", "do'nt", "donot"], "The apostrophe replaces the omitted \"o\" in \"don't\"."],
  ["\"It's\" is the contraction of", "it is", ["its", "of it", "it was"], "\"It's\" stands for \"it is\" or \"it has\"; \"its\" shows possession."],
  ["Which sentence is correctly capitalized?", "My father travelled to Nigeria last month.", ["my father travelled to nigeria last month?", "My father travelled too Nigeria last month.", "My father travelled to Nigeria last month,"], "The sentence begins with a capital, the proper noun \"Nigeria\" takes a capital, and the sentence ends with a full stop."],
  ["Capital letters are required for", "proper nouns and the beginnings of sentences", ["every important word only", "all nouns without exception", "verbs and adjectives only"], "Capitals begin sentences and proper nouns."],
  ["Which option correctly capitalizes the days of the week?", "The meeting holds on Monday and Tuesday.", ["The meeting holds on monday, and tuesday.", "The meetings holds on Monday and Tuesday.", "The meeting holds on Monday and Tuesday?"], "Days of the week take capital letters and the sentence ends with a full stop."],
  ["The correct end punctuation for 'What a pity' is", "What a pity!", ["What a pity.", "What a pity?", "What a pity,"], "Exclamations end with an exclamation mark."],
  ["The correct end punctuation for 'Where did you put the key' is", "Where did you put the key?", ["Where did you put the key.", "Where did you put the key!", "Where did you put the key,"], "Direct questions end with a question mark."],
  ["Choose the sentence with the correct punctuation of the indirect question.", "He asked where I lived.", ["He asked where I lived?.", "He asked, where did I live.", "He asked where I lived!"], "Indirect questions end with a full stop, not a question mark."],
  ["The correctly punctuated version of the direct speech 'I am tired said Ada' is", "\"I am tired,\" said Ada.", ["\"I am tired\" said Ada.", "\"I am tired\", said Ada.", "\"I am tired.\" said Ada."], "The comma goes inside the quotation marks before the reporting clause."],
  ["A colon is correctly used in", "Bring the following: pens, books and rulers.", ["Bring the following, pens books rulers.", "Bring the following; pens books rulers.", "Bring: the following pens books rulers."], "A colon introduces a list."],
  ["A semicolon is correctly used in", "I studied hard; I passed the examination.", ["I studied hard; and I passed the examination.", "I studied, hard; I passed the examination.", "I studied hard; because I passed."], "A semicolon joins closely related clauses without a conjunction."],
  ["The hyphen is correctly used in", "a well-known author", ["a well known author", "a wellknown author", "a well - known author"], "Compound modifiers like \"well-known\" take a hyphen."],
  ["Which sentence correctly uses a dash for an abrupt break?", "He ran — he did not stop.", ["He ran — ,he did not stop.", "He ran — ; he did not stop.", "He ran — and, he did not stop, —"], "The dash marks the sudden break; no other mark accompanies it."],
  ["The abbreviation of \"for example\" written with correct punctuation is", "e.g.", ["e.g", "eg.", "e,g."], "Both full stops are required in \"e.g.\"."],
  ["Which sentence shows the correct apostrophe use for essays belonging to the pupils?", "The pupils' essays were marked.", ["The pupils essays' were marked.", "The pupil's essays' were marked.", "The pupils essays were marked."], "\"Pupils\" is plural in s, so the apostrophe follows the s: \"pupils'\"."],
  ["Which sentence correctly separates the introductory phrase?", "After the storm, we cleared the compound.", ["After the storm we cleared the compound.", "After, the storm we cleared the compound.", "After the storm we, cleared the compound."], "A comma follows an introductory adverbial phrase."],
  ["Which sentence correctly separates list items that already contain commas?", "We invited Ada, the prefect; Bola, the captain; and Musa, the drummer.", ["We invited Ada, the prefect, Bola, the captain, and Musa, the drummer.", "We invited Ada the prefect Bola the captain and Musa the drummer.", "We invited Ada; the prefect, Bola; the captain, and Musa; the drummer."], "Semicolons separate list items that contain internal commas."],
  ["In a sentence, the title of a book should be written with", "a capital letter on the first and main words", ["small letters throughout", "a capital letter on the last word only", "figures instead of letters"], "Book titles capitalize the first and main words."],
  ["The first word of a direct quotation inside a sentence begins with", "a capital letter", ["a small letter always", "a number", "a dash"], "The first word of a quoted sentence takes a capital letter."],
  ["Which sentence is correctly written?", "The 2019 elections were peaceful.", ["The 2019 elections was peaceful.", "The 2019 election were peaceful.", "the 2019 elections were peaceful,"], "Only the sentence start takes a capital here; \"elections\" is an ordinary noun and the sentence ends with a full stop."],
  ["In a letter, 'Dear Sir,' is followed on the next line by", "the heading or the first line of the body", ["the signature", "the date", "the subscription"], "After the salutation comes the heading or the body of the letter."],
  ["Which sentence correctly punctuates the direct address?", "Bola, come here.", ["Bola come here.", "Bola; come here.", "Bola: come here."], "A direct address is separated from the rest by a comma."],
  ["The correctly punctuated sentence connector version is", "However, the rain stopped later.", ["However the rain stopped later.", "However; the rain stopped later.", "However: the rain stopped later."], "Sentence connectors like \"However\" take a comma after them."],
  ["The apostrophe in 'o'clock' shows", "the omission of letters", ["possession", "a quotation", "a list"], "\"o'clock\" historically omits letters of \"of the clock\"."],
  ["The possessive form of 'it' is written", "its", ["it's", "its'", "it is"], "The possessive of \"it\" is \"its\", without an apostrophe."],
  ["The correct end mark after 'Have you finished your assignment' is", "?", [".", "!", ","], "Direct questions end with a question mark."],
  ["Which sentence uses capital letters correctly?", "I told Musa that I would visit Abuja in December.", ["I told to Musa that I would visit Abuja in December.", "I told Musa that I would visit Abuja on December.", "I told Musa that I would visit Abuja in December,"], "The pronoun I, the proper nouns Musa and Abuja, and the month December take capital letters."],
];
function buildPunctuation() {
  return [
    ...pairQuestions({ rng, topic: T_PUN, pairs: PUN_PAI, pool: PUN_PAI, difficulty: "MEDIUM" }),
    ...rowsToQs(T_PUN, PUN_ROWS),
  ];
}

// ═════════════════════════════════════════════════════════════════════
// generate() — assembles the full bank from every topic builder
// ═════════════════════════════════════════════════════════════════════
export function generate() {
  rng = mulberry32(hashSeed("english-language"));
  return [
    ...buildConcord(),
    ...buildTenses(),
    ...buildPrepositions(),
    ...buildCompletion(),
    ...buildSynonyms(),
    ...buildIdioms(),
    ...buildRegisters(),
    ...buildComprehension(),
    ...buildEssay(),
    ...buildVowels(),
    ...buildStress(),
    ...buildIntonation(),
    ...buildPunctuation(),
    ...hardExtra("english-language", rng),
  ];
}
