// Literature in English — WAEC/NECO-standard question bank (Oke Ogun Practice)
// All example lines/excerpts are ORIGINAL constructions written for this bank.
// No real published works are quoted or attributed.
import { mulberry32, hashSeed, mkQ, numQ, pairQuestions, pick, sampleN } from "../engine.mjs";
import { hardExtra } from "../hard-extra.mjs";

export const slug = "literature-in-english";

const T = {
  TERMS: "Literary Terms and Concepts",
  GENRES: "Genres of Literature",
  FIGURES: "Figures of Speech",
  SOUND: "Sound Devices and Wordplay",
  DRAMA: "Drama: Types and Elements",
  PROSE: "Prose: Types and Elements",
  FORMS: "Poetry: Forms and Elements",
  METRE: "Poetry: Rhythm and Metre",
  IDENT: "Literary Appreciation: Identifying Devices",
  INTERP: "Literary Appreciation: Interpreting Passages",
  POV: "Point of View and Narrative Voice",
};

// ═══════════════════ TERM/DEFINITION PAIRS ═══════════════════
// Terms and Concepts — EASY
const TERMS_EASY = [
  ["plot", "the arranged sequence of events in a story"],
  ["setting", "the time and place in which a story happens"],
  ["theme", "the central idea a literary work explores"],
  ["character", "a person, animal or figure taking part in a story"],
  ["conflict", "the struggle between opposing forces in a story"],
  ["protagonist", "the central character around whom the story moves"],
  ["antagonist", "the character or force opposing the protagonist"],
  ["tone", "the writer's attitude towards the subject or reader"],
  ["mood", "the feeling a literary work creates in the reader"],
  ["atmosphere", "the general emotional surroundings of a scene"],
  ["suspense", "the anxious uncertainty about what happens next"],
  ["foreshadowing", "a hint of events that are yet to happen"],
  ["flashback", "a return to events that happened earlier"],
  ["style", "the distinctive manner in which a writer expresses ideas"],
  ["diction", "the choice of words used by a writer"],
  ["imagery", "the use of words that appeal to the senses"],
  ["symbolism", "the use of objects or actions to stand for ideas"],
  ["moral", "the lesson a story is meant to teach"],
  ["characterization", "the process of creating and revealing characters"],
  ["flat character", "a character built around a single trait"],
  ["round character", "a complex character with many sides"],
  ["dynamic character", "a character who changes during the story"],
  ["static character", "a character who remains unchanged throughout"],
  ["foil", "a character contrasted with another to highlight qualities"],
];

// Terms and Concepts — MEDIUM
const TERMS_MED = [
  ["stock character", "a stereotyped character appearing again and again in fiction"],
  ["confidant", "a trusted character to whom a protagonist reveals secrets"],
  ["sub-plot", "a minor story running alongside the main plot"],
  ["exposition", "the opening part that introduces background information"],
  ["turning point", "the moment when the direction of the plot changes"],
  ["denouement", "the final unravelling of the complications of a plot"],
  ["cliffhanger", "an ending that leaves the outcome unsettled"],
  ["narrative hook", "an attention-grabbing opening that draws the reader in"],
  ["motif", "a recurring element that supports the theme"],
  ["in medias res", "beginning a story in the middle of the action"],
  ["frame story", "a main story that contains one or more inner stories"],
  ["satire", "the use of wit to ridicule human faults and institutions"],
  ["parody", "a comic imitation of the manner of another work or writer"],
  ["allegory", "a story with a second hidden meaning beneath the surface"],
  ["realism", "the presentation of life as it really is, without idealizing"],
  ["romanticism", "writing that celebrates emotion, nature and imagination"],
  ["didactic literature", "writing whose chief aim is to teach a lesson"],
  ["escapist literature", "writing that carries readers away from real life"],
  ["epiphany", "a sudden moment of insight or self-discovery"],
  ["local colour", "details of customs, dress and speech of a particular place"],
  ["caricature", "a ridiculous exaggeration of a person's features"],
  ["stereotype", "a fixed oversimplified idea of a type of person"],
  ["utopia", "an imagined society of perfect order and happiness"],
  ["dystopia", "an imagined society that has gone badly wrong"],
  ["connotation", "the suggested or emotional meaning of a word"],
  ["denotation", "the literal dictionary meaning of a word"],
  ["register", "the level and kind of language fitting a situation"],
  ["colloquialism", "an informal expression of everyday speech"],
  ["jargon", "special words used by a trade or professional group"],
  ["archaism", "the deliberate use of old-fashioned words or forms"],
  ["neologism", "a newly coined word or expression"],
  ["cliche", "an expression worn out and stale through overuse"],
  ["epithet", "a descriptive phrase attached to a person or thing"],
  ["red herring", "a misleading clue that diverts attention from the truth"],
  ["twist ending", "a surprise reversal at the close of a story"],
  ["open ending", "an ending deliberately left for the reader to settle"],
  ["dramatic irony", "the situation where the audience knows more than a character"],
  ["idiolect", "the distinctive language pattern of one speaker"],
  ["direct characterization", "the writer openly states a character's qualities"],
  ["indirect characterization", "traits revealed through actions, speech and other reactions"],
  ["anti-hero", "a central character lacking the usual noble qualities"],
  ["eponymous character", "a character who gives the work its title"],
  ["narrative technique", "any method a writer uses to tell the story"],
  ["pathos", "a quality that arouses pity or sorrow"],
  ["flashforward", "a scene showing events that are yet to come"],
  ["social setting", "the customs and class world shown in a work"],
  ["narrative structure", "the overall shape and arrangement of a story"],
  ["internal conflict", "a struggle within a character's own mind"],
  ["external conflict", "a struggle against forces outside the character"],
  ["dilemma", "a choice between two equally difficult alternatives"],
  ["villain", "the character whose evil actions drive the conflict"],
];

// Terms and Concepts — HARD
const TERMS_HARD = [
  ["catharsis", "the purging of pity and fear an audience feels"],
  ["hubris", "the overweening pride that brings a hero's downfall"],
  ["hamartia", "the fatal flaw that causes a hero's ruin"],
  ["anagnorisis", "the hero's moment of recognition of the truth"],
  ["peripeteia", "the sudden reversal of a hero's fortune"],
  ["verisimilitude", "the appearance of being true or real in a work"],
  ["intertextuality", "the echo of other texts within a text"],
  ["stream of consciousness", "narration that follows the unbroken flow of a mind"],
  ["suspension of disbelief", "the reader's acceptance of impossible happenings"],
  ["metafiction", "fiction that draws attention to its own fictional nature"],
  ["magical realism", "realistic fiction that treats magic as ordinary life"],
  ["defamiliarization", "making the familiar appear strange to renew perception"],
  ["dramatic unities", "the classical limits of time, place and action"],
  ["objective correlative", "a set of objects arranged to evoke a specific emotion"],
  ["polyphony", "the coexistence of many independent voices in one novel"],
  ["implied author", "the version of the writer a work seems to present"],
  ["implied reader", "the reader the text itself seems to address"],
  ["motivation", "the reasons a work gives for a character's actions"],
  ["mimesis", "the imitation of life and nature in art"],
  ["naturalism", "a harsher realism showing people shaped by environment"],
  ["classicism", "writing that values order, balance and formal rules"],
];

// Genres of Literature — EASY
const GENRES_EASY = [
  ["literature", "written works valued for their artistic merit"],
  ["prose", "ordinary written language arranged in sentences and paragraphs"],
  ["poetry", "literary art expressed in verse with concentrated language"],
  ["drama", "a story written to be performed by actors before an audience"],
  ["novel", "an extended fictional prose narrative of considerable length"],
  ["short story", "a brief fictional prose narrative readable in one sitting"],
  ["fiction", "prose narrative invented by the writer's imagination"],
  ["non-fiction", "factual writing about real people and events"],
  ["autobiography", "the story of a person's life written by that person"],
  ["biography", "the story of a person's life written by another person"],
];

// Genres of Literature — MEDIUM
const GENRES_MED = [
  ["genre", "a recognised category or type of literary work"],
  ["novella", "a fictional prose work shorter than a novel but longer than a short story"],
  ["flash fiction", "an extremely brief complete story of a few hundred words"],
  ["parable", "a short simple story teaching a spiritual or moral lesson"],
  ["myth", "an ancient sacred story explaining beliefs or natural phenomena"],
  ["legend", "a traditional story regarded as historical but unverifiable"],
  ["folktale", "a traditional story passed by word of mouth down generations"],
  ["memoir", "a factual account of the writer's own experiences and memories"],
  ["diary", "a personal day-to-day record of events and private feelings"],
  ["essay", "a short prose composition examining a single subject"],
  ["travelogue", "a written account of a traveller's experiences of places"],
  ["anthology", "a collected volume of works by different writers"],
  ["children's literature", "books written and shaped for young readers"],
  ["oral literature", "verbal art forms handed down by speech, not writing"],
  ["written literature", "literary works recorded in writing or print"],
  ["fable", "a short tale with animal characters that teaches a moral"],
];

// Genres of Literature — HARD
const GENRES_HARD = [
  ["literary canon", "the body of works accepted as the most important"],
  ["criticism", "the analysis and judgement of literary works"],
];

// Figures of Speech — EASY
const FIGURES_EASY = [
  ["simile", "a comparison using like or as"],
  ["metaphor", "a direct comparison of unlike things without like or as"],
  ["personification", "giving human qualities to non-human things"],
  ["hyperbole", "deliberate exaggeration for emphasis or effect"],
  ["irony", "saying or showing the opposite of what is meant"],
  ["oxymoron", "two contradictory words placed side by side"],
  ["paradox", "a statement that seems self-contradictory yet holds truth"],
  ["euphemism", "a mild word substituted for a harsh or unpleasant one"],
  ["pun", "a play on words with more than one meaning"],
  ["metonymy", "using a closely associated word for the thing meant"],
  ["synecdoche", "using a part to stand for the whole"],
  ["antithesis", "balancing sharply contrasting ideas in one statement"],
  ["climax", "arranging ideas in order of rising importance"],
  ["anticlimax", "a sudden drop from the important to the trivial"],
  ["apostrophe", "addressing an absent person or thing as if present"],
  ["allusion", "a brief reference to a well-known person, place or event"],
  ["rhetorical question", "a question asked for effect, not requiring an answer"],
  ["understatement", "making a thing seem smaller or less serious than it is"],
  ["sarcasm", "bitter mockery intended to wound"],
  ["juxtaposition", "placing contrasting elements side by side for effect"],
];

// Figures of Speech — MEDIUM
const FIGURES_MED = [
  ["innuendo", "an indirect remark suggesting something unflattering"],
  ["invective", "insulting or abusive language aimed at someone"],
  ["burlesque", "a ridicule that treats a serious subject lightly"],
  ["lampoon", "a sharp written attack on a particular person"],
  ["epigram", "a brief pointed saying, often witty"],
  ["aphorism", "a short statement expressing a general truth"],
  ["proverb", "a traditional saying that gives practical advice"],
  ["idiom", "a fixed expression whose meaning is not literal"],
  ["extended metaphor", "a metaphor developed through several lines or passages"],
  ["mixed metaphor", "the clumsy blending of two incompatible images"],
  ["verbal irony", "saying the opposite of what one really means"],
  ["situational irony", "an outcome directly opposite to what was expected"],
  ["pathetic fallacy", "ascribing human feelings to nature or weather"],
  ["anthropomorphism", "making animals or objects behave fully like humans"],
  ["dysphemism", "harsh wording used in place of a mild expression"],
  ["biblical allusion", "a reference to stories or figures from the Bible"],
  ["historical allusion", "a reference to real people or events of the past"],
  ["tautology", "saying the same thing twice in different words"],
  ["periphrasis", "expressing an idea in many words instead of few"],
  ["asyndeton", "the omission of conjunctions between related clauses"],
  ["polysyndeton", "the repeated use of conjunctions between clauses"],
  ["dead metaphor", "a metaphor so familiar it is no longer felt as one"],
  ["literary allusion", "a reference to another literary work or writer"],
  ["epitaph", "an inscription or verse commemorating a dead person"],
  ["eulogy", "a speech or writing in praise of the dead"],
  ["motto", "a short phrase expressing a guiding principle"],
  ["parenthesis", "a word group inserted into a sentence as an aside"],
  ["ellipsis", "the omission of words understood from the context"],
  ["double entendre", "a phrase open to two meanings, one of them risqué"],
];

// Figures of Speech — HARD
const FIGURES_HARD = [
  ["zeugma", "one verb governing two objects, one literal and one figurative"],
  ["chiasmus", "reversing the order of words in successive clauses"],
  ["antimetabole", "repeating words in reverse order for effect"],
  ["hyperbaton", "unusual word order used for emphasis"],
  ["anadiplosis", "repetition ending one clause and opening the next"],
  ["epizeuxis", "immediate repetition of a word with no words between"],
  ["litotes", "understatement made by denying the opposite"],
  ["zoomorphism", "giving human beings animal qualities"],
  ["kenning", "a compact metaphorical phrase replacing a simple noun"],
  ["conceit", "an elaborate extended metaphor governing a whole passage"],
  ["hendiadys", "two words joined by and expressing a single idea"],
  ["paronomasia", "the formal name for the pun as a figure of speech"],
];

// Sound Devices and Wordplay — EASY
const SOUND_EASY = [
  ["alliteration", "repetition of the same initial consonant sound in nearby words"],
  ["rhyme", "the repetition of similar sounds, usually at line ends"],
  ["onomatopoeia", "words that imitate the sounds they name"],
  ["repetition", "repeating a word or phrase to stress an idea"],
  ["homophone", "a word that sounds like another but differs in meaning"],
];

// Sound Devices and Wordplay — MEDIUM
const SOUND_MED = [
  ["assonance", "repetition of similar vowel sounds in nearby words"],
  ["consonance", "repetition of similar consonant sounds within or at word ends"],
  ["sibilance", "repetition of soft s or sh sounds for a hissing effect"],
  ["end rhyme", "rhyme falling at the ends of successive verse lines"],
  ["internal rhyme", "rhyme falling within a single verse line"],
  ["anaphora", "repetition opening successive lines or clauses"],
  ["epistrophe", "repetition closing successive lines or clauses"],
  ["parallelism", "balancing phrases with matching grammatical patterns"],
  ["homonym", "a word spelled and sounded like another but different in meaning"],
  ["homograph", "a word spelled like another but different in sound or meaning"],
  ["euphony", "the use of pleasant, smooth-sounding combinations of words"],
  ["cacophony", "the deliberate use of harsh, jarring sounds"],
  ["tongue twister", "a phrase hard to say quickly because of repeated sounds"],
];

// Sound Devices and Wordplay — HARD
const SOUND_HARD = [
  ["slant rhyme", "a near rhyme using similar but not identical sounds"],
  ["eye rhyme", "words that rhyme on the page but not in speech"],
  ["masculine rhyme", "rhyme on a single final stressed syllable"],
  ["feminine rhyme", "rhyme on a stressed syllable followed by an unstressed one"],
  ["spoonerism", "an accidental swap of initial sounds between two words"],
  ["malapropism", "the comical use of a wrong word similar in sound"],
  ["portmanteau word", "a word formed by blending parts of two words"],
  ["plosive alliteration", "alliteration using abrupt b, d, g or k sounds"],
];

// Drama: Types and Elements — EASY
const DRAMA_EASY = [
  ["script", "the written text of a play"],
  ["playwright", "a person who writes plays"],
  ["act", "a major division of a play"],
  ["scene", "a subdivision of an act, usually one place and time"],
  ["stage directions", "the playwright's instructions about movement and setting"],
  ["dialogue", "conversation between characters in a play"],
  ["props", "movable objects used by actors during a performance"],
  ["costume", "the clothing worn by actors to fit their roles"],
  ["lighting", "the controlled illumination of the stage"],
  ["audience", "the gathered spectators watching a performance"],
  ["theatre", "a building or art of staging dramatic performances"],
  ["rehearsal", "a practice session before the public performance"],
  ["interval", "a break between acts of a performance"],
  ["scenery", "the painted background and set pieces on the stage"],
];

// Drama: Types and Elements — MEDIUM
const DRAMA_MED = [
  ["dramatis personae", "the list of characters in a play"],
  ["prologue", "an opening speech that introduces a play"],
  ["epilogue", "a closing speech that rounds off a play"],
  ["monologue", "a long speech by one character to others"],
  ["soliloquy", "a speech made by a character alone on stage"],
  ["aside", "a brief remark to the audience unheard by other characters"],
  ["makeup", "cosmetics used to change or highlight an actor's face"],
  ["sound effect", "recorded or produced sound used in a performance"],
  ["tragedy", "a serious play ending in the hero's downfall or death"],
  ["comedy", "a light amusing play with a happy ending"],
  ["tragicomedy", "a play mixing tragic and comic elements"],
  ["farce", "an exaggerated, improbable comedy of chaotic situations"],
  ["melodrama", "a sensational play with exaggerated emotion and clear villains"],
  ["comedy of manners", "a comedy satirizing the customs of fashionable society"],
  ["romantic comedy", "a comic play whose plot centres on love"],
  ["black comedy", "comedy that finds humour in grim or dreadful subjects"],
  ["mime", "performance using gestures without speech"],
  ["improvisation", "performing without a prepared or written script"],
  ["interlude", "a short entertainment performed between acts"],
  ["morality play", "an allegorical drama teaching moral lessons"],
  ["chorus", "a group commenting on the action in some classical plays"],
  ["comic relief", "a humorous episode easing tension in a serious play"],
  ["tragic hero", "the noble character destroyed by fate and his own flaw"],
  ["prompter", "the person hidden from view who feeds forgotten lines"],
  ["stage manager", "the officer coordinating scenery, actors and cues"],
  ["director", "the person who interprets the play and guides the actors"],
  ["producer", "the person who finances and organizes the production"],
  ["one-act play", "a complete short play performed without an interval"],
  ["playlet", "a very short play"],
];

// Drama: Types and Elements — HARD
const DRAMA_HARD = [
  ["proscenium stage", "a stage framed by an arch facing the audience directly"],
  ["theatre in the round", "a stage surrounded by the audience on all sides"],
  ["fourth wall", "the imaginary barrier between actors and audience"],
  ["revenge tragedy", "a tragedy whose plot centres on a quest for revenge"],
  ["closet drama", "a play written to be read rather than performed"],
  ["masque", "an elaborate court entertainment combining speech, dance and music"],
  ["catastrophe", "the final disaster that closes a tragedy"],
  ["deus ex machina", "an implausible power that suddenly resolves the plot"],
  ["dumb show", "action performed silently without spoken words"],
  ["blocking", "the planned movements and positions of actors on stage"],
];

// Prose: Types and Elements — EASY
const PROSE_EASY = [
  ["chapter", "a main division of a novel or longer prose work"],
  ["sequel", "a work continuing the story of an earlier work"],
  ["prequel", "a work telling events that happened before an earlier work"],
  ["trilogy", "a set of three linked works telling one larger story"],
  ["sketch", "a short slight piece describing a person or scene"],
  ["tale", "a simple narrative, often traditional in origin"],
];

// Prose: Types and Elements — MEDIUM
const PROSE_MED = [
  ["epistolary novel", "a novel told through letters or diary entries"],
  ["picaresque novel", "a novel following a roguish hero through episodic adventures"],
  ["novel of manners", "a novel recreating the social customs of a class"],
  ["gothic novel", "a novel of mystery, horror and gloomy medieval settings"],
  ["historical novel", "a novel set in a documented period of the past"],
  ["science fiction", "fiction built on imagined science and technology"],
  ["fantasy fiction", "fiction set in impossible worlds ruled by magic"],
  ["crime fiction", "fiction whose plot turns on a crime and its solution"],
  ["saga", "a long narrative of a family or community across generations"],
  ["vignette", "a brief impressionistic scene without much plot"],
  ["epigraph", "a quotation placed at the head of a book or chapter"],
  ["preface", "the author's introductory note before the main text"],
  ["foreword", "an introduction to a book written by someone other than the author"],
  ["dedication", "a note naming the person to whom a book is inscribed"],
  ["blurb", "a short promotional description printed on a book cover"],
  ["appendix", "supplementary material placed at the end of a book"],
  ["pseudonym", "a pen name used by a writer instead of the real name"],
  ["digression", "a departure from the main subject of the narrative"],
  ["episodic plot", "a plot made up of loosely connected episodes"],
  ["linear plot", "a plot told in strict order of time"],
  ["romance", "a tale of adventure, love and marvels"],
  ["creative nonfiction", "factual writing shaped with literary technique"],
  ["narrative essay", "an essay that tells a story"],
  ["descriptive essay", "an essay that paints a person, place or thing"],
  ["argumentative essay", "an essay that supports a position with reasons"],
  ["expository essay", "an essay that explains a subject clearly"],
  ["rising action", "the events that build tension after the exposition"],
  ["falling action", "the events after the climax moving towards resolution"],
  ["complication", "the introduction of obstacles that deepen the conflict"],
];

// Prose: Types and Elements — HARD
const PROSE_HARD = [
  ["bildungsroman", "a novel tracing a hero's growth from youth to maturity"],
];

// Poetry: Forms and Elements — EASY
const FORMS_EASY = [
  ["sonnet", "a fourteen-line lyric poem with a fixed rhyme scheme"],
  ["couplet", "a pair of rhyming lines forming a unit"],
  ["quatrain", "a stanza of four lines"],
  ["stanza", "a group of lines forming a unit in a poem"],
  ["lyric", "a short melodic poem expressing personal feeling"],
  ["ballad", "a song-like narrative poem telling a story"],
  ["ode", "a lyric poem of praise in elevated language"],
  ["elegy", "a reflective poem mourning the dead or a loss"],
  ["epic", "a long narrative poem celebrating a hero's deeds"],
  ["limerick", "a humorous five-line poem with an aabba rhyme scheme"],
  ["haiku", "a three-line Japanese form of five, seven and five syllables"],
  ["free verse", "poetry without regular metre or rhyme"],
  ["refrain", "a line or phrase repeated at intervals in a poem"],
  ["rhyme scheme", "the pattern of end rhymes marked with letters"],
  ["narrative poem", "a poem that tells a story"],
  ["verse", "writing arranged in rhythmical lines"],
];

// Poetry: Forms and Elements — MEDIUM
const FORMS_MED = [
  ["octave", "a group of eight lines in verse"],
  ["sestet", "a group of six lines in verse"],
  ["tercet", "a group of three lines in verse"],
  ["heroic couplet", "a rhymed pair of iambic pentameter lines"],
  ["blank verse", "unrhymed iambic pentameter"],
  ["dirge", "a brief funeral song expressing grief"],
  ["panegyric", "an elaborate formal poem of public praise"],
  ["pastoral", "a poem idealizing rural life and shepherds"],
  ["hymn", "a religious song or poem of praise to God"],
  ["acrostic", "a poem whose line beginnings spell out a word"],
  ["concrete poetry", "poetry arranged on the page to picture its subject"],
  ["performance poetry", "poetry composed for spoken delivery before an audience"],
  ["dramatic monologue", "a poem in which one character speaks to a silent listener"],
  ["doggerel", "crudely written comic verse with a loose rhythm"],
  ["mock epic", "a poem using grand epic style for a trivial subject"],
  ["epic simile", "an elaborate extended comparison used in epic poetry"],
  ["invocation", "a call to a muse or deity at the opening of an epic"],
  ["line", "a single row of words in a poem"],
];

// Poetry: Forms and Elements — HARD
const FORMS_HARD = [
  ["Petrarchan sonnet", "a sonnet of an octave rhyming abbaabba and a varying sestet"],
  ["Shakespearean sonnet", "a sonnet of three quatrains and a couplet rhyming abab cdcd efef gg"],
  ["ottava rima", "an eight-line stanza rhyming abababcc"],
  ["rhyme royal", "a seven-line stanza rhyming ababbcc"],
  ["terza rima", "three-line stanzas linked by aba bcb cdc chaining"],
  ["ballad stanza", "a four-line stanza rhyming abcb in alternating four- and three-beat lines"],
  ["sestina", "a thirty-nine-line poem compulsorily repeating six end words"],
  ["villanelle", "a nineteen-line poem with two recurring refrains"],
  ["sonnet sequence", "a chain of sonnets linked by one theme"],
  ["epithalamion", "a poem written to celebrate a marriage"],
];

// Poetry: Rhythm and Metre — EASY
const METRE_EASY = [
  ["rhythm", "the pattern of stressed and unstressed sounds in verse"],
  ["iamb", "a foot of one unstressed followed by one stressed syllable"],
  ["trochee", "a foot of one stressed followed by one unstressed syllable"],
];

// Poetry: Rhythm and Metre — MEDIUM
const METRE_MED = [
  ["metre", "the regular arrangement of stressed and unstressed syllables"],
  ["foot", "the basic unit of metre, usually two or three syllables"],
  ["anapaest", "a foot of two unstressed followed by one stressed syllable"],
  ["dactyl", "a foot of one stressed followed by two unstressed syllables"],
  ["spondee", "a foot of two stressed syllables"],
  ["iambic pentameter", "a line of five iambs, ten syllables in all"],
  ["scansion", "the analysis of a line's pattern of stresses"],
  ["caesura", "a marked pause falling inside a line of verse"],
  ["enjambment", "the running of a sentence beyond the end of a line"],
  ["end-stopped line", "a line ending in a natural pause of punctuation"],
  ["pentameter", "a line containing five metrical feet"],
  ["tetrameter", "a line containing four metrical feet"],
  ["trimeter", "a line containing three metrical feet"],
  ["stress", "the emphasis given to a syllable in speech or verse"],
  ["cadence", "the natural rise and fall of spoken rhythm in a passage"],
];

// Poetry: Rhythm and Metre — HARD
const METRE_HARD = [
  ["trochaic tetrameter", "a line of four trochaic feet"],
  ["dimeter", "a line containing two metrical feet"],
  ["hexameter", "a line containing six metrical feet"],
  ["alexandrine", "a line of six iambic feet"],
  ["rising metre", "metre moving from unstressed to stressed, as in iambs"],
  ["falling metre", "metre moving from stressed to unstressed, as in trochees"],
  ["elision", "slurring a syllable out to keep the metrical pattern"],
  ["masculine ending", "a line ending on a stressed syllable"],
  ["feminine ending", "a line ending on an extra unstressed syllable"],
  ["sprung rhythm", "a rhythm built on clustered stresses rather than regular feet"],
];

// Point of View and Narrative Voice — EASY
const POV_EASY = [
  ["narrator", "the voice that tells the story"],
  ["point of view", "the angle from which a story is told"],
  ["first-person narrator", "a narrator who speaks as I and takes part in the story"],
];

// Point of View and Narrative Voice — MEDIUM
const POV_MED = [
  ["second-person narration", "narration that addresses the reader as you"],
  ["third-person narration", "narration that refers to characters as he, she or they"],
  ["omniscient narrator", "a narrator who knows every character's thoughts and actions"],
  ["objective point of view", "narration that reports only what can be seen and heard"],
  ["narrative voice", "the personality and manner of the telling"],
  ["interior monologue", "a character's thoughts rendered directly on the page"],
  ["direct address", "the narrator speaking straight to the reader"],
  ["observer narrator", "a narrator who watches events without driving them"],
  ["multiple narrators", "a story told through several different narrators"],
];

// Point of View and Narrative Voice — HARD
const POV_HARD = [
  ["limited third-person narration", "narration that enters only one character's mind"],
  ["intrusive narrator", "a narrator who comments on and judges the story"],
  ["unreliable narrator", "a narrator whose account the reader must distrust"],
  ["naive narrator", "a narrator too innocent to understand what he reports"],
  ["focalization", "the perspective through which events are perceived"],
  ["free indirect discourse", "third-person narration laced with a character's own thoughts"],
  ["first-person plural", "narration that speaks as we and us"],
  ["narrative distance", "how closely the narration follows a character's mind"],
];

// Literary Appreciation: Identifying Devices — imagery pairs
const IDENT_PAIRS = [
  ["visual imagery", "word pictures appealing to the sense of sight"],
  ["auditory imagery", "word pictures appealing to the sense of hearing"],
  ["olfactory imagery", "word pictures appealing to the sense of smell"],
  ["gustatory imagery", "word pictures appealing to the sense of taste"],
  ["tactile imagery", "word pictures appealing to the sense of touch"],
  ["kinaesthetic imagery", "word pictures suggesting movement and muscle strain"],
];

// ═══════════════════ SUBJECT-WIDE PAIR POOL ═══════════════════
const ALL_PAIRS = [
  ...TERMS_EASY, ...TERMS_MED, ...TERMS_HARD,
  ...GENRES_EASY, ...GENRES_MED, ...GENRES_HARD,
  ...FIGURES_EASY, ...FIGURES_MED, ...FIGURES_HARD,
  ...SOUND_EASY, ...SOUND_MED, ...SOUND_HARD,
  ...DRAMA_EASY, ...DRAMA_MED, ...DRAMA_HARD,
  ...PROSE_EASY, ...PROSE_MED, ...PROSE_HARD,
  ...FORMS_EASY, ...FORMS_MED, ...FORMS_HARD,
  ...METRE_EASY, ...METRE_MED, ...METRE_HARD,
  ...POV_EASY, ...POV_MED, ...POV_HARD,
  ...IDENT_PAIRS,
];

// ═══════════════════ APPRECIATION: IDENTIFYING DEVICES ═══════════════════
// Plausible-but-wrong device names used as distractors for each correct device.
const DEV_D = {
  simile: ["metaphor", "personification", "hyperbole", "oxymoron", "metonymy"],
  metaphor: ["simile", "personification", "metonymy", "hyperbole", "synecdoche"],
  personification: ["metaphor", "apostrophe", "hyperbole", "simile", "onomatopoeia"],
  hyperbole: ["litotes", "understatement", "metaphor", "simile", "irony"],
  litotes: ["hyperbole", "irony", "antithesis", "oxymoron", "euphemism"],
  irony: ["hyperbole", "paradox", "euphemism", "litotes", "sarcasm"],
  "situational irony": ["verbal irony", "hyperbole", "paradox", "euphemism"],
  oxymoron: ["paradox", "antithesis", "zeugma", "metaphor", "litotes"],
  paradox: ["oxymoron", "irony", "antithesis", "hyperbole", "litotes"],
  antithesis: ["paradox", "oxymoron", "chiasmus", "parallelism", "juxtaposition"],
  metonymy: ["synecdoche", "metaphor", "personification", "apostrophe", "symbolism"],
  synecdoche: ["metonymy", "metaphor", "personification", "symbolism", "hyperbole"],
  euphemism: ["dysphemism", "innuendo", "irony", "hyperbole", "litotes"],
  pun: ["idiom", "metaphor", "irony", "epigram", "hyperbole"],
  apostrophe: ["metonymy", "hyperbole", "simile", "oxymoron", "invocation"],
  onomatopoeia: ["alliteration", "assonance", "sibilance", "euphony", "hyperbole"],
  alliteration: ["assonance", "consonance", "sibilance", "onomatopoeia", "rhyme"],
  assonance: ["alliteration", "consonance", "sibilance", "rhyme", "onomatopoeia"],
  sibilance: ["assonance", "consonance", "cacophony", "euphony", "rhyme"],
  consonance: ["alliteration", "assonance", "sibilance", "internal rhyme", "onomatopoeia"],
  anaphora: ["epistrophe", "epizeuxis", "refrain", "antithesis", "climax"],
  epistrophe: ["anaphora", "epizeuxis", "refrain", "antithesis", "climax"],
  epizeuxis: ["anaphora", "epistrophe", "refrain", "climax", "antithesis"],
  chiasmus: ["antithesis", "anaphora", "epistrophe", "zeugma"],
  polysyndeton: ["asyndeton", "anaphora", "climax", "antithesis", "refrain"],
  asyndeton: ["polysyndeton", "climax", "antithesis", "zeugma", "refrain"],
  zeugma: ["chiasmus", "asyndeton", "synecdoche", "metonymy", "polysyndeton"],
  "rhetorical question": ["apostrophe", "hyperbole", "irony", "antithesis", "epigram"],
  understatement: ["hyperbole", "euphemism", "antithesis", "oxymoron", "metaphor"],
  climax: ["anticlimax", "asyndeton", "antithesis", "hyperbole", "refrain"],
  anticlimax: ["climax", "hyperbole", "paradox", "antithesis", "refrain"],
  "biblical allusion": ["historical allusion", "literary allusion", "euphemism", "oxymoron", "simile"],
  "historical allusion": ["biblical allusion", "literary allusion", "hyperbole", "oxymoron", "metaphor"],
  "extended metaphor": ["simile", "allegory", "personification", "paradox", "oxymoron"],
  epigram: ["proverb", "irony", "pun", "antithesis", "euphemism"],
  innuendo: ["hyperbole", "euphemism", "sarcasm", "antithesis", "pun"],
  anadiplosis: ["anaphora", "epistrophe", "epizeuxis", "refrain", "climax"],
  hyperbaton: ["antithesis", "zeugma", "asyndeton", "oxymoron", "anaphora"],
  invective: ["lampoon", "euphemism", "hyperbole", "sarcasm", "pun"],
};

// [original line, dominant device, explanation, difficulty]
const IDENT_LINES = [
  ["Her voice was a blade in the silent room.", "metaphor", "The voice is directly named a blade — a comparison without 'like' or 'as'.", "EASY"],
  ["He fought like a wounded lion.", "simile", "'Like' signals an explicit comparison between the man and a wounded lion.", "EASY"],
  ["The mountains listened, and the valleys held their breath.", "personification", "Mountains that listen and valleys that hold their breath are given human abilities.", "EASY"],
  ["I have begged you ten thousand times to lock the gate.", "hyperbole", "'Ten thousand times' is an impossible count used for deliberate exaggeration.", "EASY"],
  ["By evening the results were not disappointing.", "litotes", "The praise arrives by denying the opposite — 'not disappointing' means quite good.", "HARD"],
  ["What a wonderful friend you are — you reported me to my employer!", "irony", "The praise is the opposite of what the speaker feels; the betrayal proves it.", "MEDIUM"],
  ["She is a study in gentle violence.", "oxymoron", "'Gentle' and 'violence' contradict each other yet sit side by side.", "MEDIUM"],
  ["The more we gave away, the more we seemed to have.", "paradox", "Giving that increases having seems contradictory but carries a truth about generosity.", "MEDIUM"],
  ["To work is to live; to idle is to die slowly.", "antithesis", "Work and idleness, living and dying, are balanced as sharp opposites.", "HARD"],
  ["The crown has spoken; the village must obey.", "metonymy", "'The crown' stands for the king who wears it — an associated object for the person.", "EASY"],
  ["All eyes turned to the new prefect.", "synecdoche", "'Eyes', a part, stands for the whole people watching.", "EASY"],
  ["We do not say our brother died; we say he has gone to rest.", "euphemism", "'Gone to rest' softens the harsh fact of death.", "EASY"],
  ["The cyclist abandoned the race because he was two-tired.", "pun", "'Two-tired' plays on 'too tired' and 'two tyres' at once.", "MEDIUM"],
  ["O faithful River, carry my griefs to the sea.", "apostrophe", "An absent, non-human river is addressed directly as if it could hear.", "MEDIUM"],
  ["The old clock coughed and cleared its throat before striking noon.", "personification", "A clock that coughs and clears its throat is dressed in human behaviour.", "MEDIUM"],
  ["The gate banged and the pots rattled in the kitchen.", "onomatopoeia", "'Banged' and 'rattled' imitate the very sounds they describe.", "EASY"],
  ["Wild winds whipped the weary wharf.", "alliteration", "The repeated initial 'w' sound binds the words together.", "EASY"],
  ["The old goat groans alone on the cold road.", "assonance", "The long 'o' vowel echoes through goat, groans, alone, cold and road.", "MEDIUM"],
  ["Six shy sisters sighed and shivered.", "sibilance", "The hissing 's' and 'sh' sounds dominate the line.", "HARD"],
  ["The lark struck far in the dark park.", "consonance", "The 'rk' consonant cluster repeats within and at the ends of the words.", "HARD"],
  ["Give me the pen; give me the book; give me the chance to write my own name.", "anaphora", "'Give me' opens each successive clause.", "MEDIUM"],
  ["We laboured for the farm, we sang for the farm, we buried our fathers on the farm.", "epistrophe", "'The farm' closes each successive clause.", "MEDIUM"],
  ["Faster! Faster! Faster! cried the drummer.", "epizeuxis", "The word 'Faster' is repeated immediately, with nothing between.", "HARD"],
  ["She sings when she works, and she works when she sings.", "chiasmus", "The clauses reverse each other in mirrored order.", "HARD"],
  ["He packed his bag, and his lamp, and his papers, and his coat.", "polysyndeton", "'And' is repeated where it could be omitted, slowing the list.", "HARD"],
  ["The flood took the roof, the bed, the goat, the photograph album.", "asyndeton", "The list runs without any conjunction, rushing through the losses.", "HARD"],
  ["He left his heart and his suitcase in Enugu.", "zeugma", "One verb, 'left', governs a figurative object and a literal one.", "HARD"],
  ["Shall I ever forget the kindness of that stranger?", "rhetorical question", "The question expects no answer; it asserts that he will never forget.", "MEDIUM"],
  ["The flood that swallowed our street was, let us say, an inconvenience.", "understatement", "A swallowed street is far more than 'an inconvenience' — the loss is played down.", "MEDIUM"],
  ["He lost his purse, then his job, then his family, then his mind.", "climax", "The losses mount in order of growing gravity.", "MEDIUM"],
  ["He conquered the storm, the sea, the sniper, and the queue at the bank.", "anticlimax", "After heroic conquests, the trivial queue deflates the build-up.", "MEDIUM"],
  ["She painted her face and waited at the window, a true Jezebel.", "biblical allusion", "The reference to Jezebel calls up the scheming queen of the Bible.", "MEDIUM"],
  ["Our mayor fiddled while the market burned, a second Nero.", "historical allusion", "The allusion is to Nero, the Roman emperor of history.", "MEDIUM"],
  ["The night swallowed the last drumbeat.", "personification", "Night is given the human act of swallowing.", "MEDIUM"],
  ["My life is a farm: I planted hope in the wet season, I weeded despair from every ridge, and I waited for a harvest the drought kept postponing.", "extended metaphor", "One comparison — life as a farm — is developed across several lines.", "HARD"],
  ["A promise made at midnight is broken by breakfast.", "epigram", "The brief, pointed saying lands as wit with a general truth inside.", "MEDIUM"],
  ["The senator always arrives exactly when the money arrives.", "innuendo", "The remark suggests corruption without stating it openly.", "HARD"],
  ["The drum called the youth, and the youth answered the drum.", "anadiplosis", "'The youth' ends the first clause and opens the next.", "HARD"],
  ["Strong the woman was, and fearless her heart.", "hyperbaton", "Normal word order is inverted for emphasis.", "HARD"],
  ["You wanderer without shame, son of a restless goat!", "invective", "The line is direct, sustained verbal abuse.", "HARD"],
  ["The fire station burned down while the town slept.", "situational irony", "The outcome — the firefighters' own station burning — is the opposite of what one expects.", "MEDIUM"],
  ["Time is a thief with soft hands.", "metaphor", "Time is directly identified as a thief; there is no 'like' or 'as'.", "EASY"],
  ["Her smile spread like sunlight across the compound.", "simile", "'Like' compares the smile to spreading sunlight.", "EASY"],
  ["I could sleep for a whole year.", "hyperbole", "A year of sleep is an obvious exaggeration for tiredness.", "EASY"],
  ["We are told the old man 'passed on' in the small hours.", "euphemism", "'Passed on' is the mild substitute for 'died'.", "MEDIUM"],
];

const IDENT_TPL = [
  (l) => `Identify the figure of speech used in this line: "${l}"`,
  (l) => `Which literary device dominates this line: "${l}"?`,
  (l) => `The device employed in "${l}" is`,
  (l) => `What figure of speech is illustrated by this line: "${l}"?`,
  (l) => `The dominant device in "${l}" is`,
];

// Imagery senses and original lines that appeal to each sense.
const SENSES = ["visual imagery", "auditory imagery", "olfactory imagery", "gustatory imagery", "tactile imagery", "kinaesthetic imagery"];

const SENSE_TPL = [
  (l) => `Which type of imagery is at work in this line: "${l}"?`,
  (l) => `The sense chiefly appealed to in "${l}" is`,
  (l) => `This line, "${l}", appeals chiefly to`,
];

const SENSE_LINES = [
  ["The bitter taste of unsweetened cassava stayed with me all day.", "gustatory imagery", "Bitterness on the tongue is a taste impression.", "EASY"],
  ["The shrill whistle tore through the dawn.", "auditory imagery", "A whistle is something heard — sound, not sight or touch.", "MEDIUM"],
  ["The rough bark scraped my palm as I climbed.", "tactile imagery", "Roughness against skin is a touch sensation.", "MEDIUM"],
  ["Smoke from the refuse heap hung thick and sour in the air.", "olfactory imagery", "Sour-smelling smoke addresses the nose.", "MEDIUM"],
  ["Gold light spilled across the packed red earth.", "visual imagery", "Colour and light — gold, red, spilled — appeal to the eye.", "EASY"],
  ["Her shoulders hauled the water up, rope after rope.", "kinaesthetic imagery", "Hauling, shoulders and rope suggest strenuous movement and muscle strain.", "MEDIUM"],
  ["The crowd roared, and the sound rolled over the rooftops.", "auditory imagery", "Rolling, roaring sound is heard — an auditory picture.", "MEDIUM"],
  ["The pepper's sting ran from tongue to throat for minutes.", "gustatory imagery", "The burning is felt in the act of tasting — tongue and throat.", "MEDIUM"],
  ["Cold iron bit my fingers at the gate.", "tactile imagery", "Cold against fingers is a touch sensation.", "MEDIUM"],
  ["The field of marigolds blazed orange to the fence.", "visual imagery", "Colour blazing to the fence is a sight.", "EASY"],
];

// ═══════════════════ APPRECIATION: INTERPRETING PASSAGES ═══════════════════
// [original passage, [question, correct, [3 distractors], why, difficulty], [second question...]]
const INTERP = [
  ["The rain has taken our roof, and still my mother smiles as she counts the pots she has left.",
    ["What mood does this extract chiefly create?", "hopeful endurance", ["crushing despair", "sheer indifference", "hot anger"], "The mother's smile amid loss points to courage and hope rather than despair.", "EASY"],
    ["What does the mother's smiling suggest?", "she chooses courage over despair", ["the loss means nothing to her", "she is unaware of the damage", "she expects the rain to stop soon"], "Her smile in the face of loss signals deliberate resilience, not ignorance or carelessness.", "MEDIUM"]],
  ["Old Kofi sat at the gate long after the guests had gone, turning his walking stick as if it were a key to somewhere far away.",
    ["What mood does the extract create?", "wistful longing", ["noisy celebration", "cold fury", "cheap mischief"], "The lone figure after the guests and the key to 'somewhere far away' evoke gentle, aching nostalgia.", "MEDIUM"],
    ["The walking-stick 'key' image suggests that Kofi", "longs for a distant time or place", ["intends to repair the gate", "has lost the house key", "is planning tonight's party"], "The imagined key opens not a door but a memory, showing his mind travelling elsewhere.", "MEDIUM"]],
  ["They gave him a medal on Friday and buried his file on Monday.",
    ["The tone of this extract is best described as", "ironical", ["admiring", "playful", "consoling"], "The swift swing from honour to erasure carries a bitter, ironic sting.", "HARD"],
    ["The contrast in the extract suggests that", "public praise can be brief and hollow", ["medals are always given on Fridays", "files are buried with their owners", "offices close early on Mondays"], "Juxtaposing the medal and the buried file exposes how quickly institutions abandon those they celebrate.", "HARD"]],
  ["Do not commend the palm tree until the storm has tested its roots.",
    ["What does the line advise?", "withhold praise until worth is proven", ["never plant palm trees", "praise every tree at once", "avoid all storms"], "The line counsels that only tested character deserves commendation.", "EASY"],
    ["The theme explored is", "worth is proven by adversity", ["farming brings wealth", "youth is wasted on the young", "silence conquers all"], "The palm's tested roots stand for character proven under hardship.", "MEDIUM"]],
  ["My father's hands, cracked like dry riverbeds, still found strength to carry me when the fever came.",
    ["The comparison of the hands to dry riverbeds stresses", "hardship endured over many years", ["his love of swimming", "the coming rainy season", "his hatred of farming"], "The cracked, dry imagery shows years of toil — yet the hands still carry the child.", "MEDIUM"],
    ["The tone of the speaker towards the father is", "affectionate admiration", ["quiet resentment", "open contempt", "mere curiosity"], "The tender memory of being carried reveals love and respect.", "MEDIUM"]],
  ["The headmaster's voice was soft, yet every word landed like a stone dropped into our stomachs.",
    ["The mood created in the extract is", "dread", ["comfort", "jubilation", "boredom"], "Words landing like stones produce fear and heaviness in the listeners.", "EASY"],
    ["The contrast between the soft voice and the stone-like words shows that", "gentle speech can still threaten", ["the headmaster always whispers", "stones fall in the classroom", "the pupils are deaf"], "The mismatch between manner and message heightens the menace.", "MEDIUM"]],
  ["We counted the yams twice, and both times the heap grew smaller.",
    ["The extract suggests that", "something is quietly taking the yams", ["yams multiply at night", "the farmers miscounted", "the heap is sacred"], "A shrinking heap under repeated counting implies theft or loss no one admits.", "EASY"],
    ["The atmosphere of the extract is", "uneasy suspicion", ["festive joy", "calm confidence", "playful teasing"], "The double counting and the shrinking heap breed quiet distrust.", "MEDIUM"]],
  ["She wore her mother's wrapper, and in the mirror two women stood where one should be.",
    ["What the mirror image suggests is that", "she feels the weight of her mother's role", ["the mirror is broken", "her mother hides in the room", "she owns two wrappers"], "The doubled figure dramatizes the inheritance of an identity and its burdens.", "HARD"],
    ["The mood of the extract is", "reflective", ["cheerful", "frantic", "flippant"], "The quiet mirror scene invites thought about lineage and selfhood.", "HARD"]],
  ["The recruiter smiled with all his teeth, and none of the smile reached his eyes.",
    ["The description suggests that the recruiter is", "insincere", ["friendly", "hungry", "youthful"], "A smile that stops at the teeth signals pretended goodwill.", "EASY"],
    ["The writer's attitude towards the recruiter is", "distrustful", ["grateful", "playful", "envious"], "The divided smile warns the reader against the man's promises.", "MEDIUM"]],
  ["First the drums, then the footsteps, then the knock that nobody in the house dared to answer.",
    ["The mood of the extract is", "suspenseful", ["joyful", "dreamy", "amused"], "The staged approach of sounds builds fearful expectation.", "EASY"],
    ["The ordering of drums, footsteps and knock achieves", "a steady escalation of fear", ["proof that drums cause knocks", "a comic mix-up of guests", "the verses of a song"], "Each sound brings the unknown closer, tightening the suspense.", "MEDIUM"]],
  ["Grandmother says the river owes nobody an explanation, yet every year it takes a child.",
    ["The community's attitude to the river is best described as", "awed and fearful", ["openly affectionate", "amused and light", "scornful and rude"], "A power that takes without explaining commands reverence mixed with terror.", "HARD"],
    ["The phrase 'owes nobody an explanation' presents the river as", "an unaccountable power", ["a talkative neighbour", "a paying debtor", "a harmless stream"], "The river is figured as answerable to no one — hence its dread.", "HARD"]],
  ["I bought the future with my sleepless nights, and the future paid me in full.",
    ["'The future paid me in full' implies that", "his sacrifice brought success", ["he was cheated of wages", "he received coins only", "the future still owes him"], "The commercial image converts toil into earned reward.", "MEDIUM"],
    ["The tone of the speaker is", "triumphant", ["regretful", "fearful", "apologetic"], "Payment 'in full' rings with satisfied pride.", "MEDIUM"]],
  ["The chief's new car gleamed while the clinic shelves stood empty.",
    ["The contrast exposes", "misplaced priorities in leadership", ["the superiority of cars to clinics", "a newly painted clinic", "the chief's love of driving"], "Juxtaposing luxury with lack indicts the leadership's values.", "MEDIUM"],
    ["The tone of the extract is", "critical", ["celebratory", "indifferent", "nostalgic"], "The pointed contrast conveys censure, not praise.", "MEDIUM"]],
  ["When the malaria came, the whole compound became one family.",
    ["The extract suggests that", "crisis united the neighbours", ["the clinic was nearby", "the family was already large", "malaria spreads through compounds"], "Shared illness dissolves separate households into mutual care.", "EASY"],
    ["The theme explored is", "solidarity in hardship", ["the dangers of self-medication", "the coming of the rains", "urban loneliness"], "The compound's response dramatizes communal support.", "MEDIUM"]],
  ["Her laughter filled the room, and even the furniture seemed to sit up straighter.",
    ["The effect of the second image is to show", "her liveliness animating the room", ["new chairs were bought", "the room needed repairs", "the guests stood up to leave"], "Furniture responding to laughter magnifies her vitality.", "MEDIUM"],
    ["The mood of the extract is", "joyous", ["gloomy", "tense", "solemn"], "Laughter that lifts even furniture paints pure cheer.", "EASY"]],
  ["The letter said 'we regret to inform you', and the words did not regret at all.",
    ["The final clause suggests that", "the phrase is a cold formula", ["the writer forgot the words", "regret is a currency", "the letter was misdelivered"], "Stock phrases of regret often carry no feeling at all.", "MEDIUM"],
    ["The tone towards the letter's writers is", "bitterly ironical", ["warmly forgiving", "openly admiring", "simply puzzled"], "The speaker mocks the hollowness of official sympathy.", "MEDIUM"]],
  ["Under the mango tree the old men argued the same argument the rain had argued last season.",
    ["The 'same argument' implies that", "their debates are endless and repetitive", ["they quarrel with the rainfall", "the tree offers counsel", "the season settles disputes"], "Comparing a yearly debate to the returning rain stresses its endlessness.", "HARD"],
    ["The mood is best described as", "wry amusement", ["violent rage", "deep mourning", "nervous dread"], "The gentle humour of endless old men's debates colours the scene.", "MEDIUM"]],
  ["He promised us heaven and delivered a form to fill.",
    ["The extract suggests that", "his promise proved hollow", ["heaven requires paperwork", "forms are precious gifts", "he built a church at once"], "Grand promise, petty delivery: the gap between them is the point.", "EASY"],
    ["The tone is", "disillusioned", ["grateful", "fearful", "celebratory"], "The inflate-then-deflate structure voices disappointment.", "MEDIUM"]],
  ["Night fell like a verdict on the village, and every window shut its eye.",
    ["The mood of the extract is", "foreboding", ["festive", "restful", "dreamy"], "A verdict-like night and shut windows breathe fear.", "MEDIUM"],
    ["'Every window shut its eye' suggests that", "villagers hid themselves away from fear", ["the houses were newly built", "the windows needed repairs", "the village kept early market hours"], "Windows closing like eyes show a community sealing itself against danger.", "HARD"]],
  ["My voice was a small bird in my chest; still, I opened my mouth and let it fly.",
    ["The bird image conveys", "timidity overcome by courage", ["a pet kept at home", "singing as a profession", "an illness of the chest"], "A trapped little bird made to fly maps fear giving way to speech.", "MEDIUM"],
    ["The theme dramatized is", "courage despite fear", ["the care of animals", "the loss of a voice", "obedience to elders"], "Releasing the 'bird' is the act of brave self-expression.", "MEDIUM"]],
  ["They renamed the school after the man who sold its land.",
    ["The tone of the extract is", "ironical", ["reverent", "nostalgic", "playful"], "Honouring the very man who harmed the school is classic irony.", "MEDIUM"],
    ["The extract attacks", "the hypocrisy of public honours", ["the cost of land surveying", "the naming of streets", "the students' poor results"], "The renaming exposes how honours can mask betrayal.", "MEDIUM"]],
  ["Bread is scarce, yet the baker dreams in loaves.",
    ["The baker's dreaming suggests", "hope persists amid scarcity", ["he sleeps while working", "bread causes strange dreams", "he refuses to bake bread"], "Dreaming in loaves amid want keeps hope alive.", "MEDIUM"],
    ["The mood of the extract is", "quietly hopeful", ["angry", "fearful", "bored"], "Scarcity plus dreaming yields patient hope.", "EASY"]],
  ["The examination hall held four hundred hearts beating one borrowed prayer.",
    ["'One borrowed prayer' suggests", "shared anxiety among the candidates", ["prayers were banned officially", "one student prayed for all", "a service was held in the hall"], "Four hundred individuals beat as one fearful heart.", "HARD"],
    ["The atmosphere is", "tense", ["relaxed", "festive", "sleepy"], "Beating hearts and a shared prayer build examination-hall tension.", "EASY"]],
  ["Uncle's advice was a bridge: it carried me across, then folded into the water behind me.",
    ["The bridge image implies that", "the advice served its moment and was let go", ["the uncle builds roads for a living", "the advice drowned the speaker", "bridges should stand forever"], "A used bridge folding away pictures guidance consumed, then released.", "HARD"],
    ["The tone towards the uncle is", "grateful", ["suspicious", "envious", "scornful"], "The careful image honours advice that carried the speaker onward.", "MEDIUM"]],
  ["The soldiers came at dusk, polite as postmen, and left the village without its songs.",
    ["'Polite as postmen' is unsettling because", "such courtesy contrasts with the violence done", ["postmen never visit villages", "politeness is always wicked", "soldiers also deliver letters"], "The mild comparison makes the ensuing loss more chilling.", "MEDIUM"],
    ["'Left the village without its songs' suggests", "the community's joy was destroyed", ["the choir travelled abroad", "songs were taxed", "the drums were repaired"], "Taking the songs means silencing the village's spirit.", "MEDIUM"]],
  ["I have buried two friends this year; the third sends letters from the city, which is nearly the same.",
    ["'Nearly the same' implies that", "distance, too, can feel like loss", ["letters cause deaths", "the city is a graveyard", "friends write too often"], "Absence by distance is likened to absence by death.", "HARD"],
    ["The tone of the speaker is", "mournful", ["cheerful", "boastful", "furious"], "Burials plus letters from afar compose quiet grief.", "MEDIUM"]],
  ["Look how the tailor's needle prays: it enters the cloth and comes out blessing someone's shoulders.",
    ["The needle 'prays' because", "its honest work blesses others", ["needles are sacred objects", "the tailor worships tools", "cloth is a kind of shrine"], "The stretched metaphor ties faithful labour to blessing.", "HARD"],
    ["The theme celebrated is", "the dignity of honest labour", ["the fashion industry", "the cost of clothing", "needlework as worship"], "Work that clothes and warms others is framed as prayer.", "MEDIUM"]],
  ["The champion fell, and the crowd that crowned him learned to spell his name in the past tense.",
    ["The extract suggests that", "public favour is fickle", ["crowds cannot spell", "champions never fall", "the past tense is difficult"], "Crowning and dropping him overnight show the crowd's changeability.", "HARD"],
    ["The tone is", "sardonic", ["sympathetic", "fearful", "solemn"], "The spelling joke carries a dry, cutting edge.", "MEDIUM"]],
  ["Mother kept the broken plate on the top shelf, not for use, but so the house would remember.",
    ["Keeping the plate suggests that", "she preserves the memory of a loss or event", ["she recycles old plates", "the shelf repairs dishes", "plates belong on high shelves"], "A useless kept object becomes a shrine of memory.", "MEDIUM"],
    ["'So the house would remember' reveals that", "she ties deep feeling to objects", ["the house has a storeroom", "guests break plates often", "the family plans to move"], "The house that remembers shows emotion invested in the broken plate.", "MEDIUM"]],
  ["The new road runs past the old shrine, hurrying everyone to places they cannot name.",
    ["'Places they cannot name' suggests", "modern change brings rootlessness", ["the road lacks signposts", "the travellers are illiterate", "the shrine blocks the way"], "Speed without destination pictures a community cut from its anchors.", "HARD"],
    ["The mood of the extract is", "uneasy", ["triumphant", "cheerful", "serene"], "The hurrying, nameless journey leaves disquiet.", "MEDIUM"]],
  ["We were taught to read the sky, and the sky taught us patience.",
    ["The extract suggests that", "living close to nature trains patience", ["the sky prints textbooks", "patience prevents rainfall", "reading clouds ends droughts"], "The reversal of teacher and taught crowns nature as a quiet instructor.", "MEDIUM"],
    ["The tone is", "reflective and nostalgic", ["sharp and mocking", "cold and distant", "wild and frantic"], "The memory of sky-reading carries warm reflection.", "MEDIUM"]],
  ["They hanged the thief on market day, and the traders sold longer than usual.",
    ["The juxtaposition implies that", "public punishment became a spectacle", ["theft improves trade", "the traders feared the rope", "markets close for hangings"], "Curious crowds linger, turning punishment into entertainment.", "HARD"],
    ["The tone of the extract is", "grimly critical", ["openly festive", "gently teasing", "wholly indifferent"], "The cool pairing of rope and commerce indicts a numb society.", "HARD"]],
  ["Her name is a bell in my chest; at its smallest ring I am on my feet.",
    ["The bell image conveys", "the beloved's name stirs him at once", ["she rings the church bell", "his chest holds metal", "he is easily startled"], "A bell rung in the chest pictures instant, inescapable response to her name.", "MEDIUM"],
    ["The tone is", "tenderly devoted", ["bitterly resentful", "coldly curious", "openly mocking"], "Rising at her faintest call signals devotion.", "EASY"]],
  ["The lake kept every secret we fed it, and gave back only our own reflections.",
    ["The extract suggests that", "nature absorbs confessions but offers no answers", ["the lake records diaries", "reflections can be stolen", "secrets float away as fish"], "Feeding secrets and receiving only mirrors dramatizes nature's silence.", "MEDIUM"],
    ["The mood is", "quietly melancholy", ["riotously happy", "sharply angry", "briskly businesslike"], "Still water and kept secrets give a soft sadness.", "MEDIUM"]],
  ["The teacher tore my page, yet the lesson survived the paper.",
    ["'The lesson survived the paper' means", "what is learned cannot be torn away", ["paper outlasts teaching", "the teacher replaced the page", "lessons need fresh paper"], "Destroyed material, surviving knowledge: the mind keeps what matter loses.", "HARD"],
    ["The tone of the speaker is", "defiantly resilient", ["shamefully apologetic", "indifferently bored", "coldly sarcastic"], "Survival of the lesson despite the tearing rings with quiet defiance.", "MEDIUM"]],
];

// ═══════════════════ POINT OF VIEW SNIPPETS ═══════════════════
const POV_LIST = [
  "first-person narration",
  "second-person narration",
  "third-person omniscient narration",
  "third-person limited narration",
  "objective point of view",
  "first-person plural narration",
];

const POV_TPL = [
  (s) => `Which point of view is used in this opening? "${s}"`,
  (s) => `Identify the point of view of this narration: "${s}"`,
  (s) => `The narration in "${s}" is conducted in`,
];

// [original snippet, point of view, explanation]
const POV_SNIPPETS = [
  ["I could not stop my hands from shaking as I broke the seal of the letter.", "first-person narration", "The narrating 'I' reports his own trembling from inside the event."],
  ["You climb the stairs slowly, and each step creaks a warning you choose to ignore.", "second-person narration", "The telling pronoun 'you' walks the reader through the action."],
  ["Ada hid the letter in her wrapper, but Mama had already seen everything from the kitchen doorway, and she smiled at what Ada did not know.", "third-person omniscient narration", "The narrator enters both Ada's act and Mama's hidden knowledge."],
  ["Obi clenched his fists and told no one how deeply the words had stung him.", "third-person limited narration", "Only Obi's inner sting is opened; the other characters stay opaque."],
  ["The trader counted the coins twice, dropped them into a tin, and closed the shutter; across the road, a boy watched the taxi pull away.", "objective point of view", "Only observable behaviour is reported; no mind is entered."],
  ["We had all agreed that the new teacher must go, though none of us said it aloud.", "first-person plural narration", "The collective 'we' speaks for a group that shares the story."],
  ["The whole village spoke of the chief's generosity; I alone remembered the night the land was sold.", "first-person narration", "A participating 'I' sets private memory against public talk."],
  ["You laughed at the old woman's warning then; you are not laughing now.", "second-person narration", "The direct 'you' casts the reader as the one who ignored the warning."],
  ["Ngozi wondered why Keme avoided her eyes, while Keme, in truth, was planning the surprise of her life.", "third-person omniscient narration", "Two minds — Ngozi's wonder and Keme's secret — are both entered."],
  ["The old man watched the river carry the leaves past, and he thought of his son in the far city.", "third-person limited narration", "The lens stays with the old man's thoughts; the son exists only in them."],
  ["She opened the door. The room was empty. The chair lay on its back. Dust covered the radio.", "objective point of view", "Camera-eye reporting: actions and objects, with no interior access."],
  ["It seemed to me, in those days, that every grown-up carried a small court inside his mouth.", "first-person narration", "'Me' and 'in those days' mark a participant remembering."],
  ["They marched us out at dawn, and I kept my eyes on my brother's heels.", "first-person narration", "The 'I' endures the march from within the column."],
  ["Bisi felt the exam slip crumple in her fist; far away, her mother was lighting the evening lamp, unaware of anything.", "third-person omniscient narration", "The narrator moves from Bisi's fist to the distant mother's scene."],
  ["Do not ask what the town did to the stranger; ask what the stranger saw in the town.", "second-person narration", "The imperatives address the reader directly, ordering him to look twice."],
  ["The clock ticked, the kettle sighed, and Mr. Eze read the same sentence four times.", "objective point of view", "Sounds and visible behaviour only; Mr. Eze's mind stays shut."],
  ["I was born on the day the bridge fell, which is why my mother says I carry broken things gently.", "first-person narration", "The self-narrating 'I' anchors the birth, the memory and the habit."],
  ["You have won, the crowd shouts in your ears, and you still cannot believe your legs.", "second-person narration", "'You' and 'your' run the victory through the reader's own body."],
  ["Kelechi knew the harvest would fail; he did not yet know that his father had already sold the tractor.", "third-person limited narration", "Knowledge is pinned to Kelechi; the father's act is reported without his mind."],
  ["The birds left the fence in one motion, and every hunter in the field missed his shot.", "objective point of view", "Outer events only; no hunter's thoughts are given."],
  ["Between us we had only one torch, and even that promised to die before midnight.", "first-person plural narration", "The 'us/we' collective shares one torch and one fate."],
  ["It rained the whole of June, and Mama counted every drop as it fell from the eaves; she had her reasons, though the village guessed them all wrong.", "third-person omniscient narration", "The narrator knows Mama's reasons, which the village cannot reach."],
];

// ═══════════════════ ASSORTED CONCEPT QUESTIONS ═══════════════════
// [topic, text, correct, [3 distractors], explanation, difficulty(optional)]
const EXTRAS = [
  // ── Literary Terms and Concepts ──
  [T.TERMS, "A story that opens with a terrible accident and then returns to show the events of the previous year uses", "flashback", ["foreshadowing", "a flashforward", "a frame story", "a sub-plot"], "Replaying earlier events after a later moment is flashback technique.", "MEDIUM"],
  [T.TERMS, "A cracked mirror shown in the opening scene, long before the family quarrel, hints at what is coming. This technique is", "foreshadowing", ["flashback", "suspense", "a cliffhanger", "a twist ending"], "Planting an early image that points forward to coming trouble is foreshadowing.", "MEDIUM"],
  [T.TERMS, "A story of a cruel king that secretly criticises the government is an", "allegory", ["satire", "a parody", "a fable", "an epigram"], "In allegory the surface story carries a second, hidden political meaning; satire attacks openly.", "HARD"],
  [T.TERMS, "A novelist makes her hero mimic a famous speech for comic effect. The passage is a", "parody", ["satire", "caricature", "a lampoon", "a pun"], "Parody imitates the style of a known work or speaker to comic ends.", "MEDIUM"],
  [T.TERMS, "The purging of pity and fear that an audience feels at the end of a tragedy is", "catharsis", ["hamartia", "hubris", "anagnorisis", "denouement"], "Catharsis is the emotional release Aristotle assigns to tragedy.", "HARD"],
  [T.TERMS, "The fatal weakness that destroys a tragic hero is called his", "hamartia", ["hubris", "catharsis", "peripeteia", "anagnorisis"], "Hamartia is the tragic flaw; hubris, overweening pride, is one common form of it.", "HARD"],
  [T.TERMS, "The final unravelling of a plot's complications is the", "denouement", ["exposition", "climax", "complication", "prologue"], "The denouement unties the knots of the plot after the climax.", "MEDIUM"],
  [T.TERMS, "A character included mainly to highlight the hero's qualities by contrast is a", "foil", ["an antagonist", "a confidant", "a stock character", "a villain"], "The foil's contrasting traits throw the hero's qualities into relief.", "MEDIUM"],
  [T.TERMS, "A character's sudden flash of self-understanding in an ordinary moment is an", "epiphany", ["anagnorisis", "a motif", "a dilemma", "a turning point"], "Epiphany is the sudden inner insight; anagnorisis is the hero's formal recognition within a plot.", "HARD"],
  [T.TERMS, "An imagined society of perfect order and happiness is a", "utopia", ["a dystopia", "an allegory", "a myth", "a satire"], "Utopia pictures the ideal state; dystopia pictures its ruined opposite.", "EASY"],
  [T.TERMS, "An imagined society that has gone badly wrong is a", "dystopia", ["a utopia", "an allegory", "a myth", "a satire"], "Dystopia depicts a broken, oppressive imagined society.", "EASY"],
  [T.TERMS, "The speech at the very end of some plays that rounds off the action is the", "epilogue", ["prologue", "soliloquy", "monologue", "chorus"], "The epilogue closes the play as the prologue opens it.", "EASY"],

  // ── Genres of Literature ──
  [T.GENRES, "Which genre of literature is written to be performed by actors before an audience?", "drama", ["prose", "poetry", "the essay", "biography"], "Drama exists for performance on a stage before spectators.", "EASY"],
  [T.GENRES, "Which genre presents its art through lines, stanzas and compressed, musical language?", "poetry", ["prose", "drama", "the novel", "the memoir"], "Poetry is organized into lines and stanzas with concentrated language.", "EASY"],
  [T.GENRES, "Which genre tells its story in ordinary sentences and paragraphs?", "prose", ["poetry", "drama", "the sonnet", "the play"], "Prose runs in sentences and paragraphs rather than lines and acts.", "EASY"],
  [T.GENRES, "The three major genres of literature are", "poetry, drama and prose", ["fiction, non-fiction and folklore", "novel, novella and short story", "tragedy, comedy and farce"], "The classic triad is poetry, drama and prose; the other lists name sub-types.", "EASY"],
  [T.GENRES, "Autobiography, memoir and biography belong to", "non-fiction", ["drama", "poetry", "folklore", "the epic"], "Life-stories of real people are factual writing — non-fiction.", "EASY"],
  [T.GENRES, "An ancient sacred story explaining a community's origin or beliefs is a", "myth", ["legend", "folktale", "parable", "fable"], "Myth is sacred narrative explaining origins and beliefs.", "MEDIUM"],
  [T.GENRES, "A story about a figure regarded as historical whose deeds cannot be verified is a", "legend", ["myth", "fable", "memoir", "parable"], "Legend claims historical truth without verifiable proof.", "MEDIUM"],
  [T.GENRES, "A tale handed down by word of mouth across generations, often told at fireside, is a", "folktale", ["myth", "legend", "autobiography", "travelogue"], "Folktales travel by oral transmission, not fixed print.", "EASY"],
  [T.GENRES, "A short tale with animal characters that teaches a moral is a", "fable", ["parable", "legend", "myth", "saga"], "Fables use animal actors; parables use human ones.", "MEDIUM"],
  [T.GENRES, "A short simple story with human characters that teaches a spiritual or moral lesson is a", "parable", ["fable", "myth", "legend", "folktale"], "The parable's cast is human; the fable's is animal.", "MEDIUM"],
  [T.GENRES, "The story of a person's life written by that person is an", "autobiography", ["biography", "memoir", "novel", "essay"], "In autobiography writer and subject are the same person; a biography is written by another.", "EASY"],
  [T.GENRES, "A collected volume of works by different writers is an", "anthology", ["trilogy", "saga", "novella", "diary"], "An anthology gathers pieces from several hands into one book.", "MEDIUM"],

  // ── Figures of Speech ──
  [T.FIGURES, "Which figure of speech deliberately exaggerates for emphasis or effect?", "hyperbole", ["litotes", "understatement", "euphemism", "oxymoron"], "Hyperbole inflates beyond truth for emphasis; litotes and understatement shrink.", "EASY"],
  [T.FIGURES, "Giving human qualities to non-human things is called", "personification", ["hyperbole", "simile", "metonymy", "apostrophe"], "Personification lends human attributes to the non-human.", "EASY"],
  [T.FIGURES, "Two contradictory words placed side by side form an", "oxymoron", ["paradox", "antithesis", "irony", "pun"], "Oxymoron squeezes the contradiction into one phrase; a paradox spreads it over a statement.", "MEDIUM"],
  [T.FIGURES, "A mild word substituted for a harsh or unpleasant one is a", "euphemism", ["dysphemism", "innuendo", "litotes", "sarcasm"], "Euphemism softens; dysphemism does the opposite.", "EASY"],
  [T.FIGURES, "Using a part to stand for the whole is", "synecdoche", ["metonymy", "symbolism", "metaphor", "personification"], "Synecdoche trades part for whole; metonymy swaps an associate for the thing itself.", "MEDIUM"],
  [T.FIGURES, "Using a closely associated word for the thing actually meant is", "metonymy", ["synecdoche", "allegory", "metaphor", "apostrophe"], "Metonymy works by association (crown for king), not by a part-whole relation.", "MEDIUM"],
  [T.FIGURES, "Bitter mockery intended to wound is", "sarcasm", ["verbal irony", "innuendo", "lampoon", "invective"], "Sarcasm is ironic mockery sharpened to injure; invective is open abuse without irony.", "MEDIUM"],
  [T.FIGURES, "A statement that seems self-contradictory yet contains a truth is a", "paradox", ["oxymoron", "irony", "antithesis", "hyperbole"], "Paradox sounds absurd but proves true on reflection.", "MEDIUM"],
  [T.FIGURES, "Understatement made by denying the opposite, as in 'not unimpressive', is", "litotes", ["hyperbole", "euphemism", "irony", "oxymoron"], "Litotes affirms by negating the contrary.", "HARD"],
  [T.FIGURES, "One verb governing two objects, one literal and one figurative, is", "zeugma", ["chiasmus", "asyndeton", "polysyndeton", "metonymy"], "Zeugma yokes unlike objects to a single verb ('left his heart and his suitcase').", "HARD"],
  [T.FIGURES, "A brief, pointed, witty saying is an", "epigram", ["proverb", "epigraph", "epilogue", "idiom"], "An epigram compresses wit into a short pointed remark; a proverb is traditional.", "MEDIUM"],
  [T.FIGURES, "A brief reference to a well-known person, place or event is an", "allusion", ["epithet", "idiom", "epigram", "apostrophe"], "Allusion taps shared knowledge with a passing reference.", "EASY"],

  // ── Sound Devices and Wordplay ──
  [T.SOUND, `The dominant sound device in "Wild winds whipped the weary wharf." is`, "alliteration", ["assonance", "consonance", "sibilance", "onomatopoeia"], "The repeated initial w-sound is alliteration.", "EASY"],
  [T.SOUND, `The dominant sound device in "The old goat groans alone on the cold road." is`, "assonance", ["alliteration", "consonance", "sibilance", "end rhyme"], "The long o vowel repeats across the words — vowel repetition is assonance.", "MEDIUM"],
  [T.SOUND, `The dominant sound device in "The lark struck far in the dark park." is`, "consonance", ["alliteration", "assonance", "sibilance", "internal rhyme"], "The rk cluster repeats within and at the ends of words — consonance.", "HARD"],
  [T.SOUND, `The dominant sound device in "Six shy sisters sighed and shivered." is`, "sibilance", ["assonance", "consonance", "cacophony", "euphony"], "The hissing s and sh sounds dominate — sibilance.", "MEDIUM"],
  [T.SOUND, `The dominant sound device in "The gate banged and the pots rattled in the kitchen." is`, "onomatopoeia", ["alliteration", "assonance", "sibilance", "euphony"], "Banged and rattled imitate real sounds — onomatopoeia.", "EASY"],
  [T.SOUND, `The rhyme in "In the gloom of the room she sat alone." is`, "internal rhyme", ["end rhyme", "eye rhyme", "slant rhyme", "refrain"], "Gloom and room chime inside one line — internal rhyme.", "MEDIUM"],
  [T.SOUND, `In "The tide returns, my friend, / the tide returns. / The boats go out again, / the tide returns. / The nets come empty in, / the tide returns." the recurring line is the`, "refrain", ["anaphora", "epistrophe", "parallelism", "rhyme scheme"], "A line repeated at regular intervals between stanzas is a refrain.", "MEDIUM"],
  [T.SOUND, `The harsh jangling effect of "Grack and crash went the trash of glass." is called`, "cacophony", ["euphony", "assonance", "consonance", "alliteration"], "The jarring k and cl sounds make deliberate discord — cacophony.", "MEDIUM"],
  [T.SOUND, "A speaker who means 'a crushing blow' says 'a blushing crow'. This slip is a", "spoonerism", ["malapropism", "pun", "portmanteau word", "homophone"], "Swapping the initial sounds of two words is a spoonerism.", "MEDIUM"],
  [T.SOUND, "A speaker says 'a pacific understanding' for 'a specific understanding'. The error is a", "malapropism", ["spoonerism", "euphemism", "pun", "neologism"], "A wrong word similar in sound, used comically, is malapropism.", "MEDIUM"],
  [T.SOUND, `"The heir breathed the sweet harbour air." plays on`, "homophone", ["homonym", "homograph", "pun", "portmanteau word"], "Heir and air sound alike but differ in meaning — homophones.", "MEDIUM"],
  [T.SOUND, "Calling the late-morning meal that ends a fast 'brunch' forms a", "portmanteau word", ["homophone", "spoonerism", "malapropism", "idiom"], "Brunch blends breakfast and lunch — a portmanteau (blend) word.", "EASY"],
  [T.SOUND, "The rhyme \"flying / dying\" is an example of", "feminine rhyme", ["masculine rhyme", "eye rhyme", "slant rhyme", "internal rhyme"], "The rhyme falls on a stressed syllable followed by an unstressed one — feminine rhyme.", "HARD"],
  [T.SOUND, "The pair \"though / through\" chimes on the page but not aloud; it is an example of", "eye rhyme", ["masculine rhyme", "feminine rhyme", "slant rhyme", "end rhyme"], "Eye rhyme looks alike in print but differs in sound.", "HARD"],

  // ── Drama: Types and Elements ──
  [T.DRAMA, `The bracketed instruction "[Enter MADAM NGOZE through the back door, wiping flour from her hands.]" is called`, "stage directions", ["dialogue", "an aside", "the prologue", "dramatis personae"], "Square-bracket notes on movement, setting and business are stage directions.", "EASY"],
  [T.DRAMA, `The list "DRAMATIS PERSONAE: UDOKA, the village head; EZE, his brother; ADA, his daughter." printed at the start of a play gives the`, "dramatis personae", ["chorus", "prologue", "epilogue", "sub-plot"], "Dramatis personae is the cast list of a play.", "EASY"],
  [T.DRAMA, `In the exchange "UDO: Where is my son? / ADA: He left with the fishermen at dawn." the speech form used is`, "dialogue", ["soliloquy", "an aside", "a monologue", "dumb show"], "Two characters speak alternately — dialogue.", "EASY"],
  [T.DRAMA, `"(IKEME, alone, paces the empty hall.) IKEME: So this is how a man buries his own name. To whom do I speak? To the walls." — Ikeme's speech, delivered alone on stage, is a`, "soliloquy", ["dialogue", "an aside", "an epilogue", "a prologue"], "A soliloquy is spoken by a character who is alone, thinking aloud.", "MEDIUM"],
  [T.DRAMA, `"(to the audience, while UCHENNA pretends to read) The money is already inside my shoe." The bracketed note shows that this line is`, "an aside", ["a soliloquy", "dialogue", "an epilogue", "dumb show"], "An aside goes straight to the audience, unheard by the other characters.", "MEDIUM"],
  [T.DRAMA, "A serious play in which the hero's own flaw brings downfall and death is a", "tragedy", ["comedy", "farce", "melodrama", "tragicomedy"], "Tragedy ends in the hero's ruin; comedy ends happily.", "EASY"],
  [T.DRAMA, "Policemen chasing one thief fall over each other, doors slam, and nobody is hurt — such a play is a", "farce", ["tragedy", "melodrama", "comedy of manners", "morality play"], "Farce thrives on improbable, chaotic and exaggerated situation comedy.", "MEDIUM"],
  [T.DRAMA, "The villain ties the heroine to the rails while the audience gasps and hisses — the play is a", "melodrama", ["farce", "tragedy", "tragicomedy", "black comedy"], "Melodrama is sensational, with exaggerated emotion and a clear villain.", "MEDIUM"],
  [T.DRAMA, "Just before the verdict, the court clerk drops his files and slips on spilt water. The playwright's main aim is", "comic relief", ["a deus ex machina", "catharsis", "suspense", "an anticlimax"], "A humorous episode easing tension in a serious play is comic relief.", "MEDIUM"],
  [T.DRAMA, "The speech that opens a play, often outlining its theme, is the", "prologue", ["epilogue", "monologue", "soliloquy", "chorus"], "The prologue precedes the action; the epilogue follows it.", "EASY"],
  [T.DRAMA, "The closing speech that rounds off the action of a play is the", "epilogue", ["prologue", "aside", "interlude", "chorus"], "The epilogue concludes what the prologue introduced.", "EASY"],
  [T.DRAMA, "A heading that reads 'ACT THREE, SCENE TWO' tells us that", "the third major part of the play has a second subdivision", ["the play contains only two scenes", "the action has moved to a second theatre", "two hours of story time have passed"], "Acts are the major divisions; scenes are their subdivisions.", "MEDIUM"],
  [T.DRAMA, `Under a scene heading, the list "a broken stool, a lantern, a rope" gives the`, "props", ["costume", "scenery", "makeup", "dramatis personae"], "Movable objects handled by actors are properties (props).", "MEDIUM"],
  [T.DRAMA, "The stage fades to a dim blue as the ghost rises; this controlled effect belongs to the play's", "lighting", ["costume", "props", "makeup", "blocking"], "Coloured, dimmed illumination is the work of lighting.", "EASY"],
  [T.DRAMA, "The whitewash and false beard that turn a young actor into an old chief are", "makeup", ["costume", "props", "lighting", "scenery"], "Cosmetics that alter the actor's face are makeup.", "EASY"],
  [T.DRAMA, "A power that appears from nowhere at the last moment and settles every problem is called", "deus ex machina", ["comic relief", "the chorus", "dumb show", "blocking"], "Deus ex machina is the implausible, sudden resolution.", "HARD"],
  [T.DRAMA, "The imaginary barrier that actors never break in naturalistic theatre is the", "fourth wall", ["proscenium stage", "blocking", "dumb show", "closet drama"], "The fourth wall is the unseen plane between stage and auditorium.", "HARD"],
  [T.DRAMA, "The final disaster that closes a tragedy is its", "catastrophe", ["climax", "anticlimax", "catharsis", "peripeteia"], "Catastrophe is the terminal disaster of tragic action.", "HARD"],
  [T.DRAMA, "In classical drama, the group that sings and comments on the action is the", "chorus", ["dramatis personae", "prompter", "director", "audience"], "The chorus comments in song and speech on the unfolding action.", "MEDIUM"],

  // ── Prose: Types and Elements ──
  [T.PROSE, `The extract "Dear Nkechi, I write with a heavy heart to tell you what the storm did to our farm. Yours, Amara." marks the novel's narrative technique as`, "epistolary", ["picaresque", "gothic", "a frame story", "stream of consciousness"], "A narrative told through letters or diary entries is epistolary.", "MEDIUM"],
  [T.PROSE, `The heading "CHAPTER ELEVEN — The Night of the Masquerade" marks a main division of a novel, known as a`, "chapter", ["stanza", "act", "canto", "scene"], "Chapters divide prose works; acts and scenes divide plays; stanzas and cantos divide poems.", "EASY"],
  [T.PROSE, "A light-fingered hero drifts from town to town, cheating innkeepers and dodging sheriffs, one adventure after another. The novel is", "picaresque", ["epistolary", "gothic", "a bildungsroman", "a saga"], "The picaresque novel follows a rogue through loose, episodic adventures.", "MEDIUM"],
  [T.PROSE, "From the timid schoolboy of Chapter One to the fearless union leader of the last page, the story traces the hero's growth to maturity. Such a novel is a", "bildungsroman", ["picaresque novel", "gothic novel", "novella", "epistolary novel"], "A bildungsroman charts development from youth to maturity.", "HARD"],
  [T.PROSE, "A haunted manor, storm-lashed moors and secrets locked in a tower place this novel in the tradition of the", "gothic novel", ["historical novel", "novel of manners", "picaresque novel", "saga"], "Gothic novels trade in mystery, horror and gloomy settings.", "MEDIUM"],
  [T.PROSE, "Three connected novels that complete one large story are called a", "trilogy", ["saga", "anthology", "sequel", "prologue"], "A trilogy binds three works into one larger arc.", "EASY"],
  [T.PROSE, "A later work that continues the story of an earlier novel is a", "sequel", ["prequel", "trilogy", "prologue", "epilogue"], "The sequel moves the story forward in time.", "EASY"],
  [T.PROSE, "A work that narrates the events that happened before those in an earlier novel is a", "prequel", ["sequel", "flashback", "prologue", "trilogy"], "The prequel reaches backwards, before the first work.", "MEDIUM"],
  [T.PROSE, "A short quotation printed at the head of a book or chapter is an", "epigraph", ["epilogue", "epitaph", "epigram", "eulogy"], "The epigraph opens the text with a borrowed quotation.", "MEDIUM"],
  [T.PROSE, "An introduction to a book written by someone other than the author is a", "foreword", ["preface", "dedication", "epigraph", "appendix"], "Forewords come from another hand; prefaces from the author's own.", "HARD"],
  [T.PROSE, "The author's own introductory note, placed before the main text, is the", "preface", ["foreword", "dedication", "blurb", "epigraph"], "The preface is the author's own preamble.", "MEDIUM"],
  [T.PROSE, "The events that build tension between the exposition and the climax form the", "rising action", ["falling action", "denouement", "exposition", "climax"], "Rising action raises the stakes towards the climax.", "MEDIUM"],
  [T.PROSE, "The events that follow the climax and move towards the resolution form the", "falling action", ["rising action", "exposition", "complication", "climax"], "After the peak, falling action descends towards the close.", "MEDIUM"],
  [T.PROSE, "A long narrative following one family or community across generations is a", "saga", ["vignette", "novella", "sketch", "tale"], "Sagas stretch across generations.", "MEDIUM"],

  // ── Poetry: Forms and Elements ──
  [T.FORMS, "A fourteen-line poem rhyming abab cdcd efef gg is a", "Shakespearean sonnet", ["Petrarchan sonnet", "heroic couplet", "ottava rima", "villanelle"], "Three quatrains plus a final couplet — the Shakespearean (English) sonnet.", "MEDIUM"],
  [T.FORMS, "A sonnet whose octave rhymes abbaabba is a", "Petrarchan sonnet", ["Shakespearean sonnet", "terza rima", "rhyme royal", "sestina"], "The Italian (Petrarchan) sonnet opens with an abbaabba octave.", "MEDIUM"],
  [T.FORMS, "A nineteen-line poem built on two recurring refrains is a", "villanelle", ["sestina", "limerick", "terza rima", "ballad stanza"], "The villanelle's five tercets and a quatrain hinge on two refrains.", "HARD"],
  [T.FORMS, "A thirty-nine-line poem that compulsively repeats six end words is a", "sestina", ["villanelle", "sonnet sequence", "acrostic", "haiku"], "Six stanzas of six lines plus an envoi — the sestina's spiral of end words.", "HARD"],
  [T.FORMS, "Three-line stanzas chained as aba bcb cdc produce the form called", "terza rima", ["ottava rima", "tercet", "rhyme royal", "limerick"], "Terza rima interlocks its tercets by carrying the middle rhyme forward.", "HARD"],
  [T.FORMS, "The seven-line stanza rhyming ababbcc is known as", "rhyme royal", ["ottava rima", "ballad stanza", "octave", "heroic couplet"], "Rhyme royal is the ababbcc seven-line stanza.", "HARD"],
  [T.FORMS, "An eight-line stanza rhyming abababcc is", "ottava rima", ["an octave", "terza rima", "a sestet", "a quatrain"], "Ottava rima is the eight-line abababcc stanza.", "MEDIUM"],
  [T.FORMS, "A four-line stanza rhyming abcb, in lines of alternating four and three beats, is the", "ballad stanza", ["sestet", "couplet", "tercet", "octave"], "The ballad stanza's 4-3-4-3 beats with abcb rhyme drive the narrative ballad.", "HARD"],
  [T.FORMS, `The rhyme scheme of the stanza "The drums are dry tonight, / the moon is cold and bright; / we sit around the flame / and call the ancestor's name." is`, "aabb", ["abab", "abba", "abcb", "ababab"], "Tonight/bright and flame/name pair in couplets — aabb.", "MEDIUM"],
  [T.FORMS, `The rhyme scheme of the stanza "The fisherman binds his net at dawn, / the lake lies quiet, grey and still; / beyond the ridge the eager hill / awaits the slow light climbing on." is`, "abba", ["abab", "aabb", "abcb", "aaab"], "Dawn/on enclose still/hill — an enclosed abba rhyme.", "MEDIUM"],
  [T.FORMS, `The rhyme scheme of the stanza "The moon has climbed the tallest tree, / the market women hurry home, / the night wind whispers through the lea, / and drums of distant talkers boom." is`, "abab", ["aabb", "abba", "abcb", "abbb"], "Tree/lea and home/boom alternate — abab.", "MEDIUM"],
  [T.FORMS, "A poem without regular metre or rhyme, following the poet's natural cadence, is written in", "free verse", ["blank verse", "heroic couplets", "a sonnet", "a haiku"], "Free verse drops both metre and rhyme; blank verse keeps metre without rhyme.", "MEDIUM"],
  [T.FORMS, "A poem written to celebrate a wedding is an", "epithalamion", ["elegy", "epitaph", "panegyric", "ode"], "Epithalamion honours a marriage; elegy mourns.", "HARD"],
  [T.FORMS, "An elaborate formal poem of public praise, often for a ruler, is a", "panegyric", ["elegy", "ballad", "pastoral", "lyric"], "Panegyric is ceremonial public praise.", "HARD"],
  [T.FORMS, "A brief funeral song or chant expressing grief is a", "dirge", ["elegy", "ode", "hymn", "limerick"], "The dirge is the brief burial chant; the elegy is the longer reflective poem.", "MEDIUM"],
  [T.FORMS, "A stanza of six lines is a", "sestet", ["octave", "quatrain", "tercet", "couplet"], "Six lines make a sestet; eight an octave; four a quatrain; three a tercet; two a couplet.", "EASY"],

  // ── Poetry: Rhythm and Metre ──
  [T.METRE, `Which foot matches the pattern "da-da-DUM"?`, "anapaest", ["iamb", "trochee", "dactyl", "spondee"], "Two unstressed syllables then one stressed — the anapaest, a rising triple foot.", "HARD"],
  [T.METRE, `Which foot matches the pattern "DUM-da-da"?`, "dactyl", ["anapaest", "iamb", "trochee", "spondee"], "One stressed then two unstressed — the dactyl, a falling triple foot.", "HARD"],
  [T.METRE, `Which foot matches the pattern "da-DUM"?`, "iamb", ["trochee", "anapaest", "dactyl", "spondee"], "Unstressed then stressed — the iamb, English verse's workhorse.", "MEDIUM"],
  [T.METRE, `Which foot matches the pattern "DUM-da"?`, "trochee", ["iamb", "dactyl", "anapaest", "spondee"], "Stressed then unstressed — the trochee, the iamb's mirror.", "MEDIUM"],
  [T.METRE, "Two consecutive stressed syllables form a foot called a", "spondee", ["iamb", "trochee", "dactyl", "anapaest"], "The spondee is the double-stressed foot.", "HARD"],
  [T.METRE, "A marked pause falling inside a line of verse is a", "caesura", ["enjambment", "end-stopped line", "refrain", "stanza"], "Caesura cuts the line in the middle; an end-stopped line pauses at the end.", "MEDIUM"],
  [T.METRE, "When a sentence runs on past the end of one line into the next, the effect is called", "enjambment", ["caesura", "an end-stopped line", "rhyme scheme", "refrain"], "Enjambment lets the sense spill over the line break.", "MEDIUM"],
  [T.METRE, "A line containing four metrical feet is written in", "tetrameter", ["pentameter", "trimeter", "hexameter", "dimeter"], "Tetra- means four; penta- five; hexa- six; di- two.", "MEDIUM"],
  [T.METRE, "A line of six iambic feet (an alexandrine) is written in", "hexameter", ["pentameter", "heptameter", "tetrameter", "dimeter"], "Six feet make hexameter; the alexandrine is its iambic form.", "HARD"],
  [T.METRE, "Marking the stresses in a line to reveal its metrical pattern is called", "scansion", ["cadence", "elision", "rhythm", "caesura"], "Scansion is the analysis of a line's stresses.", "MEDIUM"],

  // ── Point of View and Narrative Voice ──
  [T.POV, "Which point of view allows the narrator to enter every character's mind?", "third-person omniscient narration", ["first-person narration", "second-person narration", "objective point of view"], "Omniscient narrators know all minds; limited narrators enter only one.", "MEDIUM"],
  [T.POV, "Which point of view addresses the reader directly as 'you'?", "second-person narration", ["first-person narration", "third-person omniscient narration", "objective point of view"], "The 'you' telling pronoun defines second-person narration.", "MEDIUM"],
  [T.POV, "A narrator who reports only what a camera would see and hear has adopted", "objective point of view", ["third-person omniscient narration", "first-person narration", "second-person narration"], "The objective (dramatic) viewpoint reports behaviour without thoughts.", "MEDIUM"],
  [T.POV, "The point of view that tells the story in third person but enters only one character's mind is", "third-person limited narration", ["third-person omniscient narration", "first-person plural narration", "second-person narration"], "Limited third person narrows the lens to one consciousness.", "MEDIUM"],
  [T.POV, "A narrator who takes part in the story and speaks as 'I' gives us", "first-person narration", ["objective point of view", "third-person limited narration", "second-person narration"], "The participating 'I' marks first-person narration.", "EASY"],
  [T.POV, "The narrator who comments on and judges the characters while telling the story is", "an intrusive narrator", ["an unreliable narrator", "a naive narrator", "an observer narrator"], "Intrusive narrators step forward to editorialize.", "HARD"],
  [T.POV, "A narrator whose honesty or competence the reader must question is", "an unreliable narrator", ["an intrusive narrator", "an omniscient narrator", "a naive narrator"], "Unreliable narrators mislead; naive narrators are innocent but sincere.", "HARD"],
  [T.POV, "The strongest effect of first-person narration is that", "the reader sees events only through the narrator's eyes", ["every character's mind is open to the reader", "the reader watches without any thoughts at all", "the reader is addressed as 'you' throughout"], "First person limits knowledge to the narrator's own view.", "MEDIUM"],
  [T.POV, "Stream of consciousness is a technique that", "follows the unbroken flow of a character's thoughts", ["reports only dialogue between characters", "summarizes events from a distance", "addresses the reader as 'you'"], "It renders the mind's continuous drift directly on the page.", "MEDIUM"],
  [T.POV, "Free indirect discourse blends", "third-person narration with a character's own thoughts", ["verse lines with prose paragraphs", "two separate plots in one novel", "the voices of several different narrators"], "The third-person teller absorbs the character's inner idiom.", "HARD"],
];

// ═══════════════════ GENERATOR ═══════════════════
export function generate() {
  const rng = mulberry32(hashSeed("literature-in-english"));
  const out = [];

  // ── 1. Term/definition pairs: two questions per pair, subject-wide distractor pool ──
  const pq = (pairs, topic, diff) => pairQuestions({ rng, topic, pairs, pool: ALL_PAIRS, difficulty: diff });
  out.push(...pq(TERMS_EASY, T.TERMS, "EASY"), ...pq(TERMS_MED, T.TERMS, "MEDIUM"), ...pq(TERMS_HARD, T.TERMS, "HARD"));
  out.push(...pq(GENRES_EASY, T.GENRES, "EASY"), ...pq(GENRES_MED, T.GENRES, "MEDIUM"), ...pq(GENRES_HARD, T.GENRES, "HARD"));
  out.push(...pq(FIGURES_EASY, T.FIGURES, "EASY"), ...pq(FIGURES_MED, T.FIGURES, "MEDIUM"), ...pq(FIGURES_HARD, T.FIGURES, "HARD"));
  out.push(...pq(SOUND_EASY, T.SOUND, "EASY"), ...pq(SOUND_MED, T.SOUND, "MEDIUM"), ...pq(SOUND_HARD, T.SOUND, "HARD"));
  out.push(...pq(DRAMA_EASY, T.DRAMA, "EASY"), ...pq(DRAMA_MED, T.DRAMA, "MEDIUM"), ...pq(DRAMA_HARD, T.DRAMA, "HARD"));
  out.push(...pq(PROSE_EASY, T.PROSE, "EASY"), ...pq(PROSE_MED, T.PROSE, "MEDIUM"), ...pq(PROSE_HARD, T.PROSE, "HARD"));
  out.push(...pq(FORMS_EASY, T.FORMS, "EASY"), ...pq(FORMS_MED, T.FORMS, "MEDIUM"), ...pq(FORMS_HARD, T.FORMS, "HARD"));
  out.push(...pq(METRE_EASY, T.METRE, "EASY"), ...pq(METRE_MED, T.METRE, "MEDIUM"), ...pq(METRE_HARD, T.METRE, "HARD"));
  out.push(...pq(POV_EASY, T.POV, "EASY"), ...pq(POV_MED, T.POV, "MEDIUM"), ...pq(POV_HARD, T.POV, "HARD"));
  // imagery pairs keep imagery-only distractors so wrong options are the sister senses
  out.push(...pairQuestions({ rng, topic: T.IDENT, pairs: IDENT_PAIRS, pool: IDENT_PAIRS, difficulty: "MEDIUM" }));

  // ── 2. Identifying the dominant device in original lines ──
  for (const [line, dev, why, diff] of IDENT_LINES) {
    out.push(mkQ({
      topic: T.IDENT,
      text: pick(rng, IDENT_TPL)(line),
      correct: dev,
      distractors: sampleN(rng, DEV_D[dev], 3),
      explanation: why,
      difficulty: diff,
    }));
  }
  // imagery sense questions
  for (const [line, sense, why, diff] of SENSE_LINES) {
    out.push(mkQ({
      topic: T.IDENT,
      text: pick(rng, SENSE_TPL)(line),
      correct: sense,
      distractors: sampleN(rng, SENSES.filter((s) => s !== sense), 3),
      explanation: why,
      difficulty: diff,
    }));
  }

  // ── 3. Interpreting passages: mood, tone, suggestion, theme ──
  for (const [passage, ...items] of INTERP) {
    for (const [q, correct, ds, why, diff] of items) {
      out.push(mkQ({
        topic: T.INTERP,
        text: `"${passage}" — ${q}`,
        correct,
        distractors: ds,
        explanation: why,
        difficulty: diff || "MEDIUM",
      }));
    }
  }

  // ── 4. Point of view snippets ──
  for (const [sn, pov, why] of POV_SNIPPETS) {
    out.push(mkQ({
      topic: T.POV,
      text: pick(rng, POV_TPL)(sn),
      correct: pov,
      distractors: sampleN(rng, POV_LIST.filter((x) => x !== pov), 3),
      explanation: why,
      difficulty: "MEDIUM",
    }));
  }

  // ── 5. Counting questions (feet, syllables, lines) ──
  out.push(numQ({ rng, topic: T.METRE, text: "How many metrical feet does a line of iambic pentameter contain?", correct: 5, wrongs: [4, 6, 10], explanation: "Pentameter means five feet; five iambs also give ten syllables.", difficulty: "EASY" }));
  out.push(numQ({ rng, topic: T.METRE, text: "A line of blank verse in the regular Shakespearean pattern has how many syllables?", correct: 10, wrongs: [8, 12, 14], explanation: "Blank verse is unrhymed iambic pentameter: five feet of two syllables each.", difficulty: "MEDIUM" }));
  out.push(numQ({ rng, topic: T.METRE, text: "How many lines does a Shakespearean sonnet contain?", correct: 14, wrongs: [12, 16, 18], explanation: "Three quatrains (12 lines) plus a final couplet (2) make fourteen.", difficulty: "EASY" }));
  out.push(numQ({ rng, topic: T.METRE, text: "An alexandrine, a line of six iambic feet, contains how many syllables?", correct: 12, wrongs: [10, 14, 8], explanation: "Six iambic feet of two syllables each give twelve syllables.", difficulty: "HARD" }));

  // ── 6. Assorted concept questions ──
  for (const [tk, text, correct, ds, why, diff] of EXTRAS) {
    out.push(mkQ({ topic: tk, text, correct, distractors: sampleN(rng, ds, 3), explanation: why, difficulty: diff || "MEDIUM" }));
  }

  // ── 7. Phase 4 hard variants ──
  out.push(...hardExtra("literature-in-english", rng));

  return out;
}
