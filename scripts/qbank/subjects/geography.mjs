// ═══════════════════════════════════════════════════════════════════
// OKE OGUN LEARN — Geography — WAEC/NECO-standard question bank
// Deterministic: every question flows from mulberry32(hashSeed("geography")).
// No Math.random anywhere; all sampling and option shuffling is seeded.
// ═══════════════════════════════════════════════════════════════════
import { mulberry32, hashSeed, nfmt, mkQ, numQ, pairQuestions } from "../engine.mjs";

export const slug = "geography";

// ── helpers (same pattern as the other subject banks) ─────────────────
// Split a topic's pairs into EASY / MEDIUM / HARD chunks (~20% / ~45% / ~35%).
function splitByDifficulty(pairs) {
  const easy = [], medium = [], hard = [];
  pairs.forEach((p, i) => {
    const k = i % 20;
    if (k < 4) easy.push(p);
    else if (k < 13) hard.push(p);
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
// 1. The Earth and the Solar System
// ═══════════════════════════════════════════════════════════════════════
const P_EARTH = [
  ["A galaxy", "a vast system of billions of stars, gas and dust held together by gravity"],
  ["The Milky Way", "the galaxy to which our solar system belongs"],
  ["The Solar System", "the sun together with the planets and other bodies revolving round it"],
  ["The Sun", "the star at the centre of the solar system that supplies light and heat"],
  ["A planet", "a large heavenly body that revolves round the sun and shines by reflected light"],
  ["A satellite", "a smaller heavenly body that moves round a planet, such as the moon round the earth"],
  ["The Moon", "the natural satellite of the earth"],
  ["Asteroids", "small rocky bodies revolving round the sun mainly between Mars and Jupiter"],
  ["A comet", "a heavenly body of ice and dust that develops a glowing tail as it nears the sun"],
  ["A meteor", "a piece of rock from space that burns up as it enters the earth's atmosphere"],
  ["A meteorite", "a space rock that survives its fall through the atmosphere and lands on earth"],
  ["Rotation", "the spinning of the earth on its axis once every 24 hours"],
  ["Revolution", "the movement of the earth round the sun once every 365¼ days"],
  ["Equinox", "the period when the sun is overhead at the equator and day equals night"],
  ["Solstice", "the period when the sun is farthest north or south of the equator"],
  ["The Coriolis effect", "the deflection of winds and ocean currents caused by the earth's rotation"],
  ["International Date Line", "the line close to 180° longitude where the calendar date changes by one day"],
  ["A great circle", "any circle on the earth's surface whose centre is the centre of the earth"],
  ["The Equator", "the latitude 0° that divides the earth into northern and southern hemispheres"],
  ["Latitude", "the angular distance of a place north or south of the equator"],
  ["Longitude", "the angular distance of a place east or west of the Greenwich meridian"],
  ["The Greenwich Meridian", "the 0° line of longitude from which east and west longitudes are measured"],
  ["The earth's core", "the innermost zone of the earth made mainly of iron and nickel"],
  ["The mantle", "the thick middle layer of the earth lying between the crust and the core"],
  ["The crust", "the thin outermost solid layer of the earth on which people live"],
];
const HQ_EARTH = [
  { text: "How many major planets revolve round the sun?", correct: 8, wrongs: [7, 9, 10], explanation: "There are eight planets; Pluto was reclassified as a dwarf planet in 2006.", difficulty: "EASY" },
  { text: "Which planet is nearest to the sun?", correct: "Mercury", distractors: ["Venus", "Earth", "Mars"], explanation: "The order from the sun is Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.", difficulty: "EASY" },
  { text: "Which is the largest planet in the solar system?", correct: "Jupiter", distractors: ["Saturn", "Neptune", "Earth"], explanation: "Jupiter is the largest planet; Saturn is second with its famous rings.", difficulty: "EASY" },
  { text: "Which planet is known as the red planet?", correct: "Mars", distractors: ["Jupiter", "Venus", "Mercury"], explanation: "Mars appears red because of iron oxide dust on its surface.", difficulty: "EASY" },
  { text: "Because most of its surface is covered by water, the earth is nicknamed", correct: "The blue planet", distractors: ["The red planet", "The morning star", "The ringed planet"], explanation: "Water covers about 71 percent of the earth, hence the blue planet; Venus is the morning star and Saturn the ringed planet.", difficulty: "EASY" },
  { text: "The alternation of day and night is caused by the", correct: "Rotation of the earth on its axis", distractors: ["Revolution of the earth round the sun", "Phases of the moon", "Tilt of the earth's orbit"], explanation: "As the earth spins once in 24 hours, each side faces the sun in turn, giving day and night.", difficulty: "EASY" },
  { text: "The four seasons of the year result mainly from", correct: "Revolution of the earth round the sun with a tilted axis", distractors: ["Rotation of the earth on its axis", "Deflection of the trade winds", "The pull of the ocean tides"], explanation: "The tilted axis (23½°) combined with yearly revolution changes the sun's angle through the year, producing seasons.", difficulty: "MEDIUM" },
  { text: "The earth's axis is tilted from the perpendicular to the plane of its orbit by about", correct: 23.5, wrongs: [66.5, 45, 90], explanation: "The axis is tilted 23½° from the vertical; this tilt causes the seasons.", difficulty: "MEDIUM" },
  { text: "On about 21 March and 23 September, when day and night are equal everywhere, the vertical rays of the sun fall on", correct: "The equator", distractors: ["The Tropic of Cancer", "The Tropic of Capricorn", "The North Pole"], explanation: "At the equinoxes the sun is overhead at the equator, making day and night equal across the globe.", difficulty: "MEDIUM" },
  { text: "The longest day in the northern hemisphere occurs on about", correct: "21 June", distractors: ["21 December", "21 March", "23 September"], explanation: "21 June is the summer solstice, when the north pole is tilted towards the sun.", difficulty: "MEDIUM" },
  { text: "Winds in the northern hemisphere are deflected to the right mainly because of", correct: "The rotation of the earth (Coriolis effect)", distractors: ["The revolution of the earth", "Ocean currents", "The pull of the moon"], explanation: "Rotation deflects moving air: right in the northern hemisphere and left in the southern hemisphere.", difficulty: "MEDIUM" },
  { text: "A plane crosses the International Date Line from west to east. The calendar date", correct: "Becomes one day earlier", distractors: ["Becomes one day later", "Stays exactly the same", "Changes by half a day"], explanation: "Crossing the Date Line eastward subtracts a day; crossing westward adds a day.", difficulty: "HARD" },
  { text: "The innermost layer of the earth is the", correct: "Core", distractors: ["Mantle", "Crust", "Sial"], explanation: "The earth is zoned into crust, mantle and core; the core of iron and nickel is innermost.", difficulty: "EASY" },
];

// ═══════════════════════════════════════════════════════════════════════
// 2. Rocks
// ═══════════════════════════════════════════════════════════════════════
const P_ROCKS = [
  ["A rock", "any natural mass of minerals that forms part of the earth's crust"],
  ["Igneous rock", "rock formed when molten magma cools and solidifies"],
  ["Plutonic (intrusive) rock", "igneous rock that cooled slowly deep in the crust, such as granite"],
  ["Volcanic (extrusive) rock", "igneous rock formed from lava that cooled quickly at the surface, such as basalt"],
  ["Magma", "molten rock material found beneath the earth's crust"],
  ["Lava", "magma that has reached the earth's surface"],
  ["Sedimentary rock", "rock formed from layers of deposited sediments that are compacted and cemented"],
  ["Strata", "the layers in which sedimentary rocks are arranged"],
  ["Metamorphic rock", "rock changed in form and structure by great heat or pressure within the crust"],
  ["Weathering", "the breakdown and decay of rocks in situ by agents such as sun, frost and water"],
  ["Physical weathering", "the disintegration of rock into smaller pieces without any chemical change"],
  ["Chemical weathering", "the decay of rock through chemical change in its minerals"],
  ["Carbonation", "chemical weathering in which rainwater dissolves limestone as calcium bicarbonate"],
  ["Oxidation", "weathering in which rock minerals combine with oxygen, as when iron rusts"],
  ["Hydrolysis", "chemical weathering in which water reacts with minerals such as feldspar to form clay"],
  ["Biological weathering", "the breaking of rock by growing plant roots, burrowing animals or human action"],
  ["Exfoliation", "the peeling off of curved shells of rock surface in regions of great day-night heat"],
  ["Frost shattering", "the splitting of rock when water in cracks freezes, expands and pries the rock apart"],
  ["Granite", "a coarse-grained plutonic igneous rock made of quartz, feldspar and mica"],
  ["Basalt", "a fine-grained dark extrusive igneous rock formed from lava flows"],
  ["Pumice", "a light, porous volcanic rock full of gas holes that can float on water"],
  ["Sandstone", "a sedimentary rock made mainly of sand grains cemented together"],
  ["Limestone", "a sedimentary rock composed chiefly of calcium carbonate"],
  ["Shale", "a sedimentary rock formed from compacted mud and clay in thin layers"],
  ["Marble", "the metamorphic rock formed from limestone"],
  ["Slate", "the metamorphic rock formed from shale, splitting into smooth sheets"],
  ["Quartzite", "the metamorphic rock formed from sandstone"],
  ["Fossils", "the remains or prints of plants and animals preserved in sedimentary rock"],
];
const HQ_ROCKS = [
  { text: "Which rock type is formed directly from the cooling and solidification of magma?", correct: "Igneous rock", distractors: ["Sedimentary rock", "Metamorphic rock", "Coral rock"], explanation: "Igneous rocks crystallise from molten magma, either deep in the crust or at the surface as lava.", difficulty: "EASY" },
  { text: "Fossils of plants and animals are found mainly in", correct: "Sedimentary rocks", distractors: ["Igneous rocks", "Metamorphic rocks", "Plutonic rocks"], explanation: "Fossils survive only in the gentle layering of sedimentary rocks; heat and pressure destroy them elsewhere.", difficulty: "MEDIUM" },
  { text: "Limestone changes to which metamorphic rock under heat and pressure?", correct: "Marble", distractors: ["Slate", "Quartzite", "Gneiss"], explanation: "Heat and pressure recrystallise limestone into marble.", difficulty: "MEDIUM" },
  { text: "Shale changes to which metamorphic rock?", correct: "Slate", distractors: ["Marble", "Quartzite", "Pumice"], explanation: "Shale under pressure turns to slate, which splits into roofing sheets.", difficulty: "MEDIUM" },
  { text: "Sandstone changes to which metamorphic rock?", correct: "Quartzite", distractors: ["Slate", "Marble", "Schist"], explanation: "Sandstone recrystallises into the very hard quartzite.", difficulty: "MEDIUM" },
  { text: "The igneous rock formed when magma cools very slowly deep underground, giving large crystals, is", correct: "Granite", distractors: ["Basalt", "Pumice", "Obsidian"], explanation: "Slow cooling deep in the crust lets large crystals grow, producing coarse-grained granite.", difficulty: "MEDIUM" },
  { text: "Which of these rocks can float on water?", correct: "Pumice", distractors: ["Granite", "Marble", "Slate"], explanation: "Pumice is full of gas bubbles, making it light enough to float.", difficulty: "EASY" },
  { text: "Limestone is used chiefly in the manufacture of", correct: "Cement", distractors: ["Engine fuel", "Cotton textiles", "Motor tyres"], explanation: "Cement works roast limestone to make the clinker ground into cement.", difficulty: "MEDIUM" },
  { text: "Granite is used mainly for", correct: "Road construction and building", distractors: ["Making paper", "Fuel for engines", "Manufacture of plastics"], explanation: "Granite is hard and durable, ideal for roads, buildings and gravestones.", difficulty: "EASY" },
  { text: "Coal is valued chiefly as", correct: "A fuel", distractors: ["A building stone", "A fertilizer", "An abrasive"], explanation: "Coal burns, so it serves as fuel for power stations, industry and domestic heating.", difficulty: "EASY" },
  { text: "Petroleum and natural gas are most likely to be trapped in", correct: "Sedimentary rocks", distractors: ["Granite", "Marble", "Basalt"], explanation: "Oil and gas accumulate in the porous layers and traps of sedimentary basins.", difficulty: "MEDIUM" },
  { text: "The splitting of rocks by alternate freezing and thawing of water in cracks is called", correct: "Frost shattering", distractors: ["Exfoliation", "Carbonation", "Oxidation"], explanation: "Frozen water expands about a tenth of its volume, wedging rocks apart in cold regions.", difficulty: "MEDIUM" },
  { text: "Exfoliation is most common in", correct: "Hot deserts with great day-night temperature ranges", distractors: ["Equatorial rainforests", "Polar ice sheets", "Coastal mangrove swamps"], explanation: "Repeated daily heating and cooling makes surface rock expand and peel off in curved sheets.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 3. Landforms and Denudation
// ═══════════════════════════════════════════════════════════════════════
const P_LAND = [
  ["Mountains", "landforms rising conspicuously above their surroundings, usually higher than 600 m"],
  ["Fold mountains", "mountains formed when crustal rocks are compressed into folds, such as the Himalayas"],
  ["Block (fault) mountains", "mountains formed when faulting lifts great blocks of the crust"],
  ["Residual mountains", "remnants of old uplands left standing after long-continued denudation"],
  ["A plateau", "an extensive area of relatively flat land raised sharply above its surroundings"],
  ["A plain", "a broad area of low, flat or gently rolling land"],
  ["Denudation", "the combined wearing away of the land by weathering, erosion and mass movement"],
  ["Mass movement", "the downslope movement of rock and soil under the direct pull of gravity"],
  ["Soil creep", "the extremely slow downslope movement of soil particles"],
  ["A landslide", "the sudden rapid sliding of a large mass of rock or soil down a slope"],
  ["A mudflow", "the swift flow of waterlogged soil and mud down a slope after heavy rain"],
  ["Erosion", "the wearing away and removal of rock material by agents such as water, wind and ice"],
  ["Deposition", "the dropping of eroded material by an agent when it loses transporting energy"],
  ["Running water", "the most important agent of denudation in humid lands such as Nigeria"],
  ["Glaciers", "large masses of moving ice that scour and erode highland regions"],
  ["Waves (marine action)", "the agent that erodes, transports and deposits material along coastlines"],
  ["A rift valley", "a long trench formed when a block of crust sinks between parallel faults"],
  ["A horst", "a raised block of crust left standing between two parallel faults"],
  ["A graben", "a fault-bounded block of crust that has sunk down between two faults"],
  ["Compression", "crustal forces that squeeze rocks together, folding them into mountains"],
  ["Tension", "crustal forces that stretch rocks apart, producing faults and rift valleys"],
  ["Uplift", "the raising of large areas of the crust by internal earth forces"],
  ["Accelerated erosion", "erosion made worse by human activities such as quarrying, overgrazing and clearing"],
];
const HQ_LAND = [
  { text: "Fold mountains such as the Himalayas are produced mainly by", correct: "Compression of crustal rocks at plate boundaries", distractors: ["Tension stretching the crust", "Deposition of sediments", "Wind abrasion"], explanation: "Squeezing at convergent plate boundaries crumples sediments into fold mountains.", difficulty: "MEDIUM" },
  { text: "The East African Rift Valley was formed by", correct: "Faulting as stretched crustal blocks sank", distractors: ["Folding of sedimentary rocks", "Glaciation of highlands", "Deposition by rivers"], explanation: "Tension cracked the crust; the sunken block between parallel faults forms the rift (graben).", difficulty: "MEDIUM" },
  { text: "Which of these is a block mountain?", correct: "The Sierra Nevada of the USA", distractors: ["The Himalayas", "The Alps", "The Atacama Plain"], explanation: "The Sierra Nevada is a tilted fault block; the Himalayas and Alps are fold mountains.", difficulty: "MEDIUM" },
  { text: "The Jos Plateau is best described as", correct: "A plateau", distractors: ["A fold mountain", "A rift valley", "A coastal plain"], explanation: "Jos is an extensive elevated area of relatively flat land, that is, a plateau.", difficulty: "EASY" },
  { text: "The chief agent of erosion in the Sahara Desert is", correct: "Wind", distractors: ["Running water", "Glaciers", "Waves"], explanation: "With almost no vegetation or rain, wind becomes the dominant erosive agent in deserts.", difficulty: "EASY" },
  { text: "In Nigeria the chief agent of denudation is", correct: "Running water", distractors: ["Wind", "Glaciers", "Waves"], explanation: "Nigeria's heavy rainfall makes running water the dominant erosive agent.", difficulty: "EASY" },
  { text: "Which type of mass movement is the fastest?", correct: "Landslide", distractors: ["Soil creep", "Mudflow", "Subsidence"], explanation: "A landslide is the sudden rapid sliding of a large mass; soil creeps almost imperceptibly.", difficulty: "MEDIUM" },
  { text: "The slowest form of mass movement is", correct: "Soil creep", distractors: ["Landslide", "Rockfall", "Mudflow"], explanation: "Soil creeps downhill a few millimetres a year, far slower than slides or flows.", difficulty: "MEDIUM" },
  { text: "The wearing away of rocks in situ without their removal from the spot is called", correct: "Weathering", distractors: ["Erosion", "Mass movement", "Transportation"], explanation: "Weathering decays rock where it stands; erosion involves carrying the debris away.", difficulty: "MEDIUM" },
  { text: "Mountains left as remnants after an old upland has been worn down by long erosion are called", correct: "Residual mountains", distractors: ["Fold mountains", "Block mountains", "Volcanic mountains"], explanation: "Residual (relict) mountains survive where resistant rock withstands denudation.", difficulty: "EASY" },
  { text: "When crustal rocks are stretched by tension, the likely result is", correct: "Faulting and rift valleys", distractors: ["Folding of the rocks", "Formation of granite", "Growth of coral reefs"], explanation: "Tension snaps and displaces rocks along faults, dropping blocks to make rift valleys.", difficulty: "MEDIUM" },
  { text: "Depositional plains, such as the lower Niger floodplain, are formed by", correct: "Sediments laid down by rivers", distractors: ["Folding of crustal rocks", "Faulting of the crust", "Intrusion of batholiths"], explanation: "Rivers drop their load over low ground, building wide depositional plains.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 4. Volcanicity and Earthquakes
// ═══════════════════════════════════════════════════════════════════════
const P_VOLCANO = [
  ["Volcanicity", "the process by which magma and gases are forced into the crust or onto the surface"],
  ["A volcano", "an opening in the crust through which lava, ash and gases erupt"],
  ["An active volcano", "a volcano that is erupting now or has erupted within recorded history"],
  ["A dormant volcano", "a volcano that has not erupted recently but may still erupt again"],
  ["An extinct volcano", "a volcano that has shown no sign of eruption in recorded history"],
  ["A magma chamber", "the underground reservoir of molten rock that feeds a volcano"],
  ["A vent", "the central channel through which volcanic materials reach the surface"],
  ["A crater", "the funnel-shaped depression at the top of a volcano through which eruptions pass"],
  ["A caldera", "a very large basin-shaped depression formed by the collapse or explosion of a volcano"],
  ["A lava plateau", "an extensive flat upland built by sheets of fluid lava, such as the Deccan"],
  ["A geyser", "a hot spring that throws up jets of water and steam at intervals"],
  ["A fumarole", "a volcanic vent that gives off gases and steam only"],
  ["Hot springs", "springs heated by contact with hot rock or magma beneath the surface"],
  ["A batholith", "the largest intrusive volcanic feature, a huge dome of granite deep in the crust"],
  ["A dyke", "a wall-like sheet of igneous rock that cooled across the rock strata"],
  ["A sill", "a sheet of igneous rock that cooled parallel to the rock strata"],
  ["A laccolith", "a mushroom-shaped intrusion that has arched up the overlying rocks"],
  ["A lopolith", "a large saucer-shaped intrusion lying in a shallow basin"],
  ["A composite volcano", "a steep conical volcano of alternating lava and ash layers, such as Fujiyama"],
  ["A shield volcano", "a broad gently sloping volcano built of very fluid basic lava, such as Mauna Loa"],
  ["An earthquake", "a violent shaking of the crust caused by sudden movement along faults or undersea disturbances"],
  ["The focus (hypocentre)", "the point underground where an earthquake originates"],
  ["The epicentre", "the point on the surface directly above an earthquake's focus"],
  ["Seismic waves", "the shock waves that spread out in all directions from an earthquake focus"],
  ["A seismograph", "the instrument that detects and records earthquake shocks"],
  ["The Richter scale", "the scale used to measure the magnitude or energy of an earthquake"],
  ["A tsunami", "a giant sea wave set off by an undersea earthquake or landslide"],
];
const HQ_VOLCANO = [
  { text: "Mount Cameroon, which has erupted in modern times, is best described as", correct: "An active volcano", distractors: ["A fold mountain", "An extinct volcano", "A block mountain"], explanation: "Mount Cameroon last erupted in 2000 and is West Africa's most active volcano.", difficulty: "EASY" },
  { text: "Kilimanjaro, which has not erupted for a very long time but may still erupt, is a", correct: "Dormant volcano", distractors: ["Active volcano", "Extinct volcano", "Lava plateau"], explanation: "Dormant means sleeping: no recent eruption, but the possibility remains.", difficulty: "MEDIUM" },
  { text: "The largest intrusive volcanic feature is the", correct: "Batholith", distractors: ["Dyke", "Sill", "Laccolith"], explanation: "A batholith is a massive granite dome, often tens of kilometres across, deep in the crust.", difficulty: "MEDIUM" },
  { text: "A sheet of igneous rock that solidified parallel to the surrounding strata is a", correct: "Sill", distractors: ["Dyke", "Laccolith", "Batholith"], explanation: "Sills lie along the bedding planes; dykes cut vertically across the strata.", difficulty: "MEDIUM" },
  { text: "The mushroom-shaped intrusion that arches up the rocks above it is a", correct: "Laccolith", distractors: ["Sill", "Dyke", "Lopolith"], explanation: "Viscous magma piles into a mushroom head, lifting the cover rocks into a dome.", difficulty: "MEDIUM" },
  { text: "A caldera differs from a crater mainly because it is", correct: "Much larger and formed by collapse or explosion", distractors: ["Smaller and funnel-shaped", "Found only under the sea", "Made of compacted sediments"], explanation: "Craters are small summit funnels; calderas are great basins where the volcano top fell in or blew out.", difficulty: "MEDIUM" },
  { text: "Shield volcanoes such as Mauna Loa have gentle slopes because their lava is", correct: "Very fluid (basic)", distractors: ["Thick and sticky", "Rich in ash", "Cold and slow"], explanation: "Runny basic lava spreads far before solidifying, building low, gentle shields.", difficulty: "MEDIUM" },
  { text: "Fujiyama and Vesuvius are classic examples of", correct: "Composite volcanoes", distractors: ["Shield volcanoes", "Lava plateaux", "Geysers"], explanation: "Composite (strato) volcanoes alternate lava and ash layers into steep cones.", difficulty: "EASY" },
  { text: "The point on the earth's surface directly above an earthquake's origin is the", correct: "Epicentre", distractors: ["Focus", "Vent", "Crater"], explanation: "The focus lies underground; the epicentre is the surface point above it, where shocks are strongest.", difficulty: "EASY" },
  { text: "Most of the world's earthquakes occur", correct: "Along plate boundaries, especially round the Pacific", distractors: ["Uniformly over all continents", "Only near the poles", "Only in desert regions"], explanation: "The Pacific Ring of Fire, where plates collide and slide, hosts the great majority of quakes.", difficulty: "MEDIUM" },
  { text: "The strength of an earthquake is measured on the", correct: "Richter scale", distractors: ["Beaufort scale", "Barometer", "Chronometer"], explanation: "The Richter scale rates magnitude (energy released); the Beaufort scale rates wind.", difficulty: "EASY" },
  { text: "A tsunami is usually triggered by", correct: "An undersea earthquake", distractors: ["Heavy rainfall", "Deforestation", "A river flood"], explanation: "Sudden movements of the sea floor displace water and set off the giant waves.", difficulty: "EASY" },
];

// ═══════════════════════════════════════════════════════════════════════
// 5. Action of Rivers
// ═══════════════════════════════════════════════════════════════════════
const P_RIVER = [
  ["The source of a river", "the place where a river begins its course"],
  ["The mouth of a river", "the place where a river enters the sea or a lake"],
  ["A tributary", "a smaller stream that joins and feeds a main river"],
  ["A distributary", "a stream that branches away from a main river toward the sea"],
  ["A confluence", "the point at which two rivers meet and join"],
  ["A drainage basin", "the whole area of land drained by a river and its tributaries"],
  ["A watershed", "the ridge of high ground separating one drainage basin from another"],
  ["A river regime", "the seasonal variation in the volume of flow of a river"],
  ["Hydraulic action", "river erosion in which the sheer force of the water tears rock from bed and banks"],
  ["River abrasion (corrasion)", "river erosion in which the load grinds and wears away the bed and banks"],
  ["Attrition", "the wearing down of rock particles as they collide with one another in transit"],
  ["Corrosion (solution)", "the dissolving of soluble rock such as limestone by river water"],
  ["Vertical erosion", "downward cutting by a river that deepens its valley"],
  ["Lateral erosion", "sideways cutting by a river that widens its valley"],
  ["Saltation", "the movement of small particles in a series of hops along a river bed"],
  ["Traction", "the rolling of the largest boulders along a river bed by strong currents"],
  ["A waterfall", "a sudden vertical drop of a river over a band of hard rock or a cliff"],
  ["A gorge", "a deep narrow valley with steep sides, often cut as a waterfall retreats upstream"],
  ["A V-shaped valley", "the steep-sided valley carved by a young river in its upper course"],
  ["Interlocking spurs", "ridges that a young river winds round as it cuts its valley"],
  ["A meander", "a pronounced loop or bend in a mature or old river channel"],
  ["An ox-bow lake", "a crescent-shaped lake cut off from a river when a meander's neck is sealed by deposition"],
  ["A floodplain", "the flat land bordering a river that is covered by water when the river overflows"],
  ["A levee (levée)", "a raised bank of coarse alluvium deposited along a river channel during floods"],
  ["Alluvium", "fine sediment deposited by rivers on floodplains and deltas"],
  ["A delta", "a flat tract of land built by river deposits where a river enters the sea"],
  ["An estuary", "a drowned river mouth where strong tides sweep the sediment away"],
  ["Dendritic pattern", "a tree-like drainage pattern developed on uniform rock and slope"],
  ["River capture", "the enlargement of one river's valley at the expense of a neighbour by headward erosion"],
];
const HQ_RIVER = [
  { text: "The Niger and the Benue rivers meet at", correct: "Lokoja", distractors: ["Onitsha", "Makurdi", "Baro"], explanation: "The great confluence of the Niger and Benue is at Lokoja in Kogi State.", difficulty: "EASY" },
  { text: "The longest river in Nigeria and West Africa is the", correct: "Niger", distractors: ["Benue", "Cross River", "Sokoto"], explanation: "The Niger runs about 4,200 km from Guinea through Nigeria to the Delta.", difficulty: "EASY" },
  { text: "Which landform is typical of a river's upper course?", correct: "A V-shaped valley", distractors: ["An ox-bow lake", "A levee", "A delta"], explanation: "Vertical erosion in the upper course carves steep V-shaped valleys, waterfalls and gorges.", difficulty: "EASY" },
  { text: "A waterfall commonly develops where a river", correct: "Crosses a band of hard rock lying over softer rock", distractors: ["Meanders across a floodplain", "Is joined by a large tributary", "Enters the open sea"], explanation: "The soft rock below is undercut faster, so the hard band forms a lip over which the water plunges.", difficulty: "MEDIUM" },
  { text: "An ox-bow lake is created when", correct: "A meander's neck is cut off by deposition", distractors: ["A dam blocks a valley", "Lava flows across a river", "Sea tides drown a river mouth"], explanation: "Deposition seals the narrow neck during floods, leaving the abandoned loop as a crescent lake.", difficulty: "MEDIUM" },
  { text: "A delta forms best where a river", correct: "Deposits more sediment than tides and currents can remove", distractors: ["Flows through a deep gorge", "Is young and very fast", "Carries almost no load"], explanation: "Deltas need heavy sediment load and quiet receiving waters, as in the calm Gulf of Guinea.", difficulty: "MEDIUM" },
  { text: "The Niger Delta is best described as", correct: "An arcuate (arc-shaped) delta", distractors: ["A bird's-foot delta", "A simple estuary", "A ria coastline"], explanation: "The Niger Delta is a classic arcuate (rounded arc) delta facing the Gulf of Guinea.", difficulty: "HARD" },
  { text: "Which river has a bird's-foot delta?", correct: "The Mississippi", distractors: ["The Niger", "The Nile", "The Senegal"], explanation: "The Mississippi's finger-like distributaries give the classic bird's-foot shape.", difficulty: "HARD" },
  { text: "A dendritic drainage pattern develops best where", correct: "Rock structure and slope are uniform", distractors: ["Hard and soft rocks alternate in belts", "Streams radiate from a volcano", "The land is deeply faulted"], explanation: "On uniform rock, tributaries branch freely like the twigs of a tree.", difficulty: "MEDIUM" },
  { text: "River capture occurs when one river", correct: "Extends its valley headward and taps a weaker river", distractors: ["Floods its banks every year", "Dries up during the dry season", "Deposits a large delta"], explanation: "Headward erosion by the more powerful stream beheads the neighbouring one at the elbow of capture.", difficulty: "HARD" },
  { text: "A river shows renewed downward erosion (rejuvenation) when", correct: "Its land is uplifted or sea level falls", distractors: ["Its discharge decreases", "It enters its delta", "Its load becomes heavier"], explanation: "Rejuvenation gives the river fresh cutting power, producing knick points and incised meanders.", difficulty: "HARD" },
  { text: "Sand-sized particles hopping along a river bed move by", correct: "Saltation", distractors: ["Traction", "Suspension", "Solution"], explanation: "Saltation is the bouncing hop-by-hop movement of the finer bed load.", difficulty: "MEDIUM" },
  { text: "Some rivers end in an estuary instead of building a delta because", correct: "Strong tidal currents sweep the sediment away", distractors: ["Their water is too cold", "Their valleys are too wide", "They carry no dissolved minerals"], explanation: "Powerful tides remove deposits as fast as they arrive, keeping the mouth open.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 6. Action of Wind and Ice in Deserts and Glaciated Regions
// ═══════════════════════════════════════════════════════════════════════
const P_WINDICE = [
  ["A desert", "an arid region receiving less than about 250 mm of rainfall a year"],
  ["Deflation", "wind erosion in which loose sand and dust are lifted and blown away"],
  ["Wind abrasion", "the sandpapering of rock surfaces by sand driven along by the wind"],
  ["Deflation hollows", "shallow depressions scooped out where wind removes loose surface material"],
  ["A rock pedestal", "a mushroom-shaped rock left when wind abrasion eats away its softer base"],
  ["Zeugen", "tabular ridges of rock carved by wind into grooved, furrowed blocks"],
  ["A yardang", "a streamlined ridge of hard rock carved by wind and aligned with the prevailing wind"],
  ["An inselberg", "an isolated residual hill of resistant rock rising abruptly from a plain"],
  ["A hamada", "a rocky desert surface of bare, wind-swept bedrock"],
  ["A reg", "a desert surface paved with gravel left after wind has removed the finer material"],
  ["An erg", "a sandy desert of shifting dunes, such as parts of the Sahara"],
  ["An oasis", "a fertile spot in a desert where underground water reaches the surface"],
  ["A wadi", "a dry desert valley that carries water only after rare rainstorms"],
  ["A barchan", "a crescent-shaped dune whose horns point downwind"],
  ["A seif dune", "a long straight dune lying parallel to the prevailing wind"],
  ["Loess", "fine fertile silt deposited by wind, as in northern China"],
  ["A glacier", "a large mass of ice that moves slowly downhill under its own weight"],
  ["A cirque (corrie)", "an armchair-shaped hollow scooped out by ice at a glacier's birthplace"],
  ["A tarn", "a small lake occupying the floor of a cirque"],
  ["An arête", "a narrow knife-edge ridge left between two adjacent cirques"],
  ["A pyramidal peak (horn)", "a sharp summit formed where cirques cut into a mountain from several sides"],
  ["A glacial trough", "the deep U-shaped valley carved and widened by a glacier"],
  ["A hanging valley", "a tributary valley left perched high above the floor of a glacial trough"],
  ["A fjord", "a drowned glacial trough open to the sea, as on the coast of Norway"],
  ["Moraines", "ridges of rock debris deposited by glaciers along their sides or ends"],
  ["An erratic", "a boulder carried far from its source by ice and left behind on melting"],
  ["A drumlin", "an egg-shaped hill of boulder clay moulded beneath moving ice"],
  ["An esker", "a winding ridge of sand and gravel deposited by a meltwater stream under the ice"],
];
const HQ_WINDICE = [
  { text: "The crescent-shaped dune whose horns point downwind is the", correct: "Barchan", distractors: ["Seif", "Erg", "Zeugen"], explanation: "Barchans form from limited sand; their horns trail away in the direction the wind blows.", difficulty: "MEDIUM" },
  { text: "Seif dunes run", correct: "Parallel to the prevailing wind", distractors: ["Across the line of the wind", "In circles round oases", "Only on rocky hamadas"], explanation: "Seif (longitudinal) dunes stretch for kilometres in line with the wind; barchans lie across it.", difficulty: "MEDIUM" },
  { text: "The Matterhorn in the Alps is a famous example of a", correct: "Pyramidal peak", distractors: ["Arête", "Cirque", "Drumlin"], explanation: "Cirques cutting from several sides leave a sharp horn like the Matterhorn.", difficulty: "MEDIUM" },
  { text: "The deep sea inlets of Norway's west coast are", correct: "Fjords", distractors: ["Rias", "Estuaries", "Deltas"], explanation: "Fjords are drowned glacial troughs; rias are drowned river valleys.", difficulty: "MEDIUM" },
  { text: "A U-shaped valley is evidence of past", correct: "Glaciation", distractors: ["River action", "Wind action", "Volcanicity"], explanation: "Ice widens and deepens valleys into characteristic U-shaped troughs; rivers leave V-shapes.", difficulty: "EASY" },
  { text: "A tributary valley left high above a glacial trough floor often produces a", correct: "Waterfall", distractors: ["Delta", "Geyser", "Inselberg"], explanation: "After the ice melts, streams from hanging valleys plunge to the main valley floor.", difficulty: "MEDIUM" },
  { text: "Rock debris dumped by a glacier along its sides or snout forms", correct: "Moraines", distractors: ["Loess", "Ergs", "Wadis"], explanation: "Lateral, medial and terminal moraines mark where ice dropped its load of rock debris.", difficulty: "EASY" },
  { text: "An egg-shaped hill of boulder clay moulded beneath moving ice is a", correct: "Drumlin", distractors: ["Erratic", "Esker", "Tarn"], explanation: "Drumlins occur in swarms (basket-of-eggs topography) with long axes parallel to ice flow.", difficulty: "MEDIUM" },
  { text: "The fertile yellow soils of northern China are made of", correct: "Loess", distractors: ["Laterite", "Boulder clay", "Chalk"], explanation: "Wind deposited vast blankets of fertile loess silt across northern China.", difficulty: "MEDIUM" },
  { text: "Uluru (Ayers Rock) in Australia is a celebrated example of an", correct: "Inselberg", distractors: ["Zeugen field", "Erg", "Fjord"], explanation: "An inselberg is an island hill of resistant rock rising steeply from a surrounding plain.", difficulty: "MEDIUM" },
  { text: "A desert surface of bare bedrock is called a", correct: "Hamada", distractors: ["Reg", "Erg", "Wadi"], explanation: "Hamada (rocky), reg (gravelly) and erg (sandy) are the three main desert surface types.", difficulty: "MEDIUM" },
  { text: "The small lake lying in a cirque floor is a", correct: "Tarn", distractors: ["Arête", "Esker", "Wadi"], explanation: "When the ice melts, water gathers in the ice-hollowed cirque to form a tarn.", difficulty: "MEDIUM" },
  { text: "Mushroom-shaped rock pillars in the Sahara are called", correct: "Rock pedestals", distractors: ["Zeugen", "Yardangs", "Drumlins"], explanation: "Wind abrasion is strongest near the ground, undercutting rocks into mushroom pedestals.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 7. Weather and Climate
// ═══════════════════════════════════════════════════════════════════════
const P_WEATHER = [
  ["Weather", "the atmospheric condition of a place over a short period, such as a day"],
  ["Climate", "the average weather conditions of a place as measured over many years"],
  ["Temperature", "the degree of hotness or coldness of the air"],
  ["Rainfall", "the total amount of precipitation falling on a place over a given period"],
  ["Humidity", "the amount of water vapour actually present in the air"],
  ["Relative humidity", "the water vapour in the air expressed as a percentage of what the air can hold at that temperature"],
  ["Air pressure", "the weight of the column of air pressing on a unit area of the earth's surface"],
  ["Wind", "air in motion, flowing from areas of high pressure to low pressure"],
  ["Cloud", "visible masses of tiny water droplets floating in the atmosphere"],
  ["Dew point", "the temperature at which air becomes saturated and condensation begins"],
  ["Condensation", "the change of water vapour into liquid droplets on cooling"],
  ["Precipitation", "all moisture reaching the earth from clouds, as rain, snow, hail or sleet"],
  ["Convectional rainfall", "rain caused when heated ground makes air rise, cool and pour heavy showers"],
  ["Relief (orographic) rainfall", "rain forced when moist air is made to rise over a highland barrier"],
  ["Frontal (cyclonic) rainfall", "rain that falls where a warm air mass meets and rises over a cold one"],
  ["Rain shadow", "the dry leeward side of a highland left dry by relief rainfall"],
  ["A thermometer", "the instrument used to measure air temperature"],
  ["A barometer", "the instrument used to measure atmospheric pressure"],
  ["A rain gauge", "the instrument used to collect and measure rainfall"],
  ["A hygrometer", "the instrument that measures humidity using wet and dry bulbs"],
  ["An anemometer", "the instrument that records the speed of the wind"],
  ["A wind vane", "the instrument that shows the direction from which the wind blows"],
  ["The Stevenson screen", "the louvered white box that shelters weather instruments from direct sunshine"],
  ["A sunshine recorder", "the instrument that measures the hours of bright sunshine"],
  ["A barograph", "the instrument that traces continuous changes in air pressure on paper"],
  ["Lapse rate", "the fall of air temperature with increasing height, about 6.5°C per 1,000 m"],
  ["Altitude", "the height of a place above sea level, which lowers its temperature"],
  ["Aspect", "the direction a slope faces, which affects the sunshine it receives"],
];
const HQ_WEATHER = [
  { text: "The main difference between weather and climate is that climate", correct: "Averages conditions over a long period", distractors: ["Changes from hour to hour", "Concerns rainfall only", "Applies only to deserts"], explanation: "Weather is short-term; climate is the long-term average, usually over 30 or more years.", difficulty: "EASY" },
  { text: "Rainfall is measured with a rain gauge and recorded in", correct: "Millimetres", distractors: ["Centimetres per second", "Kilometres", "Cubic metres"], explanation: "The gauge funnels rain into a measuring cylinder read in millimetres depth.", difficulty: "EASY" },
  { text: "Wind speed is measured by the", correct: "Anemometer", distractors: ["Wind vane", "Barometer", "Hygrometer"], explanation: "Cups whirled by the wind drive the anemometer; the vane shows direction only.", difficulty: "EASY" },
  { text: "The instrument that shows wind direction is the", correct: "Wind vane", distractors: ["Anemometer", "Rain gauge", "Thermometer"], explanation: "The arrow of the vane points into the wind, showing where it comes from.", difficulty: "EASY" },
  { text: "Weather instruments are housed in a Stevenson screen mainly to", correct: "Shield them from direct sunshine and rain", distractors: ["Keep them warm at night", "Make them look attractive", "Protect them from thieves"], explanation: "The white louvered screen allows free airflow while blocking direct radiation.", difficulty: "MEDIUM" },
  { text: "The afternoon thunderstorms of southern Nigeria are mainly", correct: "Convectional rainfall", distractors: ["Relief rainfall", "Frontal rainfall", "Dew deposits"], explanation: "Intense heating evaporates and lifts moist air, causing towering cumulus and heavy evening storms.", difficulty: "EASY" },
  { text: "Relief rainfall falls mainly on the", correct: "Windward side of highlands", distractors: ["Leeward side", "Valley floor only", "Rain shadow belt"], explanation: "Forced up the windward slope, air cools and condenses; the leeward side stays dry.", difficulty: "EASY" },
  { text: "The leeward side of a mountain that receives little rain lies in the", correct: "Rain shadow", distractors: ["Cloud zone", "Windward belt", "Convergence zone"], explanation: "Descending air warms and dries, casting a rain shadow beyond the ridge.", difficulty: "MEDIUM" },
  { text: "A weather station by the sea records 30°C. Taking the average lapse rate as 6.5°C per 1,000 m, the temperature at a hill station 2,000 m above sea level is about", correct: 17, wrongs: [20, 43, 10], explanation: "Temperature fall = 2,000 m × 6.5°C ÷ 1,000 m = 13°C. So 30 − 13 = 17°C.", difficulty: "HARD" },
  { text: "As one climbs a high mountain, temperature generally", correct: "Falls by about 6.5°C for every 1,000 m", distractors: ["Rises steadily", "Stays constant", "Falls by 6.5°C for every 100 m"], explanation: "This normal lapse rate is about 6.5°C per kilometre, not per 100 m.", difficulty: "MEDIUM" },
  { text: "The instrument combining wet and dry bulbs measures", correct: "Relative humidity", distractors: ["Wind speed", "Air pressure", "Cloud cover"], explanation: "Evaporation cools the wet bulb; the temperature difference gives relative humidity.", difficulty: "EASY" },
  { text: "Frontal rainfall occurs where", correct: "A warm air mass rises over a cold air mass", distractors: ["Ground heats the air strongly", "Wind meets a mountain range", "Air sinks into a valley"], explanation: "Along fronts the lighter warm air is lifted over the denser cold air, cooling and raining.", difficulty: "MEDIUM" },
  { text: "The temperature at which a given sample of air becomes saturated is its", correct: "Dew point", distractors: ["Lapse rate", "Sunset temperature", "Ground frost level"], explanation: "Cooling air to its dew point makes condensation begin.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 8. Climate Types and Vegetation Belts
// ═══════════════════════════════════════════════════════════════════════
const P_CLIMATE = [
  ["Equatorial climate", "a hot, wet climate of constant high temperatures and rain all year round"],
  ["Tropical continental climate", "the warm climate of the savanna interior with a long marked dry season"],
  ["Tropical maritime climate", "the moist coastal climate of southern Nigeria with heavy rain most months"],
  ["Desert climate", "a climate of extreme heat by day, cold nights and less than 250 mm of rain"],
  ["Mediterranean climate", "the climate of hot dry summers and mild wet winters, as at Algiers"],
  ["Monsoon climate", "a climate with seasonal winds that reverse direction and bring wet and dry seasons"],
  ["Vegetation belt", "a broad zone of natural plant life determined chiefly by rainfall"],
  ["Mangrove swamp", "the salt-water forest of stilt-rooted trees along the Niger Delta coast"],
  ["Freshwater swamp forest", "the waterlogged forest just behind the mangroves, flooded by river water"],
  ["Lowland rainforest", "the dense evergreen forest belt of southern Nigeria with over 1,500 mm of rain"],
  ["Derived savanna", "grassland created where people have cleared and burned the edge of the rainforest"],
  ["Guinea savanna", "the tall-grass belt with scattered trees lying between the forest and the drier north"],
  ["Sudan savanna", "the short-grass belt with scattered thorn trees around Kano and Katsina"],
  ["Sahel savanna", "the driest belt of scrub and thorn bordering the Sahara in the far north"],
  ["Montane vegetation", "the grassland and scrub of highlands such as the Jos and Mambilla plateaux"],
  ["Desert vegetation", "sparse thorn shrubs, acacias and other drought-adapted plants of arid lands"],
  ["Evergreen trees", "trees that keep their leaves all year round, typical of the rainforest"],
  ["Grassland", "vegetation dominated by grasses with few trees, typical of the savanna"],
  ["Xerophytes", "plants adapted to drought, with long roots, thick bark or waxy leaves"],
  ["Halophytes", "salt-tolerant plants, such as the mangroves of the Delta"],
  ["Epiphytes", "plants such as orchids that perch on other plants in the rainforest"],
  ["Lianas", "woody climbing vines that rope rainforest trees together"],
  ["A climate graph", "the chart that shows a station's monthly rainfall and temperature together"],
  ["Rainy season", "the part of the year when most of a place's annual rain falls"],
  ["Dry season", "the months of little or no rainfall, longest in the savanna north"],
];
const HQ_CLIMATE = [
  { text: "Moving northward from the Nigerian coast, the first vegetation belt met after the mangrove swamp is the", correct: "Freshwater swamp forest", distractors: ["Lowland rainforest", "Derived savanna", "Guinea savanna"], explanation: "The coastal belts run mangrove swamp, then freshwater swamp, then lowland rainforest.", difficulty: "MEDIUM" },
  { text: "The vegetation belt lying immediately north of the lowland rainforest is the", correct: "Derived savanna", distractors: ["Guinea savanna", "Mangrove swamp", "Sudan savanna"], explanation: "The transition from forest to grassland is the derived savanna, largely man-made.", difficulty: "MEDIUM" },
  { text: "Nigeria's cocoa belt lies mainly in the", correct: "Lowland rainforest of the south-west", distractors: ["Sudan savanna of the north", "Mangrove swamp of the Delta", "Sahel scrub of Borno"], explanation: "Cocoa thrives in the wet rainforest belt of Ondo, Ogun, Osun and Edo.", difficulty: "EASY" },
  { text: "Groundnut is a leading crop of the", correct: "Northern savanna around Kano and Kaduna", distractors: ["Mangrove creeks of the Delta", "Freshwater swamp forests", "Montane grasslands only"], explanation: "Groundnut is the classic crop of the Guinea and Sudan savanna, once stacked in Kano's famous pyramids.", difficulty: "EASY" },
  { text: "The oil palm is the traditional cash crop of the", correct: "South-eastern forest belt", distractors: ["Sahel savanna", "Jos Plateau", "Chad Basin"], explanation: "Oil palm needs the wet forest conditions of the south-east and south-south.", difficulty: "EASY" },
  { text: "Millet and sorghum are the staple crops of the", correct: "Sudan and Sahel savanna", distractors: ["Mangrove swamp", "Lowland rainforest", "Freshwater swamp"], explanation: "These hardy grains suit the short rains of the far northern belts.", difficulty: "MEDIUM" },
  { text: "A station with heavy rain every month and a steady 27°C all year has", correct: "Equatorial climate", distractors: ["Desert climate", "Mediterranean climate", "Tundra climate"], explanation: "Constant heat and rain in every month mark the equatorial (tropical rainforest) climate.", difficulty: "EASY" },
  { text: "Hot dry summers and mild wet winters are typical of the", correct: "Mediterranean climate", distractors: ["Equatorial climate", "Desert climate", "Tropical maritime climate"], explanation: "Winter rain with summer drought defines the Mediterranean type, as at Algiers.", difficulty: "EASY" },
  { text: "A climate is classed as desert when annual rainfall is below about", correct: "250 mm", distractors: ["1,500 mm", "750 mm", "60 mm"], explanation: "The 250 mm isohyet is the conventional boundary of arid lands.", difficulty: "MEDIUM" },
  { text: "Nigeria's vegetation belts change from forest to sahel scrub because", correct: "Rainfall decreases steadily northwards", distractors: ["Temperature falls sharply northwards", "Soils turn volcanic northwards", "Daylight shortens northwards"], explanation: "The belts follow the rainfall gradient, from over 2,000 mm at the coast to under 500 mm near the Sahara.", difficulty: "MEDIUM" },
  { text: "Derived savanna exists mainly because", correct: "People cleared and burned the forest edge for farming", distractors: ["Rainfall increased there", "Volcanic ash covered it", "Ice once covered it"], explanation: "Repeated clearing, burning and cultivation pushed grassland into the former forest margin.", difficulty: "MEDIUM" },
  { text: "Mangrove trees thrive in the Delta because they are", correct: "Salt-tolerant (halophytes)", distractors: ["Desert succulents", "Alpine shrubs", "Floating grasses"], explanation: "Mangroves are halophytes, able to live and filter salt water in the tidal swamps.", difficulty: "MEDIUM" },
  { text: "Which feature is typical of the lowland rainforest?", correct: "Dense evergreen canopy with lianas and epiphytes", distractors: ["Short grass with thorn trees", "Bare rocky hamadas", "Stilt roots in salt water"], explanation: "Layered evergreen canopy, climbers and perching plants define the rainforest.", difficulty: "MEDIUM" },
  { text: "The short-grass belt with scattered thorn trees around Kano and Katsina is the", correct: "Sudan savanna", distractors: ["Guinea savanna", "Sahel savanna", "Derived savanna"], explanation: "The Sudan savanna's short grasses and thorn trees suit its 500 to 1,000 mm of rain.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 9. Map Reading and Interpretation (WAEC map-work: all numbers computed in code)
// ═══════════════════════════════════════════════════════════════════════
const P_MAP = [
  ["A map", "a representation of the whole or part of the earth's surface drawn to scale on a flat sheet"],
  ["Map scale", "the ratio between a distance on a map and the corresponding distance on the ground"],
  ["A large-scale map", "a map that shows a small area in great detail, such as 1:25,000"],
  ["A small-scale map", "a map that shows a large area with little detail, such as 1:1,000,000"],
  ["A contour line", "a line on a map joining places of equal height above sea level"],
  ["Contour interval", "the constant vertical gap between one contour and the next on a map"],
  ["Vertical interval (V.I.)", "the difference in height between the two ends of a measured slope"],
  ["Horizontal equivalent (H.E.)", "the horizontal ground distance between the two ends of a measured slope"],
  ["Gradient", "the steepness of a slope expressed as the ratio of vertical interval to horizontal equivalent"],
  ["A bearing", "the direction of one point from another, measured clockwise from north in degrees"],
  ["Grid north", "the direction of the vertical grid lines printed on a map"],
  ["True north", "the direction of the geographic North Pole along a meridian of longitude"],
  ["Magnetic north", "the direction in which a compass needle points, slightly offset from true north"],
  ["A spot height", "a dot and figure on a map showing the exact height of a point above sea level"],
  ["Relief", "the shape and height of the land surface as shown by contours and spot heights"],
  ["A cross-section", "a side-view profile of the land between two map points, drawn from the contours"],
  ["Marginal information", "the details round the edge of a map, such as scale, key, date and north arrows"],
];

// All map-work calculations: gradient, scale distances, bearings, areas,
// speed-time, longitude-time and latitude-distance. Numbers computed in code.
function mapCalcs(rng) {
  const T = "Map Reading and Interpretation";
  const out = [];
  const pad3 = (b) => String(b).padStart(3, "0");

  // 1. Gradient as ratio 1 in n
  for (const [h1, h2, heKm] of [[400, 600, 4], [250, 400, 6], [100, 350, 2.5], [80, 200, 6], [450, 500, 0.5], [600, 840, 7.2]]) {
    const vi = h2 - h1;
    const n = Math.round((heKm * 1000) / vi);
    out.push(mkQ({
      topic: T,
      text: `On a map, spot height A is ${nfmt(h1)} m and spot height B is ${nfmt(h2)} m, and the two points lie ${nfmt(heKm)} km apart horizontally. The gradient of slope AB is`,
      correct: `1 in ${n}`,
      distractors: [`1 in ${n * 2}`, `1 in ${Math.round(n / 2)}`, `1 in ${n + 5}`],
      explanation: `V.I. = ${nfmt(h2)} − ${nfmt(h1)} = ${nfmt(vi)} m; H.E. = ${nfmt(heKm)} km = ${nfmt(heKm * 1000)} m. Gradient = V.I. ÷ H.E. = ${nfmt(vi)} ÷ ${nfmt(heKm * 1000)} = 1 in ${n}.`,
      difficulty: "HARD",
    }));
  }

  // 2. Find V.I. from gradient and H.E.; find H.E. from gradient and V.I.
  out.push(numQ({ rng, topic: T, text: "The gradient between two points is 1 in 30 and their horizontal equivalent is 2.4 km. The vertical interval between them is", correct: 80, wrongs: [60, 90, 800], explanation: "H.E. = 2.4 km = 2,400 m. V.I. = H.E. ÷ 30 = 2,400 ÷ 30 = 80 m.", difficulty: "HARD" }));
  out.push(mkQ({ topic: T, text: "A slope has a vertical interval of 150 m and a gradient of 1 in 20. Its horizontal equivalent is", correct: "3 km", distractors: ["2 km", "1.5 km", "30 km"], explanation: "H.E. = V.I. × 20 = 150 m × 20 = 3,000 m = 3 km.", difficulty: "HARD" }));

  // 3. Gradient as a percentage
  for (const [vi, heKm] of [[100, 2], [80, 4], [150, 2.5]]) {
    const p = Math.round((vi / (heKm * 1000)) * 100);
    out.push(numQ({ rng, topic: T, text: `A slope rises ${vi} m over a horizontal distance of ${heKm} km. Its gradient expressed as a percentage is`, correct: `${p}%`, wrongs: [`${p - 1}%`, `${p + 1}%`, `${p + 2}%`], explanation: `Gradient % = V.I. ÷ H.E. × 100 = ${vi} ÷ ${heKm * 1000} × 100 = ${p}%.`, difficulty: "HARD" }));
  }

  // 4. Ground distance from map distance (map cm → ground km)
  for (const [sc, cm] of [[50000, 6], [50000, 12.4], [50000, 8.6], [50000, 15.6], [50000, 4.8]]) {
    const km = (cm * sc) / 100000;
    out.push(numQ({ rng, topic: T, text: `On a map with a scale of 1:${nfmt(sc)}, two market towns measure ${nfmt(cm)} cm apart. The actual ground distance between them is`, correct: km, wrongs: [cm, km / 2, km + 1], explanation: `1:${nfmt(sc)} means 1 cm = ${nfmt(sc / 100000)} km. Ground distance = ${nfmt(cm)} × ${nfmt(sc / 100000)} = ${nfmt(km)} km.`, difficulty: "MEDIUM" }));
  }

  // 5. Map distance from ground distance (ground km → map cm)
  for (const [sc, gkm] of [[50000, 5.2], [50000, 7], [50000, 2.4]]) {
    const cm = (gkm * 100000) / sc;
    out.push(numQ({ rng, topic: T, text: `A track on the ground is ${nfmt(gkm)} km long. On a 1:${nfmt(sc)} map, the distance to be drawn for this track is`, correct: cm, wrongs: [gkm, gkm * 4, gkm / 2], explanation: `On 1:${nfmt(sc)}, 1 cm = ${nfmt(sc / 100000)} km. Map distance = ${nfmt(gkm)} ÷ ${nfmt(sc / 100000)} = ${nfmt(cm)} cm.`, difficulty: "MEDIUM" }));
  }

  // 6. Same conversions on 1:25,000 and 1:200,000 maps
  for (const [sc, cm] of [[25000, 5.6], [25000, 10], [25000, 7.2], [200000, 3.5], [200000, 6.5]]) {
    const km = (cm * sc) / 100000;
    out.push(numQ({ rng, topic: T, text: `On a map of scale 1:${nfmt(sc)}, a river measures ${nfmt(cm)} cm. Its real length on the ground is`, correct: km, wrongs: [cm, km * 2, km / 2], explanation: `1:${nfmt(sc)} means 1 cm = ${nfmt(sc / 100000)} km, so ${nfmt(cm)} cm = ${nfmt(cm)} × ${nfmt(sc / 100000)} = ${nfmt(km)} km.`, difficulty: "MEDIUM" }));
  }

  // 7. Find the scale
  for (const [gkm, cm, sc, wrongs] of [
    [2, 4, 50000, ["1:25,000", "1:100,000", "1:5,000"]],
    [1.5, 6, 25000, ["1:50,000", "1:10,000", "1:60,000"]],
    [4, 2, 200000, ["1:20,000", "1:50,000", "1:400,000"]],
  ]) {
    out.push(mkQ({ topic: T, text: `A ground distance of ${nfmt(gkm)} km is shown as ${nfmt(cm)} cm on a map. The scale (representative fraction) of the map is`, correct: `1:${nfmt(sc)}`, distractors: wrongs, explanation: `${nfmt(gkm)} km = ${nfmt(gkm * 100000)} cm. Scale = ${nfmt(cm)} : ${nfmt(gkm * 100000)} = 1:${nfmt(Math.round((gkm * 100000) / cm))}.`, difficulty: "HARD" }));
  }

  // 8. Area of a feature counted in grid squares
  for (const [sc, sq] of [[50000, 12], [50000, 7.5], [50000, 15.5], [50000, 9], [50000, 20], [25000, 14], [25000, 8.5], [25000, 22]]) {
    const side = sc === 50000 ? 2 : 1;
    const area = sq * side * side;
    const wrongs = side === 2 ? [sq * 2, sq / 2, sq + 4] : [sq * 4, sq / 2, sq + 2];
    out.push(numQ({ rng, topic: T, text: `On a 1:${nfmt(sc)} map, a forest reserve occupies about ${nfmt(sq)} grid squares, each measuring ${side} km by ${side} km. The approximate area of the reserve is`, correct: area, wrongs, explanation: `On 1:${nfmt(sc)} each grid square is ${side} km × ${side} km = ${side * side} km². Area = ${nfmt(sq)} × ${side * side} = ${nfmt(area)} km².`, difficulty: "HARD" }));
  }

  // 9. Back bearings
  for (const b of [65, 120, 145, 20, 310, 250]) {
    const bb = b < 180 ? b + 180 : b - 180;
    const wrongs = [b, (b + 90) % 360, 360 - b];
    out.push(numQ({ rng, topic: T, text: `The bearing of village K from town L is ${pad3(b)}°. The back bearing of L from K is`, correct: `${pad3(bb)}°`, wrongs: wrongs.map((w) => `${pad3(w)}°`), explanation: `Back bearing = bearing ± 180°. Since ${pad3(b)}° is ${b < 180 ? "less" : "greater"} than 180°, we ${b < 180 ? "add" : "subtract"} 180°: ${pad3(b)}° ${b < 180 ? "+" : "−"} 180° = ${pad3(bb)}°.`, difficulty: "HARD" }));
  }
  out.push(mkQ({ topic: T, text: "A town lying due north-east of a village has a bearing of", correct: "045°", distractors: ["090°", "135°", "225°"], explanation: "North-east lies midway between north (000°) and east (090°), that is, 045°.", difficulty: "EASY" }));
  out.push(mkQ({ topic: T, text: "A point that is due west of another has a bearing of", correct: "270°", distractors: ["090°", "180°", "360°"], explanation: "West lies midway between south (180°) and north (360°), that is, 270°.", difficulty: "EASY" }));

  // 10. Speed, time and distance
  for (const [d, s] of [[240, 60], [450, 90], [168, 56], [540, 90]]) {
    const t = d / s;
    out.push(numQ({ rng, topic: T, text: `A lorry covers a route of ${nfmt(d)} km at a steady ${nfmt(s)} km/h. The journey takes`, correct: t, wrongs: [t - 1, t + 1, t + 2], explanation: `Time = distance ÷ speed = ${nfmt(d)} ÷ ${nfmt(s)} = ${nfmt(t)} hours.`, difficulty: "MEDIUM" }));
  }
  for (const [d, h] of [[135, 1.5], [320, 4], [252, 3.5]]) {
    const v = d / h;
    out.push(numQ({ rng, topic: T, text: `A bus covers ${nfmt(d)} km in ${nfmt(h)} hours. Its average speed is`, correct: v, wrongs: [v - 10, v + 10, d / (h * 2)], explanation: `Speed = distance ÷ time = ${nfmt(d)} ÷ ${nfmt(h)} = ${nfmt(v)} km/h.`, difficulty: "MEDIUM" }));
  }
  out.push(numQ({ rng, topic: T, text: "A car averages 72 km/h for 5.5 hours of travel. The distance covered is", correct: 396, wrongs: [360, 440, 216], explanation: "Distance = speed × time = 72 × 5.5 = 396 km.", difficulty: "MEDIUM" }));
  out.push(numQ({ rng, topic: T, text: "An aircraft flies at 90 km/h for 6.5 hours. The distance flown is", correct: 585, wrongs: [540, 650, 360], explanation: "Distance = speed × time = 90 × 6.5 = 585 km.", difficulty: "MEDIUM" }));

  // 11. Longitude to local time (15° = 1 hour; 1° = 4 minutes)
  function fmtTime(totalMin) {
    const m = ((totalMin % 1440) + 1440) % 1440;
    if (m === 720) return "12 noon";
    if (m === 0) return "12 midnight";
    const h = Math.floor(m / 60);
    const mm = m % 60;
    const ap = h < 12 ? "a.m." : "p.m.";
    let h12 = h % 12; if (h12 === 0) h12 = 12;
    return `${h12}:${String(mm).padStart(2, "0")} ${ap}`;
  }
  const lonLabel = (lon) => (lon === 0 ? "0° (Greenwich)" : `${Math.abs(lon)}°${lon > 0 ? "E" : "W"}`);
  for (const [lonA, base, lonB] of [[45, 720, 15], [30, 960, 75], [60, 540, -15], [-15, 690, 30], [30, 720, 90], [0, 600, 45]]) {
    const diffDeg = Math.abs(lonA - lonB);
    const mins = diffDeg * 4;
    const east = lonB > lonA;
    const res = base + (east ? mins : -mins);
    const correct = fmtTime(res);
    const wrongs = [fmtTime(res + 60), fmtTime(res - 60), fmtTime(east ? res - mins * 2 : res + mins * 2)];
    out.push(numQ({ rng, topic: T, text: `The local time at place X on longitude ${lonLabel(lonA)} is ${fmtTime(base)}. What is the local time at place Y on longitude ${lonLabel(lonB)}?`, correct, wrongs, explanation: `Longitude difference = ${diffDeg}°. Time difference = ${diffDeg} × 4 minutes = ${mins} minutes (${nfmt(mins / 60)} hours). Y lies to the ${east ? "east" : "west"}, so its time is ${east ? "ahead of" : "behind"} X: ${fmtTime(base)} ${east ? "+" : "−"} ${mins} min = ${correct}.`, difficulty: "HARD" }));
  }
  out.push(mkQ({ topic: T, text: "The earth rotates through 15° of longitude in about", correct: "1 hour", distractors: ["4 minutes", "24 hours", "1 minute"], explanation: "360° in 24 hours gives 360 ÷ 24 = 15° per hour.", difficulty: "EASY" }));
  out.push(mkQ({ topic: T, text: "A difference of 1° of longitude corresponds to a time difference of about", correct: "4 minutes", distractors: ["4 hours", "15 minutes", "1 hour"], explanation: "24 hours = 1,440 minutes over 360°, so 1,440 ÷ 360 = 4 minutes per degree.", difficulty: "MEDIUM" }));
  out.push(mkQ({ topic: T, text: "Places 360° of longitude apart differ in local time by", correct: "24 hours", distractors: ["12 hours", "15 hours", "4 minutes"], explanation: "A full rotation of 360° takes 24 hours, so such places are a whole day apart.", difficulty: "MEDIUM" }));

  // 12. Latitude distance (1° ≈ 111 km)
  for (const d of [10, 12, 25, 40, 5]) {
    const km = d * 111;
    out.push(numQ({ rng, topic: T, text: `Two towns lie on the same meridian, ${nfmt(d)}° of latitude apart. Taking 1° of latitude as 111 km, the ground distance between them is about`, correct: km, wrongs: [d * 100, d * 150, km - 111], explanation: `Distance = ${nfmt(d)}° × 111 km = ${nfmt(km)} km.`, difficulty: "MEDIUM" }));
  }
  out.push(numQ({ rng, topic: T, text: "Two lighthouses on the same meridian are 2,220 km apart. Taking 1° of latitude as 111 km, their difference in latitude is", correct: 20, wrongs: [10, 24, 30], explanation: "Difference in latitude = 2,220 ÷ 111 = 20°.", difficulty: "HARD" }));

  // 13. Climate-graph reading
  const RAIN = [250, 230, 200, 180, 120, 40, 10, 20, 90, 180, 220, 240];
  const total = RAIN.reduce((a, b) => a + b, 0);
  out.push(numQ({ rng, topic: T, text: `A climate graph shows a station's monthly rainfall as ${RAIN.join(", ")} mm from January to December. The annual rainfall total of the station is`, correct: total, wrongs: [total - 300, Math.round(total / 10), total + 300], explanation: `Annual total = sum of the twelve monthly bars = ${nfmt(total)} mm.`, difficulty: "HARD" }));
  const TEMPS = [27, 28, 28, 27, 26, 25, 24, 24, 25, 26, 27, 27];
  const mean = Math.round((TEMPS.reduce((a, b) => a + b, 0) / 12) * 10) / 10;
  out.push(numQ({ rng, topic: T, text: "The monthly mean temperatures (°C) of a station from January to December are 27, 28, 28, 27, 26, 25, 24, 24, 25, 26, 27 and 27. The annual mean temperature of the station is", correct: mean, wrongs: [27.2, 25.2, 24.2], explanation: `Annual mean = (sum of monthly means) ÷ 12 = ${TEMPS.reduce((a, b) => a + b, 0)} ÷ 12 = ${mean}°C.`, difficulty: "HARD" }));
  out.push(mkQ({ topic: T, text: "A station records about 1,780 mm of rain spread over every month, a small August peak and a steady mean temperature of about 26°C all year. This station most likely lies in", correct: "Southern Nigeria's tropical maritime coastal belt", distractors: ["The Sahel savanna of the far north", "The Jos Plateau highlands", "The dry Chad Basin fringe"], explanation: "Rain in every month with steady heat is the tropical maritime climate of the southern coast.", difficulty: "MEDIUM" }));

  // 14. Contour and map interpretation
  out.push(mkQ({ topic: T, text: "Contours spaced very close together on a map indicate", correct: "A steep slope", distractors: ["A gentle slope", "A flat plain", "A wide plateau top"], explanation: "Height changes rapidly over a short horizontal distance when contours crowd together.", difficulty: "EASY" }));
  out.push(mkQ({ topic: T, text: "Contours drawn far apart on a map indicate", correct: "A gentle slope", distractors: ["A steep slope", "A cliff", "A deep gorge"], explanation: "Height changes slowly over a wide distance where contours are widely spaced.", difficulty: "EASY" }));
  out.push(mkQ({ topic: T, text: "Contours forming a V shape that points towards higher ground show", correct: "A river valley", distractors: ["A ridge or spur", "A flat plain", "A crater"], explanation: "In a valley the contours bend upstream; the V apex points uphill. A spur points downhill.", difficulty: "MEDIUM" }));
  out.push(mkQ({ topic: T, text: "A cross-section is drawn from a map to show", correct: "The relief profile between two chosen points", distractors: ["The distribution of rainfall", "The pattern of land use", "The density of population"], explanation: "Using contour heights, a cross-section draws the land profile as seen from the side.", difficulty: "EASY" }));
  out.push(mkQ({ topic: T, text: "Marginal information on a topographical map includes", correct: "Scale, key, date and north arrows", distractors: ["Land owners' names", "Tourist photographs", "Weather forecasts for the day"], explanation: "The map margin gives the essentials for reading the sheet: scale, legend, dates and direction.", difficulty: "EASY" }));
  out.push(mkQ({ topic: T, text: "Which scale shows the greatest amount of detail?", correct: "1:25,000", distractors: ["1:100,000", "1:250,000", "1:1,000,000"], explanation: "The larger the representative fraction (1 cm = 250 m), the bigger the drawing and the more detail.", difficulty: "MEDIUM" }));
  out.push(mkQ({ topic: T, text: "A four-figure grid reference locates", correct: "A whole 1 km grid square", distractors: ["An exact point on the map", "A whole map sheet", "A contour line"], explanation: "Four figures give easting and northing of a square's corner; six figures pin down an exact point.", difficulty: "MEDIUM" }));
  out.push(mkQ({ topic: T, text: "The most precise way to locate an exact point on a large-scale map is a", correct: "Six-figure grid reference", distractors: ["Four-figure grid reference", "Spot height alone", "Compass bearing alone"], explanation: "Six figures subdivide each square into tenths, fixing a point within 100 m.", difficulty: "MEDIUM" }));

  return out;
}

// ═══════════════════════════════════════════════════════════════════════
// 10. Population of Nigeria and Africa
// ═══════════════════════════════════════════════════════════════════════
const P_POP = [
  ["Population", "the total number of people living in a given area at a given time"],
  ["A census", "the official count of a country's population taken at regular intervals"],
  ["Population density", "the average number of people living on each square kilometre of land"],
  ["Population distribution", "the way people are spread out over an area"],
  ["Overpopulation", "a situation where population exceeds the resources needed for a good standard of living"],
  ["Underpopulation", "a situation where the population is too small to develop the available resources fully"],
  ["Optimum population", "the size of population that gives the highest output per head with given resources"],
  ["Population structure", "the breakdown of a population by age and sex"],
  ["A population pyramid", "the bar graph that shows the age-sex structure of a population"],
  ["Birth rate", "the number of live births per thousand people in a year"],
  ["Death rate", "the number of deaths per thousand people in a year"],
  ["Natural increase", "the difference between the birth rate and the death rate of a population"],
  ["Migration", "the movement of people from one place to another with the intention of settling"],
  ["Emigration", "the movement of people out of a country to settle elsewhere"],
  ["Immigration", "the movement of people into a country to settle there"],
  ["Net migration", "the difference between immigration and emigration"],
  ["Rural-urban migration", "the steady drift of people from villages into towns and cities"],
  ["Push factors", "conditions such as famine or conflict that drive people from their homes"],
  ["Pull factors", "attractions such as jobs and schools that draw migrants to a destination"],
  ["A refugee", "a person forced to flee across a border by war, persecution or disaster"],
  ["Brain drain", "the emigration of trained professionals such as doctors to other countries"],
  ["Dependency ratio", "the proportion of dependants, under 15 and over 64, to the working-age population"],
  ["An ageing population", "a population in which the share of elderly people keeps rising"],
];
function popCalcs(rng) {
  const T = "Population of Nigeria and Africa";
  const out = [];
  for (const [pop, area] of [[480000, 1600], [1250000, 2500], [960000, 1200], [2450000, 3500], [640000, 1600]]) {
    const d = pop / area;
    out.push(numQ({ rng, topic: T, text: `A local government area has a population of ${nfmt(pop)} people living within ${nfmt(area)} km². Its population density is`, correct: `${nfmt(d)} persons per km²`, wrongs: [`${nfmt(d - 100)} persons per km²`, `${nfmt(d + 50)} persons per km²`, `${nfmt(d + 150)} persons per km²`], explanation: `Density = population ÷ area = ${nfmt(pop)} ÷ ${nfmt(area)} = ${nfmt(d)} persons per km².`, difficulty: "MEDIUM" }));
  }
  out.push(numQ({ rng, topic: T, text: "A country has a birth rate of 42 per 1,000 and a death rate of 14 per 1,000. Its annual rate of natural increase is", correct: "28 per 1,000 (2.8% a year)", wrongs: ["56 per 1,000 (5.6% a year)", "3 per 1,000 (0.3% a year)", "26 per 1,000 (2.6% a year)"], explanation: "Natural increase = birth rate − death rate = 42 − 14 = 28 per 1,000, that is, 2.8% a year.", difficulty: "MEDIUM" }));
  out.push(numQ({ rng, topic: T, text: "In a certain year a country records a birth rate of 30 per 1,000 and a death rate of 12 per 1,000. The natural increase for that year is", correct: "18 per 1,000 (1.8% a year)", wrongs: ["42 per 1,000 (4.2% a year)", "6 per 1,000 (0.6% a year)", "22 per 1,000 (2.2% a year)"], explanation: "Natural increase = 30 − 12 = 18 per 1,000, that is, 1.8% a year.", difficulty: "MEDIUM" }));
  return out;
}
const HQ_POP = [
  { text: "Which is a common problem of census taking in Nigeria?", correct: "Illiteracy and deliberate inflation of figures", distractors: ["Too many counting machines", "Excess accurate data", "Lack of any people to count"], explanation: "Poor records, distrust and rivalry inflate counts for political and financial gain.", difficulty: "EASY" },
  { text: "A population pyramid with a very wide base indicates", correct: "High birth rates", distractors: ["Low birth rates", "Equal numbers at all ages", "A falling population"], explanation: "The broad base is the large under-15 group produced by high fertility.", difficulty: "MEDIUM" },
  { text: "Nigeria is regarded as the most populous country in", correct: "Africa", distractors: ["Europe", "South America", "North America"], explanation: "With over 200 million people, Nigeria leads Africa in population.", difficulty: "EASY" },
  { text: "People driven from their homes by war or disaster migrate", correct: "By force, as displaced persons", distractors: ["Voluntarily in search of jobs", "Only for schooling", "Only for holidays"], explanation: "Forced migration happens against the will of the migrants; voluntary migration is by choice.", difficulty: "MEDIUM" },
  { text: "The seasonal movement of herdsmen between wet-season and dry-season pastures is called", correct: "Transhumance", distractors: ["Permanent urban migration", "Daily commuting", "Emigration abroad"], explanation: "Transhumance follows the rains: north in the wet season, south in the dry season.", difficulty: "MEDIUM" },
  { text: "The emigration of Nigerian doctors and engineers to richer countries is called", correct: "Brain drain", distractors: ["Brain gain", "Population explosion", "Transmigration"], explanation: "Brain drain strips a country of scarce trained manpower.", difficulty: "EASY" },
  { text: "The population size that yields the highest output per head from a country's resources is the", correct: "Optimum population", distractors: ["Overpopulation", "Underpopulation", "Zero population"], explanation: "At the optimum, resources and people are perfectly matched for maximum output per person.", difficulty: "MEDIUM" },
  { text: "Which region of Nigeria is most densely populated?", correct: "The south-east and coastal areas such as Lagos", distractors: ["The Sahel savanna of the far north", "The shores of Lake Chad", "The thinly peopled Middle Belt savanna"], explanation: "Fertile land, trade and industry crowd people into the south-east, with Lagos and Kano close behind.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 11. Settlement
// ═══════════════════════════════════════════════════════════════════════
const P_SETTLE = [
  ["A settlement", "a cluster of buildings and people occupying a particular site"],
  ["Dispersed settlement", "settlement of isolated farmsteads scattered over a wide area"],
  ["Linear settlement", "settlement stretched in a line along a road, river or ridge"],
  ["Nucleated settlement", "settlement of buildings clustered round a central point such as a well or market"],
  ["A hamlet", "a very small rural settlement of just a few buildings"],
  ["A village", "a small rural settlement larger than a hamlet, mainly farming"],
  ["A town", "an urban settlement larger than a village with many non-farm functions"],
  ["A city", "a large urban centre with important administrative, commercial and industrial functions"],
  ["A conurbation", "one built-up area formed by the merging of neighbouring towns and cities"],
  ["A megacity", "an urban area with more than ten million people"],
  ["Site", "the exact piece of land on which a settlement stands"],
  ["Situation", "the position of a settlement in relation to surrounding features and places"],
  ["Function", "the main purpose or activity for which a settlement exists"],
  ["The CBD", "the central area of a city of shops, offices and banks with the highest land values"],
  ["A slum", "a rundown, overcrowded part of a city lacking basic services"],
  ["A squatter settlement", "an unplanned settlement of shacks built on land without legal right"],
  ["A suburb", "a residential district on the outskirts of a city"],
  ["A satellite town", "a smaller town near a big city that houses its overflow population"],
  ["Urbanization", "the increasing proportion of a population living in towns and cities"],
  ["Rural depopulation", "the decline of village populations as young people move to the cities"],
  ["Settlement pattern", "the arrangement of buildings over the landscape, such as nucleated or linear"],
  ["A market centre", "a settlement that grew because it hosts periodic trade from surrounding farms"],
];
const HQ_SETTLE = [
  { text: "Buildings scattered singly across farmland describe a", correct: "Dispersed settlement", distractors: ["Nucleated settlement", "Linear settlement", "Conurbation"], explanation: "Dispersed patterns suit scattered farmland and forest zones.", difficulty: "EASY" },
  { text: "A settlement stretched in a long row along a main road is", correct: "Linear settlement", distractors: ["Dispersed settlement", "Nucleated settlement", "A hamlet"], explanation: "Linear villages follow roads, rivers or ridges like beads on a string.", difficulty: "EASY" },
  { text: "Houses clustered round a water hole or market show", correct: "Nucleated settlement", distractors: ["Dispersed settlement", "Linear settlement", "A satellite town"], explanation: "Nucleation gathers buildings for defence, water and exchange.", difficulty: "EASY" },
  { text: "The actual land a settlement occupies, with its relief and drainage, is its", correct: "Site", distractors: ["Situation", "Function", "Pattern"], explanation: "Site is the physical ground; situation is where it stands relative to other places.", difficulty: "MEDIUM" },
  { text: "A town described as standing where two trunk roads and a river meet is being described by its", correct: "Situation", distractors: ["Site", "Function", "Size"], explanation: "Situation relates a settlement to its surroundings, such as route junctions.", difficulty: "MEDIUM" },
  { text: "Which function best describes Abuja?", correct: "Administrative capital functions", distractors: ["Mining functions", "Fishing port functions", "Coastal trade functions"], explanation: "Abuja was built to serve as Nigeria's purpose-made seat of government.", difficulty: "EASY" },
  { text: "Jos grew chiefly because of", correct: "Tin mining on the plateau", distractors: ["Rubber processing", "Offshore fishing", "Coastal shipping"], explanation: "Jos began as a mining camp on the tin-bearing Jos Plateau.", difficulty: "MEDIUM" },
  { text: "A built-up area formed when neighbouring towns have grown together is a", correct: "Conurbation", distractors: ["Megacity", "Hamlet", "Satellite town"], explanation: "Conurbations merge once-separate towns into one continuous urban mass.", difficulty: "EASY" },
  { text: "A city with more than ten million people is called a", correct: "Megacity", distractors: ["Conurbation", "Hamlet", "Garden city"], explanation: "Lagos, with far over ten million people, is Nigeria's megacity.", difficulty: "EASY" },
  { text: "Which is a common problem of rapid urbanization in Nigeria?", correct: "Housing shortages and slums", distractors: ["More farmland per family", "Falling sea levels", "Fewer urban markets"], explanation: "Rapid growth outruns housing, water, drainage and jobs, breeding slums.", difficulty: "EASY" },
  { text: "The zone of a city with banks, offices and the highest land values is the", correct: "Central business district", distractors: ["Suburb", "Slum", "Satellite town"], explanation: "Competition bids up land values at the most accessible centre, the CBD.", difficulty: "EASY" },
  { text: "Squatter settlements develop mainly because of", correct: "Poor migrants arriving faster than housing can be built", distractors: ["Government housing plans", "Falling urban populations", "Excess building materials"], explanation: "Rural-urban migration floods cities with people who build shacks on unplanned land.", difficulty: "MEDIUM" },
  { text: "A smaller town near a big city, housing its overflow, is a", correct: "Satellite town", distractors: ["Conurbation", "Hamlet", "Central business district"], explanation: "Satellite towns such as Sango-Ota serve Lagos while keeping their own centres.", difficulty: "EASY" },
  { text: "When young people leave villages for the cities, villages are left with", correct: "An ageing population and labour shortage", distractors: ["More industries", "Bigger farms", "Faster growth"], explanation: "Rural-urban migration drains the working-age group, leaving the old behind.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 12. Agriculture in Nigeria
// ═══════════════════════════════════════════════════════════════════════
const P_AGRI = [
  ["Subsistence farming", "farming that feeds the farmer's family with little or nothing left for sale"],
  ["Commercial farming", "farming carried on mainly for the sale of produce at a profit"],
  ["Intensive farming", "farming that applies much labour or capital to a small piece of land"],
  ["Extensive farming", "farming that uses large areas of land with little labour per hectare"],
  ["Mixed farming", "farming that combines crop growing with livestock rearing on the same farm"],
  ["Crop rotation", "growing different crops on the same land in a planned yearly sequence"],
  ["Shifting cultivation", "farming that clears a plot, crops it briefly, then abandons it for a new one"],
  ["Bush fallowing", "resting used farmland under natural bush for some years to regain fertility"],
  ["Nomadic herding", "moving livestock constantly from place to place in search of pasture and water"],
  ["Plantation agriculture", "large-scale cultivation of a single cash crop such as cocoa or rubber"],
  ["Aquaculture (fish farming)", "the rearing of fish in ponds or enclosures for food and sale"],
  ["A cash crop", "a crop grown mainly for sale, such as cocoa, groundnut or rubber"],
  ["A food crop", "a crop grown mainly to feed people, such as yam, cassava or rice"],
  ["Irrigation", "the artificial supply of water to crops from rivers, lakes or wells"],
  ["Furrow irrigation", "irrigation that runs water along channels between crop ridges"],
  ["Sprinkler irrigation", "irrigation that sprays water over crops like rain from overhead pipes"],
  ["Terracing", "cutting steps into slopes to slow runoff and hold soil for farming"],
  ["Mechanization", "the use of machines such as tractors to carry out farm operations"],
  ["Land tenure", "the system by which land is owned and held in a community"],
  ["Farm credit", "loans and inputs advanced to farmers to finance production"],
  ["A cooperative society", "a farmers' association that pools produce, inputs and sales for members' benefit"],
  ["Extension services", "government advice and training that carry new methods to farmers"],
  ["Storage", "the preservation of harvested crops against pests and spoilage"],
  ["An agro-allied industry", "an industry that processes farm produce, such as cotton ginning or oil milling"],
  ["Horticulture", "the growing of vegetables, fruits, flowers and ornamental plants"],
];
const HQ_AGRI = [
  { text: "Cocoa is produced chiefly in", correct: "Ondo, Ogun and Osun states of the south-west", distractors: ["Kano and Kaduna states of the north", "Borno and Yobe states of the north-east", "Sokoto and Zamfara states of the north-west"], explanation: "The wet rainforest of the south-west is Nigeria's cocoa belt, led by Ondo.", difficulty: "EASY" },
  { text: "Groundnut is a major crop of", correct: "Kano and Kaduna states in the north", distractors: ["Rivers and Bayelsa states", "Anambra and Enugu states", "Ogun and Oyo states"], explanation: "The drier savanna north is the groundnut belt, once famous for Kano's groundnut pyramids.", difficulty: "EASY" },
  { text: "Oil palm thrives chiefly in", correct: "The south-east and south-south, e.g. Imo and Cross River", distractors: ["The north-east, e.g. Borno", "The far north, e.g. Katsina", "The Jos Plateau"], explanation: "Oil palm needs the heat and moisture of the southern forest belt.", difficulty: "EASY" },
  { text: "Natural rubber plantations are concentrated in", correct: "Edo, Delta and Ogun states", distractors: ["Borno and Yobe states", "Kebbi and Jigawa states", "Bauchi and Gombe states"], explanation: "Rubber needs the deep, wet soils of the southern forest belt.", difficulty: "MEDIUM" },
  { text: "Nigeria's cocoa is exported mainly for making", correct: "Chocolate and beverage drinks", distractors: ["Motor fuel", "Cement", "Textiles"], explanation: "Cocoa beans are roasted and ground for chocolate, cocoa powder and beverages.", difficulty: "EASY" },
  { text: "Yam is the staple crop of the", correct: "Middle Belt and southern farmlands", distractors: ["Sahel sand dunes", "Mangrove waters", "Desert oases"], explanation: "Deep, well-drained soils of the Middle Belt and south favour yam mounds.", difficulty: "MEDIUM" },
  { text: "Rice cultivation has expanded greatly along the floodplains of", correct: "Kebbi and Niger states", distractors: ["Sokoto desert dunes", "The Jos Plateau granite", "Delta mangrove swamps"], explanation: "River floodplains such as those of Kebbi and Niger supply the water rice needs.", difficulty: "MEDIUM" },
  { text: "A major weakness of shifting cultivation today is that it", correct: "Cannot support dense populations", distractors: ["Enriches the soil too much", "Needs heavy machines", "Requires irrigation"], explanation: "Abandoned plots and constant movement waste land where population presses hard.", difficulty: "MEDIUM" },
  { text: "Land is left under bush fallow mainly to", correct: "Restore soil fertility naturally", distractors: ["Earn rent from the bush", "Store farm tools", "Prevent all rainfall"], explanation: "Fallows rebuild humus and nutrients with regrowth vegetation.", difficulty: "EASY" },
  { text: "Irrigation farming is most necessary in", correct: "The Sudan and Sahel savanna of the north", distractors: ["The mangrove coast", "The lowland rainforest", "The freshwater swamp"], explanation: "With rains under 1,000 mm and long dry seasons, the far north depends on irrigated water.", difficulty: "EASY" },
  { text: "The Chad Basin and Sokoto-Rima schemes are Nigerian projects for", correct: "Irrigation farming", distractors: ["Deep-sea fishing", "Tin mining", "Railway construction"], explanation: "These river-basin schemes dam and distribute water for dry-season farming.", difficulty: "MEDIUM" },
  { text: "Which is a major problem of agriculture in Nigeria?", correct: "Fragmented land tenure and poor storage", distractors: ["Too many tractors", "Over-mechanization", "Excess farm credit"], explanation: "Small scattered plots, wasteful storage and low credit limit farm output.", difficulty: "EASY" },
  { text: "Which measure can raise Nigerian farm output?", correct: "Forming farmers' cooperatives with extension services", distractors: ["Banning fertilizers", "Burning all bush fallows", "Ending farm credit"], explanation: "Cooperatives pool resources; extension agents spread improved methods.", difficulty: "EASY" },
  { text: "Nomadic herding of cattle is practised mainly in the", correct: "Northern savanna grasslands", distractors: ["Niger Delta creeks", "Cross River rainforest", "Lagos lagoons"], explanation: "Open savanna pasture sustains the great herds of the north.", difficulty: "EASY" },
];

// ═══════════════════════════════════════════════════════════════════════
// 13. Industry in Nigeria
// ═══════════════════════════════════════════════════════════════════════
const P_IND = [
  ["Industry", "the organized production of goods and services to satisfy human wants"],
  ["Primary industry", "industry that extracts raw materials from nature, such as farming and mining"],
  ["Secondary industry", "industry that turns raw materials into finished goods, that is, manufacturing"],
  ["Tertiary industry", "industry that provides services rather than goods, such as banking and transport"],
  ["Manufacturing", "the processing of raw materials into finished or semi-finished goods"],
  ["Processing", "the first-stage treatment of raw materials, such as ginning cotton or milling palm oil"],
  ["Heavy industry", "industry producing bulky goods such as steel, with large plants and capital"],
  ["Light industry", "industry making small finished goods such as textiles, with less capital"],
  ["A cottage industry", "small-scale production carried on at home with simple tools and family labour"],
  ["A raw material", "an unprocessed natural or farm product used in production"],
  ["Market", "the place or demand where goods are sold"],
  ["Labour", "the human effort, mental or physical, applied in production"],
  ["Capital", "the money, machines and buildings used to produce further wealth"],
  ["Power supply", "the electricity or fuel that drives factories and machines"],
  ["Industrial agglomeration", "the clustering of related industries in one area for shared advantages"],
  ["Localization of industry", "the concentration of a particular industry where conditions favour it"],
  ["An import-substitution industry", "an industry set up to make locally the goods a country used to import"],
  ["A refinery", "a plant that separates crude oil into petrol, kerosene, diesel and other products"],
  ["Petrochemical industry", "industry making chemicals and plastics from petroleum feedstock"],
  ["Textile industry", "industry that spins, weaves and finishes fibres into cloth"],
  ["Cement works", "a plant that grinds limestone into cement for building"],
  ["Smelting", "extracting metal from its ore by heating, as in iron and steel making"],
  ["An industrial estate", "an area reserved and serviced for factories with roads and power"],
];
const HQ_IND = [
  { text: "Which of these is a primary industry?", correct: "Tin mining on the Jos Plateau", distractors: ["Textile weaving", "Banking", "Motor assembly"], explanation: "Mining takes raw material directly from nature, so it is primary.", difficulty: "EASY" },
  { text: "Turning palm fruit into palm oil is an example of", correct: "Processing", distractors: ["Heavy industry", "Tertiary services", "Ship building"], explanation: "Processing is the first-stage treatment of raw materials before manufacture.", difficulty: "MEDIUM" },
  { text: "Nigeria's iron and steel complex is located at", correct: "Ajaokuta", distractors: ["Jos", "Ilorin", "Maiduguri"], explanation: "The Ajaokuta steel company in Kogi State is the flagship of Nigerian steel making.", difficulty: "MEDIUM" },
  { text: "Nigeria's oil refineries are sited at", correct: "Port Harcourt, Warri and Kaduna", distractors: ["Jos, Ilorin and Lokoja", "Calabar, Uyo and Bauchi", "Maiduguri, Yola and Sokoto"], explanation: "Refineries serve the Delta oilfields and the northern market at these three centres.", difficulty: "MEDIUM" },
  { text: "Cement factories such as Ewekoro and Obajana are sited near limestone quarries because cement making", correct: "Uses bulky raw materials that are costly to transport", distractors: ["Needs sea transport only", "Depends on a cool climate", "Needs a dense population"], explanation: "Weight-losing industries locate at the raw material source to save haulage.", difficulty: "MEDIUM" },
  { text: "Kano's textile mills grew mainly because of the nearby", correct: "Cotton supply from the savanna", distractors: ["Rubber estates", "Fish landings", "Coal mines"], explanation: "Cotton from the northern savanna feeds Kano's long-established spinning and weaving mills.", difficulty: "MEDIUM" },
  { text: "Tin mining and smelting are associated with", correct: "The Jos Plateau", distractors: ["The Niger Delta", "Obudu hills", "The Lake Chad basin"], explanation: "Cassiterite (tin ore) has been dug and smelted on the Jos Plateau since colonial times.", difficulty: "EASY" },
  { text: "Nigeria's aluminium smelter was built at", correct: "Ikot Abasi", distractors: ["Ikorodu", "Gboko", "Ilorin"], explanation: "ALSCON at Ikot Abasi in Akwa Ibom State smelts imported alumina using gas power.", difficulty: "HARD" },
  { text: "An import-substitution industry is one that", correct: "Produces locally the goods formerly imported", distractors: ["Imports finished goods for resale", "Produces only for government", "Refines crude oil only"], explanation: "Import substitution saves foreign exchange by making substitutes at home.", difficulty: "MEDIUM" },
  { text: "Lagos attracts many industries mainly because of its", correct: "Port, large market and labour supply", distractors: ["Cool climate", "Tin deposits", "Empty land"], explanation: "Lagos combines seaport access, Nigeria's biggest market and abundant labour.", difficulty: "MEDIUM" },
  { text: "Pottery and hand weaving in a family compound is a", correct: "Cottage industry", distractors: ["Heavy industry", "Tertiary service", "Public utility"], explanation: "Cottage industries are home-based crafts using simple tools and family labour.", difficulty: "EASY" },
  { text: "Industries become localized in one area chiefly because of", correct: "Raw materials, power and skilled labour nearby", distractors: ["Government bans other areas", "Random chance", "Fashion trends"], explanation: "Localization follows the pull of materials, energy, skills and linked firms.", difficulty: "MEDIUM" },
  { text: "The greatest hindrance to Nigerian manufacturing is often said to be", correct: "Unreliable electric power supply", distractors: ["Too many skilled workers", "Excess electricity", "Free raw materials"], explanation: "Firms run costly generators when grid power fails, raising production costs.", difficulty: "EASY" },
  { text: "Aba in Abia State is well known for", correct: "Small-scale footwear and garment making", distractors: ["Offshore oil drilling", "Cocoa plantations", "Tin smelting"], explanation: "Aba's famous cottage and light industries turn out shoes, bags and clothes.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 14. Transport and Communication
// ═══════════════════════════════════════════════════════════════════════
const P_TRANS = [
  ["Transport", "the conveyance of people and goods from one place to another"],
  ["Road transport", "movement of people and goods on roads by vehicles such as lorries and cars"],
  ["Rail transport", "movement of goods and passengers on fixed railway tracks"],
  ["Water transport", "movement of people and goods by boats, ships and barges on water"],
  ["Air transport", "the fastest and most expensive means of moving passengers and light valuables"],
  ["Pipeline transport", "the movement of liquids and gases such as oil through pipes"],
  ["Inland waterways", "navigable rivers, lakes and canals used for transport within a country"],
  ["Coastal shipping", "movement of goods by sea between ports along the same coastline"],
  ["A seaport", "a place with quays and facilities for loading and unloading ships"],
  ["An airport", "a complex of runways and buildings for takeoff, landing and servicing of aircraft"],
  ["A ferry", "a boat that carries passengers and vehicles across short water crossings"],
  ["Communication", "the sending and receiving of information between people and places"],
  ["Telecommunication", "communication over distance by wire, radio or satellite signals"],
  ["The mass media", "channels such as radio, television and newspapers that reach a wide audience"],
  ["The internet", "the worldwide network linking computers for information and messaging"],
  ["A courier service", "a business that delivers letters and parcels quickly door to door"],
  ["Postal service", "the system that collects, sorts and delivers letters and parcels nationwide"],
  ["Satellite communication", "relaying signals between distant points through orbiting satellites"],
  ["Mobile telephony", "cellular telephone service linking users through radio masts"],
  ["E-commerce", "the buying and selling of goods and services over the internet"],
  ["Radio", "a medium that broadcasts sound to a wide audience, useful in rural areas"],
  ["Television", "a medium that broadcasts sound and pictures, needing electricity to receive"],
  ["Air freight", "the carriage of goods by aircraft, best for light, perishable or valuable loads"],
];
const HQ_TRANS = [
  { text: "The chief advantage of road transport over rail is", correct: "Flexibility of door-to-door delivery", distractors: ["It carries heavier loads", "It is unaffected by weather", "It never breaks down"], explanation: "Roads branch everywhere, so vehicles collect and deliver right at the door.", difficulty: "EASY" },
  { text: "Rail transport is most suitable for", correct: "Moving bulky goods over long distances", distractors: ["Short door-to-door trips", "Crossing the Atlantic", "Lifting satellites"], explanation: "Trains haul heavy consignments cheaply along fixed long-distance routes.", difficulty: "EASY" },
  { text: "Cut flowers and urgent medicines are best sent by", correct: "Air transport", distractors: ["Canoe", "Pipeline", "Rail"], explanation: "Air freight is fastest, ideal for perishable and urgently needed goods.", difficulty: "EASY" },
  { text: "Crude oil in bulk is most cheaply moved over long distances by", correct: "Sea-going tankers", distractors: ["Aircraft", "Lorries", "Rail wagons"], explanation: "Sea transport carries huge volumes at the lowest cost per tonne-kilometre.", difficulty: "EASY" },
  { text: "Pipelines in Nigeria mainly convey", correct: "Crude oil, refined products and gas", distractors: ["Cocoa", "Cement", "Passengers"], explanation: "Pipelines suit liquids and gases, moving petroleum between fields, refineries and depots.", difficulty: "EASY" },
  { text: "Nigeria's busiest seaport complex is at", correct: "Lagos (Apapa and Tin Can)", distractors: ["Calabar", "Warri", "Sapele"], explanation: "The Lagos ports handle the largest share of Nigeria's sea trade.", difficulty: "EASY" },
  { text: "Which of these is a Nigerian seaport?", correct: "Port Harcourt", distractors: ["Kano", "Enugu", "Maiduguri"], explanation: "Port Harcourt, Calabar, Warri, Onne and the Lagos ports are Nigeria's seaports.", difficulty: "EASY" },
  { text: "Nigeria's main inland waterways are the", correct: "Niger and Benue rivers", distractors: ["Sokoto and Zamfara rivers", "Imo and Aba rivers", "Ogun and Oshun rivers"], explanation: "The Niger-Benue system forms Nigeria's great navigable inland waterway network.", difficulty: "MEDIUM" },
  { text: "Nigeria's first modern standard-gauge railway links", correct: "Abuja and Kaduna", distractors: ["Lagos and Kano", "Port Harcourt and Maiduguri", "Lagos and Calabar"], explanation: "The Abuja-Kaduna standard gauge line opened in 2016; Lagos-Kano is the old narrow gauge.", difficulty: "MEDIUM" },
  { text: "Nigeria's oldest main railway line runs from", correct: "Lagos to Kano", distractors: ["Abuja to Enugu", "Calabar to Yola", "Sokoto to Yobe"], explanation: "The colonial-era line reached Kano in 1912, anchoring the groundnut trade.", difficulty: "MEDIUM" },
  { text: "Radio remains the most effective mass medium in rural Nigeria because", correct: "It is cheap and reaches listeners through local languages", distractors: ["Every village has broadband", "It shows moving pictures", "It needs mains electricity always"], explanation: "Battery radios broadcast in Hausa, Yoruba, Igbo and other tongues to non-literate audiences.", difficulty: "MEDIUM" },
  { text: "The internet aids commerce mainly by", correct: "Enabling e-banking, advertising and online orders", distractors: ["Replacing all transport", "Making goods free", "Stopping all trade"], explanation: "E-commerce, e-banking and online advertising cut transaction costs and widen markets.", difficulty: "EASY" },
  { text: "A major disadvantage of pipeline transport in Nigeria is", correct: "Vandalism and oil leaks at broken points", distractors: ["It cannot carry liquids", "It needs drivers", "It moves too slowly"], explanation: "Broken pipelines waste crude, pollute land and cause deadly fires.", difficulty: "MEDIUM" },
  { text: "Which is a disadvantage of air transport?", correct: "High cost and limited cargo capacity", distractors: ["It is the slowest means", "It cannot cross water", "It needs no fuel"], explanation: "Aircraft carry only light loads at high cost, despite their great speed.", difficulty: "EASY" },
];

// ═══════════════════════════════════════════════════════════════════════
// 15. Trade and Commerce
// ═══════════════════════════════════════════════════════════════════════
const P_TRADE = [
  ["Trade", "the exchange of goods and services for money or for other goods"],
  ["Home (domestic) trade", "trade carried on within a country between its own people"],
  ["International trade", "trade between two or more countries across their borders"],
  ["An import", "a good or service bought from another country"],
  ["An export", "a good or service sold to another country"],
  ["Visible trade", "trade in goods that can be seen and touched, such as cocoa and machinery"],
  ["Invisible trade", "trade in services such as banking, insurance, tourism and shipping"],
  ["Balance of trade", "the difference between the value of a country's exports and its imports"],
  ["Favourable balance of trade", "a situation in which the value of exports exceeds that of imports"],
  ["Unfavourable balance of trade", "a situation in which the value of imports exceeds that of exports"],
  ["Bilateral trade", "trade agreed between exactly two countries"],
  ["Multilateral trade", "trade involving many countries, often under international agreements"],
  ["A tariff", "a tax placed on imported goods to raise revenue or protect local industry"],
  ["An import quota", "a limit on the quantity of a good that may be imported"],
  ["An embargo", "a complete ban on trade in a good or with a country"],
  ["Export promotion", "the policy of encouraging local producers to sell their goods abroad"],
  ["Import substitution", "the policy of making at home the goods previously imported"],
  ["A free trade area", "a group of countries that abolish tariffs among themselves, such as ECOWAS"],
  ["Entrepôt trade", "the re-export of imported goods to other countries"],
  ["A trade fair", "a periodic exhibition where producers display goods to attract buyers"],
  ["Barter", "the direct exchange of goods for goods without using money"],
];
const HQ_TRADE = [
  { text: "Nigeria's most valuable export is", correct: "Crude petroleum", distractors: ["Cocoa", "Groundnut", "Cotton"], explanation: "Crude oil has dominated Nigerian export earnings since the 1970s.", difficulty: "EASY" },
  { text: "Which of these is a traditional Nigerian export crop?", correct: "Cocoa", distractors: ["Wheat", "Motor vehicles", "Refined sugar"], explanation: "Cocoa, rubber, sesame and cashew are exports; wheat and sugar are largely imported.", difficulty: "EASY" },
  { text: "Nigeria's imports consist mainly of", correct: "Machinery, chemicals, vehicles and wheat", distractors: ["Crude oil and cocoa", "Groundnuts and cotton", "Timber and rubber"], explanation: "Nigeria imports manufactured goods, machinery, chemicals, vehicles and food such as wheat.", difficulty: "EASY" },
  { text: "A country exports goods worth 800 million dollars and imports goods worth 650 million dollars. The value of its balance of trade is", correct: 150, wrongs: [1450, 80, 50], explanation: "Balance of trade = exports − imports = 800 − 650 = 150 million dollars, a favourable balance.", difficulty: "MEDIUM" },
  { text: "A country's exports are worth 700 million dollars while imports cost 850 million dollars. Its balance of trade is", correct: -150, wrongs: [150, 1550, 120], explanation: "Balance of trade = 700 − 850 = −150 million dollars, an unfavourable balance of 150 million dollars.", difficulty: "MEDIUM" },
  { text: "Which of these is invisible trade?", correct: "Insurance services sold abroad", distractors: ["Cocoa shipped abroad", "Crude oil sold", "Timber exported"], explanation: "Services like insurance, banking and shipping are invisible items of trade.", difficulty: "EASY" },
  { text: "A government imposes tariffs on imports mainly to", correct: "Protect local industries and raise revenue", distractors: ["Make imports cheaper", "End all trade", "Reward foreign makers"], explanation: "Tariffs tax imports, making them dearer so home producers can compete.", difficulty: "EASY" },
  { text: "An import quota", correct: "Limits the quantity of a good that may be imported", distractors: ["Taxes goods as they enter", "Bans trade with a country entirely", "Subsidises exporters"], explanation: "Quotas cap volumes; tariffs tax value; embargoes ban outright.", difficulty: "MEDIUM" },
  { text: "A total ban on trade in a particular good is an", correct: "Embargo", distractors: ["Tariff", "Quota", "Subsidy"], explanation: "An embargo forbids the trade altogether; tariffs and quotas only restrict or tax it.", difficulty: "EASY" },
  { text: "ECOWAS promotes West African trade mainly by", correct: "Removing tariff barriers among member states", distractors: ["Building a common army", "Issuing one world currency", "Banning exports to Europe"], explanation: "The ECOWAS Trade Liberalisation Scheme waives duties on goods from member states.", difficulty: "MEDIUM" },
  { text: "Export promotion encourages Nigerian firms to", correct: "Produce goods for sale abroad", distractors: ["Buy more foreign goods", "Close their factories", "Raise import duties themselves"], explanation: "Export promotion drives firms to earn foreign exchange through sales overseas.", difficulty: "EASY" },
  { text: "Which factor most limits trade between two West African states?", correct: "Poor transport links and similar export goods", distractors: ["Too much rainfall everywhere", "Excess shipping lanes", "Too few consumers worldwide"], explanation: "Weak transport and overlapping primary exports restrict intra-regional trade.", difficulty: "MEDIUM" },
  { text: "An agreement to trade only between Nigeria and Ghana is called", correct: "Bilateral trade", distractors: ["Multilateral trade", "Entrepôt trade", "Barter"], explanation: "Bilateral means two parties; multilateral means many.", difficulty: "EASY" },
  { text: "Swapping bags of cocoa directly for tractors without using money is", correct: "Barter", distractors: ["Bilateral trade", "Free trade", "Smuggling"], explanation: "Barter exchanges goods directly for goods, without money.", difficulty: "EASY" },
  { text: "The largest share of Nigeria's international trade passes through", correct: "The ports of Lagos", distractors: ["Sokoto border posts", "Maiduguri airport", "Yenagoa jetties"], explanation: "Apapa and Tin Can in Lagos handle most of Nigeria's import and export tonnage.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 16. Tourism in Nigeria
// ═══════════════════════════════════════════════════════════════════════
const P_TOUR = [
  ["Tourism", "travel for leisure, culture or business away from one's usual home for a short stay"],
  ["A tourist", "a person who travels away from home for leisure, sightseeing or business for a short period"],
  ["A tourist attraction", "a natural or cultural feature that draws visitors to a place"],
  ["Domestic tourism", "tourism by citizens within their own country"],
  ["International tourism", "tourism that involves crossing national borders"],
  ["Eco-tourism", "tourism centred on enjoying and conserving nature with minimal damage"],
  ["Cultural tourism", "tourism built around festivals, history, art and ways of life"],
  ["A national park", "a large protected area of wildlife and scenery that is open to visitors"],
  ["A game reserve", "an area set aside chiefly for the protection of wild animals"],
  ["A resort", "a place developed with hotels and facilities for holidaymakers"],
  ["A heritage site", "a place of outstanding cultural or natural value, such as on the UNESCO list"],
  ["Hospitality industry", "the business of hotels, restaurants and catering for travellers"],
  ["A travel agency", "a business that arranges travel bookings and tours for clients"],
  ["A museum", "a place where historical and cultural objects are kept and displayed"],
  ["A festival", "a periodic cultural celebration that attracts visitors, such as Argungu"],
  ["Recreation", "leisure activity done for refreshment and enjoyment"],
  ["A monolith", "a single great mass of rock standing alone, such as Zuma Rock"],
  ["Warm springs", "springs of naturally warm water developed for relaxation, such as Ikogosi"],
  ["A hill resort", "an elevated cool site with lodges for holidaymakers, such as Obudu"],
  ["A carnival", "a colourful street festival with music and costume, such as Calabar's"],
  ["A safari", "a guided tour to watch wild animals in their natural habitat"],
];
const HQ_TOUR = [
  { text: "Yankari Game Reserve is located in", correct: "Bauchi State", distractors: ["Oyo State", "Cross River State", "Niger State"], explanation: "Yankari, Nigeria's best-known game reserve with the Wikki Warm Springs, lies in Bauchi.", difficulty: "EASY" },
  { text: "The Wikki Warm Springs are found in", correct: "Yankari Game Reserve", distractors: ["Obudu Ranch", "Ikogosi", "Kainji Park"], explanation: "Wikki, the bathing spring of Yankari, draws visitors to Bauchi State.", difficulty: "MEDIUM" },
  { text: "Obudu Mountain Resort, with its famous cable car, lies in", correct: "Cross River State", distractors: ["Plateau State", "Taraba State", "Ekiti State"], explanation: "Obudu sits on the Obudu Plateau in Cross River State near the Cameroon border.", difficulty: "EASY" },
  { text: "Ikogosi, where warm and cold springs meet side by side, is in", correct: "Ekiti State", distractors: ["Kebbi State", "Borno State", "Delta State"], explanation: "Ikogosi Warm Springs in Ekiti State is a noted natural wonder.", difficulty: "MEDIUM" },
  { text: "Olumo Rock, a famous tourist rock, is at", correct: "Abeokuta", distractors: ["Ibadan", "Ilorin", "Benin City"], explanation: "Olumo Rock shelters the site of Abeokuta, meaning under the rock, in Ogun State.", difficulty: "EASY" },
  { text: "The great monolith on the Abuja road is", correct: "Zuma Rock", distractors: ["Olumo Rock", "Idanre Hills", "Kufena Hills"], explanation: "Zuma Rock in Niger State towers over the Abuja-Kaduna highway.", difficulty: "MEDIUM" },
  { text: "Idanre Hills are found in", correct: "Ondo State", distractors: ["Kwara State", "Gombe State", "Anambra State"], explanation: "The Idanre Hills with their old hill town lie near Akure in Ondo State.", difficulty: "MEDIUM" },
  { text: "The Erin-Ijesha (Olumirin) Waterfalls are in", correct: "Osun State", distractors: ["Rivers State", "Katsina State", "Adamawa State"], explanation: "The cascading falls of Erin-Ijesha attract visitors in Osun State.", difficulty: "MEDIUM" },
  { text: "The Argungu Fishing Festival is held in", correct: "Kebbi State", distractors: ["Taraba State", "Enugu State", "Ondo State"], explanation: "Argungu's river festival in Kebbi features mass net fishing and canoe races.", difficulty: "EASY" },
  { text: "Nigeria's UNESCO-listed sacred forest is the", correct: "Osun-Osogbo Grove", distractors: ["Yankari Reserve", "Zuma Rock", "Lekki Conservation Centre"], explanation: "The Osun-Osogbo Sacred Grove in Osogbo is a UNESCO World Heritage Site.", difficulty: "MEDIUM" },
  { text: "Kainji Lake National Park is associated with", correct: "Kainji Dam on the Niger", distractors: ["Obudu cable car", "Ikogosi springs", "Nike Lake"], explanation: "The park surrounds the lake created behind Kainji Dam, Nigeria's first major dam.", difficulty: "MEDIUM" },
  { text: "Old Oyo National Park lies in", correct: "Oyo State", distractors: ["Bauchi State", "Kogi State", "Akwa Ibom State"], explanation: "Old Oyo National Park, near the old Oyo Empire heartland, is in Oyo State.", difficulty: "MEDIUM" },
  { text: "The Calabar Carnival is held yearly in", correct: "December in Cross River State", distractors: ["June in Lagos State", "March in Kano State", "October in Rivers State"], explanation: "Calabar's December carnival is billed as Africa's biggest street party.", difficulty: "MEDIUM" },
  { text: "A major benefit of tourism to Nigeria is", correct: "Foreign exchange earnings and jobs", distractors: ["Increased oil spills", "Higher import bills", "Faster deforestation"], explanation: "Tourism brings income, employment and infrastructure while showcasing culture.", difficulty: "EASY" },
];

// ═══════════════════════════════════════════════════════════════════════
// 17. Regional Geography of Nigeria
// ═══════════════════════════════════════════════════════════════════════
const P_REGION = [
  ["Nigeria's location", "West Africa between latitudes 4°N and 14°N and longitudes 3°E and 15°E"],
  ["Nigeria's area", "about 923,768 square kilometres of land and water"],
  ["The western boundary", "the border Nigeria shares with Benin Republic"],
  ["The northern boundary", "the border Nigeria shares with the Niger Republic"],
  ["The north-eastern boundary", "the border Nigeria shares with Chad across Lake Chad"],
  ["The eastern boundary", "the border Nigeria shares with Cameroon"],
  ["The southern boundary", "the Gulf of Guinea coast of the Atlantic Ocean"],
  ["The Gulf of Guinea", "the Atlantic bay that washes Nigeria's southern coast"],
  ["A physical region", "a division of the country by natural features such as relief and drainage"],
  ["The Niger-Benue trough", "the great river valley that divides Nigeria into northern and southern halves"],
  ["The Jos Plateau", "a high relief region of about 1,200 m known for tin mining and a cool climate"],
  ["Lake Chad", "the shrinking lake in the north-eastern corner shared by four countries"],
  ["Chappal Waddi", "Nigeria's highest point, about 2,419 m, in Taraba State"],
  ["The Mandara Mountains", "the volcanic highlands on the north-east border with Cameroon"],
  ["The Adamawa Highlands", "the highland block in the east along the Cameroon border"],
  ["The Niger Delta", "the oil-producing arc of wetlands where the Niger meets the sea"],
  ["A state of Nigeria", "one of the 36 first-order divisions of the federation"],
  ["Abuja", "Nigeria's purpose-built federal capital since 1991"],
  ["Lagos", "Nigeria's largest city, chief port and former capital"],
  ["Kano", "the historic commercial city and emirate of the northern savanna"],
  ["Port Harcourt", "the oil hub and seaport called the Garden City of Nigeria"],
  ["The Hausa-Fulani", "the dominant people of the far north"],
  ["The Yoruba", "the dominant people of the south-west"],
  ["The Igbo", "the dominant people of the south-east"],
  ["The Ijaw", "the largest group of the Delta creeks in the south-south"],
  ["The cocoa belt", "the south-west zone where cocoa is the leading cash crop"],
  ["The oil-producing states", "the Delta states of the south-south where crude oil is tapped"],
];
const HQ_REGION = [
  { text: "Nigeria is divided into", correct: "36 states and a Federal Capital Territory", distractors: ["30 states and 6 regions", "24 states and 12 zones", "40 states and 2 capitals"], explanation: "The federation has 36 states plus Abuja as the Federal Capital Territory.", difficulty: "EASY" },
  { text: "Nigeria's federal capital moved from Lagos to Abuja in", correct: 1991, wrongs: [1976, 1960, 1999], explanation: "Government shifted to Abuja on 12 December 1991.", difficulty: "MEDIUM" },
  { text: "Abuja was chosen as capital chiefly for its", correct: "Central location and planned layout", distractors: ["Coastal harbours", "Oil fields", "Larger population than Lagos"], explanation: "Abuja lies near the geographic centre in a neutral, ethnically mixed zone.", difficulty: "EASY" },
  { text: "Nigeria's north-eastern neighbour across Lake Chad is", correct: "The Chad Republic", distractors: ["Cameroon", "Benin", "Niger"], explanation: "Lake Chad touches Nigeria, Niger, Chad and Cameroon; the north-eastern border is with Chad.", difficulty: "EASY" },
  { text: "Nigeria extends roughly between latitudes", correct: "4°N and 14°N", distractors: ["0° and 10°N", "10°N and 20°N", "14°N and 24°N"], explanation: "Nigeria spans about 4°N at the coast to about 14°N near Lake Chad.", difficulty: "MEDIUM" },
  { text: "Nigeria spans roughly between longitudes", correct: "3°E and 15°E", distractors: ["0° and 10°E", "8°W and 8°E", "15°E and 30°E"], explanation: "From about 3°E near Badagry to about 15°E near Lake Chad.", difficulty: "MEDIUM" },
  { text: "Nigeria's highest mountain, Chappal Waddi, lies in", correct: "Taraba State", distractors: ["Ondo State", "Bauchi State", "Niger State"], explanation: "Chappal Waddi, about 2,419 m, rises in the Adamawa Highlands of Taraba.", difficulty: "HARD" },
  { text: "The Jos Plateau is noted for", correct: "Tin mining and a cool climate", distractors: ["Cocoa and rubber", "Deep-sea fishing", "Offshore oil"], explanation: "The plateau's height cools the air, and its granites carry cassiterite (tin).", difficulty: "EASY" },
  { text: "The confluence of Nigeria's two great rivers is at", correct: "Lokoja", distractors: ["Onitsha", "Makurdi", "Baro"], explanation: "The Benue joins the Niger at Lokoja, splitting Nigeria into north and south.", difficulty: "EASY" },
  { text: "Nigeria's former capital and busiest city is", correct: "Lagos", distractors: ["Kano", "Ibadan", "Abuja"], explanation: "Lagos was capital until 1991 and remains the largest city and chief port.", difficulty: "EASY" },
  { text: "Crude oil is produced mainly in the", correct: "Niger Delta states of the south-south", distractors: ["South-west cocoa belt", "North-west savanna", "Jos Plateau mines"], explanation: "Rivers, Bayelsa, Delta and Akwa Ibom host Nigeria's onshore oil fields.", difficulty: "EASY" },
  { text: "The Yoruba are the dominant people of the", correct: "South-west", distractors: ["South-east", "Far north", "Delta creeks"], explanation: "The Yoruba of Oyo, Lagos, Ogun and neighbours dominate the south-west.", difficulty: "EASY" },
  { text: "The Igbo are the dominant people of the", correct: "South-east", distractors: ["South-west", "Far north", "North-east"], explanation: "The Igbo dominate the five south-eastern states.", difficulty: "EASY" },
  { text: "The Hausa-Fulani are the dominant people of the", correct: "Far north", distractors: ["South-east", "South-south", "Middle Belt"], explanation: "Hausa-Fulani emirates, with Islam and farming-herding, mark the far north.", difficulty: "EASY" },
  { text: "Lake Chad is shared by", correct: "Nigeria, Niger, Chad and Cameroon", distractors: ["Nigeria, Ghana, Togo and Benin", "Nigeria, Mali, Egypt and Libya", "Nigeria, Senegal, Guinea and Niger"], explanation: "Four countries meet at Lake Chad; it has shrunk drastically since the 1960s.", difficulty: "MEDIUM" },
  { text: "Nigeria's total land area is about", correct: 923768, wrongs: [723768, 1120000, 823768], explanation: "Nigeria covers about 923,768 km², making it the 14th largest country in Africa.", difficulty: "EASY" },
];

// ═══════════════════════════════════════════════════════════════════════
// 18. Environmental Hazards
// ═══════════════════════════════════════════════════════════════════════
const P_ENV = [
  ["An environmental hazard", "any event or process that threatens people, property or the environment"],
  ["A natural hazard", "a hazard caused by natural processes such as earthquakes and floods"],
  ["Soil erosion", "the removal of topsoil by water, wind or human activity"],
  ["Splash erosion", "erosion in which raindrops break up and loosen soil particles on impact"],
  ["Sheet erosion", "the even removal of a thin film of topsoil by running water"],
  ["Rill erosion", "erosion that cuts many small channels down a slope"],
  ["Gully erosion", "erosion that cuts deep wide channels too large to plough across"],
  ["Flooding", "the covering of normally dry land by water"],
  ["Drought", "a long period of below-normal rainfall that dries land and wells"],
  ["Desertification", "the spread of desert conditions into once-productive land"],
  ["Deforestation", "the large-scale clearing of forest without replanting"],
  ["Bush burning", "the setting of fires to clear or renew vegetation, harming soil and air"],
  ["Overgrazing", "keeping too many animals on land until the vegetation cover is destroyed"],
  ["Overcultivation", "cropping land too continuously for its fertility to recover"],
  ["Air pollution", "the fouling of the atmosphere by smoke, dust and harmful gases"],
  ["Water pollution", "the contamination of rivers, lakes and seas by wastes"],
  ["Land pollution", "the dumping of refuse and toxic wastes that spoil the soil"],
  ["Noise pollution", "harmful excess of sound from traffic, generators and industry"],
  ["Oil spillage", "the escape of crude oil into the environment, as in the Delta creeks"],
  ["Gas flaring", "the burning off of natural gas at oil wells, fouling the air"],
  ["E-waste", "discarded electronic gadgets that leak toxic metals into the ground"],
  ["Conservation", "the wise use and protection of natural resources for the future"],
  ["Afforestation", "planting trees on land that previously lacked forest"],
  ["Recycling", "processing used materials into new products instead of discarding them"],
  ["Contour ploughing", "ploughing across a slope along contour lines to check erosion"],
  ["The Great Green Wall", "the African tree-planting programme against the spread of the Sahara"],
  ["Global warming", "the steady rise of the earth's temperature from greenhouse gas build-up"],
  ["A greenhouse gas", "a gas such as carbon dioxide that traps heat in the atmosphere"],
];
const HQ_ENV = [
  { text: "Gully erosion is most severe in Nigeria's", correct: "South-east, on loose lateritic soils", distractors: ["North-east sahel sands", "Niger Delta beaches", "Jos Plateau mines"], explanation: "Agulu-Nanka in Anambra and other south-east sites suffer deep gullies in soft laterite.", difficulty: "EASY" },
  { text: "Deep gullies develop fastest where", correct: "Heavy rain falls on cleared, loose soils", distractors: ["Vegetation is thick", "Rain is light and steady", "The land is flat and forested"], explanation: "Bared soil and torrential rain combine to cut deep, expanding gullies.", difficulty: "MEDIUM" },
  { text: "The type of soil erosion hardest to notice until yields fall is", correct: "Sheet erosion", distractors: ["Gully erosion", "Landslides", "River bank collapse"], explanation: "Sheet erosion peels off a thin, even layer of topsoil, leaving few visible marks.", difficulty: "MEDIUM" },
  { text: "Urban flooding in Lagos and Port Harcourt is made worse by", correct: "Blocked drains and building on floodplains", distractors: ["Cooling climate", "Falling groundwater", "Shrinking lagoons"], explanation: "Refuse-clogged drains and construction on wetlands stop water escaping.", difficulty: "MEDIUM" },
  { text: "The Nigerian zone most prone to drought is the", correct: "Sahel savanna", distractors: ["Mangrove swamp", "Lowland rainforest", "Freshwater swamp"], explanation: "The Sahel's uncertain rains bring frequent drought and crop failure.", difficulty: "EASY" },
  { text: "Desert encroachment threatens Nigeria's", correct: "Far northern states such as Sokoto, Yobe and Borno", distractors: ["Southern creeks", "Middle Belt hills", "South-east gullies"], explanation: "The eleven desertification front-line states lie against the Sahara in the far north.", difficulty: "EASY" },
  { text: "The Great Green Wall project aims to", correct: "Plant a belt of trees to check the Sahara", distractors: ["Dam the Niger", "Mine coal in Enugu", "Drain Lake Chad"], explanation: "The Great Green Wall plants a shelterbelt across the Sahel, including northern Nigeria.", difficulty: "EASY" },
  { text: "Overgrazing leads to desertification because it", correct: "Strips vegetation cover, exposing soil to erosion", distractors: ["Enriches the soil endlessly", "Attracts more rainfall", "Cools the land surface"], explanation: "Bare, trampled soil dries and blows away, spreading desert conditions.", difficulty: "MEDIUM" },
  { text: "Oil spillage in the Niger Delta chiefly harms", correct: "Fisheries and mangrove ecosystems", distractors: ["Tin mining on the plateau", "Cocoa drying in the west", "Kano textile mills"], explanation: "Spilled crude coats creeks, kills fish and destroys mangrove roots.", difficulty: "EASY" },
  { text: "Gas flaring contributes directly to", correct: "Air pollution and acid rain", distractors: ["Soil fertility", "Fish breeding", "Groundwater recharge"], explanation: "Flared gas releases soot and acidic oxides that pollute the air and rain.", difficulty: "MEDIUM" },
  { text: "A common source of noise pollution in Nigerian cities is", correct: "Electric generators and honking traffic", distractors: ["Forest birds", "Falling rain", "Ocean tides"], explanation: "Standby generators, horns and loudspeakers fill cities with harmful noise.", difficulty: "EASY" },
  { text: "Which practice conserves soil on steep farmland?", correct: "Terracing and contour ploughing", distractors: ["Clearing all vegetation", "Overgrazing cattle", "Burning crop residues"], explanation: "Steps and across-slope ploughing slow runoff and hold the topsoil.", difficulty: "EASY" },
  { text: "Recycling helps the environment mainly by", correct: "Reducing refuse and saving raw materials", distractors: ["Increasing dumping sites", "Raising oil spills", "Deepening gullies"], explanation: "Recycling turns waste into inputs, easing dumpsites and cutting extraction.", difficulty: "EASY" },
  { text: "Global warming is driven mainly by", correct: "Greenhouse gases from burning fuels", distractors: ["Ocean tides", "Nigerian volcanoes", "Earthquakes"], explanation: "Carbon dioxide and methane from fuels trap heat, warming the planet.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// Subject-wide pair pool (distractor source) and generator
// ═══════════════════════════════════════════════════════════════════════
const ALL_PAIRS = [
  ...P_EARTH, ...P_ROCKS, ...P_LAND, ...P_VOLCANO, ...P_RIVER, ...P_WINDICE,
  ...P_WEATHER, ...P_CLIMATE, ...P_MAP, ...P_POP, ...P_SETTLE, ...P_AGRI,
  ...P_IND, ...P_TRANS, ...P_TRADE, ...P_TOUR, ...P_REGION, ...P_ENV,
];

export function generate() {
  const rng = mulberry32(hashSeed("geography"));
  const pool = ALL_PAIRS;
  return [
    ...buildTopic(rng, "The Earth and the Solar System", P_EARTH, pool, HQ_EARTH),
    ...buildTopic(rng, "Rocks", P_ROCKS, pool, HQ_ROCKS),
    ...buildTopic(rng, "Landforms and Denudation", P_LAND, pool, HQ_LAND),
    ...buildTopic(rng, "Volcanicity and Earthquakes", P_VOLCANO, pool, HQ_VOLCANO),
    ...buildTopic(rng, "Action of Rivers", P_RIVER, pool, HQ_RIVER),
    ...buildTopic(rng, "Action of Wind and Ice in Deserts and Glaciated Regions", P_WINDICE, pool, HQ_WINDICE),
    ...buildTopic(rng, "Weather and Climate", P_WEATHER, pool, HQ_WEATHER),
    ...buildTopic(rng, "Climate Types and Vegetation Belts", P_CLIMATE, pool, HQ_CLIMATE),
    ...buildTopic(rng, "Map Reading and Interpretation", P_MAP, pool, []),
    ...mapCalcs(rng),
    ...buildTopic(rng, "Population of Nigeria and Africa", P_POP, pool, HQ_POP),
    ...popCalcs(rng),
    ...buildTopic(rng, "Settlement", P_SETTLE, pool, HQ_SETTLE),
    ...buildTopic(rng, "Agriculture in Nigeria", P_AGRI, pool, HQ_AGRI),
    ...buildTopic(rng, "Industry in Nigeria", P_IND, pool, HQ_IND),
    ...buildTopic(rng, "Transport and Communication", P_TRANS, pool, HQ_TRANS),
    ...buildTopic(rng, "Trade and Commerce", P_TRADE, pool, HQ_TRADE),
    ...buildTopic(rng, "Tourism in Nigeria", P_TOUR, pool, HQ_TOUR),
    ...buildTopic(rng, "Regional Geography of Nigeria", P_REGION, pool, HQ_REGION),
    ...buildTopic(rng, "Environmental Hazards", P_ENV, pool, HQ_ENV),
  ];
}
