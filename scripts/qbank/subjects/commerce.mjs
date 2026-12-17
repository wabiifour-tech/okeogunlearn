// Commerce — WAEC/NECO-standard question bank (Oke Ogun Practice)
// Deterministic: every question is generated from mulberry32(hashSeed("commerce")).
// No Math.random anywhere: all sampling flows through the seeded rng.
// Topic titles are the canonical strings from curriculum.mjs (commerce entry).
import { mulberry32, hashSeed, pick, sampleN, mkQ, numQ, pairQuestions } from "../engine.mjs";

export const slug = "commerce";

const rng = mulberry32(hashSeed("commerce"));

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

// Canonical topic titles (curriculum.mjs → commerce)
const T_INTRO = "Introduction to Commerce";
const T_HOME = "Home Trade";
const T_MID = "Middlemen in Trade";
const T_FOREIGN = "Foreign Trade";
const T_DOC = "Trade Documents";
const T_BU = "Business Units";
const T_BANK = "Banking";
const T_INS = "Insurance";
const T_TRANS = "Transportation";
const T_WARE = "Warehousing";
const T_ADV = "Advertising";
const T_COMM = "Communication";
const T_CP = "Consumer Protection";
const T_CRED = "Credit and Hire Purchase";
const T_SE = "Stock Exchange";

// ═══════════════════════════════════════════════════════════════════════
// 1. Introduction to Commerce
// ═══════════════════════════════════════════════════════════════════════
const P_INTRO = [
  ["Commerce", "the study of trade and the aids to trade that move goods and services from producers to consumers"],
  ["Trade", "the buying and selling of goods and services"],
  ["Home trade", "buying and selling of goods within the borders of a country"],
  ["Foreign trade", "the exchange of goods between one country and other countries"],
  ["Aids to trade", "the supporting services of banking, insurance, transport, warehousing, advertising and communication"],
  ["Aid to trade", "a single service such as banking or transport that removes one hindrance to trade"],
  ["Production", "the creation of goods and services to satisfy human wants"],
  ["Primary production", "production that involves extracting raw materials from nature"],
  ["Secondary production", "production that turns raw materials into finished or semi-finished goods"],
  ["Tertiary production", "production that involves providing commercial and direct services"],
  ["Extractive industry", "the industry engaged in farming, fishing, mining and lumbering"],
  ["Manufacturing industry", "the industry that processes raw materials into finished goods"],
  ["Construction industry", "the industry that builds roads, bridges, dams and houses"],
  ["Direct production", "the production of goods by a person for his own use"],
  ["Indirect production", "the production of goods for sale to others with the aid of specialization"],
  ["Division of labour", "the breaking down of a production process into separate tasks done by different workers"],
  ["Specialization", "the concentration of a worker or firm on one particular task or product"],
  ["Barter", "the exchange of goods for goods without the use of money"],
  ["Money", "anything generally accepted as a medium of exchange and a measure of value"],
  ["Exchange", "the giving of one thing in return for another in trade"],
  ["Distribution", "the process of moving goods from producers to final consumers"],
  ["Producer", "a person or firm that makes goods or provides services for sale"],
  ["Consumer", "a person or household that uses goods and services to satisfy wants"],
  ["Commercial occupation", "an occupation concerned with the distribution and exchange of goods and services"],
  ["Industrial occupation", "an occupation concerned with the production of raw materials and finished goods"],
  ["Occupational mobility", "the movement of workers from one occupation to another"],
];
const HQ_INTRO = [
  { text: "In a barter economy, a farmer who wants shoes must find a shoemaker who wants yams. Which problem of barter does this illustrate?", correct: "Double coincidence of wants", distractors: ["Lack of a standard of deferred payment", "Difficulty of dividing goods", "Difficulty of storing wealth"], explanation: "Barter requires each trader to want exactly what the other offers, the problem of double coincidence of wants.", difficulty: "EASY" },
  { text: "Which aid to trade removes the hindrance of distance between producers and consumers?", correct: "Transportation", distractors: ["Warehousing", "Banking", "Insurance"], explanation: "Transportation moves goods to where they are needed, overcoming the hindrance of place.", difficulty: "EASY" },
  { text: "Which aid to trade protects businessmen against the risks of fire, theft and accident?", correct: "Insurance", distractors: ["Banking", "Advertising", "Communication"], explanation: "Insurance pools premiums so that the few who suffer losses are compensated.", difficulty: "EASY" },
  { text: "Which aid to trade stores goods until they are needed, removing the hindrance of time?", correct: "Warehousing", distractors: ["Transportation", "Insurance", "Advertising"], explanation: "Warehousing holds goods until demanded, adding time utility to them.", difficulty: "EASY" },
  { text: "A manufacturer needs N5 million to buy raw materials before he can trade. Which aid to trade solves this problem?", correct: "Banking", distractors: ["Warehousing", "Transportation", "Advertising"], explanation: "Banks provide the finance that removes the hindrance of capital.", difficulty: "MEDIUM" },
  { text: "A new soft drink is unknown to buyers. Which aid to trade best removes the hindrance of lack of information?", correct: "Advertising", distractors: ["Insurance", "Warehousing", "Banking"], explanation: "Advertising creates awareness and gives consumers information about goods.", difficulty: "MEDIUM" },
  { text: "A worker blasting rocks at a quarry is engaged in", correct: "Primary production", distractors: ["Secondary production", "Tertiary production", "Direct service"], explanation: "Quarrying extracts raw materials from nature, which is primary production.", difficulty: "EASY" },
  { text: "A worker who assembles vehicles in an automobile plant is engaged in", correct: "Secondary production", distractors: ["Primary production", "Extractive industry", "Tertiary production"], explanation: "Assembling finished goods from materials is secondary production.", difficulty: "EASY" },
  { text: "A bank cashier, a teacher and a lawyer are all engaged in", correct: "Tertiary production", distractors: ["Primary production", "Secondary production", "Industrial production"], explanation: "They render services, which belong to the tertiary stage of production.", difficulty: "MEDIUM" },
  { text: "Which of the following is NOT a commercial occupation?", correct: "Nursing", distractors: ["Banking", "Insurance", "Haulage"], explanation: "Nursing is a direct professional service, not a commercial occupation concerned with trade and its aids.", difficulty: "MEDIUM" },
  { text: "The main difference between commerce and trade is that commerce", correct: "Includes trade and the aids to trade", distractors: ["Excludes all services", "Is narrower than trade", "Deals only with buying and selling"], explanation: "Commerce is wider: it embraces trade plus banking, insurance, transport, warehousing, advertising and communication.", difficulty: "MEDIUM" },
  { text: "In a garment factory, cutting, sewing and finishing are handled by different groups of workers. This practice is", correct: "Division of labour", distractors: ["Barter", "Indirect production", "Occupational mobility"], explanation: "Division of labour splits production into separate tasks performed by different workers.", difficulty: "MEDIUM" },
  { text: "Division of labour is worthwhile only because producers can dispose of their surplus output through", correct: "Exchange of goods and services", distractors: ["Self-sufficiency", "Subsistence farming", "Direct production"], explanation: "Specialized workers depend on exchange to obtain the goods they no longer produce themselves.", difficulty: "HARD" },
  { text: "A trader who sells beans to consumers at a neighbourhood market is carrying on", correct: "Home trade", distractors: ["Foreign trade", "Entrepôt trade", "Visible trade"], explanation: "Buying and selling within the borders of a country is home trade.", difficulty: "EASY" },
  { text: "Nigeria sells crude oil to Spain and buys machinery from Germany. The two transactions together illustrate", correct: "Foreign trade", distractors: ["Home trade", "Internal trade", "Retail trade"], explanation: "Trade between Nigeria and other countries is foreign trade.", difficulty: "EASY" },
  { text: "A commission agent sells goods worth N250,000 for a principal at 4% commission. How much commission does he earn?", correct: 10000, wrongs: [2500, 12500, 25000], explanation: "Commission = 4% of N250,000 = 0.04 × 250,000 = N10,000.", difficulty: "MEDIUM" },
  { text: "A salesman earns 3% commission on all sales. If he sold goods worth N600,000 in a month, his commission is", correct: 18000, wrongs: [6000, 1800, 30000], explanation: "Commission = 3% of N600,000 = 0.03 × 600,000 = N18,000.", difficulty: "MEDIUM" },
  { text: "Commerce is said to create place utility because it", correct: "Moves goods to where they are needed", distractors: ["Changes raw materials into finished goods", "Stores goods until they are demanded", "Fixes the prices of goods"], explanation: "By transporting goods from areas of surplus to areas of scarcity, commerce adds place utility.", difficulty: "MEDIUM" },
  { text: "Which occupational group is correctly matched with its industry?", correct: "Mining — extractive industry", distractors: ["Baking — extractive industry", "Road building — manufacturing industry", "Fishing — construction industry"], explanation: "Mining extracts materials from nature and belongs to the extractive industry.", difficulty: "MEDIUM" },
  { text: "A farmer who grows maize for sale to a flour mill rather than for his family's food is practising", correct: "Indirect production", distractors: ["Direct production", "Subsistence production", "Tertiary production"], explanation: "Producing for sale to others, with the aid of specialization, is indirect production.", difficulty: "HARD" },
];

// ═══════════════════════════════════════════════════════════════════════
// 2. Home Trade
// ═══════════════════════════════════════════════════════════════════════
const P_HOME = [
  ["Retail trade", "the sale of goods in small quantities to final consumers"],
  ["Wholesale trade", "the buying of goods in large quantities from producers and selling in smaller lots to retailers"],
  ["Retailer", "the trader who sells goods in small quantities to the final consumer"],
  ["Wholesaler", "the trader who buys in bulk from producers and sells to retailers"],
  ["Hawking", "the carrying of goods about from place to place for sale"],
  ["Itinerant trader", "a trader who moves from one market or town to another with his goods"],
  ["Kiosk", "a very small retail outlet offering a limited range of goods at a convenient spot"],
  ["Second-hand goods dealer", "a retailer who sells used goods such as clothing and electronics"],
  ["Mail order business", "retailing in which customers order goods from a catalogue and receive them by post"],
  ["Supermarket", "a large self-service shop selling a wide range of household goods"],
  ["Departmental store", "a large store divided into sections, each section selling a different line of goods"],
  ["Chain store", "a group of similar shops owned by one organisation and selling the same range of goods"],
  ["Auction sale", "a public sale in which goods are knocked down to the highest bidder"],
  ["E-commerce", "the buying and selling of goods and services over the internet"],
  ["Channel of distribution", "the route through which goods pass from the producer to the final consumer"],
  ["Direct channel", "distribution in which the producer sells straight to the consumer without middlemen"],
  ["Breaking bulk", "dividing large quantities of goods into smaller units suitable for sale"],
  ["Risk bearing", "carrying the risks of damage, theft and price fall while goods are held in stock"],
  ["Financing retailers", "the wholesaler function of granting credit to retailers"],
  ["After-sales service", "repair and maintenance support given to buyers after a purchase"],
  ["Mobile shop", "a vehicle fitted out as a shop that moves from place to place"],
  ["Street trading", "the selling of goods along roads, pavements and street corners in towns"],
  ["Open market", "a public market where buyers and sellers meet on fixed days to trade"],
  ["Door-to-door selling", "retailing in which salespeople visit homes to demonstrate and sell goods"],
  ["Vending machine", "a machine that dispenses goods automatically when money is inserted"],
  ["Unit shop", "a single independent retail shop owned and managed by one person"],
  ["Speciality shop", "a shop that deals in one particular line of goods"],
  ["Discount store", "a retail outlet that sells branded goods at reduced prices"],
];
const HQ_HOME = [
  { text: "Mr. Ade, a yam farmer, sells his yams directly to consumers at the market. The channel of distribution he uses is", correct: "Producer to consumer (direct channel)", distractors: ["Producer to wholesaler to consumer", "Producer to retailer to consumer", "Producer to agent to retailer to consumer"], explanation: "Selling straight to consumers uses the shortest channel, with no middlemen.", difficulty: "EASY" },
  { text: "The longest channel of distribution for consumer goods is", correct: "Producer → wholesaler → retailer → consumer", distractors: ["Producer → consumer", "Producer → retailer → consumer", "Producer → agent → consumer"], explanation: "The channel with both wholesaler and retailer is the longest for consumer goods.", difficulty: "MEDIUM" },
  { text: "An aircraft manufacturer sells aeroplanes directly to an airline. The best channel here is short mainly because the goods are", correct: "Highly technical and have few buyers", distractors: ["Perishable", "Cheap and bulky", "Sold in small lots to many buyers"], explanation: "Technical goods with few large buyers are best sold direct by the producer.", difficulty: "MEDIUM" },
  { text: "Fresh tomatoes are best distributed through a short channel mainly because they are", correct: "Perishable", distractors: ["Durable", "Highly technical", "Exported only"], explanation: "Perishable goods spoil quickly, so they must reach consumers through few hands.", difficulty: "MEDIUM" },
  { text: "A trader displays second-hand clothes for sale at a roadside spot in town. He is practising", correct: "Street trading", distractors: ["Mail order business", "Vending machine selling", "Chain store retailing"], explanation: "Selling along roads and pavements is street trading.", difficulty: "EASY" },
  { text: "Unclaimed and seized goods at a customs warehouse are often sold to the highest bidder through", correct: "Auction sale", distractors: ["Barter", "Tender", "Mail order"], explanation: "A public sale to the highest bidder is an auction sale.", difficulty: "MEDIUM" },
  { text: "A firm sends catalogues to customers who order goods that are delivered by post. This is", correct: "Mail order business", distractors: ["Door-to-door selling", "Auction sale", "E-commerce"], explanation: "Ordering from a catalogue with delivery by post is the mail order business.", difficulty: "MEDIUM" },
  { text: "Which factor would LEAST affect a manufacturer's choice of distribution channel?", correct: "The colour of the packaging", distractors: ["Perishability of the goods", "Bulk and technical nature of the goods", "Size and location of the market"], explanation: "Channel choice turns on the goods' nature, market size and cost — not on packaging colour.", difficulty: "HARD" },
  { text: "Which of the following is a function of the retailer?", correct: "Selling in small quantities to consumers", distractors: ["Breaking bulk for other retailers", "Granting bulk credit to wholesalers", "Importing goods on behalf of the government"], explanation: "The retailer's core function is selling small quantities to final consumers.", difficulty: "EASY" },
  { text: "A wholesaler who stores cartons of soap until retailers need them is performing the function of", correct: "Warehousing", distractors: ["Branding", "Blending", "Transporting"], explanation: "Storing goods until they are needed is the warehousing function of the wholesaler.", difficulty: "MEDIUM" },
  { text: "The wholesaler helps the retailer mainly by", correct: "Breaking bulk and granting credit", distractors: ["Selling directly to consumers", "Manufacturing the goods", "Advertising only to final consumers"], explanation: "Wholesalers serve retailers by dividing bulk lots and financing them with credit.", difficulty: "MEDIUM" },
  { text: "A trader bought goods for N12,000 and sold them for N15,000. What is the mark-up on cost (as a percentage)?", correct: "25%", wrongs: ["20%", "30%", "33%"], explanation: "Profit = N3,000; mark-up = 3,000 ÷ 12,000 × 100 = 25% of cost.", difficulty: "MEDIUM" },
  { text: "A shopkeeper sold goods for N50,000 and made a margin of 20% of the selling price. Her profit was", correct: 10000, wrongs: [12500, 8000, 20000], explanation: "Margin is on sales: 20% × 50,000 = N10,000.", difficulty: "MEDIUM" },
  { text: "Goods listed at N25,000 are sold less a trade discount of 12%. The net price is", correct: 22000, wrongs: [3000, 13000, 22500], explanation: "Discount = 12% × 25,000 = N3,000; net price = 25,000 − 3,000 = N22,000.", difficulty: "MEDIUM" },
  { text: "A trader's cost of goods sold for the year was N480,000 and his average stock was N120,000. His rate of stock turnover is", correct: "4 times", wrongs: ["3 times", "5 times", "40 times"], explanation: "Turnover = cost of goods sold ÷ average stock = 480,000 ÷ 120,000 = 4 times.", difficulty: "HARD" },
  { text: "Which retail outlet is owned by one organisation with many branches selling identical goods?", correct: "Chain store", distractors: ["Unit shop", "Kiosk", "Speciality shop"], explanation: "Chain (multiple) stores are many similar shops under single ownership.", difficulty: "MEDIUM" },
  { text: "In a supermarket, customers pick goods themselves and pay at the exit counters. This arrangement is called", correct: "Self-service", distractors: ["Mail order", "Vending", "Hawking"], explanation: "Supermarkets operate on the self-service system of retailing.", difficulty: "EASY" },
  { text: "Which retailer needs the least capital to start?", correct: "Hawker", distractors: ["Departmental store owner", "Supermarket owner", "Chain store owner"], explanation: "A hawker needs only a small stock of goods, so capital required is minimal.", difficulty: "EASY" },
  { text: "Bulky and cheap building blocks are best distributed through", correct: "Short, direct channels to keep transport cost low", distractors: ["Long channels with many middlemen", "Mail order catalogues", "Specialised air freight agents"], explanation: "Bulky cheap goods bear high transport costs per value, so channels are kept short.", difficulty: "HARD" },
  { text: "A book publisher gives a bookshop 30% off the list price so that the shop can resell at the list price. The 30% is a", correct: "Trade discount", distractors: ["Cash discount", "Bad debt", "Commission"], explanation: "A discount off list price to the trade for resale purposes is a trade discount.", difficulty: "MEDIUM" },
  { text: "One reason middlemen are used in the distribution of consumer goods is that they", correct: "Provide finance and storage between producer and consumer", distractors: ["Increase prices deliberately for fun", "Make goods more scarce", "Replace the transport system"], explanation: "Middlemen finance, store and move goods, smoothing the flow from producer to consumer.", difficulty: "MEDIUM" },
  { text: "Buying and selling of goods through websites and social media is known as", correct: "E-commerce", distractors: ["Barter", "Hawking", "Auction sale"], explanation: "Trade conducted over the internet is e-commerce.", difficulty: "EASY" },
];

// ═══════════════════════════════════════════════════════════════════════
// 3. Middlemen in Trade
// ═══════════════════════════════════════════════════════════════════════
const P_MID = [
  ["Middleman", "a person who stands between the producer and the consumer in the distribution of goods"],
  ["Agent", "a middleman who buys or sells goods on behalf of a principal for a commission"],
  ["Principal", "the person on whose behalf an agent transacts business"],
  ["Agency", "the relationship in which one person is authorized to act on behalf of another"],
  ["Broker", "an agent who brings buyers and sellers together but does not take possession of the goods"],
  ["Factor", "an agent who takes possession of goods and sells them in his own name for his principal"],
  ["Del credere agent", "an agent who, for an extra commission, guarantees his principal against loss from credit sales"],
  ["Commission agent", "an agent who buys or sells goods for a principal in return for a commission"],
  ["Auctioneer", "an agent licensed to sell goods by public auction to the highest bidder"],
  ["Travelling agent", "an agent who moves from place to place taking orders for his principal"],
  ["Exclusive distributor", "a middleman given the sole right to sell a manufacturer's goods in a given area"],
  ["Clearing and forwarding agent", "an agent who arranges the clearing and shipment of goods at ports for importers and exporters"],
  ["Buying agent", "an agent who purchases goods for his principal at the best obtainable terms"],
  ["Selling agent", "an agent who markets his principal's goods within a territory"],
  ["Estate agent", "an agent who arranges the sale or letting of property for a commission"],
  ["Insurance broker", "an agent who places insurance business with insurers on behalf of clients"],
  ["Mercantile agent", "an agent with authority in the ordinary course of trade to sell, buy or consign goods"],
  ["Elimination of middlemen", "the shortening of a distribution channel by removing intermediaries"],
  ["Commission", "the reward paid to an agent for services rendered"],
  ["Hoarder", "a middleman who withholds goods to create artificial scarcity and push prices up"],
  ["Sub-agent", "an agent appointed by another agent to perform part of the agency work"],
  ["Lien", "the right of an agent to retain goods in his possession until his charges are paid"],
];
const HQ_MID = [
  { text: "Mr. Bala sells cocoa on behalf of a farmer, and because he charges an extra commission he personally compensates the farmer if buyers fail to pay. He is", correct: "A del credere agent", distractors: ["An ordinary broker", "An auctioneer", "A factor"], explanation: "Guaranteeing the principal against bad debts for extra commission is the del credere agency.", difficulty: "MEDIUM" },
  { text: "The main difference between a factor and a broker is that the factor", correct: "Takes possession of goods and sells in his own name", distractors: ["Never handles goods at all", "Works only for buyers", "Receives no commission"], explanation: "A broker does not possess goods; a factor holds them and sells in his own name.", difficulty: "HARD" },
  { text: "Which of the following is an argument FOR the elimination of middlemen?", correct: "They add to the cost of distribution", distractors: ["They finance producers and retailers", "They store goods until needed", "They break bulk for retailers"], explanation: "Critics argue middlemen raise prices by adding their margins to distribution cost.", difficulty: "MEDIUM" },
  { text: "Which of the following is an argument AGAINST the elimination of middlemen?", correct: "They perform services that producers cannot easily perform", distractors: ["They always raise prices for fun", "They create scarcity only", "They add no value to goods"], explanation: "Middlemen finance, store, break bulk and bear risks — services producers cannot easily combine with production.", difficulty: "HARD" },
  { text: "A baker who sells bread directly to consumers from his bakery is", correct: "Eliminating the middlemen", distractors: ["Using a long channel", "Employing an agent", "Hoarding goods"], explanation: "Direct selling by the producer removes intermediaries from the channel.", difficulty: "MEDIUM" },
  { text: "The reward of an auctioneer for selling goods is called", correct: "Commission", distractors: ["Rent", "Wages", "Dividend"], explanation: "Agents, including auctioneers, are paid commission for their services.", difficulty: "EASY" },
  { text: "At Apapa Port, Alhaji Musa engages an expert to clear his imported goods and forward them to Kano. The expert is", correct: "A clearing and forwarding agent", distractors: ["A del credere agent", "An estate agent", "An auctioneer"], explanation: "Clearing and forwarding agents handle port clearance and onward shipment of cargo.", difficulty: "MEDIUM" },
  { text: "An agent who guarantees payment for goods he sells on credit charges", correct: "An extra commission", distractors: ["No commission at all", "A fixed salary from the government", "A share of the buyer's profit"], explanation: "The del credere agent earns an additional commission for his guarantee.", difficulty: "MEDIUM" },
  { text: "An agent sells goods worth N400,000 for his principal at 5% commission. His commission is", correct: 20000, wrongs: [4000, 25000, 80000], explanation: "Commission = 5% of N400,000 = 0.05 × 400,000 = N20,000.", difficulty: "MEDIUM" },
  { text: "An agent who moves from office to office taking orders for textbooks is a", correct: "Travelling agent", distractors: ["Estate agent", "Auctioneer", "Factor"], explanation: "A travelling agent canvasses orders from place to place for his principal.", difficulty: "EASY" },
  { text: "The middleman found between the wholesaler and the final consumer is the", correct: "Retailer", distractors: ["Broker", "Factor", "Auctioneer"], explanation: "Retailers stand between wholesalers (or producers) and the final consumer.", difficulty: "EASY" },
  { text: "Zebulon Foods Ltd. grants Chief Obi the sole right to sell its products in the whole of the South-East. Chief Obi is an", correct: "Exclusive distributor", distractors: ["Auctioneer", "Insurance broker", "Itinerant trader"], explanation: "Sole selling rights in a territory make Chief Obi an exclusive distributor.", difficulty: "MEDIUM" },
  { text: "In an agency, the manufacturer who authorizes the agent to sell is called the", correct: "Principal", distractors: ["Sub-agent", "Broker", "Guarantor"], explanation: "The principal is the person on whose behalf the agent acts.", difficulty: "MEDIUM" },
  { text: "Middlemen cannot be completely eliminated from distribution mainly because", correct: "They perform specialised services that producers cannot easily combine with production", distractors: ["Government law forces every firm to use them", "Consumers refuse to ever buy directly", "They own all the factories"], explanation: "Their financing, storage, risk-bearing and bulk-breaking services are indispensable.", difficulty: "HARD" },
  { text: "A hoarding middleman harms trade mainly by", correct: "Creating artificial scarcity and raising prices", distractors: ["Storing goods for future sale", "Breaking bulk for retailers", "Paying customs duties"], explanation: "Hoarding withholds goods from the market to force prices up.", difficulty: "MEDIUM" },
  { text: "A produce broker who links a cocoa farmer with a foreign buyer earns his income as", correct: "Brokerage", distractors: ["Rent", "Premium", "Dividend"], explanation: "The broker's commission for bringing parties together is called brokerage.", difficulty: "MEDIUM" },
  { text: "Because a factor sells goods in his own name, the buyer", correct: "Does not know the identity of the principal", distractors: ["Deals directly with the principal", "Must pay the principal personally", "Cannot obtain a receipt"], explanation: "The factor contracts as if the goods were his own, so the principal stays undisclosed.", difficulty: "HARD" },
  { text: "Which agent is most useful to a client who wants to compare policies from many insurance companies?", correct: "Insurance broker", distractors: ["Del credere agent", "Auctioneer", "Estate agent"], explanation: "Insurance brokers survey the whole market and place cover for their clients.", difficulty: "MEDIUM" },
  { text: "An agent's authority to sell, buy or consign goods in the ordinary course of trade makes him a", correct: "Mercantile agent", distractors: ["Hawker", "Sub-agent", "Principal"], explanation: "A mercantile agent has trade authority to sell, buy or consign goods in the ordinary course of business.", difficulty: "MEDIUM" },
  { text: "An agent appointed by another agent to carry out part of the agency work is a", correct: "Sub-agent", distractors: ["Principal", "Del credere agent", "Auctioneer"], explanation: "A sub-agent is appointed by the agent, not by the principal.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 4. Foreign Trade
// ═══════════════════════════════════════════════════════════════════════
const P_FOREIGN = [
  ["Import trade", "the buying of goods from other countries"],
  ["Export trade", "the selling of goods to other countries"],
  ["Visible trade", "trade in goods that can be seen and touched"],
  ["Invisible trade", "trade in services such as banking, insurance, shipping and tourism"],
  ["Balance of trade", "the difference between the value of a country's visible exports and its visible imports"],
  ["Balance of payments", "a record of all economic transactions between a country and the rest of the world in a year"],
  ["Favourable balance of trade", "a situation in which visible exports exceed visible imports"],
  ["Unfavourable balance of trade", "a situation in which visible imports exceed visible exports"],
  ["Tariff", "a tax imposed on imported goods to protect local industries or raise revenue"],
  ["Import quota", "a physical limit on the quantity of a good that may be imported"],
  ["Embargo", "a complete ban on trade in a particular good or with a particular country"],
  ["Exchange control", "government regulation of the buying and selling of foreign currencies"],
  ["Export promotion", "government measures designed to encourage the sale of goods to other countries"],
  ["Import substitution", "the local production of goods that were previously imported"],
  ["Bilateral trade", "trade between two countries in which each agrees to buy from the other"],
  ["Multilateral trade", "trade among many countries without restriction to particular partners"],
  ["Entrepôt trade", "the importation of goods for the purpose of re-exporting them to other countries"],
  ["Retaliatory tariff", "a tariff imposed in response to a tariff charged by another country"],
  ["Trade bloc", "a group of countries that trade freely among themselves under an agreement"],
  ["Devaluation", "an official reduction in the value of a country's currency in terms of other currencies"],
  ["Consignor", "the sender of goods to a buyer in another place"],
  ["Consignee", "the person to whom goods are sent"],
  ["Export licence", "a government permit authorizing the export of specified goods"],
  ["Import licence", "a government permit authorizing the importation of specified goods"],
  ["Free port", "a port area where goods may be landed and stored without payment of customs duties"],
  ["Trade restrictions", "measures such as tariffs, quotas and embargoes used to limit imports"],
  ["Exchange rate", "the price of one currency expressed in terms of another currency"],
];
const HQ_FOREIGN = [
  { text: "Nigeria's sale of crude oil to the United States is an example of", correct: "Visible export", distractors: ["Invisible export", "Visible import", "Entrepôt trade"], explanation: "Crude oil is a tangible good sold abroad, hence a visible export.", difficulty: "EASY" },
  { text: "Charges paid to a Nigerian shipping line for carrying Ghanaian cargo are for Nigeria an", correct: "Invisible export", distractors: ["Visible export", "Visible import", "Invisible import"], explanation: "Shipping services sold to foreigners are invisible exports.", difficulty: "MEDIUM" },
  { text: "Money spent by Nigerian tourists on holidays in Dubai is for Nigeria an", correct: "Invisible import", distractors: ["Invisible export", "Visible export", "Entrepôt export"], explanation: "Paying foreigners for services consumed abroad is an invisible import.", difficulty: "MEDIUM" },
  { text: "A country's visible exports were worth N120 million and visible imports N95 million. Its balance of trade shows a surplus of", correct: 25000000, wrongs: [215000000, 120000000, 95000000], explanation: "Balance of trade = 120,000,000 − 95,000,000 = N25 million surplus, a favourable balance.", difficulty: "MEDIUM" },
  { text: "A tariff on imported goods is levied mainly to", correct: "Protect local industries and raise revenue", distractors: ["Increase the flow of imports", "Reduce exports to zero", "Encourage smuggling"], explanation: "Tariffs make imports dearer, shielding local industry, and also yield revenue.", difficulty: "EASY" },
  { text: "Nigeria limits rice imports to 50,000 tonnes per year. This measure is an", correct: "Import quota", distractors: ["Embargo", "Tariff", "Export promotion"], explanation: "A quantitative limit on imports is a quota.", difficulty: "MEDIUM" },
  { text: "A complete ban on trade with another country is an", correct: "Embargo", distractors: ["Import quota", "Tariff", "Exchange control"], explanation: "An embargo is a total prohibition of trade.", difficulty: "EASY" },
  { text: "The Central Bank rations the foreign exchange available to importers. This measure is", correct: "Exchange control", distractors: ["Export promotion", "Devaluation", "Entrepôt trade"], explanation: "Regulating who may buy foreign currency is exchange control.", difficulty: "MEDIUM" },
  { text: "Devaluation of the naira is likely to", correct: "Make Nigeria's exports cheaper to foreign buyers", distractors: ["Make exports dearer abroad", "Reduce foreign demand for Nigerian goods", "Raise the naira's value abroad"], explanation: "Devaluation lowers the foreign-currency price of exports, stimulating demand for them.", difficulty: "HARD" },
  { text: "Ghana, Nigeria and other West African states trade freely among themselves under ECOWAS. ECOWAS is an example of a", correct: "Trade bloc", distractors: ["Trade embargo", "Tariff wall", "Monopoly"], explanation: "A group of countries trading freely among themselves is a trade bloc.", difficulty: "MEDIUM" },
  { text: "Goods imported into Cotonou and re-exported to Niger without processing illustrate", correct: "Entrepôt trade", distractors: ["Bilateral trade", "Import substitution", "Invisible trade"], explanation: "Importing goods solely to re-export them is entrepôt trade.", difficulty: "HARD" },
  { text: "A government encourages local firms to produce cement formerly imported. This policy is", correct: "Import substitution", distractors: ["Export promotion", "Entrepôt trade", "Devaluation"], explanation: "Replacing imports with local production is import substitution.", difficulty: "MEDIUM" },
  { text: "The Nigerian Export Promotion Council exists mainly to", correct: "Promote the sale of Nigerian goods abroad", distractors: ["Limit imports into Nigeria", "Fix exchange rates", "Insure bank deposits"], explanation: "NEPC is the agency charged with export promotion.", difficulty: "MEDIUM" },
  { text: "The document an importer usually sends first when he wants goods from abroad is the", correct: "Indent", distractors: ["Bill of lading", "Dock warrant", "Charter party"], explanation: "Foreign trade procedure starts with the importer sending an indent (order) to the exporter.", difficulty: "MEDIUM" },
  { text: "A country exports goods worth more than it imports. Its balance of trade is said to be", correct: "Favourable", distractors: ["Unfavourable", "Unbalanced", "Restricted"], explanation: "Exports exceeding imports give a favourable (positive) balance of trade.", difficulty: "MEDIUM" },
  { text: "Countries trade with one another mainly because", correct: "Resources and skills are unevenly distributed among nations", distractors: ["All countries produce identical goods", "Trade abolishes governments", "Only rich countries can produce anything"], explanation: "Uneven distribution of resources makes specialization and exchange between nations necessary.", difficulty: "EASY" },
  { text: "Which item belongs to invisible trade?", correct: "Insurance services sold to a foreign firm", distractors: ["Crude oil shipment", "Cocoa beans exported", "Cars imported from Japan"], explanation: "Services such as insurance are invisible trade items.", difficulty: "MEDIUM" },
  { text: "Country X raises a tariff on Y's goods and Y immediately raises a tariff on X's goods in reply. Y's action is a", correct: "Retaliatory tariff", distractors: ["Embargo", "Quota", "Subsidy"], explanation: "A tariff imposed in answer to another country's tariff is retaliatory.", difficulty: "HARD" },
  { text: "The balance of payments differs from the balance of trade because the balance of payments", correct: "Records both visible and invisible transactions and capital movements", distractors: ["Records only visible goods", "Records only government transactions", "Excludes services completely"], explanation: "Balance of payments is the comprehensive record; balance of trade covers visible goods only.", difficulty: "HARD" },
  { text: "An importer who cannot obtain foreign exchange to pay for goods may blame", correct: "Exchange control", distractors: ["Export promotion", "Free ports", "Entrepôt trade"], explanation: "Rationing of foreign currency through exchange control can leave importers without forex.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 5. Trade Documents
// ═══════════════════════════════════════════════════════════════════════
const P_DOC = [
  ["Invoice", "a document sent by the seller to the buyer showing the description, quantity and price of goods sold"],
  ["Pro-forma invoice", "a specimen invoice sent in advance showing the price a seller expects to charge"],
  ["Indent", "an order sent by an importer to an exporter requesting goods on stated terms"],
  ["Bill of lading", "a document signed by the shipping company as a receipt for goods shipped and a document of title"],
  ["Consular invoice", "an invoice certified by the consul of the importing country in the exporter's country"],
  ["Certificate of origin", "a document declaring the country in which goods were produced or manufactured"],
  ["Insurance certificate", "a document showing that goods in transit are covered by insurance"],
  ["Charter party", "a contract for the hire of a whole ship or aircraft"],
  ["Airway bill", "a document that evidences goods consigned by air"],
  ["Way bill", "a document giving details of goods sent by road or rail"],
  ["Dock warrant", "a document of title showing that goods are held in a dock warehouse"],
  ["Credit note", "a document sent to correct an overcharge on an invoice"],
  ["Debit note", "a document sent to correct an undercharge on an invoice"],
  ["Delivery note", "a document accompanying goods which the buyer signs as evidence of receipt"],
  ["Freight note", "a document showing the charges for carrying goods"],
  ["Bill of sight", "a customs document allowing an importer to clear goods whose full details he cannot declare"],
  ["Certificate of quality", "a document showing that goods meet the required standards"],
  ["Shipping note", "a document instructing the shipping company to receive goods on board"],
  ["Letter of hypothecation", "a document by which an exporter offers the goods as security for advances made by his bank"],
  ["Document of title", "a document whose transfer passes ownership of the goods it covers"],
  ["Customs entry", "the declaration made to customs when goods are imported or exported"],
  ["Manifest", "a list of all cargo carried by a ship or aircraft"],
  ["Lading", "the act of loading goods onto a ship"],
  ["F.O.B.", "a trade term meaning free on board, under which the seller bears costs until goods are loaded on the ship"],
  ["C.I.F.", "a trade term meaning cost, insurance and freight, under which the seller pays all three to the destination port"],
  ["F.O.R.", "a trade term meaning free on rail, under which the seller delivers goods onto the train"],
];
const HQ_DOC = [
  { text: "An importer who wants to know the likely cost of goods before placing an order should ask the exporter for a", correct: "Pro-forma invoice", distractors: ["Bill of lading", "Dock warrant", "Consular invoice"], explanation: "A pro-forma invoice quotes the expected price before the order is placed.", difficulty: "MEDIUM" },
  { text: "The bill of lading is signed by", correct: "The captain or agent of the shipping company", distractors: ["The importer", "The consul", "The customs officer"], explanation: "The shipping company, through its master or agent, signs the bill of lading.", difficulty: "EASY" },
  { text: "Which of the following is NOT a function of the bill of lading?", correct: "It guarantees payment for the goods", distractors: ["It is a receipt for goods shipped", "It is evidence of the contract of carriage", "It is a document of title to the goods"], explanation: "The bill of lading is a receipt, evidence of carriage contract and title document — it does not guarantee payment.", difficulty: "HARD" },
  { text: "A consular invoice is required mainly to", correct: "Enable customs to verify the value and contents of goods and prevent false declarations", distractors: ["Insure the goods in transit", "Transfer title of the goods to the buyer", "Hire a ship for the cargo"], explanation: "The consul certifies invoice details so customs can check values and stop under-invoicing.", difficulty: "HARD" },
  { text: "A Nigerian importer enjoys reduced ECOWAS tariff on goods from Ghana. The document that proves the goods were made in Ghana is the", correct: "Certificate of origin", distractors: ["Consular invoice", "Bill of lading", "Pro-forma invoice"], explanation: "Preferential tariffs are granted on proof of origin given by the certificate of origin.", difficulty: "MEDIUM" },
  { text: "The document that states the quantity, quality and price of goods wanted and is sent by the importer is the", correct: "Indent", distractors: ["Invoice", "Debit note", "Way bill"], explanation: "The indent is the importer's order requesting goods on stated terms.", difficulty: "MEDIUM" },
  { text: "A wholesaler storing imported goods in a port warehouse issues a transferable document of title called a", correct: "Dock warrant", distractors: ["Bill of sight", "Manifest", "Freight note"], explanation: "The dock warrant is the document of title for goods held in a dock warehouse.", difficulty: "MEDIUM" },
  { text: "A trader who wants to hire a whole ship for his cargo signs a", correct: "Charter party", distractors: ["Bill of lading", "Airway bill", "Shipping note"], explanation: "Hiring an entire ship is done under a charter party; the bill of lading covers part cargoes.", difficulty: "HARD" },
  { text: "A seller discovers he overcharged a customer by N5,000. He sends the customer a", correct: "Credit note", distractors: ["Debit note", "Pro-forma invoice", "Dock warrant"], explanation: "An overcharge is corrected by a credit note in the customer's favour.", difficulty: "EASY" },
  { text: "A seller discovers he undercharged a customer. He sends a", correct: "Debit note", distractors: ["Credit note", "Delivery note", "Bill of sight"], explanation: "An undercharge is corrected by a debit note asking for the balance.", difficulty: "EASY" },
  { text: "Goods flown from Lagos to London are accompanied by an", correct: "Airway bill", distractors: ["Bill of lading", "Dock warrant", "Charter party"], explanation: "Consignments by air travel under an airway bill.", difficulty: "MEDIUM" },
  { text: "A document showing that goods on board a ship are insured during the voyage is the", correct: "Insurance certificate", distractors: ["Certificate of origin", "Freight note", "Manifest"], explanation: "The insurance certificate evidences cover for goods in transit.", difficulty: "MEDIUM" },
  { text: "Before importing restricted goods, a trader must first obtain an", correct: "Import licence", distractors: ["Export licence", "Dock warrant", "Airway bill"], explanation: "Restricted goods may be imported only after an import licence is granted.", difficulty: "MEDIUM" },
  { text: "The charges for carrying goods by sea are shown on the", correct: "Freight note", distractors: ["Credit note", "Indent", "Manifest"], explanation: "The freight note states the carriage charges due.", difficulty: "EASY" },
  { text: "An invoice shows 200 units of goods at N1,500 each, less a trade discount of 10%. The net amount payable is", correct: 270000, wrongs: [300000, 30000, 285000], explanation: "Gross = 200 × 1,500 = N300,000; discount = N30,000; net = N270,000.", difficulty: "MEDIUM" },
  { text: "The document signed and certified by the consul of the importing country is the", correct: "Consular invoice", distractors: ["Certificate of origin", "Bill of lading", "Pro-forma invoice"], explanation: "Only the consular invoice is visaed by the consul of the importing country.", difficulty: "MEDIUM" },
  { text: "A customs officer allows an importer to clear goods whose details he cannot fully declare using a", correct: "Bill of sight", distractors: ["Dock warrant", "Charter party", "Freight note"], explanation: "The bill of sight lets goods be landed pending full declaration of particulars.", difficulty: "HARD" },
  { text: "In Nigeria, the certificate that goods meet required standards is issued by", correct: "The Standards Organisation of Nigeria", distractors: ["The Central Bank of Nigeria", "The Nigerian Ports Authority", "The Nigeria Deposit Insurance Corporation"], explanation: "SON certifies that products meet Nigerian industrial standards.", difficulty: "MEDIUM" },
  { text: "A document that travels with goods and is signed by the buyer as evidence of receipt is the", correct: "Delivery note", distractors: ["Invoice", "Manifest", "Lading"], explanation: "The buyer signs the delivery note to confirm the goods arrived.", difficulty: "MEDIUM" },
  { text: "Under the term C.I.F., the seller pays for", correct: "Cost, insurance and freight to the destination port", distractors: ["Cost only", "Insurance only", "Cost and freight but no insurance"], explanation: "C.I.F. means the seller bears cost, insurance and freight to the agreed port.", difficulty: "HARD" },
];

// ═══════════════════════════════════════════════════════════════════════
// 6. Business Units
// ═══════════════════════════════════════════════════════════════════════
const P_BU = [
  ["Sole proprietorship", "a business owned and controlled by one person who bears all risks and enjoys all profits"],
  ["Partnership", "a business owned by two to twenty persons who share capital, profits and risks"],
  ["Limited partnership", "a partnership with one or more partners whose liability is limited to the capital contributed"],
  ["Deed of partnership", "the legal document that sets out the terms of a partnership"],
  ["Private limited company", "a company whose shares are not offered to the general public"],
  ["Public limited company", "a company whose shares are offered to the general public and are freely transferable"],
  ["Unlimited liability", "a situation in which the owner's personal property can be sold to settle business debts"],
  ["Limited liability", "a situation in which an owner's liability for debts is limited to the amount he invested"],
  ["Cooperative society", "a voluntary association of persons who pool resources for their mutual benefit"],
  ["Thrift and credit society", "a cooperative that collects members' savings and lends to members at low interest"],
  ["Esusu", "a rotating savings scheme in which members take turns to collect the whole pool"],
  ["Producers' cooperative", "a cooperative formed by farmers or craftsmen to market their output jointly"],
  ["Consumers' cooperative", "a cooperative that buys goods in bulk and sells them to members at lower prices"],
  ["Public corporation", "a business organisation set up by an Act of parliament to provide essential services"],
  ["Memorandum of association", "the company document that states its name, objectives and relationship with outsiders"],
  ["Articles of association", "the company document that contains the internal rules for running the company"],
  ["Certificate of incorporation", "the document issued by the Registrar-General that brings a company into legal existence"],
  ["Corporate Affairs Commission", "the Nigerian body responsible for the registration and regulation of companies"],
  ["Companies and Allied Matters Act", "the Nigerian law under which companies are formed and regulated"],
  ["Share capital", "the money raised by a company through the issue of shares"],
  ["Liquidation", "the winding up of a business and the sharing of its assets among claimants"],
  ["Continuity", "the ability of a business to outlive the death or withdrawal of its owners"],
  ["Partnership dissolution", "the ending of a partnership by death, insolvency, expiry or mutual agreement"],
  ["Sleeping partner", "a partner who contributes capital and shares profits but takes no part in management"],
  ["Active partner", "a partner who contributes capital and takes part in the management of the business"],
  ["Nominal partner", "a person who allows his name to be used by a firm without taking part in its management"],
];
const HQ_BU = [
  { text: "Chinedu runs a barbering shop alone, keeps all profits and bears all losses. His business unit is a", correct: "Sole proprietorship", distractors: ["Partnership", "Public corporation", "Cooperative society"], explanation: "One owner taking all profits and risks is the sole proprietorship.", difficulty: "EASY" },
  { text: "The greatest disadvantage of the sole proprietorship is", correct: "Unlimited liability", distractors: ["Too much government control", "Compulsory publication of accounts", "Having too many owners"], explanation: "The sole proprietor's personal property can be seized to pay business debts.", difficulty: "MEDIUM" },
  { text: "The document that states how profits will be shared among partners is the", correct: "Deed of partnership", distractors: ["Memorandum of association", "Certificate of incorporation", "Articles of association"], explanation: "The profit-sharing ratio is fixed in the deed of partnership.", difficulty: "MEDIUM" },
  { text: "A partner who invests money and shares profits but takes no part in management is a", correct: "Sleeping partner", distractors: ["Active partner", "Nominal partner", "Quasi partner"], explanation: "A sleeping (dormant) partner invests but does not manage.", difficulty: "HARD" },
  { text: "In Nigeria, the maximum number of persons in an ordinary partnership is", correct: "Twenty", distractors: ["Ten", "Fifty", "Two hundred"], explanation: "Nigerian law caps ordinary partnerships at twenty members.", difficulty: "MEDIUM" },
  { text: "The feature that distinguishes a private limited company from a public limited company is that the private company", correct: "Cannot invite the public to subscribe for its shares", distractors: ["Pays no company tax", "Has no shareholders", "Is not a legal entity"], explanation: "A private company is barred from offering its shares to the general public.", difficulty: "MEDIUM" },
  { text: "Classically, the members of a private limited company range between", correct: "Two and fifty", distractors: ["One and twenty", "Fifty and one hundred", "Ten and one thousand"], explanation: "The traditional limit for a private company is two to fifty members.", difficulty: "HARD" },
  { text: "Which document must a company obtain before it can exist as a legal person?", correct: "Certificate of incorporation", distractors: ["Memorandum of association", "Articles of association", "Share certificate"], explanation: "Incorporation, evidenced by the certificate, creates the legal person.", difficulty: "MEDIUM" },
  { text: "Companies in Nigeria are registered by the", correct: "Corporate Affairs Commission", distractors: ["Central Bank of Nigeria", "Standards Organisation of Nigeria", "Nigerian Ports Authority"], explanation: "The Corporate Affairs Commission registers and regulates companies under CAMA.", difficulty: "EASY" },
  { text: "One major advantage of incorporation is that shareholders enjoy", correct: "Limited liability", distractors: ["Unlimited liability", "Exemption from all taxes", "Freedom from all regulation"], explanation: "Shareholders lose at most the amount they invested in shares.", difficulty: "MEDIUM" },
  { text: "Three partners share profits in the ratio 2 : 3 : 1. If the year's profit is N900,000, the largest share is", correct: 450000, wrongs: [300000, 150000, 500000], explanation: "Total parts = 6; largest share = 3/6 × 900,000 = N450,000.", difficulty: "HARD" },
  { text: "A cooperative society is distinguished from a company mainly by the principle of", correct: "One member, one vote", distractors: ["One share, one vote", "Profit maximization", "Government appointment of officers"], explanation: "Cooperatives are democratic: each member has a single vote regardless of shares.", difficulty: "MEDIUM" },
  { text: "A group of market women who save money monthly and take turns collecting the whole pool operate an", correct: "Esusu", distractors: ["Insurance policy", "Hire purchase scheme", "Public corporation"], explanation: "The rotating savings pool is the esusu (thrift) scheme.", difficulty: "EASY" },
  { text: "Which business unit is created by an Act of parliament?", correct: "Public corporation", distractors: ["Sole proprietorship", "Private limited company", "Partnership"], explanation: "Public corporations are established by statute to provide essential services.", difficulty: "MEDIUM" },
  { text: "The document that contains the internal rules of a company is the", correct: "Articles of association", distractors: ["Memorandum of association", "Deed of partnership", "Certificate of incorporation"], explanation: "Internal management rules are set out in the articles of association.", difficulty: "MEDIUM" },
  { text: "The death of a partner may automatically end the firm because partnership lacks", correct: "Continuity", distractors: ["A board of directors", "Limited liability", "Corporate secrecy"], explanation: "Unless agreed otherwise, death dissolves a partnership — it lacks continuity.", difficulty: "MEDIUM" },
  { text: "Two graduates want limited liability and secrecy without selling shares to the public. The most suitable unit is a", correct: "Private limited company", distractors: ["Public limited company", "Public corporation", "Cooperative society"], explanation: "A private company gives limited liability while barring the public from its shares.", difficulty: "MEDIUM" },
  { text: "The objective of a cooperative society is mainly to", correct: "Promote the welfare of members", distractors: ["Maximize profits for outside shareholders", "Serve the government alone", "Dominate all competitors"], explanation: "Cooperatives exist for member welfare, not profit maximization for outsiders.", difficulty: "EASY" },
  { text: "Which of the following is a source of capital to a public limited company?", correct: "Sale of shares to the public", distractors: ["Members' contributions only", "Government subventions only", "Esusu contributions"], explanation: "Public companies raise capital by issuing shares to the public.", difficulty: "MEDIUM" },
  { text: "A company's name, registered office and authorized objects are found in the", correct: "Memorandum of association", distractors: ["Articles of association", "Prospectus", "Deed of partnership"], explanation: "External constitution — name, objects, registered office — is in the memorandum.", difficulty: "HARD" },
  { text: "Public corporations differ from private companies mainly because public corporations", correct: "Are established to provide essential services, not primarily profit", distractors: ["Are owned by foreign investors", "Pay no wages to staff", "Cannot employ any workers"], explanation: "Public corporations pursue essential services and public welfare.", difficulty: "MEDIUM" },
  { text: "Unlimited liability means the owner's", correct: "Personal property can be used to pay business debts", distractors: ["Liability is limited to capital contributed", "Debts are cancelled every year", "Profits are unlimited"], explanation: "Under unlimited liability, private assets back business debts.", difficulty: "EASY" },
];

// ═══════════════════════════════════════════════════════════════════════
// 7. Banking
// ═══════════════════════════════════════════════════════════════════════
const P_BANK = [
  ["Commercial bank", "a financial institution that accepts deposits and gives loans with the aim of making profit"],
  ["Central bank", "the apex financial institution that controls currency issue and supervises other banks"],
  ["Merchant bank", "a bank that specializes in corporate finance, equipment leasing and acceptance of bills"],
  ["Development bank", "a bank that provides long-term loans for industry, agriculture and commerce"],
  ["Mortgage bank", "a bank that grants long-term loans for building and house purchase"],
  ["Current account", "a bank account on which cheques can be drawn at any time"],
  ["Savings account", "a bank account that earns interest and is designed to encourage small savers"],
  ["Fixed deposit account", "an account in which money is lodged for an agreed period at an agreed interest rate"],
  ["Domiciliary account", "a Nigerian bank account kept in foreign currency"],
  ["Cheque", "a written order to a bank to pay a stated sum of money to a named person or bearer"],
  ["Open cheque", "a cheque that can be cashed directly over the counter"],
  ["Crossed cheque", "a cheque bearing two parallel lines that must be paid into a bank account"],
  ["General crossing", "a crossing of two parallel lines without the name of a bank between them"],
  ["Special crossing", "a crossing that names a particular bank through which the cheque must be collected"],
  ["Stale cheque", "a cheque presented more than six months after its date"],
  ["Post-dated cheque", "a cheque dated in the future relative to the day it was written"],
  ["Bearer cheque", "a cheque payable to whoever presents it"],
  ["Order cheque", "a cheque payable only to the person named on it"],
  ["Endorsement", "the signing of one's name on the back of a cheque to transfer it to another person"],
  ["Bank draft", "a cheque drawn by a bank on itself, whose payment is guaranteed"],
  ["Standing order", "an instruction to a bank to pay a fixed sum regularly to a named person or firm"],
  ["Direct debit", "an authorization that allows a creditor to collect varying sums from a debtor's bank account"],
  ["Credit transfer", "a system of moving money from one bank account to another without using cash"],
  ["Overdraft", "permission granted to a current-account holder to draw more than the balance in his account"],
  ["Legal tender", "money that must by law be accepted in settlement of debts"],
  ["NDIC", "the agency that insures deposits so that depositors are paid if their bank fails"],
  ["Lender of last resort", "the central bank role of granting emergency loans to banks in distress"],
];
const HQ_BANK = [
  { text: "Which of the following is NOT a function of the Central Bank of Nigeria?", correct: "Accepting savings deposits from the general public", distractors: ["Issuing currency notes", "Banker to the federal government", "Custodian of foreign reserves"], explanation: "Savings accounts of the public are commercial bank business; the CBN issues currency, banks for government and holds reserves.", difficulty: "EASY" },
  { text: "The agency that protects bank depositors by insuring their deposits in Nigeria is the", correct: "Nigeria Deposit Insurance Corporation", distractors: ["Central Bank of Nigeria", "Nigerian Ports Authority", "Corporate Affairs Commission"], explanation: "NDIC insures deposits and pays depositors when a bank fails.", difficulty: "MEDIUM" },
  { text: "A trader who receives many cheques daily and needs to pay suppliers by cheque should open a", correct: "Current account", distractors: ["Savings account", "Fixed deposit account", "Esusu account"], explanation: "Cheque facilities on demand deposits belong to the current account.", difficulty: "MEDIUM" },
  { text: "Mrs. Bello has N500,000 she will not need for twelve months and wants maximum interest. The most suitable account is a", correct: "Fixed deposit account", distractors: ["Current account", "Savings account", "Overdraft account"], explanation: "Idle money for a fixed term earns the best return in a fixed deposit.", difficulty: "MEDIUM" },
  { text: "A cheque with two parallel lines across its face must be", correct: "Paid into a bank account", distractors: ["Cashed over the counter", "Destroyed after six days", "Signed by the bank manager"], explanation: "Crossing restricts a cheque to account payment, making it safer.", difficulty: "EASY" },
  { text: "A crossed cheque bearing the name of a particular bank between the lines is said to carry a", correct: "Special crossing", distractors: ["General crossing", "Blank endorsement", "Post-dated cheque"], explanation: "Naming the collecting bank between the lines is a special crossing.", difficulty: "MEDIUM" },
  { text: "A cheque dated 2 January 2024 is presented on 15 August 2024. The bank will treat it as", correct: "A stale cheque and refuse payment", distractors: ["A post-dated cheque and pay it", "An open cheque and pay it", "A crossed cheque and pay it"], explanation: "Cheques presented after six months are stale and are dishonoured.", difficulty: "HARD" },
  { text: "A cheque dated next week cannot be paid until that date arrives because it is", correct: "Post-dated", distractors: ["Stale", "Crossed", "Overdrawn"], explanation: "A post-dated cheque is payable only from its future date.", difficulty: "MEDIUM" },
  { text: "To transfer a cheque to another person, the holder signs at the back. This is called", correct: "Endorsement", distractors: ["Crossing", "Drawing", "Remittance"], explanation: "Endorsement transfers ownership of a cheque by signature on the back.", difficulty: "EASY" },
  { text: "For safe remittance of a large sum to a supplier abroad, a customer should request a", correct: "Bank draft", distractors: ["Stale cheque", "Open cheque", "Credit note"], explanation: "A bank draft is drawn by the bank on itself, so its payment is guaranteed.", difficulty: "MEDIUM" },
  { text: "A parent instructs her bank to pay N20,000 school fees on the 5th of every month. This instruction is a", correct: "Standing order", distractors: ["Direct debit", "Overdraft", "Credit transfer"], explanation: "Regular payments of a fixed amount are made by standing order.", difficulty: "EASY" },
  { text: "An electricity company collects different amounts from a customer's account each month with his authorization. The arrangement is", correct: "Direct debit", distractors: ["Standing order", "Fixed deposit", "Bank draft"], explanation: "Direct debit lets the creditor collect varying amounts as billed.", difficulty: "MEDIUM" },
  { text: "A customer with N40,000 in his current account is allowed to draw N60,000. The extra N20,000 is an", correct: "Overdraft", distractors: ["Fixed deposit", "Credit transfer", "Insurance premium"], explanation: "Drawing beyond the balance with the bank's permission is an overdraft.", difficulty: "MEDIUM" },
  { text: "Which bank specializes in accepting bills and providing equipment leasing for companies?", correct: "Merchant bank", distractors: ["Savings bank", "Mortgage bank", "Community bank"], explanation: "Merchant banks handle corporate finance, acceptance of bills and leasing.", difficulty: "MEDIUM" },
  { text: "A bank that finances the setting up of a new cement factory with a ten-year loan is a", correct: "Development bank", distractors: ["Merchant bank", "Mortgage bank", "Central bank"], explanation: "Long-term industrial finance is provided by development banks.", difficulty: "MEDIUM" },
  { text: "Which of the following is an instrument of monetary policy used by the Central Bank of Nigeria?", correct: "Open market operations", distractors: ["Sales promotion", "Bill of lading", "Trade discount"], explanation: "Buying and selling securities to control money supply is open market operation.", difficulty: "HARD" },
  { text: "When a commercial bank runs short of cash, it can borrow from the Central Bank because the CBN is the", correct: "Lender of last resort", distractors: ["Buyer of last resort", "Banker to the public", "Issuer of cheques"], explanation: "Emergency lending to banks in distress is the lender-of-last-resort role.", difficulty: "HARD" },
  { text: "Commercial banks are required to keep part of their deposits as cash mainly to", correct: "Meet customers' daily withdrawal demands", distractors: ["Maximize their profits", "Avoid paying interest", "Please the shareholders"], explanation: "Cash reserves keep banks liquid enough to honour withdrawals.", difficulty: "MEDIUM" },
  { text: "A cheque payable to whoever holds it is a", correct: "Bearer cheque", distractors: ["Order cheque", "Crossed cheque", "Stale cheque"], explanation: "A bearer cheque is payable to the person who presents it.", difficulty: "EASY" },
  { text: "N200,000 is placed in a fixed deposit at 10% per annum for six months. The interest earned is", correct: 10000, wrongs: [20000, 5000, 12000], explanation: "10% per annum for half a year = 5% of N200,000 = N10,000.", difficulty: "MEDIUM" },
  { text: "Which service of commercial banks helps customers buy goods abroad without carrying cash?", correct: "Issuing letters of credit", distractors: ["Minting coins", "Setting tax rates", "Auditing company accounts"], explanation: "Letters of credit guarantee payment to foreign sellers, removing the need to carry cash.", difficulty: "MEDIUM" },
  { text: "Mortgage banks exist mainly to", correct: "Finance building and house purchase", distractors: ["Issue currency notes", "Provide billboard advertising", "Clear goods at the ports"], explanation: "Mortgage banks lend long-term against property for housing.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 8. Insurance
// ═══════════════════════════════════════════════════════════════════════
const P_INS = [
  ["Insurance", "a contract in which the insurer undertakes to compensate the insured for loss in return for a premium"],
  ["Insurer", "the party that agrees to compensate the insured for a loss"],
  ["Insured", "the party covered against loss under an insurance contract"],
  ["Premium", "the periodic payment made by the insured to keep a policy in force"],
  ["Insurance policy", "the written contract between the insurer and the insured"],
  ["Proposal form", "the application form completed by a person seeking insurance cover"],
  ["Cover note", "a temporary certificate showing that cover has started before the policy is issued"],
  ["Assurance", "insurance against an event that is certain to happen in time, such as death"],
  ["Insurable risk", "a risk whose occurrence can be measured and covered by insurance"],
  ["Non-insurable risk", "a risk that cannot be covered by insurance, such as a change in fashion"],
  ["Indemnity", "the principle that restores the insured to his financial position before the loss, no more"],
  ["Subrogation", "the right of the insurer, after paying a claim, to take over the insured's rights in the damaged property"],
  ["Contribution", "the principle that insurers sharing one risk each pay a fair share of a loss"],
  ["Insurable interest", "the financial interest a person must have in the property or life he insures"],
  ["Utmost good faith", "the duty of both parties to disclose all material facts when insuring"],
  ["Life assurance", "cover that pays an agreed sum on death or at the end of a fixed term"],
  ["Whole life policy", "a life policy that pays only when the insured dies"],
  ["Endowment policy", "a life policy that matures on a fixed date or on earlier death"],
  ["Fire insurance", "cover against damage to property by fire"],
  ["Marine insurance", "cover for ships, cargo and freight against perils of the sea"],
  ["Motor insurance", "cover for vehicles against accident, theft and third-party claims"],
  ["Third party insurance", "the minimum motor cover that pays for injury or damage caused to other road users"],
  ["Comprehensive insurance", "motor cover that protects both the insured vehicle and third parties"],
  ["Fidelity guarantee insurance", "cover against losses caused by the dishonesty of employees"],
  ["Burglary insurance", "cover against loss of property through forcible entry"],
  ["Reinsurance", "the insurance of a risk already insured, arranged between insurers to spread heavy risks"],
  ["Surrender value", "the cash amount paid when a policyholder gives up a life policy before maturity"],
  ["Sum assured", "the fixed amount an insurer promises to pay under a policy"],
];
const HQ_INS = [
  { text: "After paying N2,000,000 for a burnt shop, the insurance company sells the remains and keeps the proceeds. The principle applied is", correct: "Subrogation", distractors: ["Contribution", "Insurable interest", "Utmost good faith"], explanation: "Subrogation lets the insurer step into the insured's rights over the damaged property after indemnifying him.", difficulty: "HARD" },
  { text: "A warehouse worth N10 million is insured with two companies for N6 million each. A fire causes N5 million loss, and each company pays N2.5 million. The principle applied is", correct: "Contribution", distractors: ["Subrogation", "Indemnity", "Proximate cause"], explanation: "Where one risk is insured with several insurers, they each contribute a fair share of the loss.", difficulty: "HARD" },
  { text: "A trader insures goods worth N400,000 and fire destroys stock worth N150,000. Under the principle of indemnity he receives", correct: 150000, wrongs: [400000, 550000, 250000], explanation: "Indemnity restores actual loss only: N150,000, never more than was lost.", difficulty: "MEDIUM" },
  { text: "A man tries to insure his neighbour's car. The insurer will refuse because he lacks", correct: "Insurable interest", distractors: ["Utmost good faith", "Subrogation", "A driving licence"], explanation: "No financial interest in the neighbour's car means no insurable interest, so no cover.", difficulty: "MEDIUM" },
  { text: "A proposer fails to disclose that his shop had been burgled twice before. The insurer may void the policy because of a breach of", correct: "Utmost good faith", distractors: ["Indemnity", "Contribution", "Reinsurance"], explanation: "Concealing material facts breaches the duty of utmost good faith.", difficulty: "MEDIUM" },
  { text: "Life cover is called assurance rather than insurance because death", correct: "Is certain to occur eventually", distractors: ["Is always accidental", "Can never be measured", "Happens only to the rich"], explanation: "Assurance covers events that must happen in time, like death; insurance covers events that may happen.", difficulty: "MEDIUM" },
  { text: "A policy that matures on a fixed date or on the earlier death of the insured is an", correct: "Endowment policy", distractors: ["Whole life policy", "Fire policy", "Fidelity guarantee policy"], explanation: "Endowment policies pay at a set date or on earlier death.", difficulty: "MEDIUM" },
  { text: "An employer who wants protection against cash stolen by a dishonest cashier buys", correct: "Fidelity guarantee insurance", distractors: ["Burglary insurance", "Marine insurance", "Endowment policy"], explanation: "Fidelity guarantee covers employee dishonesty.", difficulty: "MEDIUM" },
  { text: "A driver whose policy pays only for injury or damage caused to other road users has", correct: "Third party insurance", distractors: ["Comprehensive insurance", "Fidelity guarantee insurance", "Whole life assurance"], explanation: "Third-party cover protects others; the insured's own vehicle is not covered.", difficulty: "MEDIUM" },
  { text: "Goods worth N600,000 are insured at a premium rate of N3 per N100 of value. The premium payable is", correct: 18000, wrongs: [6000, 30000, 60000], explanation: "600,000 ÷ 100 = 6,000 units; 6,000 × N3 = N18,000 premium.", difficulty: "MEDIUM" },
  { text: "The document that gives temporary evidence of insurance before the policy is issued is the", correct: "Cover note", distractors: ["Proposal form", "Premium receipt", "Debit note"], explanation: "A cover note is the interim evidence of cover.", difficulty: "EASY" },
  { text: "The first step in taking out insurance is the completion of the", correct: "Proposal form", distractors: ["Cover note", "Policy document", "Claim form"], explanation: "Insurance begins with the proposer completing the proposal form.", difficulty: "EASY" },
  { text: "Which of the following is a non-insurable risk?", correct: "Loss of sales caused by a change in fashion", distractors: ["Destruction of goods by fire", "Loss of a vehicle by theft", "Injury to a worker by accident"], explanation: "Speculative business changes like fashion cannot be insured; measurable accidental losses can.", difficulty: "HARD" },
  { text: "Cover for cargo carried by ship from Lagos to Hamburg is", correct: "Marine insurance", distractors: ["Fire insurance", "Motor insurance", "Burglary insurance"], explanation: "Perils of sea carriage are covered by marine insurance.", difficulty: "MEDIUM" },
  { text: "An insurer that bears an oil-rig risk of N50 billion arranges to share it with other insurers. This arrangement is", correct: "Reinsurance", distractors: ["Double insurance by the owner", "Subrogation", "Contribution by the insured"], explanation: "When insurers spread an accepted risk among themselves, it is reinsurance.", difficulty: "HARD" },
  { text: "The cash value paid to a policyholder who discontinues a life policy is the", correct: "Surrender value", distractors: ["Premium", "Sum assured", "Cover note"], explanation: "Giving up a life policy before maturity yields its surrender value.", difficulty: "MEDIUM" },
  { text: "Insurance companies are able to pay the few big claims they receive because", correct: "Many policyholders pay premiums but few suffer losses", distractors: ["Government prints money for them", "Every policyholder suffers a loss", "Premiums are refunded every year"], explanation: "Pooling many premiums against few losses funds claims.", difficulty: "MEDIUM" },
  { text: "An insurance broker is an agent who", correct: "Places insurance with insurers on behalf of clients", distractors: ["Works for one insurer only on salary", "Settles claims in the law court", "Fixes exchange rates for banks"], explanation: "Brokers act for the proposer and can deal with any insurer.", difficulty: "MEDIUM" },
  { text: "The principle of indemnity does NOT apply to life assurance because", correct: "Human life cannot be valued in money, so a fixed sum is paid", distractors: ["Life policies never pay any money", "Deaths are always accidental", "Premiums are always refunded"], explanation: "Life cover pays the agreed sum assured since life has no market value to indemnify.", difficulty: "HARD" },
  { text: "In Nigeria, motor third-party insurance is important mainly because it is", correct: "Compulsory for all vehicle owners", distractors: ["The cheapest policy on sale", "The highest premium policy", "Optional for commercial drivers only"], explanation: "Third-party motor insurance is required by law for all vehicles.", difficulty: "MEDIUM" },
  { text: "The party that receives compensation under a policy is the", correct: "Insured", distractors: ["Insurer", "Broker", "Actuary"], explanation: "The insured is the party covered; the insurer pays the claim.", difficulty: "EASY" },
  { text: "The purpose of insurance is to", correct: "Restore the insured to his former financial position", distractors: ["Enrich the insured beyond his loss", "Guarantee business profits", "Prevent all accidents from happening"], explanation: "Insurance compensates; it neither enriches nor prevents the event.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 9. Transportation
// ═══════════════════════════════════════════════════════════════════════
const P_TRANS = [
  ["Transportation", "the movement of goods and people from one place to another"],
  ["Road transport", "the carriage of goods and passengers by vehicles such as lorries and buses on roads"],
  ["Rail transport", "the carriage of goods and passengers by trains on fixed tracks"],
  ["Air transport", "the carriage of goods and passengers by aircraft"],
  ["Water transport", "the carriage of goods and passengers by ships, boats and barges"],
  ["Pipeline transport", "the movement of liquids and gases through pipes"],
  ["Containerization", "the packing of goods in standard metal boxes that transfer easily between carriers"],
  ["Refrigerated van", "a vehicle fitted with cooling equipment for carrying perishable goods"],
  ["Tanker", "a vehicle or ship specially built to carry liquids such as petrol"],
  ["Transshipment", "the transfer of goods from one carrier to another during a journey"],
  ["Goods in transit", "goods on their way from the seller to the buyer"],
  ["Freight", "the charge made for carrying goods"],
  ["Place utility", "the value added to goods by moving them to where they are needed"],
  ["Charter flight", "an aircraft hired whole for a particular journey"],
  ["Ferry", "a boat that carries passengers and vehicles across a river or channel"],
  ["Inland waterway", "a river or canal used for the carriage of goods"],
  ["Nigerian Ports Authority", "the body that owns and manages Nigeria's seaports"],
  ["Cargo", "goods carried in a ship, aircraft or vehicle"],
  ["Haulage", "the business of carrying goods by road"],
  ["Demurrage", "a charge for detaining a ship or vehicle beyond the agreed time"],
  ["Air freight", "the charge for carrying goods by air"],
  ["Dock", "a place where ships are loaded, unloaded and repaired"],
  ["Cabotage", "the carriage of goods or passengers between ports within the same country"],
  ["Transport documents", "the papers such as way bills and consignment notes that accompany goods in transit"],
];
const HQ_TRANS = [
  { text: "The best mode of transport for fresh strawberries from Jos to Lagos within hours is", correct: "Air transport", distractors: ["Rail transport", "Sea transport", "Pipeline transport"], explanation: "Speed in carrying perishables makes air transport the best choice.", difficulty: "EASY" },
  { text: "Crude oil moves from the Niger Delta to refineries mainly through", correct: "Pipelines", distractors: ["Aircraft", "Container ships", "Tipper lorries"], explanation: "Liquids move economically and continuously by pipeline.", difficulty: "EASY" },
  { text: "Bulky cheap goods such as cement are moved cheaply over long land distances by", correct: "Rail transport", distractors: ["Air transport", "Tanker lorries", "Wheelbarrows"], explanation: "Rail hauls heavy bulk cargo at low unit cost over land.", difficulty: "MEDIUM" },
  { text: "The mode of transport that offers door-to-door delivery is", correct: "Road transport", distractors: ["Rail transport", "Air transport", "Water transport"], explanation: "Only road transport serves any point directly, door to door.", difficulty: "MEDIUM" },
  { text: "The cheapest mode for carrying bulky goods between continents is", correct: "Water transport", distractors: ["Air transport", "Road transport", "Pipeline transport"], explanation: "Sea carriage is the cheapest for bulky intercontinental cargo.", difficulty: "EASY" },
  { text: "Diamonds worth millions are best sent abroad by", correct: "Air transport, for speed and security", distractors: ["Sea transport, for cheapness", "Road transport, for flexibility", "Rail transport, for capacity"], explanation: "Valuable compact goods justify the cost of air carriage for security and speed.", difficulty: "HARD" },
  { text: "A major disadvantage of road transport is", correct: "Frequent accidents and traffic hold-ups", distractors: ["Fixed tracks only", "Suitable only for liquids", "Requires no roads at all"], explanation: "Road transport suffers congestion and a high accident rate.", difficulty: "MEDIUM" },
  { text: "A major disadvantage of rail transport is that it", correct: "Operates only on fixed routes and timetables", distractors: ["Carries too little cargo", "Is the fastest mode", "Cannot carry containers"], explanation: "Rail is tied to fixed tracks, lacking route flexibility.", difficulty: "MEDIUM" },
  { text: "A major disadvantage of water transport is", correct: "Slowness and exposure to storms", distractors: ["Very high running cost", "Door-to-door delivery", "Unsuitability for bulky goods"], explanation: "Sea transport is slow and at the mercy of the weather.", difficulty: "MEDIUM" },
  { text: "Which of the following is an advantage of pipeline transport?", correct: "Continuous low-cost movement of liquids", distractors: ["Carries any type of goods", "Can be rerouted easily", "Cheap to construct everywhere"], explanation: "Pipelines run continuously and cheaply, but only for liquids and gases.", difficulty: "HARD" },
  { text: "A haulier carrying frozen fish from Lagos to Kano should use a", correct: "Refrigerated van", distractors: ["Tipper lorry", "Tanker", "Container ship"], explanation: "Perishables need a refrigerated (cooling) van on the road.", difficulty: "MEDIUM" },
  { text: "Which factor LEAST influences the choice of a means of transport?", correct: "The colour of the goods", distractors: ["The nature and perishability of the goods", "The cost and speed required", "The distance to be covered"], explanation: "Nature of goods, cost, speed and distance decide the mode; colour does not.", difficulty: "MEDIUM" },
  { text: "The packing of goods in large standard boxes that move easily from ship to rail to lorry is", correct: "Containerization", distractors: ["Transshipment", "Haulage", "Cabotage"], explanation: "Standard metal boxes that transfer between carriers define containerization.", difficulty: "MEDIUM" },
  { text: "The body that manages Nigeria's seaports such as Apapa and Tin Can is the", correct: "Nigerian Ports Authority", distractors: ["Central Bank of Nigeria", "Standards Organisation of Nigeria", "Federal Competition and Consumer Protection Commission"], explanation: "NPA owns and manages the nation's seaports.", difficulty: "EASY" },
  { text: "A transporter charges N250 per kilogram to move 400 kilograms of goods. The freight charge is", correct: 100000, wrongs: [40000, 25000, 110000], explanation: "Freight = 400 kg × N250 = N100,000.", difficulty: "MEDIUM" },
  { text: "Railways are particularly suited to bulky goods because", correct: "One train hauls a very large tonnage at low unit cost", distractors: ["Trains deliver door to door", "Trains are the fastest carriers", "Trains can climb any terrain freely"], explanation: "A single train moves enormous tonnage, spreading cost over a huge load.", difficulty: "HARD" },
  { text: "Goods moved on the River Niger between Lokoja and Onitsha use", correct: "Inland waterway transport", distractors: ["Air transport", "Rail transport", "Pipeline transport"], explanation: "Rivers and canals are inland waterways.", difficulty: "EASY" },
  { text: "Transport adds value to goods by creating", correct: "Place utility", distractors: ["Time utility", "Form utility", "Possession utility"], explanation: "Moving goods to where they are needed creates place utility; storage creates time utility.", difficulty: "MEDIUM" },
  { text: "The carriage of goods between two ports within the same country is called", correct: "Cabotage", distractors: ["Entrepôt trade", "Transshipment", "Importation"], explanation: "Coastal carriage between domestic ports is cabotage.", difficulty: "HARD" },
  { text: "A consignment note accompanies goods moved by", correct: "Road or rail", distractors: ["Pipeline", "Air only", "Sea only"], explanation: "The consignment note is the road/rail document for goods carried.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 10. Warehousing
// ═══════════════════════════════════════════════════════════════════════
const P_WARE = [
  ["Warehousing", "the holding and storing of goods until they are needed or sold"],
  ["Warehouse", "a building in which goods are stored until they are required"],
  ["Private warehouse", "a warehouse owned and used by a firm for its own goods"],
  ["Public warehouse", "a warehouse that stores goods for any trader who pays the charge"],
  ["Bonded warehouse", "a warehouse in which imported goods liable to customs duty are kept until the duty is paid"],
  ["Goods in bond", "imported goods stored in a bonded warehouse awaiting payment of duty"],
  ["Transit shed", "a shed at a port where goods await clearance by their owners"],
  ["Silo", "a tall tower-like store for grain"],
  ["Cold storage", "a warehouse fitted with refrigeration for perishable goods"],
  ["Cold chain", "an unbroken series of refrigerated storage and transport for perishables"],
  ["Price stabilization", "the warehousing function of storing surpluses to steady prices over the year"],
  ["Preparation for sale", "the warehousing function of grading, blending, branding and packing goods before sale"],
  ["Buffer stock", "a reserve of goods kept to meet shortages and steady supply"],
  ["Seasonal production", "the pattern in which farm goods are harvested only at certain times of the year"],
  ["Time utility", "the value added to goods by storing them until they are demanded"],
  ["Wholesale warehouse", "a warehouse in which wholesalers keep bulk goods before breaking them into smaller lots"],
  ["Blending", "the mixing of different grades of a product to obtain a standard quality"],
  ["Warehouse receipt", "a document issued to the depositor as evidence of goods lodged in a warehouse"],
  ["Depot", "a store from which goods are distributed"],
  ["Distribution centre", "a warehouse sited to receive, break bulk and dispatch goods quickly to markets"],
  ["Siting", "the choice of location for a warehouse"],
  ["Excise duty", "a tax charged on goods produced and consumed within a country"],
];
const HQ_WARE = [
  { text: "A bonded warehouse is under the control of", correct: "The customs authorities", distractors: ["The importer", "The shipping company", "The bank that financed the goods"], explanation: "Bonded warehouses are locked under customs control until duty is paid.", difficulty: "HARD" },
  { text: "An importer stores whisky in a bonded warehouse because he", correct: "Has not yet paid the customs duty", distractors: ["Has no storage space at home", "Wants the goods to mature quickly", "Wishes to avoid all taxes forever"], explanation: "Dutiable goods stay in bond until the duty is settled.", difficulty: "MEDIUM" },
  { text: "One advantage of bonded warehouses to importers is that duty can be paid", correct: "In instalments as goods are removed from bond", distractors: ["Never at all", "Only in foreign currency", "Before the goods arrive"], explanation: "Duty is paid only on goods withdrawn, easing the importer's cash flow.", difficulty: "HARD" },
  { text: "Cocoa harvested mainly between October and January is stored so that it can be sold all year round. Warehousing here achieves", correct: "Price stabilization", distractors: ["Advertising", "Branding", "Transportation"], explanation: "Storing seasonal surpluses evens out supply and prices through the year.", difficulty: "MEDIUM" },
  { text: "Frozen chicken is best kept in", correct: "Cold storage", distractors: ["A silo", "An open stall", "A transit shed"], explanation: "Perishables demand refrigerated cold storage.", difficulty: "EASY" },
  { text: "Bulk maize is best stored in a", correct: "Silo", distractors: ["Refrigerated van", "Bakery", "Cold room"], explanation: "Grain is stored in tower silos.", difficulty: "EASY" },
  { text: "Which of the following is a function of warehousing?", correct: "Protection of goods against theft and weather", distractors: ["Manufacture of new goods", "Printing of currency", "Collection of income tax"], explanation: "Warehouses protect and preserve goods until they are needed.", difficulty: "MEDIUM" },
  { text: "A manufacturer who owns a warehouse for his raw materials uses a", correct: "Private warehouse", distractors: ["Public warehouse", "Transit shed", "Bonded warehouse"], explanation: "A warehouse owned for one's own goods is a private warehouse.", difficulty: "MEDIUM" },
  { text: "A trader who cannot afford his own warehouse can store goods for a fee in a", correct: "Public warehouse", distractors: ["Private warehouse", "Silo on his farm", "Bonded store he controls"], explanation: "Public warehouses store any trader's goods for a charge.", difficulty: "MEDIUM" },
  { text: "Goods from a ship are first kept at the port pending clearance in the", correct: "Transit shed", distractors: ["Silo", "Cold store", "Distribution centre"], explanation: "Port transit sheds hold cargo awaiting customs clearance.", difficulty: "MEDIUM" },
  { text: "Which factor is MOST important when siting a warehouse for fast-moving consumer goods?", correct: "Closeness to the market and good transport links", distractors: ["Distance from all roads", "Presence of tourist hotels nearby", "Scenery around the site"], explanation: "Warehouses sit near markets and transport routes for quick distribution.", difficulty: "HARD" },
  { text: "A reserve of cement kept by a distributor to prevent shortage is called", correct: "Buffer stock", distractors: ["Dead stock", "Floating capital", "Bill of lading"], explanation: "Reserves held against shortages are buffer stocks.", difficulty: "MEDIUM" },
  { text: "Warehousing creates utility of", correct: "Time", distractors: ["Place", "Form", "Possession"], explanation: "Storing goods until demanded adds time utility.", difficulty: "MEDIUM" },
  { text: "A public warehouse charges N2,000 per carton per month. Storing 250 cartons for 3 months costs", correct: 1500000, wrongs: [500000, 1000000, 1250000], explanation: "Cost = 250 × 2,000 × 3 = N1,500,000.", difficulty: "MEDIUM" },
  { text: "Mixing different grades of palm oil to obtain a standard quality is called", correct: "Blending", distractors: ["Branding", "Haulage", "Bonding"], explanation: "Blending mixes grades to a uniform standard before sale.", difficulty: "MEDIUM" },
  { text: "Who benefits most from warehousing during the glut season?", correct: "Farmers, who avoid selling all at once at low prices", distractors: ["Smugglers", "Money lenders alone", "Transport unions only"], explanation: "Storing gluts protects farmers from collapse of prices at harvest.", difficulty: "EASY" },
  { text: "Goods in bond may be repacked or blended within the warehouse only with the permission of the", correct: "Customs", distractors: ["Insurance company", "Advertising agency", "Retailer"], explanation: "Customs controls everything done to goods under bond.", difficulty: "HARD" },
  { text: "The document given to a depositor as evidence of goods lodged in a warehouse is a", correct: "Warehouse receipt", distractors: ["Bill of lading", "Airway bill", "Postal order"], explanation: "The warehouse receipt evidences goods deposited in the store.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 11. Advertising
// ═══════════════════════════════════════════════════════════════════════
const P_ADV = [
  ["Advertising", "any paid form of non-personal presentation of goods, services or ideas to the public"],
  ["Informative advertising", "advertising that gives facts about a new product or its new features"],
  ["Persuasive advertising", "advertising that urges consumers to prefer one brand over others"],
  ["Competitive advertising", "advertising that directly promotes a brand against rival brands"],
  ["Reminder advertising", "advertising that keeps an established product fresh in the public mind"],
  ["Direct advertising", "advertising addressed straight to selected customers, such as posted letters"],
  ["Indirect advertising", "advertising through mass media aimed at the general public"],
  ["Mass media", "channels such as radio, television and newspapers that reach a wide audience"],
  ["Billboard", "a large outdoor panel on which advertisements are displayed"],
  ["Direct mail", "advertising matter posted straight to selected customers"],
  ["Catalogue", "a printed booklet listing a firm's goods with descriptions and prices"],
  ["Advertising agency", "a firm that plans, creates and places advertisements for advertisers"],
  ["Slogan", "a short catchy phrase that makes an advertisement memorable"],
  ["Jingle", "a short catchy tune or song used to advertise a product"],
  ["Sales promotion", "the use of short-term incentives such as samples and coupons to boost sales"],
  ["Free sample", "a small quantity of a product given free to introduce it to consumers"],
  ["Coupon", "a certificate that entitles its holder to a stated discount or gift"],
  ["Personal selling", "face-to-face presentation of a product to a prospective buyer"],
  ["Publicity", "unpaid mention of a firm or product in the news media"],
  ["Trade fair", "an exhibition at which producers display their goods to buyers"],
  ["Handbill", "a small printed sheet distributed free to passers-by"],
  ["Radio", "an advertising medium that reaches wide audiences cheaply, including non-literate ones"],
  ["Television", "an advertising medium that combines sight, sound and demonstration"],
  ["Newspaper", "an advertising medium that offers permanence and room for detailed messages"],
  ["Brand name", "a name that identifies the product of a particular maker"],
  ["Public relations", "the deliberate effort of a firm to build goodwill with the public"],
];
const HQ_ADV = [
  { text: "A firm wants to advertise to farmers in rural areas, many of whom cannot read. The most suitable medium is", correct: "Radio", distractors: ["Newspaper", "Magazine", "Direct mail"], explanation: "Radio is cheap, wide-reaching and suits audiences who cannot read.", difficulty: "MEDIUM" },
  { text: "A company wants a national audience to see and hear how a new cooker works. The best medium is", correct: "Television", distractors: ["Handbill", "Radio jingle only", "Newspaper classified column"], explanation: "Only television combines sight, sound and live demonstration nationally.", difficulty: "MEDIUM" },
  { text: "A detergent new in the market is advertised by explaining its ingredients and uses. This is", correct: "Informative advertising", distractors: ["Reminder advertising", "Competitive advertising", "Publicity"], explanation: "Advertising that gives facts about a new product is informative.", difficulty: "EASY" },
  { text: "A soft-drink firm advertises mainly to keep its old product in the public mind. This is", correct: "Reminder advertising", distractors: ["Informative advertising", "Personal selling", "Free sampling"], explanation: "Reminding consumers of a well-known product is reminder advertising.", difficulty: "EASY" },
  { text: "Two soft-drink firms each claim their brand tastes better than the other. The advertising type in use is", correct: "Competitive advertising", distractors: ["Informative advertising", "Reminder advertising", "Public relations"], explanation: "Advertising pitched directly against rival brands is competitive.", difficulty: "HARD" },
  { text: "An advantage of direct mail over mass media advertising is that it", correct: "Reaches selected customers personally", distractors: ["Reaches everybody at once", "Is always free of charge", "Cannot be ignored by anyone"], explanation: "Direct mail targets chosen customers with a personal touch.", difficulty: "MEDIUM" },
  { text: "The advantage of billboards along expressways is that they", correct: "Give repeated exposure to thousands of travellers daily", distractors: ["Allow product demonstration", "Carry long detailed texts", "Reach only literate readers"], explanation: "Big outdoor panels repeatedly catch the eyes of passing traffic.", difficulty: "MEDIUM" },
  { text: "Which of the following is a function of an advertising agency?", correct: "Preparing artwork and choosing suitable media for the advertiser", distractors: ["Manufacturing the advertised goods", "Fixing import duties", "Insuring the advertiser's premises"], explanation: "Agencies create the advert copy and select and book the media.", difficulty: "HARD" },
  { text: "A new toothpaste brand gives free small tubes to shoppers. This sales promotion device is", correct: "Free sample", distractors: ["Coupon", "Trade fair", "Slogan"], explanation: "Giving small quantities free to introduce a product is free sampling.", difficulty: "EASY" },
  { text: "A cut-out printed on a detergent carton that the buyer can exchange for a gift is a", correct: "Coupon", distractors: ["Jingle", "Billboard", "Catalogue"], explanation: "Coupons entitle holders to stated discounts or gifts.", difficulty: "MEDIUM" },
  { text: "At the Lagos International Trade Fair, manufacturers display their products to buyers. The promotional method is a", correct: "Trade fair", distractors: ["Public auction", "Hire purchase", "Standing order"], explanation: "Exhibitions where producers display goods to buyers are trade fairs.", difficulty: "EASY" },
  { text: "A newspaper publishes a favourable story about a company's charity work without payment. The company enjoys", correct: "Publicity", distractors: ["Advertising", "Personal selling", "Coupons"], explanation: "Unpaid news mention of a firm is publicity.", difficulty: "MEDIUM" },
  { text: "An advantage of personal selling is that it", correct: "Allows instant feedback and answers to questions", distractors: ["Reaches millions at once", "Is the cheapest per contact", "Needs no training at all"], explanation: "Face-to-face selling gives two-way communication and immediate feedback.", difficulty: "MEDIUM" },
  { text: "A common criticism of advertising is that it", correct: "May mislead consumers with exaggerated claims", distractors: ["Always reduces the prices of goods", "Makes goods completely unknown", "Abolishes competition entirely"], explanation: "Critics say advertising can deceive through exaggeration and adds to cost.", difficulty: "HARD" },
  { text: "One way advertising benefits consumers is that it", correct: "Informs them of new products and their uses", distractors: ["Forces them to buy at once", "Raises their taxes", "Hides product information"], explanation: "Advertising educates consumers about products, uses and prices.", difficulty: "MEDIUM" },
  { text: "A short catchy phrase like 'Good to the last drop' is a", correct: "Slogan", distractors: ["Jingle", "Coupon", "Billboard"], explanation: "Memorable short phrases are slogans; tunes are jingles.", difficulty: "EASY" },
  { text: "Radio is a powerful advertising medium in Nigeria mainly because it", correct: "Is cheap, wide-reaching and suits non-literate listeners", distractors: ["Shows moving pictures", "Can be kept for reference", "Is read slowly at leisure"], explanation: "Radio's low cost and reach to illiterate audiences make it very effective.", difficulty: "MEDIUM" },
  { text: "Mass advertising that enables large-scale production can reduce unit cost, and this benefit may be passed to consumers as", correct: "Lower prices", distractors: ["Higher taxes", "Fewer choices", "Lower quality"], explanation: "Mass markets from advertising support mass production and lower unit costs.", difficulty: "HARD" },
];

// ═══════════════════════════════════════════════════════════════════════
// 12. Communication
// ═══════════════════════════════════════════════════════════════════════
const P_COMM = [
  ["Communication", "the process of passing information from one person or place to another"],
  ["Postal services", "the services the post office provides for letters, parcels and remittances"],
  ["Courier services", "private firms that deliver letters and parcels quickly with proof of delivery"],
  ["Telecommunication", "communication over a distance by wire, radio or satellite"],
  ["Electronic mail", "the sending of messages between computers over a network"],
  ["Fax", "a device that transmits exact copies of documents over telephone lines"],
  ["Registered mail", "a postal service that records and compensates for the loss of valuable letters"],
  ["Poste restante", "a postal arrangement in which letters are kept at the post office until called for"],
  ["Postal order", "an instrument for sending small sums of money through the post"],
  ["Money order", "an instrument for sending larger sums of money through the post than a postal order allows"],
  ["Cash on delivery", "a postal service in which the post office collects payment for goods before handing them over"],
  ["Express mail", "a fast premium postal service for urgent letters and parcels"],
  ["Recorded delivery", "a cheap postal service that gives proof of posting without compensation"],
  ["Video conferencing", "a live link that lets people in different places see and hear one another"],
  ["Intercom", "an internal telephone system linking offices within one building"],
  ["Satellite communication", "the relaying of signals worldwide through orbiting satellites"],
  ["Telex", "a teleprinter service that sends typed messages between subscribers"],
  ["Bulk posting", "a discounted postal arrangement for firms posting large numbers of letters"],
  ["Postage stamp", "the label affixed to a letter as evidence of payment of postage"],
  ["Parcel post", "the postal service for sending packages and goods"],
  ["Internet", "a worldwide network of linked computers for sharing information"],
  ["Feedback", "the receiver's response that confirms a message was understood"],
  ["GSM", "the mobile telephone network widely used for business calls in Nigeria"],
];
const HQ_COMM = [
  { text: "To send N800 to a friend through the post office, the best instrument is a", correct: "Postal order", distractors: ["Money order", "Cheque", "Bill of exchange"], explanation: "Small remittances travel safely by postal order.", difficulty: "EASY" },
  { text: "A firm wants documents delivered to London before 9 a.m. tomorrow with proof of delivery. It should use", correct: "A courier service", distractors: ["Poste restante", "Bulk posting", "Ordinary mail"], explanation: "Fast, tracked, door-to-door delivery abroad is the courier service.", difficulty: "MEDIUM" },
  { text: "A jeweller posts a ring worth N200,000 and wants compensation if it is lost. He should use", correct: "Registered mail", distractors: ["Ordinary letter post", "Poste restante", "Hand delivery only"], explanation: "Registered mail records the item and compensates for loss.", difficulty: "MEDIUM" },
  { text: "A mail-order seller wants the post office to collect payment from buyers before goods are handed over. The suitable service is", correct: "Cash on delivery", distractors: ["Poste restante", "Registered mail", "Bulk posting"], explanation: "Under cash on delivery, the post office collects payment before releasing goods.", difficulty: "HARD" },
  { text: "A legal firm needs an exact copy of a signed contract sent to a branch office within the hour. The appropriate device is the", correct: "Fax", distractors: ["Intercom", "Public address system", "Loudspeaker"], explanation: "The fax transmits exact copies of documents down a telephone line.", difficulty: "MEDIUM" },
  { text: "A company with directors in Lagos, Abuja and London holds a live meeting in which all see and hear one another. They are using", correct: "Video conferencing", distractors: ["Telex", "Poste restante", "Registered mail"], explanation: "Live sight-and-sound meetings between distant places are video conferencing.", difficulty: "MEDIUM" },
  { text: "Which of the following is a role of communication in business?", correct: "It links buyers and sellers and speeds up transactions", distractors: ["It replaces all production processes", "It fixes prices by law", "It eliminates the need for transport entirely"], explanation: "Communication connects the parties to trade and accelerates business decisions.", difficulty: "HARD" },
  { text: "A traveller with no fixed address asks his friends to send letters to the post office where he will collect them. This service is", correct: "Poste restante", distractors: ["Registered mail", "Cash on delivery", "Bulk posting"], explanation: "Letters held at the post office until called for are poste restante.", difficulty: "MEDIUM" },
  { text: "An advantage of courier services over ordinary postal services is", correct: "Speed, tracking and door-to-door delivery", distractors: ["Lower cost per letter always", "Exemption from customs duties", "Delivery only to post office boxes"], explanation: "Couriers win on speed, tracking and delivery to the door.", difficulty: "MEDIUM" },
  { text: "The agency that provides postal services in Nigeria is", correct: "NIPOST", distractors: ["NAFDAC", "SON", "FCCPC"], explanation: "The Nigerian Postal Service (NIPOST) runs the nation's post offices.", difficulty: "EASY" },
  { text: "The main difference between express mail and ordinary mail is that express mail is", correct: "Faster but costlier", distractors: ["Slower but cheaper", "Free of charge", "Used for parcels only"], explanation: "Express mail buys speed at a premium price.", difficulty: "MEDIUM" },
  { text: "The worldwide computer network used for cheap instant business messages is the", correct: "Internet", distractors: ["Intercom", "Telex", "Fax"], explanation: "The internet links computers worldwide for instant communication.", difficulty: "EASY" },
  { text: "Office staff who dial one another within the same building use the", correct: "Intercom", distractors: ["Satellite phone", "Postal order", "Money order"], explanation: "Internal office telephony runs on the intercom system.", difficulty: "EASY" },
  { text: "Which of the following is NOT a postal service?", correct: "Standing order", distractors: ["Registered mail", "Cash on delivery", "Poste restante"], explanation: "A standing order is a commercial bank service, not a postal service.", difficulty: "HARD" },
  { text: "A typed message sent from one subscriber's teleprinter to another is sent by", correct: "Telex", distractors: ["Fax", "Email", "Courier"], explanation: "The teleprinter exchange service is telex.", difficulty: "MEDIUM" },
  { text: "Firms that post thousands of identical letters monthly enjoy reduced rates under", correct: "Bulk posting", distractors: ["Poste restante", "Registered mail", "Cash on delivery"], explanation: "Bulk posting gives discounts on very large regular postings.", difficulty: "MEDIUM" },
  { text: "The small label stuck on a letter to show postage has been paid is the", correct: "Postage stamp", distractors: ["Coupon", "Cover note", "Indent"], explanation: "The postage stamp is the evidence of pre-paid postage.", difficulty: "EASY" },
  { text: "The response a manager receives that confirms his message was understood is called", correct: "Feedback", distractors: ["Encoding", "Packaging", "Remittance"], explanation: "The receiver's confirming response is feedback in communication.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 13. Consumer Protection
// ═══════════════════════════════════════════════════════════════════════
const P_CP = [
  ["Consumer rights", "the entitlements of buyers to safety, information, choice, redress and education"],
  ["Consumerism", "the organized effort of consumers to protect their own interests"],
  ["Right to safety", "the consumer right to be protected against goods that endanger health or life"],
  ["Right to information", "the consumer right to know the contents, weight, price and uses of goods"],
  ["Right to choose", "the consumer right to select from a range of goods at competitive prices"],
  ["Right to be heard", "the consumer right to complain and have grievances considered"],
  ["Right to redress", "the consumer right to compensation or replacement for faulty goods"],
  ["Right to consumer education", "the consumer right to acquire knowledge and skills for informed buying"],
  ["Right to a healthy environment", "the consumer right to live and work in an environment that supports well-being"],
  ["Warranty", "a written guarantee that a product will perform as promised"],
  ["Standardization", "the setting of uniform specifications that goods must meet"],
  ["SON", "the agency that enforces industrial standards and certifies product quality in Nigeria"],
  ["NAFDAC", "the agency that regulates food, drugs, cosmetics and related products in Nigeria"],
  ["FCCPC", "the commission that protects consumers from unfair trade practices and promotes competition"],
  ["Expiry date", "the date after which a product should not be used or consumed"],
  ["Boycott", "a refusal by consumers to buy a firm's goods in order to force a change"],
  ["Consumer association", "an organized body through which consumers protect their common interests"],
  ["Recall", "a seller's public request that buyers return faulty goods for correction"],
  ["Labelling", "the marking of packages with the contents, weight and directions for use"],
  ["Misleading advertisement", "an advertisement that deceives consumers about a product"],
  ["Counterfeit", "an imitation of a product passed off as the genuine article"],
  ["Monopoly", "a market situation in which one seller controls the supply of a good"],
];
const HQ_CP = [
  { text: "A pharmacy sells fake malaria drugs. The agency that should investigate is", correct: "NAFDAC", distractors: ["SON", "NDIC", "Nigerian Ports Authority"], explanation: "NAFDAC regulates foods, drugs and related products.", difficulty: "MEDIUM" },
  { text: "Bags of cement that crumble below standard are sold in the market. Consumers should report to", correct: "SON", distractors: ["NAFDAC", "NIPOST", "Central Bank of Nigeria"], explanation: "SON enforces product standards such as cement specifications.", difficulty: "MEDIUM" },
  { text: "A telecom provider charges customers for services not rendered. The commission that handles such unfair practices is", correct: "FCCPC", distractors: ["SON", "NAFDAC", "Nigerian Ports Authority"], explanation: "FCCPC tackles unfair trade practices and protects consumers.", difficulty: "MEDIUM" },
  { text: "A shop refuses to replace a faulty fridge bought two days earlier. The consumer right violated is the right to", correct: "Redress", distractors: ["Safety", "Choice", "Information"], explanation: "Refund, replacement or repair for faulty goods is the right to redress.", difficulty: "MEDIUM" },
  { text: "A canned food carries no list of ingredients or weight. The right violated is the right to", correct: "Information", distractors: ["Redress", "Safety", "Consumer education"], explanation: "Buyers must know contents and weight — the right to information.", difficulty: "MEDIUM" },
  { text: "A local monopoly forces customers to buy only its brand of gas. The right violated is the right to", correct: "Choose", distractors: ["Be heard", "Redress", "Safety"], explanation: "Forcing one brand destroys the consumer's right to choose.", difficulty: "MEDIUM" },
  { text: "A blender carries a written promise that it will be repaired free of charge for two years. This promise is a", correct: "Warranty", distractors: ["Premium", "Coupon", "Tariff"], explanation: "A written performance guarantee is a warranty.", difficulty: "MEDIUM" },
  { text: "Consumers need protection mainly because", correct: "They are individually weak, ignorant and scattered", distractors: ["They are always richer than sellers", "The law forbids complaints", "Sellers are always honest"], explanation: "The consumer's ignorance and weakness against organized sellers justify protection.", difficulty: "HARD" },
  { text: "Consumers stop buying bread from a bakery that shortens its loaves. Their action is a", correct: "Boycott", distractors: ["Hoard", "Franchise", "Subsidy"], explanation: "A concerted refusal to buy is a boycott.", difficulty: "MEDIUM" },
  { text: "Before buying a drug, a careful consumer checks the pack for the", correct: "NAFDAC registration number and expiry date", distractors: ["Manufacturer's bank account", "Stock exchange listing", "Warehouse receipt"], explanation: "Genuine drugs carry a NAFDAC number and a valid expiry date.", difficulty: "EASY" },
  { text: "Setting one uniform specification for all cement produced in Nigeria is called", correct: "Standardization", distractors: ["Branding", "Labelling", "Advertising"], explanation: "Uniform specifications are standardization.", difficulty: "MEDIUM" },
  { text: "The marking of a food package with its contents, weight and directions for use is", correct: "Labelling", distractors: ["Standardization", "Bonding", "Freighting"], explanation: "Marking packages with contents and directions is labelling.", difficulty: "MEDIUM" },
  { text: "The body that took over the functions of the former Consumer Protection Council is", correct: "FCCPC", distractors: ["NAFDAC", "SON", "Central Bank of Nigeria"], explanation: "The Federal Competition and Consumer Protection Commission succeeded the CPC.", difficulty: "MEDIUM" },
  { text: "A medicine pack states a date after which the drug must not be taken. That date is the", correct: "Expiry date", distractors: ["Manufacture date alone", "Cover date", "Indent date"], explanation: "Products must not be consumed after their expiry date.", difficulty: "EASY" },
  { text: "Which of the following is a remedy available to an aggrieved consumer?", correct: "Refund, replacement or repair of the faulty goods", distractors: ["Imprisonment of the consumer", "Increased purchase of the same goods", "Forfeiture of the goods to the seller"], explanation: "Redress takes the form of refund, replacement, repair or compensation.", difficulty: "MEDIUM" },
  { text: "An imitation wristwatch sold as the genuine brand is a", correct: "Counterfeit", distractors: ["Coupon", "Warranty", "Premium"], explanation: "An imitation passed off as genuine is a counterfeit.", difficulty: "EASY" },
  { text: "Consumers protect themselves collectively mainly through", correct: "Consumer associations and education", distractors: ["Hiding their complaints", "Buying more expensively", "Encouraging monopolies"], explanation: "Organized consumerism — associations, complaints and education — protects buyers.", difficulty: "HARD" },
  { text: "A television advert claims a herbal cure works for all diseases. This is an example of", correct: "A misleading advertisement", distractors: ["Informative advertising", "Reminder advertising", "Publicity for science"], explanation: "False or exaggerated claims make an advertisement misleading.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 14. Credit and Hire Purchase
// ═══════════════════════════════════════════════════════════════════════
const P_CRED = [
  ["Credit", "the practice of obtaining goods or services now and paying for them later"],
  ["Trade credit", "credit given by one business to another in the ordinary course of trade"],
  ["Consumer credit", "credit given to individuals for the purchase of goods for personal use"],
  ["Credit instrument", "a document used to obtain, transfer or acknowledge credit"],
  ["IOU", "a written acknowledgment of a debt"],
  ["Promissory note", "a written and signed promise to pay a stated sum on a given date"],
  ["Bill of exchange", "an unconditional order by the creditor requiring the debtor to pay a stated sum on a fixed date"],
  ["Credit card", "a card that allows its holder to buy goods and settle the bill later"],
  ["Hire purchase", "a system in which goods are paid for in instalments while being hired, ownership passing at the last payment"],
  ["Hirer", "the person who obtains goods under hire purchase and pays the instalments"],
  ["Hire-purchase owner", "the party under hire purchase who owns the goods until the final instalment is paid"],
  ["Down payment", "the initial payment made at the beginning of a hire purchase agreement"],
  ["Instalment", "each of the periodic payments under a hire purchase agreement"],
  ["Repossession", "the taking back of hired goods by the owner when the hirer defaults"],
  ["Credit sale", "a sale in which goods are delivered at once but payment is made later"],
  ["Hire purchase price", "the total of the deposit and all instalments paid for goods under hire purchase"],
  ["Cash price", "the lower price paid when goods are bought outright with immediate payment"],
  ["Mortgage", "a loan secured on land or buildings"],
  ["Leasing", "obtaining the use of equipment by paying rent without acquiring ownership"],
  ["Guarantor", "a person who promises to pay if the debtor defaults"],
  ["Deferred payment", "a purchase arrangement in which payment is postponed to a future date"],
  ["Bad debt", "a debt that cannot be recovered"],
  ["Credit rating", "an assessment of a borrower's ability to repay"],
  ["Interest", "the charge paid for the use of borrowed money"],
  ["Part payment", "a payment that covers only part of the amount owed"],
  ["Credit limit", "the maximum amount a lender allows a borrower to owe"],
];
const HQ_CRED = [
  { text: "The main difference between hire purchase and credit sale is that under hire purchase", correct: "Ownership passes to the buyer only at the last instalment", distractors: ["Payment is made before delivery", "The price is always lower", "No contract exists between parties"], explanation: "In hire purchase the hirer merely hires until the final payment; in credit sale ownership passes at once.", difficulty: "HARD" },
  { text: "Under a credit sale agreement, ownership of the goods passes to the buyer", correct: "Immediately on delivery", distractors: ["At the final payment", "After one year", "Never at all"], explanation: "Credit sale transfers ownership on delivery, with payment merely deferred.", difficulty: "MEDIUM" },
  { text: "A hirer stops paying instalments. The owner's normal remedy is to", correct: "Repossess the goods", distractors: ["Sue the retailer's customers", "Destroy the goods", "Raise the cash price"], explanation: "Since goods are still the owner's, default permits repossession.", difficulty: "MEDIUM" },
  { text: "The hire purchase price is higher than the cash price because it", correct: "Includes interest and administrative charges", distractors: ["Includes customs duty only", "Excludes the deposit", "Is fixed by the stock exchange"], explanation: "Instalment buying adds interest and handling charges to the cash price.", difficulty: "HARD" },
  { text: "A television has a cash price of N120,000. Under hire purchase it is sold for a deposit of N24,000 plus 18 monthly instalments of N7,000. The hire purchase price is", correct: 150000, wrongs: [126000, 130000, 144000], explanation: "HP price = 24,000 + (18 × 7,000) = 24,000 + 126,000 = N150,000.", difficulty: "MEDIUM" },
  { text: "A freezer's hire purchase price is N150,000 while its cash price is N120,000. The extra cost of buying on hire purchase is", correct: 30000, wrongs: [18000, 24000, 26000], explanation: "Extra cost = 150,000 − 120,000 = N30,000, the interest and charges.", difficulty: "MEDIUM" },
  { text: "A buyer pays a deposit of 20% of the cash price of N250,000. The deposit is", correct: 50000, wrongs: [20000, 75000, 125000], explanation: "Deposit = 20% × 250,000 = N50,000.", difficulty: "EASY" },
  { text: "The parties to a hire purchase agreement are the hirer, the owner and sometimes a", correct: "Guarantor", distractors: ["Stockbroker", "Auctioneer", "Consignee"], explanation: "A guarantor may stand behind the hirer's instalments.", difficulty: "MEDIUM" },
  { text: "One advantage of hire purchase to the consumer is that he", correct: "Enjoys immediate use of the goods while paying gradually", distractors: ["Pays less than the cash price", "Owns the goods from day one", "Avoids all risks of repossession"], explanation: "HP gives immediate use with payment spread over time.", difficulty: "MEDIUM" },
  { text: "One disadvantage of hire purchase to the seller is", correct: "The risk of bad debts and costly repossessions", distractors: ["Receipt of all money at once", "Absence of paperwork", "Freedom from legal regulation"], explanation: "Sellers on HP suffer defaults, repossession costs and heavy record-keeping.", difficulty: "HARD" },
  { text: "A wholesaler allows a retailer 30 days to pay for goods supplied. The retailer enjoys", correct: "Trade credit", distractors: ["Consumer credit", "Mortgage", "Leasing"], explanation: "Credit between businesses in the course of trade is trade credit.", difficulty: "EASY" },
  { text: "In a bill of exchange, the party ordered to pay is the", correct: "Drawee", distractors: ["Drawer", "Endorser", "Hirer"], explanation: "The creditor draws the bill; the drawee (debtor) is ordered to pay.", difficulty: "MEDIUM" },
  { text: "A document in which the debtor himself promises to pay a named sum on a fixed date is a", correct: "Promissory note", distractors: ["Bill of exchange", "Credit note", "Debit note"], explanation: "A promissory note is the debtor's own promise to pay.", difficulty: "EASY" },
  { text: "A customer who buys goods today and pays next month using a card issued by his bank is using a", correct: "Credit card", distractors: ["Debit card", "Postal order", "Warehouse receipt"], explanation: "Buy-now-pay-later through a card is the credit card.", difficulty: "MEDIUM" },
  { text: "A company that needs trucks but does not want to own them may obtain their use by paying periodic rent under a", correct: "Lease", distractors: ["Mortgage", "Esusu", "Bond"], explanation: "Renting equipment without ownership is leasing.", difficulty: "MEDIUM" },
  { text: "A house buyer who cannot pay at once borrows from a bank using the house as security. This is a", correct: "Mortgage", distractors: ["Overdraft", "Hire purchase", "Leasing"], explanation: "A loan secured on land or buildings is a mortgage.", difficulty: "MEDIUM" },
  { text: "Why do sellers grant credit to customers?", correct: "To increase sales and remain competitive", distractors: ["To reduce their profits deliberately", "To obey the stock exchange", "To avoid paying taxes"], explanation: "Credit attracts customers and raises sales in a competitive market.", difficulty: "MEDIUM" },
  { text: "Which of the following is a credit instrument?", correct: "Promissory note", distractors: ["Bill of lading", "Dock warrant", "Airway bill"], explanation: "Promissory notes, bills of exchange and IOUs are credit instruments; carriage documents are not.", difficulty: "MEDIUM" },
  { text: "The assessment of how likely a borrower is to repay is called his", correct: "Credit rating", distractors: ["Credit note", "Turnover", "Margin"], explanation: "A borrower's repayment standing is his credit rating.", difficulty: "MEDIUM" },
  { text: "Buying on credit can harm a careless consumer by", correct: "Leading him into debts beyond his income", distractors: ["Reducing the prices he pays", "Increasing his savings", "Raising his salary"], explanation: "Credit temptation can push spending past income into debt.", difficulty: "MEDIUM" },
];

// ═══════════════════════════════════════════════════════════════════════
// 15. Stock Exchange
// ═══════════════════════════════════════════════════════════════════════
const P_SE = [
  ["Stock exchange", "an organized market where existing securities are bought and sold"],
  ["Securities", "documents representing financial claims such as shares, bonds and debentures"],
  ["Shares", "units into which the ownership capital of a company is divided"],
  ["Ordinary shares", "shares that carry voting rights and receive dividends after preference shares"],
  ["Preference shares", "shares that receive a fixed dividend before any dividend is paid to ordinary shares"],
  ["Debenture", "a document acknowledging a company's loan at a fixed rate of interest"],
  ["Bond", "a long-term loan certificate issued by a government or a company"],
  ["Stockbroker", "a licensed agent who buys and sells securities on the exchange for clients"],
  ["Jobber", "a dealer on the exchange who buys and sells securities on his own account"],
  ["Bull", "a speculator who buys shares expecting their prices to rise"],
  ["Bear", "a speculator who sells shares expecting their prices to fall"],
  ["Stag", "a speculator who applies for new shares hoping to resell them quickly at a profit"],
  ["Dividend", "the part of a company's profit shared among its shareholders"],
  ["Fixed interest", "the constant return paid on debentures regardless of the company's profit"],
  ["Share certificate", "a document that evidences a shareholder's ownership of shares"],
  ["Listing", "the admission of a company's securities for trading on the stock exchange"],
  ["New issue", "securities offered to the public for the first time"],
  ["Rights issue", "an offer of new shares to existing shareholders in proportion to their holdings"],
  ["Capital market", "the market for long-term funds such as shares and bonds"],
  ["SEC", "the government commission that regulates the Nigerian capital market"],
  ["Nigerian Exchange", "the organized market in Nigeria where shares, bonds and debentures are traded"],
  ["Prospectus", "a public document inviting the public to subscribe for a company's shares"],
  ["Shareholding spread", "the listing requirement that a company's shares be held by a reasonable number of the public"],
  ["Audited accounts", "financial statements checked and confirmed by independent accountants, required for listing"],
  ["Capital gain", "the profit made when a security is sold for more than it was bought"],
  ["Portfolio", "the collection of securities held by an investor"],
  ["Equity", "another name for ordinary shares"],
];
const HQ_SE = [
  { text: "A speculator who buys shares because he expects their prices to rise is a", correct: "Bull", distractors: ["Bear", "Stag", "Jobber"], explanation: "Bulls buy for a rise; bears sell for a fall.", difficulty: "MEDIUM" },
  { text: "A speculator who sells shares expecting prices to fall is a", correct: "Bear", distractors: ["Bull", "Stag", "Broker"], explanation: "A bear sells hoping to buy back cheaper after the fall.", difficulty: "MEDIUM" },
  { text: "Chief Ada applies for all the shares in a new issue and sells them at once for a quick profit. She is a", correct: "Stag", distractors: ["Bear", "Bull", "Jobber"], explanation: "Subscribing to new issues for immediate resale at a profit is stag speculation.", difficulty: "HARD" },
  { text: "Companies list their shares on the stock exchange mainly to", correct: "Raise long-term capital from the public", distractors: ["Avoid paying all taxes", "Hide their accounts", "Dismiss their workers"], explanation: "Listing opens the door to public long-term capital.", difficulty: "MEDIUM" },
  { text: "Which of the following is a function of the stock exchange?", correct: "It provides a continuous market where securities can be converted to cash", distractors: ["It fixes the prices of goods in shops", "It issues currency notes", "It grants import licences"], explanation: "The exchange gives securities liquidity through a continuous market.", difficulty: "HARD" },
  { text: "The main difference between a shareholder and a debenture holder is that the debenture holder", correct: "Is a creditor who receives fixed interest", distractors: ["Owns part of the company", "Votes at meetings", "Shares in profits as dividends"], explanation: "Debenture holders lend money as creditors with fixed interest; shareholders own the company.", difficulty: "HARD" },
  { text: "Which security receives its dividend first?", correct: "Preference shares", distractors: ["Ordinary shares", "Debentures", "Deferred shares"], explanation: "Debentures earn interest, not dividends; among shares, preference shares receive dividend first.", difficulty: "MEDIUM" },
  { text: "An investor who wants to buy or sell shares on the exchange must go through a", correct: "Stockbroker", distractors: ["Jobber", "Bull", "Actuary"], explanation: "Only licensed brokers may trade on the exchange for investors.", difficulty: "EASY" },
  { text: "The body that regulates the Nigerian capital market and protects investors is the", correct: "Securities and Exchange Commission", distractors: ["Central Bank of Nigeria", "Corporate Affairs Commission", "Nigerian Ports Authority"], explanation: "SEC regulates the capital market; CBN governs banking.", difficulty: "MEDIUM" },
  { text: "A dealer who buys and sells securities on his own account on the trading floor is a", correct: "Jobber", distractors: ["Stag", "Broker", "Bear"], explanation: "Jobbers trade for their own account, creating the market; brokers act for clients.", difficulty: "MEDIUM" },
  { text: "A company offers new shares to its existing shareholders in proportion to their holdings. This is a", correct: "Rights issue", distractors: ["New issue", "Prospectus", "Bond"], explanation: "Pro-rata offers to existing shareholders are rights issues.", difficulty: "MEDIUM" },
  { text: "A company declares a dividend of 8% on its N1 ordinary shares. A holder of 5,000 shares receives", correct: 400, wrongs: [40, 800, 4000], explanation: "8% of N1 = N0.08 per share; 5,000 × 0.08 = N400.", difficulty: "MEDIUM" },
  { text: "Which of the following is a requirement for listing on the stock exchange?", correct: "A minimum number of shareholders and published audited accounts", distractors: ["A guarantee of fixed dividends", "Ownership by the government", "Exemption from all taxes"], explanation: "Listing demands a shareholder spread and audited, published accounts.", difficulty: "HARD" },
  { text: "The market for long-term funds is the", correct: "Capital market", distractors: ["Money market", "Labour market", "Black market"], explanation: "Long-term securities trade in the capital market; short-term funds in the money market.", difficulty: "MEDIUM" },
  { text: "The market where already issued shares are traded among investors is the", correct: "Secondary market", distractors: ["Primary market", "Labour market", "Black market"], explanation: "Second-hand dealing in existing securities is the secondary market.", difficulty: "EASY" },
  { text: "The document that invites the public to subscribe for a new company's shares is the", correct: "Prospectus", distractors: ["Share certificate", "Debenture", "Coupon"], explanation: "The prospectus is the public invitation to subscribe.", difficulty: "MEDIUM" },
  { text: "An investor who bought shares at N10 and sold them at N15 made a", correct: "Capital gain", distractors: ["Dividend", "Rent", "Wage"], explanation: "Profit from selling a security above its purchase price is a capital gain.", difficulty: "MEDIUM" },
  { text: "The stock exchange protects investors mainly by", correct: "Setting rules and vetting listed companies", distractors: ["Guaranteeing profits to all investors", "Fixing the price of every share", "Lending money to brokers"], explanation: "Listing rules, vetting and disclosure requirements shield investors.", difficulty: "HARD" },
];

// ═══════════════════════════════════════════════════════════════════════
// Subject-wide pair pool (fallback distractor source for pairQuestions)
// ═══════════════════════════════════════════════════════════════════════
const POOL = [
  ...P_INTRO, ...P_HOME, ...P_MID, ...P_FOREIGN, ...P_DOC, ...P_BU, ...P_BANK,
  ...P_INS, ...P_TRANS, ...P_WARE, ...P_ADV, ...P_COMM, ...P_CP, ...P_CRED, ...P_SE,
];

// ── generate ──────────────────────────────────────────────────────────
export function generate() {
  const out = [];
  out.push(...buildTopic(rng, T_INTRO, P_INTRO, POOL, HQ_INTRO));
  out.push(...buildTopic(rng, T_HOME, P_HOME, POOL, HQ_HOME));
  out.push(...buildTopic(rng, T_MID, P_MID, POOL, HQ_MID));
  out.push(...buildTopic(rng, T_FOREIGN, P_FOREIGN, POOL, HQ_FOREIGN));
  out.push(...buildTopic(rng, T_DOC, P_DOC, POOL, HQ_DOC));
  out.push(...buildTopic(rng, T_BU, P_BU, POOL, HQ_BU));
  out.push(...buildTopic(rng, T_BANK, P_BANK, POOL, HQ_BANK));
  out.push(...buildTopic(rng, T_INS, P_INS, POOL, HQ_INS));
  out.push(...buildTopic(rng, T_TRANS, P_TRANS, POOL, HQ_TRANS));
  out.push(...buildTopic(rng, T_WARE, P_WARE, POOL, HQ_WARE));
  out.push(...buildTopic(rng, T_ADV, P_ADV, POOL, HQ_ADV));
  out.push(...buildTopic(rng, T_COMM, P_COMM, POOL, HQ_COMM));
  out.push(...buildTopic(rng, T_CP, P_CP, POOL, HQ_CP));
  out.push(...buildTopic(rng, T_CRED, P_CRED, POOL, HQ_CRED));
  out.push(...buildTopic(rng, T_SE, P_SE, POOL, HQ_SE));
  return out;
}
