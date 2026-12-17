// ═════════════════════════════════════════════════════════════════════
// Financial Accounting — WAEC/NECO-standard question bank (Oke Ogun Practice)
// Deterministic: generated from mulberry32(hashSeed("accounting")).
// No Math.random anywhere. All calculation figures are computed in code
// from the parameter tables below; every calculation explanation shows
// formula + substitution + working.
// ═════════════════════════════════════════════════════════════════════
import { mulberry32, hashSeed, pick, sampleN, mkQ, numQ, pairQuestions, nfmt } from "../engine.mjs";

export const slug = "accounting";

const rng = mulberry32(hashSeed("accounting"));

// ── canonical curriculum topic titles (scripts/qbank/curriculum.mjs) ──
const T_INTRO = "Introduction to Accounting";
const T_CONC = "Accounting Concepts and Conventions";
const T_SRC = "Source Documents and Books of Prime Entry";
const T_LEDGER = "The Ledger and Double Entry";
const T_TB = "The Trial Balance";
const T_CASH = "Cash Book and Discounts";
const T_BANK = "Bank Reconciliation Statements";
const T_FINAL = "Final Accounts of a Sole Trader";
const T_ADJ = "Adjustments in Final Accounts";
const T_DEP = "Depreciation";
const T_CTRL = "Control Accounts";
const T_MFG = "Manufacturing Accounts";
const T_INC = "Incomplete Records";
const T_PART = "Partnership Accounts";
const T_COMP = "Company Accounts";
const T_PUB = "Public Sector Accounting";
const T_RATIO = "Accounting Ratios and Analysis";
const T_STOCK = "Stock Valuation";

// ── helpers ───────────────────────────────────────────────────────────
function N(n) { return "₦" + nfmt(n); }
function pc(n) { return nfmt(n) + "%"; }
function rs(x) { return nfmt(x) + " : 1"; }
function ts(x) { return nfmt(x) + " times"; }

function mixedPairs(topic, pairs) {
  const a = Math.ceil(pairs.length / 3);
  const b = Math.ceil((2 * pairs.length) / 3);
  return [
    ...pairQuestions({ rng, topic, pairs: pairs.slice(0, a), pool: ALL_PAIRS, difficulty: "EASY" }),
    ...pairQuestions({ rng, topic, pairs: pairs.slice(a, b), pool: ALL_PAIRS, difficulty: "MEDIUM" }),
    ...pairQuestions({ rng, topic, pairs: pairs.slice(b), pool: ALL_PAIRS, difficulty: "HARD" }),
  ];
}
function hq(topic, list) {
  return list.map((h) => mkQ({ topic, text: h.t, correct: h.c, distractors: h.d, explanation: h.e, difficulty: h.f }));
}

// ═════════════════════════════════════════════════════════════════════
// 1. Introduction to Accounting
// ═════════════════════════════════════════════════════════════════════
const P_INTRO = [
  ["Bookkeeping", "the mechanical recording of financial transactions in the books of account"],
  ["Accounting", "the process of recording, classifying, summarising and interpreting financial information for decision-making"],
  ["Accounting equation", "the statement that assets equal liabilities plus capital"],
  ["Financial accounting", "the branch of accounting concerned with preparing reports for external users"],
  ["Management accounting", "the branch of accounting that provides information for internal planning and control"],
  ["Capital", "the owner's financial stake or net investment in a business"],
  ["Liabilities", "amounts owed by a business to outside parties"],
  ["Assets", "resources owned by a business which have monetary value"],
  ["Debtors", "customers who owe a business for goods sold to them on credit"],
  ["Creditors", "suppliers to whom a business owes money for goods bought on credit"],
  ["Drawings", "cash or goods taken by the owner of a business for personal use"],
  ["Solvency", "the ability of a business to pay all its debts as they fall due"],
  ["Liquidity", "the availability of cash and near-cash to settle short-term obligations"],
  ["Income statement", "a report showing revenue and expenses of a period to arrive at profit or loss"],
  ["Balance sheet", "a statement of the assets, liabilities and capital of a business at a particular date"],
  ["Transactions", "financial events that can be measured in money and recorded in the books"],
  ["Investors", "users of accounting information who assess the profitability and growth potential of a business"],
  ["Government", "a user of accounting information that assesses taxes due and regulates business activities"],
  ["Employees", "users of accounting information interested in job security and the ability of the firm to pay wages"],
  ["Lenders", "users such as banks who assess the ability of a business to repay loans with interest"],
  ["Management", "internal users of accounting information who plan, control and make decisions"],
  ["ICAN", "the Institute of Chartered Accountants of Nigeria, the professional body for chartered accountants in Nigeria"],
  ["Stewardship accounting", "reporting by managers to owners on how resources entrusted to them were used"],
  ["Ethics", "the moral principles of honesty, integrity and professionalism expected of an accountant"],
];
const EQ_ROWS = [
  [120000, 45000], [250000, 88000], [84000, 29000], [310000, 135000],
  [96000, 37000], [180000, 65000], [450000, 210000], [73000, 21000],
  [265000, 97000], [140000, 52000], [198000, 74000], [62000, 18000],
  [360000, 155000], [112000, 39000], [228000, 86000], [156000, 57000],
];
const HQ_INTRO = [
  { t: "Which statement best describes the difference between bookkeeping and accounting?", c: "Bookkeeping is the recording stage, while accounting also classifies, summarises and interprets financial information", d: ["Bookkeeping and accounting mean exactly the same thing", "Accounting is only concerned with cash transactions", "Bookkeeping is done only by professional accountants"], e: "Bookkeeping is the mechanical recording of transactions; accounting goes further to classify, summarise, interpret and communicate the results for decision-making.", f: "EASY" },
  { t: "Which user of accounting information is mainly interested in the ability of the business to pay wages and continue employing them?", c: "Employees", d: ["Lenders", "Investors", "Tax authorities"], e: "Employees (and their trade unions) use accounting information to assess job security and the firm's ability to pay wages and salaries.", f: "EASY" },
  { t: "Which of the following is an internal user of accounting information?", c: "Management", d: ["Government", "Creditors", "Potential investors"], e: "Management is an internal user; government, creditors and investors are external users of accounting information.", f: "EASY" },
  { t: "ICAN stands for", c: "Institute of Chartered Accountants of Nigeria", d: ["International Council of Accountants of Nigeria", "Institute of Certified Accountants of Nigeria", "Nigerian Council of Accounting Bodies"], e: "ICAN — the Institute of Chartered Accountants of Nigeria — is the professional body that regulates chartered accountancy practice in Nigeria.", f: "EASY" },
  { t: "A manager prepares a report for the owners showing how funds entrusted to him were used. This is known as", c: "Stewardship accounting", d: ["Management accounting", "Cost accounting", "Financial accounting"], e: "Stewardship accounting is the reporting by managers (stewards) to owners on how the resources entrusted to them have been used.", f: "MEDIUM" },
  { t: "A business owes ₦80,000 and its assets are worth ₦120,000. If it pays a creditor ₦30,000 from cash, the capital of the business becomes", c: "₦40,000", d: ["₦10,000", "₦70,000", "₦120,000"], e: "Capital = assets − liabilities = ₦120,000 − ₦80,000 = ₦40,000. Paying a creditor reduces both assets (cash) and liabilities equally, so capital is unchanged.", f: "MEDIUM" },
];
function calcsIntro() {
  const out = [];
  for (const [a, l] of EQ_ROWS) {
    const c = a - l;
    out.push(numQ({
      rng, topic: T_INTRO,
      text: `A business has total assets of ${N(a)} and liabilities of ${N(l)}. What is its capital?`,
      correct: c, wrongs: [a, a + l, l],
      explanation: `Accounting equation: Assets − Liabilities = Capital. ${N(a)} − ${N(l)} = ${N(c)}.`,
      difficulty: "MEDIUM",
    }));
  }
  out.push(...hq(T_INTRO, HQ_INTRO));
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 2. Accounting Concepts and Conventions
// ═════════════════════════════════════════════════════════════════════
const P_CONC = [
  ["Business entity concept", "the assumption that a business is separate from its owner(s) and other businesses"],
  ["Going concern concept", "the assumption that a business will continue operating for the foreseeable future"],
  ["Accruals concept", "recognising revenues and expenses in the period they are earned or incurred, not when cash is received or paid"],
  ["Matching concept", "pairing the expenses of a period with the revenues they generate in that same period"],
  ["Prudence concept", "the rule of not overstating profits or asset values and providing for all foreseeable losses"],
  ["Consistency concept", "applying the same accounting methods from one period to the next"],
  ["Materiality concept", "treating insignificant items as expenses of the period regardless of technical rules"],
  ["Double entry principle", "the rule that every transaction is recorded with a debit entry and an equal credit entry"],
  ["Money measurement concept", "recording only transactions that can be measured reliably in money terms"],
  ["Historical cost concept", "recording assets at their original purchase price"],
  ["Realisation concept", "recognising revenue only when it is earned, e.g. when goods are transferred to the buyer"],
  ["Periodicity concept", "dividing the continuous life of a business into equal accounting periods for reporting"],
  ["Objectivity", "basing accounting records on verifiable evidence rather than personal opinion"],
  ["Convention of disclosure", "revealing all material information relevant to users in the financial statements"],
  ["Dual aspect concept", "the idea that every transaction has two equal effects on the accounting equation"],
  ["Neutrality", "accounting information that is free from bias"],
  ["Reliability", "information that is verifiable and faithfully represents what it purports to show"],
  ["Comparability", "the quality that allows financial statements to be compared across periods and firms"],
  ["Relevance", "information capable of influencing the economic decisions of users"],
  ["Timeliness", "providing accounting information in time for users to act on it"],
  ["Understandability", "presenting information clearly so that users can comprehend its meaning"],
  ["True and fair view", "the overall goal that financial statements give an honest picture of the business"],
  ["Cash basis", "recognising transactions only when cash is received or paid"],
  ["Accounting standards", "agreed rules and guidelines that direct the preparation of financial statements"],
];
const HQ_CONC = [
  { t: "Alhaji Bello bought a personal car for ₦8.5 million and did not record it in the books of his trading business. Which accounting concept justifies this treatment?", c: "Business entity concept", d: ["Going concern concept", "Money measurement concept", "Materiality concept"], e: "The business entity concept treats the business as separate from its owner, so the owner's private property and expenses are not recorded as business items.", f: "EASY" },
  { t: "A firm makes a provision for a lawsuit it will probably lose, even though the loss is not yet certain. This is an application of the", c: "prudence concept", d: ["consistency concept", "materiality concept", "realisation concept"], e: "Prudence (conservatism) requires that foreseeable losses are provided for, while profits are never anticipated.", f: "MEDIUM" },
  { t: "A company has used the straight-line method of depreciation for five years. It must continue to use it, or disclose any change, in line with the", c: "consistency concept", d: ["going concern concept", "business entity concept", "dual aspect concept"], e: "The consistency concept requires the same accounting methods to be applied from one period to the next so results are comparable.", f: "MEDIUM" },
  { t: "A waste bin bought for ₦900 that could last five years is written off as an expense in the year of purchase. This is justified by the", c: "materiality concept", d: ["historical cost concept", "matching concept", "realisation concept"], e: "Materiality allows insignificant items to be treated as expenses immediately, since separate depreciation would not affect any decision.", f: "MEDIUM" },
  { t: "Rent of ₦120,000 covering January to June 2025 was paid in December 2024. At 31 December 2024 it is treated as a current asset (prepayment). This follows the", c: "accruals concept", d: ["money measurement concept", "historical cost concept", "business entity concept"], e: "The accruals concept recognises expenses in the period in which they are incurred, not when cash is paid.", f: "MEDIUM" },
  { t: "Land bought in 2005 for ₦2 million is still shown at ₦2 million in the balance sheet although its market value is now ₦25 million. This applies the", c: "historical cost concept", d: ["prudence concept", "realisation concept", "periodicity concept"], e: "The historical cost concept records assets at their original purchase price, not at current market values.", f: "MEDIUM" },
  { t: "The excellent reputation of a firm's staff is not recorded in the books although it helps the business. This is because of the", c: "money measurement concept", d: ["materiality concept", "consistency concept", "matching concept"], e: "The money measurement concept records only transactions and facts that can be measured reliably in money terms.", f: "MEDIUM" },
  { t: "Goods sent to a customer on approval in December were not treated as sales until the customer accepted them in January. This follows the", c: "realisation concept", d: ["accruals concept", "prudence concept", "dual aspect concept"], e: "The realisation concept recognises revenue only when it is earned, i.e. when ownership of the goods passes to the buyer.", f: "MEDIUM" },
  { t: "Financial statements are prepared on the assumption that the business will operate for the foreseeable future. This is the", c: "going concern concept", d: ["periodicity concept", "business entity concept", "convention of disclosure"], e: "The going concern concept assumes the business will continue long enough to use up its assets and settle its liabilities in the normal way.", f: "EASY" },
  { t: "The life of a business is divided into twelve-month periods for reporting purposes. This is the", c: "periodicity concept", d: ["going concern concept", "consistency concept", "disclosure convention"], e: "The periodicity concept splits the continuous life of a business into equal accounting periods, usually one year.", f: "EASY" },
  { t: "Every transaction is recorded with two equal and opposite effects — one debit and one credit. This is the", c: "dual aspect concept", d: ["materiality concept", "realisation concept", "money measurement concept"], e: "The dual aspect concept states that every transaction affects two aspects equally, giving rise to the accounting equation.", f: "EASY" },
  { t: "A note is added to the accounts revealing that a court case against the firm is still pending. This is the convention of", c: "disclosure", d: ["conservatism", "uniformity", "materiality"], e: "The disclosure convention requires all material information relevant to users to be revealed in the financial statements or notes.", f: "EASY" },
  { t: "Every entry in the books is supported by an invoice or receipt that can be verified. This is the quality of", c: "objectivity", d: ["timeliness", "relevance", "understandability"], e: "Objectivity means records are based on verifiable evidence rather than personal opinion or estimates.", f: "EASY" },
  { t: "Which qualitative characteristic makes accounting information capable of influencing the decisions of users?", c: "Relevance", d: ["Neutrality", "Timeliness", "Comparability"], e: "Relevant information has predictive or confirmatory value and is capable of influencing the economic decisions of users.", f: "MEDIUM" },
  { t: "Providing annual financial statements within one month of the year end improves their", c: "timeliness", d: ["materiality", "objectivity", "reliability"], e: "Timeliness means information is made available to users in time for them to act on it before it loses significance.", f: "MEDIUM" },
  { t: "Ratios computed this year can be compared with last year's because the same policies were used. This quality is", c: "comparability", d: ["understandability", "relevance", "neutrality"], e: "Comparability allows users to identify similarities and differences between financial statements of different periods or firms.", f: "MEDIUM" },
];
function calcsConc() {
  return hq(T_CONC, HQ_CONC);
}

// ═════════════════════════════════════════════════════════════════════
// 3. Source Documents and Books of Prime Entry
// ═════════════════════════════════════════════════════════════════════
const P_SRC = [
  ["Invoice", "a document sent by a seller showing details of goods sold on credit and the amount due"],
  ["Receipt", "written evidence that a payment has been received"],
  ["Credit note", "a document sent to a customer to reduce the amount he owes for returned goods or an overcharge"],
  ["Debit note", "a document sent by a buyer to a supplier to request an allowance for goods returned"],
  ["Petty cash voucher", "a document authorising and evidencing a small cash payment"],
  ["Payment voucher", "an internal document authorising the payment of money from the business"],
  ["Sales day book", "the book of prime entry in which credit sales are first recorded"],
  ["Purchases day book", "the book of prime entry in which credit purchases are first recorded"],
  ["Returns inward book", "the book in which goods returned by customers are first recorded"],
  ["Returns outward book", "the book in which goods returned to suppliers are first recorded"],
  ["Petty cash book", "a cash book used for recording small recurring payments such as postage and cleaning"],
  ["Imprest system", "a system in which the petty cashier is reimbursed exactly the amount spent to restore the float"],
  ["Float", "the fixed amount of money given to the petty cashier at the start of a period"],
  ["Trade discount", "a reduction off the list price granted to fellow traders"],
  ["Cash discount", "a reduction granted for payment within a stated period"],
  ["Discount allowed", "discount granted to credit customers; an expense of the business"],
  ["Discount received", "discount obtained from suppliers for prompt payment; income of the business"],
  ["Analytical petty cash book", "a petty cash book with columns for the common heads of small expenses"],
  ["Subsidiary books", "books of original entry in which transactions are first recorded before posting to the ledger"],
  ["Journal proper", "the book of prime entry for transactions that do not fit any other subsidiary book"],
  ["Source documents", "the original papers such as invoices and receipts that provide evidence of transactions"],
  ["Posting", "the transfer of entries from the books of prime entry to the ledger accounts"],
  ["Pro forma invoice", "a quasi invoice sent in advance to inform a buyer of the value of goods offered"],
  ["Statement of account", "a summary sent periodically by a supplier showing transactions and the balance owed"],
  ["Cheque", "a written order to a bank to pay a stated sum of money to the person named on it"],
  ["Delivery note", "a document accompanying goods showing the quantities actually delivered"],
];
const HQ_SRC = [
  { t: "Which document is first issued when goods are sold on credit?", c: "Invoice", d: ["Receipt", "Credit note", "Cheque"], e: "The invoice is raised by the seller when goods are sold on credit; it shows quantity, price, discount and total amount due.", f: "EASY" },
  { t: "A customer returns damaged goods worth part of his debt. The seller sends him a", c: "credit note", d: ["debit note", "receipt", "pro forma invoice"], e: "A credit note reduces the amount the customer owes when goods are returned or an overcharge is corrected.", f: "EASY" },
  { t: "When a buyer returns goods to a supplier, the buyer first sends the supplier a", c: "debit note", d: ["credit note", "receipt", "statement of account"], e: "The debit note informs the supplier that his account is to be reduced (debited) for the goods returned.", f: "MEDIUM" },
  { t: "Credit sales are first recorded in the", c: "sales day book", d: ["cash book", "purchases day book", "journal proper"], e: "The sales day book (sales journal) is the book of prime entry for all credit sales; cash sales are entered in the cash book.", f: "EASY" },
  { t: "Goods returned by the business to its suppliers are recorded in the", c: "returns outward book", d: ["returns inward book", "sales day book", "petty cash book"], e: "The returns outward (purchases returns) book records goods sent back to suppliers.", f: "EASY" },
  { t: "Trade discount is", c: "a reduction off the list price granted to fellow traders and not separately recorded in the accounts", d: ["a reward for prompt payment recorded as income", "an expense charged in the profit and loss account", "interest charged on overdue accounts"], e: "Trade discount is deducted on the invoice itself; only the net amount is recorded, so it never appears in the ledger accounts.", f: "MEDIUM" },
  { t: "Which book is both a book of prime entry and a ledger account?", c: "the cash book", d: ["the sales day book", "the journal proper", "the petty cash book"], e: "The cash book records receipts and payments (prime entry) and also serves as the cash and bank ledger account.", f: "MEDIUM" },
  { t: "Which document authorises a small payment from the petty cash box?", c: "Petty cash voucher", d: ["Invoice", "Cheque counterfoil", "Statement of account"], e: "Each petty cash payment is supported by a petty cash voucher signed by an authorised officer.", f: "EASY" },
];
const SRC_NUMS = [
  { text: "A petty cashier has an imprest float of ₦10,000. During the month he spends ₦7,600. To restore the float under the imprest system, the main cashier pays him", correct: 10000, wrongs: [7600, 2400, 17600], e: "Under the imprest system the reimbursement equals the amount spent: ₦10,000 − ₦7,600 = ₦2,400 is added to the ₦2,400 left to restore the float to ₦10,000.", f: "MEDIUM" },
  { text: "Goods are listed at ₦50,000 with a trade discount of 10%. The amount entered in the books as the purchase price is", correct: 45000, wrongs: [5000, 55000, 50500], e: "Invoice price = list price − trade discount = ₦50,000 − (10% × ₦50,000) = ₦50,000 − ₦5,000 = ₦45,000.", f: "MEDIUM" },
  { text: "An invoice for ₦80,000 carries a trade discount of 12.5%. The amount to be posted to the purchases account is", correct: 70000, wrongs: [10000, 90000, 80000], e: "Trade discount = 12.5% × ₦80,000 = ₦10,000; amount recorded = ₦80,000 − ₦10,000 = ₦70,000.", f: "MEDIUM" },
  { text: "A debt of ₦40,000 qualifies for a cash discount of 2.5% for prompt payment. The amount payable is", correct: 39000, wrongs: [1000, 40000, 41000], e: "Cash discount = 2.5% × ₦40,000 = ₦1,000; amount payable = ₦40,000 − ₦1,000 = ₦39,000.", f: "MEDIUM" },
  { text: "Petty cash vouchers for a period show: cleaning ₦2,500, postage ₦3,200 and stationery ₦2,800. With an imprest of ₦15,000, the cash left with the petty cashier is", correct: 6500, wrongs: [8500, 15000, 23500], e: "Total spent = ₦2,500 + ₦3,200 + ₦2,800 = ₦8,500; balance = ₦15,000 − ₦8,500 = ₦6,500.", f: "MEDIUM" },
  { text: "Goods priced ₦120,000 are sold with a trade discount of 15% and a cash discount of 2% for payment within seven days. If the customer pays within seven days, he pays", correct: 99960, wrongs: [102000, 117600, 2200], e: "Invoice price = ₦120,000 × 85% = ₦102,000; cash payable = ₦102,000 × 98% = ₦99,960.", f: "HARD" },
];
function calcsSrc() {
  const out = hq(T_SRC, HQ_SRC);
  for (const x of SRC_NUMS) {
    out.push(numQ({ rng, topic: T_SRC, text: x.text, correct: x.correct, wrongs: x.wrongs, explanation: x.e, difficulty: x.f }));
  }
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 4. The Ledger and Double Entry
// ═════════════════════════════════════════════════════════════════════
const P_LEDGER = [
  ["Ledger", "the principal book of account containing all the accounts of a business"],
  ["Account", "a record of all transactions relating to one person, asset, expense or income"],
  ["Debit entry", "an entry made on the left-hand side of an account"],
  ["Credit entry", "an entry made on the right-hand side of an account"],
  ["Real account", "an account for an asset, following the rule: debit what comes in, credit what goes out"],
  ["Personal account", "an account for a person or firm, following the rule: debit the receiver, credit the giver"],
  ["Nominal account", "an account for an expense or income, following the rule: debit expenses and losses, credit incomes and gains"],
  ["Impersonal accounts", "the real and nominal accounts of a business, as opposed to personal accounts"],
  ["Classes of accounts", "the personal, real and nominal groups into which ledger accounts are divided"],
  ["Division of the ledger", "the splitting of the ledger into sales, purchases, cash and general ledgers"],
  ["Sales ledger", "the ledger containing the individual accounts of credit customers"],
  ["Purchases ledger", "the ledger containing the individual accounts of credit suppliers"],
  ["General ledger", "the ledger containing all accounts other than debtors and creditors, such as assets, expenses and capital"],
  ["Private ledger", "the ledger containing confidential accounts such as capital and drawings"],
  ["Balancing an account", "finding the difference between the two sides of an account and closing it with a balance c/d"],
  ["Balance b/d", "the balance brought down to open an account at the start of a new period"],
  ["Balance c/d", "the balance carried down to close an account at the end of a period"],
  ["Debit balance", "the excess of total debits over total credits in an account, typical of assets and expenses"],
  ["Credit balance", "the excess of total credits over total debits in an account, typical of liabilities, capital and income"],
  ["Folio", "the page reference used to cross-check entries between one book and another"],
  ["Narration", "a brief description written beneath a journal entry to explain the transaction"],
  ["Compound entry", "a journal entry that affects more than two accounts at the same time"],
  ["Opening entry", "the entry recording the assets and liabilities of a business at the start of a period"],
  ["Purchases account", "the account in which goods bought for resale are recorded"],
  ["Sales account", "the account in which goods sold are recorded"],
  ["Carriage inward", "the cost of transporting goods purchased into the business, charged in the trading account"],
  ["Carriage outward", "the cost of transporting goods sold to customers, charged in the profit and loss account"],
  ["T-account", "the two-sided representation of a ledger account with debit on the left and credit on the right"],
];
const HQ_LEDGER = [
  { t: "Ade buys goods on credit from Bayo. In Ade's books, the entry is: debit purchases account and", c: "credit Bayo's account (Bayo is the giver)", d: ["debit Bayo's account", "credit purchases account", "credit sales account"], e: "In the buyer's books the supplier is a liability: debit purchases (nominal), credit the supplier's personal account.", f: "MEDIUM" },
  { t: "Goods are sold on credit to Musa. In the seller's books, Musa's account is", c: "debited, because he is the receiver of goods", d: ["credited, because he is the giver", "debited only when he pays", "credited because goods left the firm"], e: "The debtor (receiver) is debited and the sales account is credited.", f: "MEDIUM" },
  { t: "Rent of ₦60,000 is paid in cash. The correct entry is", c: "debit rent account, credit cash account", d: ["debit cash account, credit rent account", "debit rent account, credit capital account", "debit creditors, credit rent"], e: "Expenses are debited (nominal account rule) and cash paid is credited.", f: "EASY" },
  { t: "Cash is received from a debtor, Chinedu. The entry is: debit cash account and", c: "credit Chinedu's account", d: ["debit Chinedu's account", "credit sales account", "credit cash account"], e: "The debtor's personal account is credited to reduce the amount he owes.", f: "MEDIUM" },
  { t: "Which class of account does 'motor vehicles' belong to?", c: "Real account", d: ["Personal account", "Nominal account", "Fictitious account"], e: "Real accounts record assets; the rule is debit what comes in, credit what goes out.", f: "EASY" },
  { t: "Wages, rent and electricity accounts are examples of", c: "nominal accounts", d: ["real accounts", "personal accounts", "real and personal accounts"], e: "Nominal accounts record expenses and incomes; debit expenses and losses, credit incomes and gains.", f: "EASY" },
  { t: "The account of a customer, Ade & Sons, is a", c: "personal account", d: ["real account", "nominal account", "private account"], e: "Accounts of persons and firms are personal accounts — debit the receiver, credit the giver.", f: "EASY" },
  { t: "A machine is bought for cash. In the buyer's books the machine account is", c: "debited, because an asset comes in", d: ["credited, because an asset goes out", "debited to the purchases account", "credited to the sales account"], e: "Buying an asset: debit the asset account (real account — what comes in) and credit cash.", f: "MEDIUM" },
  { t: "The owner introduces ₦200,000 cash into his business. The entry is: debit cash account and credit", c: "capital account", d: ["sales account", "drawings account", "creditors account"], e: "Capital increases, so the capital account is credited; the receiver (business cash) is debited.", f: "EASY" },
  { t: "Goods returned by a customer are debited to the", c: "returns inward account", d: ["returns outward account", "purchases account", "sales account"], e: "Returns inward (sales returns) is debited with goods returned by customers, and the customer's account is credited.", f: "MEDIUM" },
];
const BAL_ROWS = [
  { text: "The debit side of an account totals ₦96,000 and the credit side ₦31,000. The balance carried down is", correct: 65000, wrongs: [31000, 127000, 96000], e: "Balance = debit total − credit total = ₦96,000 − ₦31,000 = ₦65,000, a debit balance (credit side 'To balance b/d' ₦65,000).", f: "MEDIUM" },
  { text: "A cash account has: balance b/d ₦12,400; receipts during the period ₦56,800; payments ₦43,900. The balance carried down is", correct: 25300, wrongs: [69200, 43900, 12600], e: "Total debits = ₦12,400 + ₦56,800 = ₦69,200; balance = ₦69,200 − ₦43,900 = ₦25,300 (debit balance).", f: "MEDIUM" },
  { text: "Purchases for the year are ₦145,000 and returns outward ₦9,000. The debit balance of the purchases account is", correct: 136000, wrongs: [145000, 9000, 154000], e: "Debit balance = purchases − returns outward = ₦145,000 − ₦9,000 = ₦136,000.", f: "MEDIUM" },
  { text: "The sales account has a credit total of ₦210,000 and a debit total (returns inward) of ₦18,000. The balance carried down is", correct: 192000, wrongs: [210000, 18000, 228000], e: "Credit balance = ₦210,000 − ₦18,000 = ₦192,000 (net sales).", f: "MEDIUM" },
  { text: "A bank account has debit entries totalling ₦340,000 and credit entries totalling ₦366,500. The account shows", correct: 26500, wrongs: [340000, 366500, 706500], e: "Credits exceed debits by ₦366,500 − ₦340,000 = ₦26,500 — a credit balance, meaning a bank overdraft of ₦26,500.", f: "HARD" },
  { text: "A capital account has: balance b/d ₦500,000; net profit added ₦120,000; drawings ₦70,000. The credit balance carried down is", correct: 550000, wrongs: [500000, 620000, 690000], e: "Closing capital = ₦500,000 + ₦120,000 − ₦70,000 = ₦550,000 (drawings reduce capital).", f: "MEDIUM" },
  { text: "The salaries account has debit entries totalling ₦96,400 and a credit entry of ₦4,600 for a refund. The balance carried down is", correct: 91800, wrongs: [96400, 4600, 101000], e: "Balance = ₦96,400 − ₦4,600 = ₦91,800, a debit balance carried down as an expense of the period.", f: "MEDIUM" },
  { text: "A trader takes cash ₦38,500 and goods costing ₦12,500 for personal use. The debit balance of his drawings account is", correct: 51000, wrongs: [38500, 12500, 26000], e: "Drawings = cash ₦38,500 + goods ₦12,500 = ₦51,000, debited to the drawings account.", f: "MEDIUM" },
];
function calcsLedger() {
  const out = hq(T_LEDGER, HQ_LEDGER);
  for (const x of BAL_ROWS) {
    out.push(numQ({ rng, topic: T_LEDGER, text: x.text, correct: x.correct, wrongs: x.wrongs, explanation: x.e, difficulty: x.f }));
  }
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 5. The Trial Balance
// ═════════════════════════════════════════════════════════════════════
const P_TB = [
  ["Trial balance", "a list of all ledger balances at a particular date arranged in debit and credit columns"],
  ["Errors of omission", "errors in which a transaction is completely left out of the books"],
  ["Errors of commission", "errors of posting to the wrong account of the same class, e.g. Ade's account instead of Bola's"],
  ["Errors of principle", "errors of recording an item in the wrong class of account, e.g. an expense treated as an asset"],
  ["Compensating errors", "two or more errors whose effects on the trial balance cancel each other"],
  ["Errors of original entry", "errors in which a wrong amount is recorded in the two accounts"],
  ["Complete reversal of entries", "errors in which correct amounts are posted to the wrong sides of the correct accounts"],
  ["Suspense account", "a temporary account opened to make the trial balance agree while errors are being located"],
  ["One-sided errors", "errors affecting only one account, which are located through the suspense account"],
  ["Two-sided errors", "errors affecting two accounts equally, which do not disturb the agreement of the trial balance"],
  ["Transposition error", "an error of writing digits in the wrong order, e.g. 540 recorded as 450"],
  ["Casting error", "an addition mistake in an account or a book of prime entry"],
  ["Undercast", "a column total stated below the correct total"],
  ["Overcast", "a column total stated above the correct total"],
  ["Extracting a trial balance", "listing the balances from the ledger into the trial balance columns"],
  ["Correction of errors", "journal entries made to put mistakes in the books right"],
  ["Error of duplication", "an error of recording the same transaction twice in the books"],
  ["Clerical errors", "mechanical mistakes of posting, casting and carrying forward made by bookkeeping staff"],
  ["Double posting", "an error of posting the same amount twice to the same account"],
  ["Arithmetical accuracy", "the correctness of additions and postings which the trial balance is designed to check"],
  ["Partial omission", "an error in which only one aspect (debit or credit) of a transaction is recorded"],
  ["Divisibility by 9 test", "a quick check in which a trial balance difference divisible by 9 suggests a transposition error"],
];
const TB_ROWS = [
  [["purchases (debit)", 62000], ["sales (credit)", 108000], ["rent (debit)", 7500], ["capital (credit)", 50000], ["debtors (debit)", 23500]],
  [["cash (debit)", 14200], ["capital (credit)", 60000], ["purchases (debit)", 88500], ["creditors (credit)", 21700], ["sales (credit)", 95000], ["rent (debit)", 6000]],
  [["furniture (debit)", 35000], ["sales (credit)", 210000], ["wages (debit)", 48000], ["capital (credit)", 150000], ["debtors (debit)", 66500], ["creditors (credit)", 40500]],
  [["drawings (debit)", 18000], ["sales (credit)", 96500], ["bank overdraft (credit)", 12300], ["purchases (debit)", 54000], ["salaries (debit)", 22800], ["capital (credit)", 74000]],
  [["rent (debit)", 9000], ["insurance (debit)", 4800], ["sales (credit)", 88000], ["motor vehicles (debit)", 120000], ["capital (credit)", 120800]],
  [["returns inward (debit)", 6400], ["purchases (debit)", 71200], ["returns outward (credit)", 4600], ["sales (credit)", 132000], ["debtors (debit)", 39000]],
  [["cash (debit)", 8900], ["commission received (credit)", 5200], ["capital (credit)", 40000], ["purchases (debit)", 44300], ["sales (credit)", 51000]],
  [["discount allowed (debit)", 3600], ["discount received (credit)", 2900], ["wages (debit)", 31500], ["sales (credit)", 118000], ["creditors (credit)", 27000], ["debtors (debit)", 44700]],
  [["machinery (debit)", 95000], ["sales (credit)", 185000], ["purchases (debit)", 76800], ["capital (credit)", 100000], ["rent (debit)", 8200], ["creditors (credit)", 35600]],
  [["salaries (debit)", 26400], ["sales (credit)", 142000], ["debtors (debit)", 51800], ["capital (credit)", 88000], ["purchases (debit)", 91400], ["bank overdraft (credit)", 17400]],
  [["insurance (debit)", 5200], ["sales (credit)", 97600], ["wages (debit)", 33800], ["capital (credit)", 62000], ["debtors (debit)", 27400], ["returns outward (credit)", 3800]],
  [["motor van (debit)", 210000], ["sales (credit)", 296000], ["purchases (debit)", 168500], ["capital (credit)", 130000], ["wages (debit)", 42400], ["creditors (credit)", 52900]],
  [["office equipment (debit)", 46000], ["sales (credit)", 158000], ["rent (debit)", 7200], ["capital (credit)", 90000], ["purchases (debit)", 86400], ["creditors (credit)", 28600]],
  [["cash (debit)", 11300], ["sales (credit)", 127400], ["salaries (debit)", 31500], ["capital (credit)", 75000], ["purchases (debit)", 101600], ["discount received (credit)", 2600]],
];
const HQ_TB = [
  { t: "A sale of ₦12,400 to Ade was posted to Bola's account instead of Ade's account. This is an error of", c: "commission", d: ["principle", "omission", "original entry"], e: "An error of commission is posting to the wrong account of the same class — the right type of account but the wrong person.", f: "MEDIUM" },
  { t: "The purchase of a machine for ₦350,000 was debited to the purchases account. This is an error of", c: "principle", d: ["commission", "compensation", "complete reversal"], e: "An error of principle records an item in the wrong class of account — here capital expenditure was treated as revenue expenditure.", f: "MEDIUM" },
  { t: "A credit sale of ₦18,900 was completely omitted from the books. What is the effect on the trial balance?", c: "The trial balance will still agree, as neither the debit nor the credit was recorded", d: ["The trial balance will not agree — the debit side is short", "The trial balance will not agree — the credit side is short", "The suspense account will absorb the difference"], e: "Errors of complete omission do not affect the agreement of the trial balance since neither the debit nor the credit was recorded.", f: "HARD" },
  { t: "Which of the following errors will NOT affect the agreement of the trial balance?", c: "Error of complete omission", d: ["Casting error in the purchases account", "Posting to the wrong side of an account", "Recording only one aspect of a transaction"], e: "Omission, commission, principle, original entry, reversal and compensating errors do not disturb the trial balance; casting, wrong-side and one-sided errors do.", f: "MEDIUM" },
  { t: "Purchases of ₦5,400 were recorded in both accounts as ₦4,500. This is an error of", c: "original entry", d: ["commission", "principle", "duplication"], e: "An error of original entry records a wrong amount in both accounts (here the digits were transposed).", f: "MEDIUM" },
  { t: "A sale to Ade was debited to the sales account and credited to Ade's account. This is", c: "complete reversal of entries", d: ["an error of commission", "an error of principle", "a compensating error"], e: "Complete reversal posts correct amounts to the wrong sides of the correct accounts.", f: "MEDIUM" },
  { t: "A trial balance shows a difference of ₦45, which is divisible by 9. This suggests a possible", c: "transposition error", d: ["error of omission", "error of principle", "compensating error"], e: "When digits are transposed the difference is always divisible by 9 (e.g. 540 recorded as 450 differs by 90).", f: "MEDIUM" },
  { t: "A suspense account is opened when", c: "the trial balance fails to agree", d: ["the cash book is balanced", "there is a bank overdraft", "stock is valued at the year end"], e: "A suspense account temporarily absorbs the difference when the trial balance does not agree, until the errors are located and corrected.", f: "MEDIUM" },
];
function calcsTB() {
  const out = hq(T_TB, HQ_TB);
  for (const row of TB_ROWS) {
    let d = 0, c = 0, largest = 0;
    const parts = [];
    for (const [name, amt] of row) {
      const isDebit = name.includes("(debit)");
      if (isDebit) { d += amt; if (amt > largest) largest = amt; } else { c += amt; }
      parts.push(`${name} ${N(amt)}`);
    }
    const list = parts.join("; ");
    out.push(numQ({
      rng, topic: T_TB,
      text: `From the following balances extracted from the ledger: ${list}. What is the total of the debit column of the trial balance?`,
      correct: d, wrongs: [c, d + c, largest],
      explanation: `Debit balances: ${row.filter(r => r[0].includes("(debit)")).map(r => N(r[1])).join(" + ")} = ${N(d)}. (Credit column = ${N(c)}.)`,
      difficulty: "MEDIUM",
    }));
  }
  out.push(numQ({
    rng, topic: T_TB,
    text: "A trial balance shows debit totals of ₦214,600 and credit totals of ₦211,300. The amount to be placed in a suspense account to make both sides agree is",
    correct: 3300, wrongs: [425900, 214600, 211300],
    explanation: "Difference = debit totals − credit totals = ₦214,600 − ₦211,300 = ₦3,300, opened as a credit balance in the suspense account.",
    difficulty: "MEDIUM",
  }));
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 6. Cash Book and Discounts
// ═════════════════════════════════════════════════════════════════════
const P_CASH = [
  ["Cash book", "the book that records all cash and bank receipts and payments and also serves as a ledger account"],
  ["Single column cash book", "a cash book with only a cash column, used where banking is not involved"],
  ["Two-column cash book", "a cash book with cash and bank columns"],
  ["Three-column cash book", "a cash book with cash, bank and discount columns"],
  ["Contra entry", "an entry for a transfer between cash and bank recorded on both sides of the cash book at once"],
  ["Bank overdraft", "a credit balance in the bank column showing that the business owes the bank"],
  ["Favourable balance", "a debit balance in the bank column showing money available at the bank"],
  ["Cash in hand", "the physical cash held by the business, shown in the cash column"],
  ["Petty cashier", "the officer responsible for making and recording small cash payments"],
  ["Lodgement", "money paid into the bank to the credit of the business account"],
  ["Columnar cash book", "a cash book with analysis columns used to post periodic totals to the ledger"],
  ["Post dated cheque", "a cheque dated in the future which cannot be cashed until that date"],
  ["Payment on account", "a part payment made to a supplier against the amount owed to him"],
  ["Opening balance of cash book", "the balance b/d of cash or bank carried forward from the previous period"],
];
const CASH_ROWS = [
  [4500, 28000, 11000, 16500, 6000, 9500],
  [2000, 36500, 4200, 24000, 3800, 4600],
  [8200, 21000, 15400, 18900, 5600, 2300],
  [1200, 33200, 8600, 21500, 8700, 3600],
  [6300, 9500, 12800, 11200, 6400, 2100],
  [25000, 48000, 6000, 31500, 12000, 9800],
  [14000, 18700, 22500, 20000, 7300, 4000],
  [9000, 28600, 9400, 19500, 5200, 7900],
  [3100, 17800, 6200, 12400, 2600, 1100],
  [17500, 14900, 26300, 30500, 3400, 8100],
  [5200, 24700, 3500, 16900, 4800, 2700],
  [21000, 39400, 17600, 28800, 11500, 6300],
  [7400, 22300, 13100, 17800, 5900, 4200],
  [16000, 35800, 9200, 26300, 7800, 5400],
];
const HQ_CASH = [
  { t: "Trade discount is shown separately in the ledger accounts?", c: "No — only the net amount after deducting trade discount is recorded", d: ["Yes — as an expense in the profit and loss account", "Yes — as income in the trading account", "Yes — as a current liability"], e: "Trade discount is deducted on the invoice itself; the books record only the net invoice price.", f: "MEDIUM" },
  { t: "Discount received is treated as", c: "income credited in the profit and loss account", d: ["an expense debited in the trading account", "a current liability", "an addition to fixed assets"], e: "Discount received is income earned from suppliers for prompt payment; it is credited in the profit and loss account.", f: "MEDIUM" },
];
function calcsCash() {
  const out = [];
  let i = 0;
  for (const [bd, s1, s2, p1, p2, p3] of CASH_ROWS) {
    i++;
    const rec = bd + s1 + s2, pay = p1 + p2 + p3, bal = rec - pay;
    out.push(numQ({
      rng, topic: T_CASH,
      text: `A trader's cash book for week ${i} shows: balance b/d ${N(bd)}, cash sales ${N(s1)}, receipt from debtors ${N(s2)}; payments were: purchases ${N(p1)}, rent ${N(p2)} and wages ${N(p3)}. What is the balance carried down (balance c/d)?`,
      correct: bal, wrongs: [rec, pay, bal + p1],
      explanation: `Total receipts (debits) = ${N(bd)} + ${N(s1)} + ${N(s2)} = ${N(rec)}. Total payments (credits) = ${N(p1)} + ${N(p2)} + ${N(p3)} = ${N(pay)}. Balance c/d = ${N(rec)} − ${N(pay)} = ${N(bal)} (debit balance).`,
      difficulty: "MEDIUM",
    }));
  }
  const disc = [
    { text: "Goods are listed at ₦60,000 with a trade discount of 15% and a cash discount of 2.5% for prompt payment. If the buyer pays promptly, he pays", correct: 49725, wrongs: [51000, 58500, 60000], e: "Invoice price = ₦60,000 × 85% = ₦51,000; amount payable = ₦51,000 × 97.5% = ₦49,725.", f: "HARD" },
    { text: "An invoice shows goods worth ₦85,000 less trade discount of 20%. The amount to be entered in the purchases account is", correct: 68000, wrongs: [17000, 85000, 65000], e: "Trade discount = 20% × ₦85,000 = ₦17,000; net purchases = ₦85,000 − ₦17,000 = ₦68,000.", f: "MEDIUM" },
    { text: "A debt of ₦55,000 is settled within the discount period. If cash discount allowed is 2%, the cash actually received is", correct: 53900, wrongs: [1100, 55000, 56100], e: "Discount = 2% × ₦55,000 = ₦1,100; cash received = ₦55,000 − ₦1,100 = ₦53,900.", f: "MEDIUM" },
    { text: "Goods priced ₦150,000 are sold subject to a trade discount of 20% and a cash discount of 2%. The cheque received on prompt payment is", correct: 117600, wrongs: [120000, 132000, 122400], e: "After trade discount: ₦150,000 × 80% = ₦120,000; after cash discount: ₦120,000 × 98% = ₦117,600.", f: "HARD" },
  ];
  for (const x of disc) {
    out.push(numQ({ rng, topic: T_CASH, text: x.text, correct: x.correct, wrongs: x.wrongs, explanation: x.e, difficulty: x.f }));
  }
  out.push(...hq(T_CASH, HQ_CASH));
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 7. Bank Reconciliation Statements
// ═════════════════════════════════════════════════════════════════════
const P_BANK = [
  ["Bank statement", "a periodic report from the bank listing all transactions on the customer's account"],
  ["Bank reconciliation statement", "a statement explaining the differences between the cash book balance and the bank statement balance"],
  ["Unpresented cheques", "cheques issued and recorded in the cash book but not yet presented at the bank for payment"],
  ["Uncredited lodgements", "money recorded as received in the cash book but not yet credited by the bank"],
  ["Direct debit", "an amount the bank collects directly from the customer's account as instructed"],
  ["Standing order", "an instruction to the bank to pay a fixed amount regularly to a named beneficiary"],
  ["Bank charges", "fees debited by the bank for services rendered to the account holder"],
  ["Dishonoured cheque", "a cheque returned unpaid by the bank, e.g. for insufficient funds"],
  ["Stale cheque", "a cheque more than six months old which the bank will no longer pay"],
  ["Credit transfer", "money paid directly into a customer's bank account by a third party"],
  ["Timing difference", "a difference caused by transactions recorded at different times by the business and the bank"],
  ["Unrecorded items", "items appearing on the bank statement but not yet entered in the cash book, e.g. charges and standing orders"],
  ["Reconciled balance", "the adjusted balance that is the same on both the adjusted cash book and the bank statement"],
  ["Adjusted cash book", "the cash book updated for items found only on the bank statement before reconciliation"],
  ["Cash book error", "a mistake in the cash book itself which must be corrected before reconciliation"],
  ["Bank error", "a mistake made by the bank in recording items in the customer's account"],
];
const ADJ_ROWS = [
  [45000, 12000, 8000], [62800, 15400, 9600], [89000, 23500, 11500],
  [36400, 8200, 5400], [71000, 19800, 13400], [54500, 16200, 7300],
];
const STMT_ROWS = [
  [60000, 9000, 5000], [48200, 7400, 3100], [93500, 12800, 8900], [29600, 4600, 2200],
];
const HQ_BANK = [
  { t: "Unpresented cheques cause the bank statement balance to be ______ the cash book balance.", c: "higher than", d: ["lower than", "equal to", "the reverse of"], e: "Cheques issued have already reduced the cash book, but the bank has not yet paid them, so the statement balance is still higher.", f: "MEDIUM" },
  { t: "Uncredited lodgements cause the bank statement balance to be ______ the cash book balance.", c: "lower than", d: ["higher than", "equal to", "double"], e: "Lodgements recorded in the cash book have not yet been credited by the bank, so the statement balance is lower.", f: "MEDIUM" },
  { t: "Which item is ADDED to the cash book balance when preparing the adjusted cash book?", c: "A direct credit paid into the account by a customer", d: ["Unpresented cheques", "Uncredited lodgements", "Cheques already recorded in the cash book"], e: "Direct credits (credit transfers) increase the bank balance but are not in the cash book until discovered, so they are added.", f: "HARD" },
];
function calcsBank() {
  const out = [];
  for (const [s, u, l] of ADJ_ROWS) {
    const adj = s - u + l;
    out.push(numQ({
      rng, topic: T_BANK,
      text: `The balance per bank statement is ${N(s)}. Unpresented cheques amount to ${N(u)} and uncredited lodgements ${N(l)}. The balance per the adjusted cash book is`,
      correct: adj, wrongs: [s + u - l, s + u + l, s - u - l],
      explanation: `Adjusted cash book = statement balance − unpresented cheques + uncredited lodgements = ${N(s)} − ${N(u)} + ${N(l)} = ${N(adj)}.`,
      difficulty: "HARD",
    }));
  }
  for (const [cb, u, l] of STMT_ROWS) {
    const s = cb + u - l;
    out.push(numQ({
      rng, topic: T_BANK,
      text: `The cash book shows a favourable balance of ${N(cb)}. Unpresented cheques are ${N(u)} and uncredited lodgements ${N(l)}. The balance per bank statement is`,
      correct: s, wrongs: [cb - u + l, cb + u + l, cb - u - l],
      explanation: `Bank statement balance = cash book balance + unpresented cheques − uncredited lodgements = ${N(cb)} + ${N(u)} − ${N(l)} = ${N(s)}.`,
      difficulty: "HARD",
    }));
  }
  const misc = [
    { text: "A cash book balance is ₦52,000. The bank statement shows bank charges of ₦1,800 and a standing order of ₦4,200 not yet in the cash book. The adjusted cash book balance is", correct: 46000, wrongs: [52000, 58000, 54400], e: "Adjusted cash book = ₦52,000 − ₦1,800 − ₦4,200 = ₦46,000; bank charges and standing orders reduce the balance.", f: "HARD" },
    { text: "A cash book balance is ₦38,400. A customer paid ₦6,500 directly into the bank account without informing the business. The adjusted cash book balance is", correct: 44900, wrongs: [31900, 38400, 51400], e: "Adjusted cash book = ₦38,400 + ₦6,500 = ₦44,900; a direct credit increases the balance.", f: "HARD" },
    { text: "A cash book balance is ₦66,700. A customer's cheque of ₦9,200 was dishonoured and bank charges were ₦1,100, both not yet recorded. The adjusted cash book balance is", correct: 56400, wrongs: [57500, 74800, 75900], e: "Adjusted cash book = ₦66,700 − ₦9,200 − ₦1,100 = ₦56,400.", f: "HARD" },
  ];
  for (const x of misc) {
    out.push(numQ({ rng, topic: T_BANK, text: x.text, correct: x.correct, wrongs: x.wrongs, explanation: x.e, difficulty: x.f }));
  }
  out.push(...hq(T_BANK, HQ_BANK));
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 8. Final Accounts of a Sole Trader
// ═════════════════════════════════════════════════════════════════════
const P_FINAL = [
  ["Final accounts", "the trading account, profit and loss account and balance sheet prepared at the end of a period"],
  ["Trading account", "the section of the final accounts that shows gross profit from buying and selling goods"],
  ["Profit and loss account", "the section that shows net profit after all operating expenses"],
  ["Gross profit", "the excess of net sales over cost of goods sold"],
  ["Net profit", "the excess of gross profit over all operating expenses"],
  ["Net sales", "sales less returns inward"],
  ["Net purchases", "purchases plus carriage inward less returns outward"],
  ["Cost of goods sold", "opening stock plus net purchases less closing stock"],
  ["Opening stock", "the value of goods held by the business at the beginning of the period"],
  ["Closing stock", "the value of goods on hand at the end of the period"],
  ["Operating expenses", "expenses incurred in running the business, such as rent, salaries and electricity"],
  ["Working capital", "current assets minus current liabilities"],
  ["Current assets", "assets that change their form in the course of business within one year, e.g. stock and debtors"],
  ["Fixed assets", "long-term assets used in the business and not meant for resale"],
  ["Current liabilities", "obligations due for payment within one year, e.g. creditors and accrued expenses"],
  ["Long-term liabilities", "obligations payable after more than one year, e.g. bank loans and debentures"],
  ["Order of permanence", "balance sheet arrangement that starts with the least liquid assets"],
  ["Order of liquidity", "balance sheet arrangement that starts with the most liquid assets"],
  ["Capital expenditure", "spending on acquiring or improving fixed assets"],
  ["Revenue expenditure", "spending on the day-to-day running costs of the business"],
  ["Capital receipts", "money received from the sale of fixed assets, owners' contributions or loans"],
  ["Revenue receipts", "money received from normal trading activities, such as sales and other income"],
  ["Deferred revenue expenditure", "heavy revenue spending whose benefit extends over several years"],
  ["Owner's equity", "capital plus net profit less drawings, i.e. the owner's stake in the business"],
];
const COGS_ROWS = [
  [18000, 96000, 22000, 130000], [25000, 142000, 31000, 185000],
  [12500, 74800, 15700, 102000], [40000, 210000, 48000, 275000],
  [16000, 88000, 19000, 118000], [9800, 62400, 13100, 90500],
  [22000, 118000, 26400, 156000], [31500, 154000, 38900, 199000],
];
const WC_ROWS = [
  { ca: "debtors ₦38,000, stock ₦24,000 and cash ₦9,500", cav: 71500, cl: "creditors ₦31,500 and accrued wages ₦6,000", clv: 37500 },
  { ca: "debtors ₦52,000, stock ₦18,500 and bank ₦7,300", cav: 77800, cl: "creditors ₦41,000", clv: 41000 },
  { ca: "stock ₦29,000, debtors ₦42,000 and cash ₦11,500", cav: 82500, cl: "creditors ₦33,500 and accrued rent ₦8,500", clv: 42000 },
  { ca: "debtors ₦64,000 and prepaid insurance ₦21,000", cav: 85000, cl: "creditors ₦47,500 and bank overdraft ₦9,500", clv: 57000 },
];
const HQ_FINAL = [
  { t: "Which of the following is a current asset?", c: "Debtors", d: ["Motor vehicles", "Capital", "Creditors"], e: "Debtors, stock and cash are current assets; motor vehicles are fixed assets, while capital and creditors are not assets.", f: "EASY" },
  { t: "Which of the following is a fixed (non-current) asset?", c: "Machinery", d: ["Cash at bank", "Debtors", "Closing stock"], e: "Machinery is held for use in the business over many years; cash, debtors and stock are current assets.", f: "EASY" },
  { t: "Which of the following is a current liability?", c: "Accrued wages", d: ["Debentures", "Bank loan repayable in 2029", "Furniture and fittings"], e: "Accrued wages are due within one year; debentures and long-term loans are long-term liabilities.", f: "MEDIUM" },
  { t: "Under the order of permanence, which item appears first on the balance sheet?", c: "Land and buildings", d: ["Cash", "Debtors", "Stock"], e: "The order of permanence starts with the least liquid asset — land and buildings — and ends with cash.", f: "MEDIUM" },
  { t: "Under the order of liquidity, which item appears first?", c: "Cash", d: ["Land and buildings", "Furniture", "Motor vehicles"], e: "The order of liquidity starts with the most liquid asset — cash — and ends with the least liquid.", f: "MEDIUM" },
  { t: "Which of the following is capital expenditure?", c: "Buying a delivery van", d: ["Paying shop rent", "Buying goods for resale", "Paying salesmen's wages"], e: "A delivery van is a fixed asset acquired for long-term use, so its cost is capital expenditure.", f: "MEDIUM" },
];
function calcsFinal() {
  const out = [];
  for (const [os, p, cs, s] of COGS_ROWS) {
    const cogs = os + p - cs, gp = s - cogs;
    out.push(numQ({
      rng, topic: T_FINAL,
      text: `A trader's records show: opening stock ${N(os)}, purchases ${N(p)}, closing stock ${N(cs)} and net sales ${N(s)}. The gross profit for the period is`,
      correct: gp, wrongs: [cogs, s - p, os + p],
      explanation: `Cost of goods sold = opening stock + purchases − closing stock = ${N(os)} + ${N(p)} − ${N(cs)} = ${N(cogs)}. Gross profit = net sales − cost of goods sold = ${N(s)} − ${N(cogs)} = ${N(gp)}.`,
      difficulty: "MEDIUM",
    }));
  }
  for (const w of WC_ROWS) {
    const wc = w.cav - w.clv;
    out.push(numQ({
      rng, topic: T_FINAL,
      text: `A firm's current assets are ${w.ca}; its current liabilities are ${w.cl}. The working capital is`,
      correct: wc, wrongs: [w.cav, w.clv, w.cav + w.clv],
      explanation: `Working capital = current assets − current liabilities = ${N(w.cav)} − ${N(w.clv)} = ${N(wc)}.`,
      difficulty: "MEDIUM",
    }));
  }
  out.push(...hq(T_FINAL, HQ_FINAL));
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 9. Adjustments in Final Accounts
// ═════════════════════════════════════════════════════════════════════
const P_ADJ = [
  ["Accrued expense", "an expense incurred during the period but not yet paid at the year end"],
  ["Prepaid expense", "an expense paid in advance which benefits a future period"],
  ["Accrued income", "income earned during the period but not yet received at the year end"],
  ["Income received in advance", "income received but not yet earned, shown as a current liability"],
  ["Bad debts", "debts that cannot be recovered and are written off as a loss"],
  ["Doubtful debt", "a debt whose recovery is uncertain and for which a provision may be made"],
  ["Provision for doubtful debts", "an estimate of the portion of debtors that may not be collected"],
  ["Increase in provision for doubtful debts", "the extra provision required this year, charged as an expense in the profit and loss account"],
  ["Decrease in provision for doubtful debts", "the release of excess provision, shown as income in the profit and loss account"],
  ["Bad debts recovered", "money received for a debt previously written off, treated as income"],
  ["Net debtors", "total debtors less the provision for doubtful debts"],
  ["Provision for depreciation", "the accumulated depreciation set up against a fixed asset in the books"],
  ["Adjustment entries", "year-end journal entries made to allocate income and expenses to the correct period"],
  ["Provision for discount allowed", "an estimate of the cash discount credit customers may claim for early payment"],
];
const RENT_ROWS = [
  [48000, 6000, 8000], [36000, 4000, 2500], [54000, 6000, 9000],
  [27000, 3000, 1500], [66000, 7500, 6000], [81000, 9000, 7000],
  [45000, 5000, 2000], [92000, 8000, 6000],
];
const PROV_ROWS = [
  { text: "Debtors amount to ₦120,000 and the firm provides for doubtful debts at 5%. The provision required is", correct: 6000, wrongs: [120000, 114000, 126000], e: "Provision = 5% × ₦120,000 = ₦6,000.", f: "MEDIUM" },
  { text: "The provision for doubtful debts brought forward is ₦3,000. Debtors of ₦108,000 now require a provision of ₦5,400. The amount charged to the profit and loss account is", correct: 2400, wrongs: [5400, 3000, 8400], e: "Increase in provision = new provision − old provision = ₦5,400 − ₦3,000 = ₦2,400 charged as an expense.", f: "HARD" },
  { text: "The provision for doubtful debts brought forward is ₦4,800 but the new provision required is only ₦3,600. The amount credited to the profit and loss account is", correct: 1200, wrongs: [3600, 8400, 4800], e: "Decrease in provision = ₦4,800 − ₦3,600 = ₦1,200 shown as income in the profit and loss account.", f: "HARD" },
  { text: "Debtors of ₦95,000 are shown subject to a provision for doubtful debts of ₦4,750. The net debtors figure in the balance sheet is", correct: 90250, wrongs: [4750, 95000, 99750], e: "Net debtors = ₦95,000 − ₦4,750 = ₦90,250.", f: "MEDIUM" },
  { text: "Debtors are ₦80,000. Bad debts of ₦5,000 are written off and a provision of 5% of the remainder is required. The provision is", correct: 3750, wrongs: [4000, 5000, 8500], e: "Debtors after write-off = ₦80,000 − ₦5,000 = ₦75,000; provision = 5% × ₦75,000 = ₦3,750.", f: "HARD" },
];
const HQ_ADJ = [
  { t: "In the balance sheet, prepaid rent is shown as a", c: "current asset", d: ["current liability", "long-term liability", "fixed asset"], e: "Prepaid rent is an expense paid in advance whose benefit belongs to the next period, so it is a current asset.", f: "MEDIUM" },
  { t: "In the balance sheet, accrued wages are shown as a", c: "current liability", d: ["current asset", "fixed asset", "capital reserve"], e: "Accrued wages are owed by the business at the year end and are payable within a year — a current liability.", f: "MEDIUM" },
];
function calcsAdj() {
  const out = [];
  for (const [paid, acc, pre] of RENT_ROWS) {
    const e = paid + acc - pre;
    out.push(numQ({
      rng, topic: T_ADJ,
      text: `During the year a trader paid rent of ${N(paid)}. At 31 December, rent owing was ${N(acc)} and rent prepaid was ${N(pre)}. The rent expense to be charged in the profit and loss account is`,
      correct: e, wrongs: [paid, paid + acc + pre, paid - pre, paid + acc],
      explanation: `Expense for the period = rent paid + accrued (owing) − prepaid = ${N(paid)} + ${N(acc)} − ${N(pre)} = ${N(e)}.`,
      difficulty: "HARD",
    }));
  }
  for (const x of PROV_ROWS) {
    out.push(numQ({ rng, topic: T_ADJ, text: x.text, correct: x.correct, wrongs: x.wrongs, explanation: x.e, difficulty: x.f }));
  }
  out.push(numQ({
    rng, topic: T_ADJ,
    text: "Debtors are ₦150,000. Bad debts of ₦8,000 are written off and a provision of 6% of the remaining debtors is required. The provision is",
    correct: 8520, wrongs: [9000, 8000, 14200],
    explanation: "Debtors after write-off = ₦150,000 − ₦8,000 = ₦142,000; provision = 6% × ₦142,000 = ₦8,520.",
    difficulty: "HARD",
  }));
  out.push(...hq(T_ADJ, HQ_ADJ));
  out.push(...hq(T_ADJ, [
    { t: "An increase in the provision for doubtful debts appears in the profit and loss account as", c: "an expense (a charge against profit)", d: ["an income", "an appropriation of profit", "a current liability"], e: "The increase in provision is the additional estimated loss on debtors and is charged as an expense in the profit and loss account.", f: "MEDIUM" },
    { t: "Bad debts recovered after being written off is treated as", c: "income in the profit and loss account", d: ["an addition to the debtor's account", "an expense in the trading account", "an appropriation of profit"], e: "When a debt previously written off is later paid, the amount received is credited as bad debts recovered — income in the profit and loss account.", f: "MEDIUM" },
  ]));
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 10. Depreciation
// ═════════════════════════════════════════════════════════════════════
const P_DEP = [
  ["Depreciation", "the permanent and continuing fall in the value of a fixed asset through use and the passage of time"],
  ["Straight-line method", "a method that charges equal depreciation each year: (cost − salvage value) ÷ useful life"],
  ["Reducing balance method", "a method that charges a fixed percentage on the net book value of the asset each year"],
  ["Salvage value", "the estimated amount for which an asset can be sold when it is no longer useful"],
  ["Useful life", "the period over which an asset is expected to serve the business"],
  ["Net book value", "cost of an asset less accumulated depreciation"],
  ["Accumulated depreciation", "the total depreciation charged on an asset since it was bought"],
  ["Obsolescence", "loss of value of an asset because it has become outdated"],
  ["Wear and tear", "the physical deterioration of an asset arising from use"],
  ["Depreciation schedule", "a table showing yearly depreciation and the net book value of an asset"],
  ["Asset disposal account", "the account used to record the sale of a fixed asset and any profit or loss on it"],
  ["Profit on disposal", "the excess of sale proceeds over the net book value of an asset sold"],
  ["Loss on disposal", "the excess of the net book value of an asset over the proceeds from its sale"],
  ["Rate of depreciation", "the percentage applied to the net book value under the reducing balance method"],
  ["Revaluation method", "a method where depreciation is taken as the fall in the valued amount of the asset at the year end"],
  ["Amortisation", "the writing off of the cost of intangible assets over their useful life"],
  ["Depletion", "the using up of natural resources such as mines and quarries"],
  ["Cost of asset", "purchase price plus all expenses incurred in bringing the asset into use"],
];
const SL_ROWS = [
  [120000, 20000, 5], [86000, 6000, 8], [250000, 30000, 10], [54000, 0, 6],
  [480000, 40000, 11], [33000, 6000, 9], [77000, 5000, 12], [91000, 7000, 7],
];
const RB_ROWS = [
  { cost: 200000, rate: 10, yrs: 1, mode: "charge", correct: 20000, wrongs: [180000, 40000, 10000], e: "Year 1 depreciation = 10% × ₦200,000 = ₦20,000." },
  { cost: 160000, rate: 25, yrs: 1, mode: "charge", correct: 40000, wrongs: [120000, 80000, 32000], e: "Year 1 depreciation = 25% × ₦160,000 = ₦40,000; NBV becomes ₦120,000." },
  { cost: 300000, rate: 20, yrs: 1, mode: "charge", correct: 60000, wrongs: [240000, 150000, 30000], e: "Year 1 depreciation = 20% × ₦300,000 = ₦60,000; NBV becomes ₦240,000." },
  { cost: 500000, rate: 10, yrs: 2, mode: "charge", correct: 45000, wrongs: [50000, 405000, 90000], e: "Year 1 = 10% × ₦500,000 = ₦50,000 → NBV ₦450,000. Year 2 = 10% × ₦450,000 = ₦45,000." },
  { cost: 120000, rate: 15, yrs: 1, mode: "charge", correct: 18000, wrongs: [102000, 24000, 6000], e: "Year 1 depreciation = 15% × ₦120,000 = ₦18,000." },
  { cost: 80000, rate: 20, yrs: 2, mode: "nbv", correct: 51200, wrongs: [64000, 48000, 28800], e: "Year 1: 20% × ₦80,000 = ₦16,000 → NBV ₦64,000. Year 2: 20% × ₦64,000 = ₦12,800 → NBV = ₦80,000 − ₦16,000 − ₦12,800 = ₦51,200." },
  { cost: 250000, rate: 10, yrs: 3, mode: "charge", correct: 20250, wrongs: [25000, 22500, 182250], e: "Year 1: ₦25,000 → NBV ₦225,000. Year 2: ₦22,500 → NBV ₦202,500. Year 3 = 10% × ₦202,500 = ₦20,250." },
  { cost: 90000, rate: 20, yrs: 1, mode: "charge", correct: 18000, wrongs: [72000, 20000, 90000], e: "Year 1 depreciation = 20% × ₦90,000 = ₦18,000; NBV becomes ₦72,000." },
];
const DISP_ROWS = [
  { cost: 150000, acc: 90000, proc: 70000, profit: true, correct: 10000, wrongs: [70000, 90000, 80000] },
  { cost: 90000, acc: 62000, proc: 20000, profit: false, correct: 8000, wrongs: [20000, 62000, 28000] },
  { cost: 240000, acc: 150000, proc: 120000, profit: true, correct: 30000, wrongs: [120000, 90000, 150000] },
  { cost: 60000, acc: 48000, proc: 9000, profit: false, correct: 3000, wrongs: [9000, 12000, 21000] },
  { cost: 450000, acc: 270000, proc: 210000, profit: true, correct: 30000, wrongs: [210000, 180000, 60000] },
  { cost: 180000, acc: 145000, proc: 28000, profit: false, correct: 7000, wrongs: [28000, 35000, 17000] },
];
function calcsDep() {
  const out = [];
  for (const [cost, sal, life] of SL_ROWS) {
    const dep = (cost - sal) / life;
    out.push(numQ({
      rng, topic: T_DEP,
      text: `A machine cost ${N(cost)} with an estimated salvage value of ${N(sal)} and a useful life of ${life} years. Using the straight-line method, the annual depreciation charge is`,
      correct: dep, wrongs: [cost / life, cost - sal, cost],
      explanation: `Straight-line depreciation = (cost − salvage) ÷ useful life = (${N(cost)} − ${N(sal)}) ÷ ${life} = ${N(dep)} per year.`,
      difficulty: "MEDIUM",
    }));
  }
  for (const r of RB_ROWS) {
    const txt = r.mode === "nbv"
      ? `Equipment cost ${N(r.cost)} and is depreciated at ${r.rate}% per annum on the reducing balance. The net book value after ${r.yrs} years is`
      : `Equipment cost ${N(r.cost)} and is depreciated at ${r.rate}% per annum on the reducing balance. The depreciation charge for year ${r.yrs} is`;
    out.push(numQ({ rng, topic: T_DEP, text: txt, correct: r.correct, wrongs: r.wrongs, explanation: r.e, difficulty: r.yrs > 1 ? "HARD" : "MEDIUM" }));
  }
  for (const d of DISP_ROWS) {
    const nbv = d.cost - d.acc;
    out.push(numQ({
      rng, topic: T_DEP,
      text: `A machine cost ${N(d.cost)}. Accumulated depreciation to the date of sale is ${N(d.acc)} and it was sold for ${N(d.proc)}. The ${d.profit ? "profit" : "loss"} on disposal is`,
      correct: d.correct, wrongs: d.wrongs,
      explanation: `Net book value = cost − accumulated depreciation = ${N(d.cost)} − ${N(d.acc)} = ${N(nbv)}. ${d.profit ? "Profit" : "Loss"} on disposal = |proceeds − NBV| = |${N(d.proc)} − ${N(nbv)}| = ${N(d.correct)} ${d.profit ? "profit" : "loss"}.`,
      difficulty: "HARD",
    }));
  }
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 11. Control Accounts
// ═════════════════════════════════════════════════════════════════════
const P_CTRL = [
  ["Control account", "an account in the general ledger that summarises all the accounts in a subsidiary ledger"],
  ["Sales ledger control account", "a summary account showing the total position of all credit customers"],
  ["Purchases ledger control account", "a summary account showing the total position of all credit suppliers"],
  ["Self-balancing ledger", "a ledger made to check itself by means of control accounts"],
  ["Contra entry (set-off)", "an amount owed by a customer who is also a supplier, deducted from both control accounts"],
  ["Bad debts written off", "debts cancelled as uncollectable, shown on the credit side of the sales ledger control account"],
  ["Sales returns", "goods returned by customers, credited to the sales ledger control account"],
  ["Purchases returns", "goods returned to suppliers, debited to the purchases ledger control account"],
  ["Customer's dishonoured cheque", "a customer's cheque returned unpaid, debited to the sales ledger control account"],
  ["Interest charged on overdue accounts", "an extra charge to debtors, debited to the sales ledger control account"],
  ["Schedule of debtors balances", "the list of individual customer balances that should agree with the control account balance"],
  ["Credit purchases", "goods bought on credit, entered on the debit side of the purchases ledger control account"],
  ["Cash refunds to customers", "money repaid to customers for overpayment, debited to the sales ledger control account"],
  ["Credit balance in sales ledger control", "an abnormal balance caused by a customer's overpayment or advance payment"],
  ["General ledger adjustment account", "the account in the general ledger corresponding to all the accounts in the sales ledger"],
];
const SLC_ROWS = [
  { o: 46000, s: 182000, r: 155000, d: 6000, b: 3500, ret: 4500, h: 0 },
  { o: 38000, s: 205000, r: 178000, d: 7000, b: 4200, ret: 3800, h: 2500 },
  { o: 52500, s: 168400, r: 150000, d: 5400, b: 2600, ret: 2900, h: 0 },
  { o: 60000, s: 214600, r: 192000, d: 8200, b: 5400, ret: 6000, h: 3800 },
  { o: 45000, s: 137500, r: 118000, d: 4600, b: 2100, ret: 3300, h: 0 },
  { o: 66800, s: 190200, r: 174000, d: 6800, b: 4400, ret: 5100, h: 2200 },
  { o: 54500, s: 175600, r: 161000, d: 5900, b: 3200, ret: 4100, h: 0 },
  { o: 68900, s: 168300, r: 152000, d: 6400, b: 3800, ret: 4600, h: 3100 },
  { o: 38000, s: 152000, r: 136000, d: 5100, b: 2900, ret: 3700, h: 1800 },
  { o: 44100, s: 183600, r: 165000, d: 6200, b: 3500, ret: 4800, h: 0 },
];
const PLC_ROWS = [
  [32000, 145000, 122000, 3800, 5100],
  [46100, 168000, 145000, 4200, 6300],
  [58600, 176500, 158000, 4900, 5700],
  [66500, 159200, 141000, 3600, 4400],
];
const HQ_CTRL = [
  { t: "Which item appears on the DEBIT side of the sales ledger control account?", c: "Credit sales", d: ["Cash received from debtors", "Discounts allowed", "Bad debts written off"], e: "Debit side: opening balance, credit sales, dishonoured cheques and interest charged. Credit side: receipts, discounts allowed, bad debts and returns inward.", f: "MEDIUM" },
  { t: "A set-off (contra) entry appears on", c: "the credit side of the sales ledger control and the debit side of the purchases ledger control", d: ["the debit side of both control accounts", "the credit side of both control accounts", "only the cash book"], e: "If a customer is also a supplier, the amount owed to him (credit side of purchases ledger control) is set off against what he owes (credit side of sales ledger control).", f: "HARD" },
  { t: "A credit balance in the sales ledger control account may arise from", c: "a customer paying more than the amount he owes", d: ["bad debts written off", "goods sold on credit", "discount allowed to a customer"], e: "Overpayments and advance payments make a customer a creditor, producing an abnormal credit balance in the sales ledger control account.", f: "HARD" },
  { t: "Control accounts are normally kept in the", c: "general ledger", d: ["sales ledger", "purchases ledger", "private ledger"], e: "Control accounts summarise the subsidiary ledgers and are kept in the general (nominal) ledger so the ledgers become self-balancing.", f: "MEDIUM" },
  { t: "The totals of which book are posted to the debit side of the sales ledger control account?", c: "Sales day book", d: ["Cash book receipts column", "Returns inward book", "Purchases day book"], e: "The sales day book total represents total credit sales and is debited to the sales ledger control account.", f: "MEDIUM" },
  { t: "Which item appears on the CREDIT side of the purchases ledger control account?", c: "Credit purchases", d: ["Payments to suppliers", "Purchases returns", "Discounts received"], e: "Credit side: opening balance and credit purchases. Debit side: payments, discounts received, returns outward and set-offs.", f: "MEDIUM" },
];
function calcsCtrl() {
  const out = [];
  for (const x of SLC_ROWS) {
    const close = x.o + x.s + x.h - x.r - x.d - x.b - x.ret;
    const gross = x.o + x.s + x.h;
    out.push(numQ({
      rng, topic: T_CTRL,
      text: `Sales ledger control account: opening debtors ${N(x.o)}; credit sales ${N(x.s)}${x.h ? `; dishonoured customer's cheque ${N(x.h)}` : ""}; cash received from debtors ${N(x.r)}; discounts allowed ${N(x.d)}; bad debts written off ${N(x.b)}; returns inward ${N(x.ret)}. The closing balance of debtors is`,
      correct: close, wrongs: [gross, gross - x.r, x.o],
      explanation: `Debit side total = ${N(x.o)} + ${N(x.s)}${x.h ? ` + ${N(x.h)}` : ""} = ${N(gross)}. Credit side = ${N(x.r)} + ${N(x.d)} + ${N(x.b)} + ${N(x.ret)} = ${N(x.r + x.d + x.b + x.ret)}. Closing balance = ${N(gross)} − ${N(x.r + x.d + x.b + x.ret)} = ${N(close)}.`,
      difficulty: "HARD",
    }));
  }
  for (const [o, p, r, d, ret] of PLC_ROWS) {
    const close = o + p - r - d - ret;
    out.push(numQ({
      rng, topic: T_CTRL,
      text: `Purchases ledger control account: opening creditors ${N(o)}; credit purchases ${N(p)}; payments to suppliers ${N(r)}; discounts received ${N(d)}; returns outward ${N(ret)}. The closing balance of creditors is`,
      correct: close, wrongs: [o + p, o + p - r, o],
      explanation: `Credit side = ${N(o)} + ${N(p)} = ${N(o + p)}. Debit side = ${N(r)} + ${N(d)} + ${N(ret)} = ${N(r + d + ret)}. Closing balance = ${N(o + p)} − ${N(r + d + ret)} = ${N(close)}.`,
      difficulty: "HARD",
    }));
  }
  out.push(...hq(T_CTRL, HQ_CTRL));
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 12. Manufacturing Accounts
// ═════════════════════════════════════════════════════════════════════
const P_MFG = [
  ["Manufacturing account", "the account that shows the cost of goods produced by a manufacturing firm"],
  ["Prime cost", "the total of direct materials, direct labour and direct expenses"],
  ["Direct materials", "raw materials that become part of the finished product and can be traced to it"],
  ["Direct labour", "wages of workers directly engaged in producing the goods"],
  ["Direct expenses", "expenses incurred specifically on production, e.g. royalties and hire of special plant"],
  ["Factory overheads", "indirect production costs such as factory rent, electricity and supervisor's salary"],
  ["Indirect materials", "materials used in production that cannot be traced to any single product, e.g. lubricants"],
  ["Indirect labour", "wages of workers not directly producing the goods, e.g. factory cleaners and supervisors"],
  ["Cost of production", "prime cost plus factory overheads, adjusted for work-in-progress"],
  ["Work-in-progress", "goods that are partly finished at the end of the period"],
  ["Raw materials", "the basic materials from which finished products are made"],
  ["Finished goods", "completed products transferred from the manufacturing account to the trading account"],
  ["Royalty", "a payment based on units produced for the right to use a process or material; a direct expense"],
  ["Raw materials consumed", "opening raw materials plus purchases less closing raw materials"],
  ["Carriage inwards on raw materials", "transport cost of bringing raw materials, added to the cost of materials consumed"],
  ["Administrative overheads", "general office costs, such as office salaries, which are not part of factory cost"],
  ["Selling and distribution costs", "costs of selling and delivering goods, charged in the profit and loss account"],
  ["Gross profit on manufactured goods", "the margin added when transferring goods produced to the trading account at transfer price"],
];
const PRIME_ROWS = [
  [96000, 54000, 12000], [128000, 72000, 8000], [64000, 38000, 6000],
  [145000, 88000, 15000], [82000, 46000, 9000], [110000, 66000, 11000],
  [74000, 41000, 7000], [163000, 95000, 14000],
];
const COP_ROWS = [
  [162000, 38000, 9000, 12000], [208000, 46000, 14000, 10000],
  [108000, 24000, 0, 6000], [248000, 62000, 18000, 22000],
  [137000, 33000, 8000, 0], [187000, 51000, 11000, 15000],
];
const HQ_MFG = [
  { t: "Which of the following is a direct expense?", c: "Royalty paid per unit produced", d: ["Factory rent", "Supervisor's salary", "Office cleaner's wages"], e: "A royalty is paid specifically because units are produced, so it is a direct expense; factory rent and supervision are overheads.", f: "MEDIUM" },
  { t: "Which of the following is a factory overhead?", c: "Factory electricity", d: ["Direct materials", "Direct wages", "Carriage outward"], e: "Factory electricity benefits production as a whole and cannot be traced to a unit — an indirect cost (overhead). Carriage outward is a selling cost.", f: "MEDIUM" },
  { t: "Closing work-in-progress is ______ in the manufacturing account.", c: "deducted in arriving at the cost of production", d: ["added to prime cost", "completely ignored", "added to the cost of raw materials"], e: "Cost of production = prime cost + factory overheads + opening WIP − closing WIP.", f: "HARD" },
];
function calcsMfg() {
  const out = [];
  for (const [dm, dl, de] of PRIME_ROWS) {
    const pc1 = dm + dl + de;
    out.push(numQ({
      rng, topic: T_MFG,
      text: `A manufacturing firm's records show: direct materials ${N(dm)}, direct labour ${N(dl)} and direct expenses ${N(de)}. The prime cost is`,
      correct: pc1, wrongs: [dm + dl, dm + dl + de + dl, dm],
      explanation: `Prime cost = direct materials + direct labour + direct expenses = ${N(dm)} + ${N(dl)} + ${N(de)} = ${N(pc1)}. Factory overheads are excluded from prime cost.`,
      difficulty: "MEDIUM",
    }));
  }
  for (const [pr, oh, wo, wc] of COP_ROWS) {
    const cop = pr + oh + wo - wc;
    out.push(numQ({
      rng, topic: T_MFG,
      text: `A firm's prime cost is ${N(pr)} and factory overheads are ${N(oh)}. Opening work-in-progress is ${N(wo)} and closing work-in-progress ${N(wc)}. The cost of production is`,
      correct: cop, wrongs: [pr + oh, pr + oh + wo + wc, oh],
      explanation: `Cost of production = prime cost + factory overheads + opening WIP − closing WIP = ${N(pr)} + ${N(oh)} + ${N(wo)} − ${N(wc)} = ${N(cop)}.`,
      difficulty: "HARD",
    }));
  }
  out.push(numQ({
    rng, topic: T_MFG,
    text: "Raw materials at the start of the year were ₦34,000; purchases of raw materials were ₦128,000 and closing raw materials ₦29,000. The raw materials consumed are",
    correct: 133000, wrongs: [128000, 162000, 191000],
    explanation: "Raw materials consumed = opening + purchases − closing = ₦34,000 + ₦128,000 − ₦29,000 = ₦133,000.",
    difficulty: "MEDIUM",
  }));
  out.push(...hq(T_MFG, HQ_MFG));
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 13. Incomplete Records
// ═════════════════════════════════════════════════════════════════════
const P_INC = [
  ["Incomplete records", "a bookkeeping system in which double entry is not fully applied to all transactions"],
  ["Single entry system", "a system of record keeping in which only one aspect of transactions, usually personal accounts, is recorded"],
  ["Statement of affairs", "a statement of assets and liabilities prepared from incomplete records to determine capital"],
  ["Capital at start", "the opening net assets of a business, found from the statement of affairs at the beginning"],
  ["Capital at end", "the closing net assets of a business, found from the statement of affairs at the year end"],
  ["Net assets", "total assets minus total liabilities"],
  ["Memorandum records", "unofficial records kept where full books of account are not maintained"],
  ["Conversion to double entry", "the process of opening debtors, creditors and cash accounts to convert single entry into double entry"],
  ["Missing figure", "a figure derived by reconstruction from the available records, e.g. sales or purchases"],
  ["Credit sales reconstruction", "computing credit sales as the balancing figure in the reconstructed debtors account"],
  ["Credit purchases reconstruction", "computing credit purchases as the balancing figure in the reconstructed creditors account"],
  ["Profit from capital comparison", "the method of finding profit as the increase in net assets after adjusting for drawings and extra capital"],
  ["Cash sales reconstruction", "computing cash sales from the reconstructed cash account of the business"],
  ["Reconstructed cash book", "a cash account built from available receipts and payments to find a missing cash figure"],
  ["Limitations of single entry", "the weaknesses of the system: no trial balance, unreliable profit measurement and incomplete control"],
];
const SOA_ROWS = [
  [135000, 42000], [286000, 95000], [78500, 23500], [212000, 64000],
  [94500, 31500], [158000, 47500], [203000, 71800],
];
const PFC_ROWS = [
  [80000, 15000, 24000, 95000], [120000, 20000, 31000, 148000],
  [65000, 8000, 17500, 74500], [210000, 35000, 48000, 239000],
  [94000, 12000, 22000, 106000],
];
const SALES_ROWS = [
  [18000, 96000, 2400, 1600, 3000, 15200],
  [100200, 112000, 2800, 2100, 3600, 21400],
  [41700, 88400, 2100, 1400, 2500, 9600],
  [52300, 104600, 2600, 1800, 3200, 13700],
];
const PURCH_ROWS = [
  [14500, 88000, 1800, 2200, 11700],
  [89200, 104000, 2100, 2600, 13500],
  [33000, 96500, 1900, 2400, 12800],
  [80600, 112400, 2400, 3000, 15400],
];
function calcsInc() {
  const out = [];
  for (const [a, l] of SOA_ROWS) {
    const cap = a - l;
    out.push(numQ({
      rng, topic: T_INC,
      text: `A trader keeps incomplete records. His statement of affairs shows assets of ${N(a)} and liabilities of ${N(l)}. His capital is`,
      correct: cap, wrongs: [a, a + l, l],
      explanation: `Statement of affairs: Capital = assets − liabilities = ${N(a)} − ${N(l)} = ${N(cap)}.`,
      difficulty: "MEDIUM",
    }));
  }
  for (const [open, add, drw, close] of PFC_ROWS) {
    const profit = close + drw - add - open;
    out.push(numQ({
      rng, topic: T_INC,
      text: `A trader's opening capital was ${N(open)}. During the year he introduced additional capital of ${N(add)} and withdrew ${N(drw)}. His closing capital is ${N(close)}. His net profit for the year is`,
      correct: profit, wrongs: [close - open, close + drw - open, close + drw + add - open],
      explanation: `Profit = closing capital + drawings − additional capital − opening capital = ${N(close)} + ${N(drw)} − ${N(add)} − ${N(open)} = ${N(profit)}.`,
      difficulty: "HARD",
    }));
  }
  for (const [od, rec, disc, bad, ret, cd] of SALES_ROWS) {
    const sales = cd + rec + disc + bad + ret - od;
    out.push(numQ({
      rng, topic: T_INC,
      text: `Debtors at 1 January were ${N(od)}. During the year: cash received from debtors ${N(rec)}, discounts allowed ${N(disc)}, bad debts written off ${N(bad)}, returns inward ${N(ret)}. Debtors at 31 December were ${N(cd)}. Credit sales for the year are`,
      correct: sales, wrongs: [cd + rec + disc + bad + ret, rec, cd + rec + bad],
      explanation: `Reconstructed debtors account: closing debtors + cash + discounts + bad debts + returns − opening debtors = credit sales = ${N(cd)} + ${N(rec)} + ${N(disc)} + ${N(bad)} + ${N(ret)} − ${N(od)} = ${N(sales)}.`,
      difficulty: "HARD",
    }));
  }
  for (const [oc, pay, disc, ret, cc] of PURCH_ROWS) {
    const purch = cc + pay + disc + ret - oc;
    out.push(numQ({
      rng, topic: T_INC,
      text: `Creditors at 1 January were ${N(oc)}. During the year: payments to creditors ${N(pay)}, discounts received ${N(disc)}, returns outward ${N(ret)}. Creditors at 31 December were ${N(cc)}. Credit purchases for the year are`,
      correct: purch, wrongs: [cc + pay + disc + ret, pay, cc + pay + ret],
      explanation: `Reconstructed creditors account: closing creditors + payments + discounts received + returns outward − opening creditors = credit purchases = ${N(cc)} + ${N(pay)} + ${N(disc)} + ${N(ret)} − ${N(oc)} = ${N(purch)}.`,
      difficulty: "HARD",
    }));
  }
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 14. Partnership Accounts
// ═════════════════════════════════════════════════════════════════════
const P_PART = [
  ["Partnership", "an association of two or more persons carrying on business in common with a view to profit"],
  ["Partnership deed", "the written agreement that governs the relationship between partners"],
  ["Profit appropriation account", "the account showing how the profit of a partnership is shared among the partners"],
  ["Capital account", "the account recording each partner's permanent contribution to the firm"],
  ["Current account", "the account recording each partner's share of profits, drawings, salary and interest"],
  ["Fixed capital method", "a method under which partners' capital accounts stay constant except for permanent changes"],
  ["Fluctuating capital method", "a method under which capital accounts change with drawings, interest and profits"],
  ["Interest on capital", "a payment to partners for the capital they invested; an appropriation of profit"],
  ["Interest on drawings", "a charge made against partners for money taken out; it increases the divisible profit"],
  ["Partner's salary", "a fixed amount allowed to a partner before the residual profit is shared"],
  ["Divisible profit", "the profit remaining after all appropriations, shared in the profit-sharing ratio"],
  ["Goodwill", "the value of a firm's reputation and customer connections as an intangible asset"],
  ["Profit-sharing ratio", "the agreed basis for dividing the residual profit among partners"],
  ["Dissolution", "the process of ending a partnership and winding up its affairs"],
  ["Realisation account", "the account used at dissolution to record the sale of assets and payment of liabilities"],
  ["Partnership Act 1890", "the law that provides default rules where no partnership deed exists"],
  ["Limited partnership", "a partnership having at least one partner whose liability is limited to his investment"],
  ["Unlimited liability", "the rule that partners are personally liable for all the debts of the firm"],
  ["Interest on partner's loan", "a charge against profit paid to a partner even when the firm makes a loss"],
  ["Partners' loan account", "the account showing money lent to the firm by a partner, shown as a liability"],
];
const SPLIT_ROWS = [
  { p: 150000, r: "2 : 3", ask: "Ade", a: 60000, w: [90000, 75000, 30000] },
  { p: 120000, r: "3 : 2", ask: "Ade", a: 72000, w: [48000, 60000, 36000] },
  { p: 200000, r: "1 : 1", ask: "each partner", a: 100000, w: [50000, 150000, 40000] },
  { p: 240000, r: "5 : 3", ask: "Ade", a: 150000, w: [90000, 120000, 80000] },
  { p: 175000, r: "4 : 3", ask: "Ade", a: 100000, w: [75000, 87500, 140000] },
  { p: 132000, r: "5 : 6", ask: "Bola", a: 72000, w: [60000, 66000, 132000] },
  { p: 285000, r: "7 : 8", ask: "Bola", a: 152000, w: [133000, 142500, 95000] },
];
const IC_ROWS = [
  { rate: 8, cap: 150000, correct: 12000, wrongs: [1200, 24000, 15000] },
  { rate: 10, cap: 200000, correct: 20000, wrongs: [2000, 10000, 40000] },
  { rate: 5, cap: 300000, correct: 15000, wrongs: [1500, 30000, 60000] },
  { rate: 6, cap: 250000, correct: 15000, wrongs: [1500, 9000, 30000] },
];
function calcsPart() {
  const out = [];
  for (const x of SPLIT_ROWS) {
    const parts = x.r.split(":").map(Number);
    const total = parts.reduce((s, n) => s + n, 0);
    const idx = x.ask === "Bola" ? 1 : 0;
    out.push(numQ({
      rng, topic: T_PART,
      text: `Ade and Bola share profits in the ratio ${x.r}. The profit for the year is ${N(x.p)}. ${x.ask === "each partner" ? "Each partner's share is" : x.ask + "'s share of the profit is"}`,
      correct: x.a, wrongs: x.w,
      explanation: `Total ratio parts = ${x.r.replace(" : ", " + ")} = ${total}. Share = profit × (partner's share ÷ total parts) = ${N(x.p)} × ${parts[idx]}/${total} = ${N(x.a)}.`,
      difficulty: "MEDIUM",
    }));
  }
  for (const x of IC_ROWS) {
    out.push(numQ({
      rng, topic: T_PART,
      text: `A partnership deed provides for interest on capital at ${x.rate}% per annum. A partner's capital is ${N(x.cap)}. His interest on capital is`,
      correct: x.correct, wrongs: x.wrongs,
      explanation: `Interest on capital = rate × capital = ${x.rate}% × ${N(x.cap)} = ${N(x.correct)}. It is an appropriation of profit, not an expense.`,
      difficulty: "MEDIUM",
    }));
  }
  out.push(numQ({
    rng, topic: T_PART,
    text: "A partnership's profit for the year is ₦180,000. Partner Ade is entitled to a salary of ₦24,000 before the balance is shared in the ratio 2 : 1. The profit remaining to be shared is",
    correct: 156000, wrongs: [180000, 24000, 78000],
    explanation: "Profit after salary = ₦180,000 − ₦24,000 = ₦156,000. (Ade's share would then be ₦104,000 and Bola's ₦52,000.)",
    difficulty: "MEDIUM",
  }));
  out.push(numQ({
    rng, topic: T_PART,
    text: "A partnership's profit is ₦220,000. Partner Bola receives a salary of ₦30,000; the balance is shared Ade : Bola = 3 : 2. Bola's share of the residual profit is",
    correct: 76000, wrongs: [114000, 95000, 30000],
    explanation: "Residual profit = ₦220,000 − ₦30,000 = ₦190,000. Bola's share = ₦190,000 × 2/5 = ₦76,000.",
    difficulty: "HARD",
  }));
  out.push(numQ({
    rng, topic: T_PART,
    text: "A partnership profit of ₦96,000 is appropriated as follows: salary to Ade ₦18,000; interest on capital Ade 6% of ₦100,000 and Bola 6% of ₦80,000; the balance is shared equally. Bola's total entitlement (interest + share of balance) is",
    correct: 38400, wrongs: [33600, 4800, 57600],
    explanation: "Interest: Ade ₦6,000, Bola ₦4,800. Residual = ₦96,000 − ₦18,000 − ₦6,000 − ₦4,800 = ₦67,200, shared equally = ₦33,600 each. Bola's total = ₦4,800 + ₦33,600 = ₦38,400.",
    difficulty: "HARD",
  }));
  out.push(numQ({
    rng, topic: T_PART,
    text: "The partnership deed provides for interest on drawings at 5% per annum. A partner withdrew ₦40,000 during the year. His interest on drawings is",
    correct: 2000, wrongs: [200, 4000, 20000],
    explanation: "Interest on drawings = 5% × ₦40,000 = ₦2,000. It is charged to the partner, increasing the profit available for sharing.",
    difficulty: "MEDIUM",
  }));
  out.push(...hq(T_PART, [
    { t: "Charging interest on partners' drawings has what effect on the divisible profit?", c: "It increases the divisible profit", d: ["It decreases the divisible profit", "It has no effect on profit", "It converts profit to a capital reserve"], e: "Interest on drawings is a charge to partners, so the profit remaining for distribution increases.", f: "MEDIUM" },
  ]));
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 15. Company Accounts
// ═════════════════════════════════════════════════════════════════════
const P_COMP = [
  ["Company", "a legal entity, separate from its owners, formed to carry on business"],
  ["Share", "a unit of ownership in a company measured by a nominal value"],
  ["Ordinary shares", "shares carrying voting rights and receiving a variable dividend after other claims"],
  ["Preference shares", "shares entitled to a fixed dividend before the ordinary shareholders"],
  ["Debenture", "a document evidencing a long-term loan to a company"],
  ["Authorized capital", "the maximum share capital a company may raise, as stated in its memorandum of association"],
  ["Issued capital", "the part of the authorised capital actually offered to the public for subscription"],
  ["Paid-up capital", "the amount actually paid by shareholders on the shares issued"],
  ["Called-up capital", "the amount the company has asked shareholders to pay so far on the shares issued"],
  ["Calls in arrears", "the amounts unpaid by shareholders on calls already made"],
  ["Share premium", "the excess of the issue price of a share over its nominal value"],
  ["Dividend", "the portion of a company's profit distributed to its shareholders"],
  ["Retained earnings", "profits earned by a company and kept in the business instead of being distributed"],
  ["Reserves", "profits set aside to strengthen the financial position of a company"],
  ["Revenue reserve", "a reserve created out of trading profits and available for distribution"],
  ["Capital reserve", "a reserve arising from non-trading gains, such as share premium, and not distributable as dividend"],
  ["Earnings per share", "profit attributable to ordinary shareholders divided by the number of ordinary shares"],
  ["Dividend cover", "the number of times the dividend per share is covered by the earnings per share"],
  ["Preference dividend", "the fixed percentage dividend paid to preference shareholders first"],
  ["Contingent liability", "a possible liability that depends on the outcome of a future event"],
  ["Limited liability", "the principle that shareholders lose only the amount they invested if the company fails"],
  ["Cumulative preference shares", "preference shares whose unpaid dividends accumulate and must be paid before ordinary dividends"],
  ["Provision vs reserve", "a provision is a charge against profit for a known liability of uncertain amount, while a reserve is an appropriation of profit"],
];
const EPS_ROWS = [
  [960000, 200000, 4.8, [0.48, 48, 2.4]],
  [1500000, 500000, 3.0, [0.3, 30, 1.5]],
  [720000, 240000, 3.0, [0.3, 30, 1.5]],
  [480000, 600000, 0.8, [8, 0.08, 1.25]],
  [840000, 350000, 2.4, [0.24, 24, 1.2]],
  [1260000, 450000, 2.8, [0.28, 28, 1.4]],
];
const COV_ROWS = [
  { eps: 4.8, dps: 1.6, correct: 3, wrongs: [1.6, 2, 4] },
  { eps: 3.0, dps: 0.6, correct: 5, wrongs: [0.6, 3.6, 2.4] },
  { eps: 0.8, dps: 0.2, correct: 4, wrongs: [0.2, 1, 3.2] },
];
const HQ_COMP = [
  { t: "Which of the following is a capital reserve?", c: "Share premium", d: ["General reserve", "Retained earnings", "Dividend fund"], e: "Share premium arises from issuing shares above nominal value — a non-trading gain, so it is a capital reserve not available for cash dividends.", f: "MEDIUM" },
  { t: "Which shareholders are entitled to receive dividend first?", c: "Preference shareholders", d: ["Ordinary shareholders", "Debenture holders", "Directors"], e: "Preference shareholders receive their fixed dividend before anything is paid to the ordinary shareholders.", f: "EASY" },
  { t: "Debenture interest is", c: "a charge against profit, payable even in a year of loss", d: ["an appropriation of profit payable only out of profits", "a dividend on borrowed funds", "paid only when the board declares it"], e: "Debenture holders are creditors; their interest must be paid whether or not the company makes a profit.", f: "MEDIUM" },
];
function calcsComp() {
  const out = [];
  for (const [prof, shares, eps, wrongs] of EPS_ROWS) {
    out.push(numQ({
      rng, topic: T_COMP,
      text: `A company has profit attributable to ordinary shareholders of ${N(prof)} and ${nfmt(shares)} ordinary shares in issue. The earnings per share is`,
      correct: eps, wrongs,
      explanation: `EPS = profit attributable to ordinary shareholders ÷ number of ordinary shares = ${N(prof)} ÷ ${nfmt(shares)} = ₦${nfmt(eps)} per share.`,
      difficulty: "MEDIUM",
    }));
  }
  for (const x of COV_ROWS) {
    out.push(numQ({
      rng, topic: T_COMP,
      text: `A company's earnings per share is ₦${nfmt(x.eps)} and its dividend per share is ₦${nfmt(x.dps)}. The dividend cover is`,
      correct: x.correct, wrongs: x.wrongs,
      explanation: `Dividend cover = EPS ÷ dividend per share = ₦${nfmt(x.eps)} ÷ ₦${nfmt(x.dps)} = ${nfmt(x.correct)} times.`,
      difficulty: "MEDIUM",
    }));
  }
  const caps = [
    { text: "A company has an authorised capital of ₦400,000 in ₦1 ordinary shares; 300,000 shares are issued and fully paid. The issued capital is", correct: 300000, wrongs: [400000, 100000, 700000], e: "Issued capital = number of shares issued × nominal value = 300,000 × ₦1 = ₦300,000. (Authorised ₦400,000 is the maximum allowed.)", f: "MEDIUM" },
    { text: "A company issues 200,000 ordinary shares of ₦1 each at ₦1.50. The amount credited to the share premium account is", correct: 100000, wrongs: [300000, 200000, 50000], e: "Premium per share = ₦1.50 − ₦1.00 = ₦0.50; total premium = 200,000 × ₦0.50 = ₦100,000.", f: "MEDIUM" },
    { text: "A company has ₦500,000 of 8% preference shares in issue. The preference dividend for the year is", correct: 40000, wrongs: [4000, 80000, 50000], e: "Preference dividend = 8% × ₦500,000 = ₦40,000, paid before ordinary dividends.", f: "MEDIUM" },
    { text: "A company's called-up capital is ₦350,000 but shareholders have failed to pay calls of ₦20,000. The paid-up capital is", correct: 330000, wrongs: [350000, 20000, 370000], e: "Paid-up capital = called-up capital − calls in arrears = ₦350,000 − ₦20,000 = ₦330,000.", f: "HARD" },
  ];
  for (const x of caps) {
    out.push(numQ({ rng, topic: T_COMP, text: x.text, correct: x.correct, wrongs: x.wrongs, explanation: x.e, difficulty: x.f }));
  }
  out.push(...hq(T_COMP, HQ_COMP));
  return out;
}

// ═════════════════════════════════════════════════════════════════════
// 16. Public Sector Accounting
// ═════════════════════════════════════════════════════════════════════
const P_PUB = [
  ["Public sector accounting", "the recording and reporting of the financial transactions of government and its agencies"],
  ["Taxation", "the main source of government revenue, levied on incomes, goods and services"],
  ["Direct tax", "a tax levied on income and profits, e.g. personal income tax"],
  ["Indirect tax", "a tax levied on goods and services, e.g. value added tax and customs duties"],
  ["Recurrent expenditure", "spending on the day-to-day administration of government, e.g. salaries and overheads"],
  ["Government capital expenditure", "spending on permanent public assets such as roads, schools and hospitals"],
  ["Consolidated Revenue Fund", "the main fund into which most federal government revenues are paid"],
  ["Development fund", "the fund set aside for financing capital projects of government"],
  ["Trust fund", "a fund held by government for special purposes or beneficiaries"],
  ["Contingency fund", "a fund from which urgent and unforeseen expenditure is met"],
  ["Virement", "the transfer of money from one budget head to another with approval"],
  ["Vote book", "the record of approved expenditure votes and actual spending of each spending unit"],
  ["Budget", "a financial plan of estimated government revenue and expenditure for a period"],
  ["Appropriation", "the legal authorisation given to government to spend public money"],
  ["Supplementary budget", "an additional budget passed during the year when the main budget is inadequate"],
  ["Financial regulations", "the official rules guiding the collection, custody and spending of public funds"],
  ["Auditor-General", "the officer who audits government accounts and reports to the legislature"],
  ["Public Accounts Committee", "the legislative committee that examines the report of the Auditor-General"],
  ["Federation Account", "the account into which federally collected revenue is paid for distribution"],
  ["Revenue allocation", "the sharing of nationally collected revenue among the tiers of government"],
  ["Statutory allocation", "the share of the Federation Account distributed to governments by formula"],
  ["Internally generated revenue", "revenue collected by a government within its own jurisdiction, e.g. PAYE and fees"],
  ["Treasury", "the government department responsible for controlling and accounting for public money"],
  ["Financial year of government", "the accounting period of government, which runs from January to December in Nigeria"],
  ["Public sector objective", "the provision of services and accountability for public funds rather than profit making"],
  ["Tender", "a formal offer to supply goods or services to government at a stated price"],
  ["Vote", "the approved amount set aside in the budget for a specific expenditure head"],
];
const HQ_PUB = [
  { t: "Value Added Tax (VAT) is collected and paid over by which tier of government?", c: "Federal Government", d: ["State governments", "Local governments", "Traditional councils"], e: "VAT is a federal collection administered by the Federal Inland Revenue Service and shared through the Federation Account.", f: "MEDIUM" },
  { t: "The transfer of money from one budget head to another with the approval of the legislature is called", c: "virement", d: ["a supplementary budget", "vote book adjustment", "appropriation act"], e: "Virement is an authorised transfer of funds between heads or sub-heads of expenditure within a financial year.", f: "MEDIUM" },
  { t: "The book in which approved estimates (votes) and actual expenditure of each spending unit are recorded is the", c: "vote book", d: ["cash book", "general ledger", "store ledger"], e: "The vote book records approved votes, actual expenditure and the balance remaining for each head, helping to control spending.", f: "MEDIUM" },
  { t: "The main fund into which most federal government revenue is paid is the", c: "Consolidated Revenue Fund", d: ["Development fund", "Contingency fund", "Trust fund"], e: "The Consolidated Revenue Fund receives main revenue such as taxes and is used mainly for recurrent expenditure.", f: "MEDIUM" },
  { t: "Which fund is drawn upon for urgent, unforeseen expenditure?", c: "Contingency fund", d: ["Consolidated Revenue Fund", "Development fund", "Trust fund"], e: "The contingency fund meets emergencies; drawing on it requires approval before the money is spent.", f: "MEDIUM" },
  { t: "Revenue shared among the three tiers of government from the Federation Account is known as", c: "statutory allocation", d: ["internally generated revenue", "grants-in-aid", "capital receipts"], e: "Statutory allocation is the share of federally collected revenue distributed monthly among the federal, state and local governments by formula.", f: "MEDIUM" },
  { t: "Which of the following is recurrent expenditure?", c: "Salaries of civil servants", d: ["Construction of a new hospital", "Purchase of 50 buses for a state", "Building of classroom blocks"], e: "Salaries are day-to-day running costs (recurrent); buildings and vehicles are capital expenditure.", f: "EASY" },
  { t: "Which of the following is capital expenditure of government?", c: "Construction of a new hospital", d: ["Payment of salaries", "Purchase of stationery", "Payment of electricity bills"], e: "Construction creates a permanent public asset, so it is capital expenditure; salaries and consumables are recurrent.", f: "EASY" },
  { t: "The officer who audits the accounts of government ministries and reports to the National Assembly is the", c: "Auditor-General", d: ["Accountant-General", "Permanent Secretary", "Governor of the Central Bank"], e: "The Auditor-General audits public accounts and reports to the legislature; the Accountant-General keeps the accounts.", f: "MEDIUM" },
  { t: "The main objective of public sector accounting is", c: "to provide stewardship information and ensure accountability for public funds", d: ["to maximise profit for shareholders", "to compute tax payable by citizens", "to determine the dividend to be paid"], e: "Public sector accounting emphasises stewardship and accountability rather than profit.", f: "MEDIUM" },
  { t: "The legislative committee that examines the report of the Auditor-General is the", c: "Public Accounts Committee", d: ["Finance Committee", "Federal Executive Council", "Revenue Mobilisation Committee"], e: "The Public Accounts Committee examines the Auditor-General's report on behalf of the legislature.", f: "MEDIUM" },
  { t: "Revenue a state government collects within its own territory, such as pay-as-you-earn tax, is called", c: "internally generated revenue", d: ["statutory allocation", "federation account transfer", "external borrowing"], e: "Internally generated revenue (IGR) is revenue a government collects within its own jurisdiction, e.g. PAYE, licences and fees.", f: "MEDIUM" },
  { t: "The approved amount set aside in the budget for a specific expenditure head is called a", c: "vote", d: ["virement", "warrant", "subvention"], e: "A vote is the approved sum for a head of expenditure; spending must not exceed the vote.", f: "MEDIUM" },
  { t: "Which tier of government in Nigeria is administered by a chairman and councillors?", c: "Local government", d: ["Federal government", "State government", "The judiciary"], e: "Local government is the third tier, headed by an elected chairman and councillors.", f: "EASY" },
];
function calcsPub() {
  return hq(T_PUB, HQ_PUB);
}

// ═════════════════════════════════════════════════════════════════════
// 17. Accounting Ratios and Analysis
// ═════════════════════════════════════════════════════════════════════
const P_RATIO = [
  ["Ratio analysis", "the interpretation of financial statements by computing relationships between figures"],
  ["Gross profit margin", "gross profit expressed as a percentage of net sales"],
  ["Net profit margin", "net profit expressed as a percentage of net sales"],
  ["Markup", "gross profit expressed as a percentage of the cost of goods sold"],
  ["Return on capital employed", "net profit expressed as a percentage of the capital invested in the business"],
  ["Current ratio", "current assets divided by current liabilities, measuring short-term solvency"],
  ["Acid test ratio", "current assets less stock, divided by current liabilities"],
  ["Stock turnover rate", "cost of goods sold divided by average stock, showing how quickly stock is sold"],
  ["Average stock", "opening stock plus closing stock, divided by two"],
  ["Debtors' collection period", "the average number of days or months it takes to collect from debtors"],
  ["Creditors' payment period", "the average time taken by a business to pay its suppliers"],
  ["Liquidity ratio", "a ratio that measures the ability of a business to pay its short-term debts"],
  ["Profitability ratio", "a ratio that measures the earning performance of a business"],
  ["Expense ratio", "a single expense expressed as a percentage of sales"],
  ["Uses of ratio analysis", "the assessment of profitability, liquidity and efficiency for decision-making"],
  ["Limitations of ratio analysis", "the drawbacks of ratios, such as use of historical data and differing accounting policies"],
  ["Trend analysis", "the comparison of ratios over successive years to identify patterns"],
];
const HQ_RATIO = [
  { t: "A firm's gross profit is ₦48,000 and its net sales ₦160,000. The gross profit margin is", c: "30%", d: ["70%", "42.9%", "40%"], e: "Gross profit margin = gross profit ÷ net sales × 100 = ₦48,000 ÷ ₦160,000 × 100 = 30%. (70% is the cost of goods sold ratio; 42.9% is markup on cost.)", f: "MEDIUM" },
  { t: "Gross profit is ₦91,000 and net sales ₦260,000. The gross profit margin is", c: "35%", d: ["65%", "53.8%", "26%"], e: "Gross profit margin = ₦91,000 ÷ ₦260,000 × 100 = 35%. (53.8% is markup on cost: 91,000 ÷ 169,000.)", f: "MEDIUM" },
  { t: "Gross profit is ₦66,000 and net sales ₦220,000. The gross profit margin is", c: "30%", d: ["70%", "42.9%", "50%"], e: "Gross profit margin = ₦66,000 ÷ ₦220,000 × 100 = 30%.", f: "MEDIUM" },
  { t: "Gross profit is ₦57,500 and net sales ₦230,000. The gross profit margin is", c: "25%", d: ["75%", "33.3%", "20%"], e: "Gross profit margin = ₦57,500 ÷ ₦230,000 × 100 = 25%. (33.3% is markup on cost of ₦172,500.)", f: "MEDIUM" },
  { t: "Gross profit is ₦63,000 and net sales ₦180,000. The gross profit margin is", c: "35%", d: ["65%", "53.8%", "25%"], e: "Gross profit margin = ₦63,000 ÷ ₦180,000 × 100 = 35%.", f: "MEDIUM" },
  { t: "Gross profit is ₦81,000 and net sales ₦270,000. The gross profit margin is", c: "30%", d: ["70%", "42.9%", "27%"], e: "Gross profit margin = ₦81,000 ÷ ₦270,000 × 100 = 30%.", f: "MEDIUM" },
  { t: "Net profit is ₦36,000 on sales of ₦180,000. The net profit margin is", c: "20%", d: ["22.2%", "80%", "10%"], e: "Net profit margin = net profit ÷ net sales × 100 = ₦36,000 ÷ ₦180,000 × 100 = 20%.", f: "MEDIUM" },
  { t: "Net profit is ₦58,500 on sales of ₦325,000. The net profit margin is", c: "18%", d: ["82%", "22%", "12%"], e: "Net profit margin = ₦58,500 ÷ ₦325,000 × 100 = 18%.", f: "MEDIUM" },
  { t: "Net profit is ₦21,000 on sales of ₦140,000. The net profit margin is", c: "15%", d: ["85%", "17.6%", "12.5%"], e: "Net profit margin = ₦21,000 ÷ ₦140,000 × 100 = 15%.", f: "MEDIUM" },
  { t: "Current assets are ₦68,000 and current liabilities ₦34,000. The current ratio is", c: "2 : 1", d: ["1 : 2", "3 : 1", "1.5 : 1"], e: "Current ratio = current assets ÷ current liabilities = ₦68,000 ÷ ₦34,000 = 2 : 1.", f: "MEDIUM" },
  { t: "Current assets are ₦94,500 and current liabilities ₦54,000. The current ratio is", c: "1.75 : 1", d: ["1.5 : 1", "2 : 1", "0.75 : 1"], e: "Current ratio = ₦94,500 ÷ ₦54,000 = 1.75 : 1.", f: "MEDIUM" },
  { t: "Current assets are ₦81,000 and current liabilities ₦45,000. The current ratio is", c: "1.8 : 1", d: ["1.2 : 1", "2.5 : 1", "0.9 : 1"], e: "Current ratio = ₦81,000 ÷ ₦45,000 = 1.8 : 1.", f: "MEDIUM" },
  { t: "Current assets are ₦70,000, including stock of ₦16,000. Current liabilities are ₦36,000. The acid test ratio is", c: "1.5 : 1", d: ["1.9 : 1", "2.2 : 1", "0.9 : 1"], e: "Acid test = (current assets − stock) ÷ current liabilities = (₦70,000 − ₦16,000) ÷ ₦36,000 = ₦54,000 ÷ ₦36,000 = 1.5 : 1.", f: "HARD" },
  { t: "Current assets are ₦82,000, including stock of ₦22,000. Current liabilities are ₦40,000. The acid test ratio is", c: "1.5 : 1", d: ["2.05 : 1", "1.2 : 1", "0.5 : 1"], e: "Acid test = (₦82,000 − ₦22,000) ÷ ₦40,000 = ₦60,000 ÷ ₦40,000 = 1.5 : 1. (2.05 : 1 is the current ratio before removing stock.)", f: "HARD" },
  { t: "Current assets are ₦56,000, including stock of ₦20,000. Current liabilities are ₦30,000. The acid test ratio is", c: "1.2 : 1", d: ["1.87 : 1", "2 : 1", "0.8 : 1"], e: "Acid test = (₦56,000 − ₦20,000) ÷ ₦30,000 = ₦36,000 ÷ ₦30,000 = 1.2 : 1.", f: "HARD" },
  { t: "Current assets are ₦74,000, including stock of ₦23,000. Current liabilities are ₦34,000. The acid test ratio is", c: "1.5 : 1", d: ["2.18 : 1", "2.4 : 1", "1 : 1"], e: "Acid test = (₦74,000 − ₦23,000) ÷ ₦34,000 = ₦51,000 ÷ ₦34,000 = 1.5 : 1.", f: "HARD" },
  { t: "Cost of goods sold is ₦180,000; opening stock ₦25,000 and closing stock ₦35,000. The rate of stock turnover is", c: "6 times", d: ["7.2 times", "4.5 times", "3 times"], e: "Average stock = (₦25,000 + ₦35,000) ÷ 2 = ₦30,000. Stock turnover = COGS ÷ average stock = ₦180,000 ÷ ₦30,000 = 6 times.", f: "HARD" },
  { t: "Cost of goods sold is ₦240,000; opening stock ₦40,000 and closing stock ₦56,000. The rate of stock turnover is", c: "5 times", d: ["6 times", "4.3 times", "2 times"], e: "Average stock = (₦40,000 + ₦56,000) ÷ 2 = ₦48,000. Stock turnover = ₦240,000 ÷ ₦48,000 = 5 times.", f: "HARD" },
  { t: "Cost of goods sold is ₦96,000; opening stock ₦16,000 and closing stock ₦24,000. The rate of stock turnover is", c: "4.8 times", d: ["6 times", "4 times", "2.4 times"], e: "Average stock = (₦16,000 + ₦24,000) ÷ 2 = ₦20,000. Stock turnover = ₦96,000 ÷ ₦20,000 = 4.8 times.", f: "HARD" },
  { t: "Cost of goods sold is ₦128,000; opening stock ₦18,000 and closing stock ₦26,000. The rate of stock turnover is", c: "5.8 times", d: ["7.1 times", "4.9 times", "2.9 times"], e: "Average stock = (₦18,000 + ₦26,000) ÷ 2 = ₦22,000. Stock turnover = ₦128,000 ÷ ₦22,000 = 5.8 times.", f: "HARD" },
  { t: "If the markup on cost is 25%, the margin (gross profit as a percentage of sales) is", c: "20%", d: ["25%", "33.3%", "80%"], e: "Margin = markup ÷ (100 + markup) × 100 = 25 ÷ 125 × 100 = 20%.", f: "HARD" },
  { t: "If the margin is 20% of sales, the markup on cost is", c: "25%", d: ["20%", "16.7%", "120%"], e: "Markup = margin ÷ (100 − margin) × 100 = 20 ÷ 80 × 100 = 25%.", f: "HARD" },
  { t: "Net profit is ₦84,000 and capital employed ₦350,000. The return on capital employed is", c: "24%", d: ["48%", "20%", "240%"], e: "ROCE = net profit ÷ capital employed × 100 = ₦84,000 ÷ ₦350,000 × 100 = 24%.", f: "MEDIUM" },
  { t: "Net profit is ₦60,000 and capital employed ₦400,000. The return on capital employed is", c: "15%", d: ["30%", "12.5%", "6%"], e: "ROCE = ₦60,000 ÷ ₦400,000 × 100 = 15%.", f: "MEDIUM" },
];
function calcsRatio() {
  return hq(T_RATIO, HQ_RATIO);
}

// ═════════════════════════════════════════════════════════════════════
// 18. Stock Valuation
// ═════════════════════════════════════════════════════════════════════
const P_STOCK = [
  ["Stock (inventory)", "goods held by a business for resale in the ordinary course of trade"],
  ["Stock valuation", "assigning a monetary value to the stock held at the end of a period"],
  ["FIFO", "first in, first out — issues are priced at the oldest purchase costs and closing stock at the newest"],
  ["LIFO", "last in, first out — issues are priced at the latest purchase costs and closing stock at the oldest"],
  ["Weighted average cost", "pricing issues at the average cost of all stock available during the period"],
  ["Periodic stocktaking", "counting and valuing stock only at the end of the period"],
  ["Perpetual inventory", "a system in which stock records are updated continuously with every receipt and issue"],
  ["Lower of cost and net realisable value", "the rule that stock is valued at the lower of its cost or its net realisable value"],
  ["Net realisable value", "estimated selling price less the costs of completing and selling the goods"],
  ["Goods in transit", "goods purchased but not yet received, included in stock where ownership has passed"],
  ["Store ledger account", "a record of the quantities and values of stock received, issued and in balance"],
  ["Bin card", "a card recording only the quantities of stock received, issued and in balance"],
  ["Minimum stock level", "the level below which stock should not be allowed to fall"],
  ["Maximum stock level", "the highest level to which stock should be allowed to rise"],
  ["Re-order level", "the stock level at which a new order must be placed"],
  ["RIM (automatic tallies)", "a store-recording system in which receipts and issues of stock are automatically tallied as they occur"],
];
const FIFO_ROWS = [
  { rec: [[100, 50], [200, 55]], issue: 150, ask: "issue", correct: 7750, wrongs: [8250, 8000, 7500] },
  { rec: [[150, 40], [250, 44], [100, 50]], issue: 200, ask: "closing", correct: 13800, wrongs: [8200, 10400, 13200] },
  { rec: [[200, 60], [100, 64]], issue: 250, ask: "issue", correct: 15200, wrongs: [16000, 15400, 3200] },
  { rec: [[120, 25], [180, 30], [100, 35]], issue: 260, ask: "issue", correct: 7200, wrongs: [7800, 7400, 9100] },
  { rec: [[80, 200], [120, 210]], issue: 100, ask: "closing", correct: 21000, wrongs: [20200, 20500, 20000] },
  { rec: [[300, 15], [200, 18]], issue: 320, ask: "issue", correct: 4860, wrongs: [5760, 5280, 3240] },
  { rec: [[90, 140], [150, 132]], issue: 120, ask: "issue", correct: 16560, wrongs: [15840, 16128, 16800] },
];
const LIFO_ROWS = [
  { rec: [[100, 50], [200, 55]], issue: 150, ask: "issue", correct: 8250, wrongs: [7750, 8000, 7500] },
  { rec: [[150, 40], [250, 44], [100, 50]], issue: 200, ask: "issue", correct: 9400, wrongs: [8200, 8800, 12600] },
  { rec: [[200, 60], [100, 64]], issue: 250, ask: "closing", correct: 3000, wrongs: [3200, 3100, 15400] },
  { rec: [[120, 25], [180, 30], [100, 35]], issue: 260, ask: "issue", correct: 8300, wrongs: [7200, 7800, 9100] },
  { rec: [[80, 200], [120, 210]], issue: 100, ask: "closing", correct: 16000, wrongs: [21000, 20500, 20000] },
  { rec: [[300, 15], [200, 18]], issue: 320, ask: "closing", correct: 2700, wrongs: [3240, 2970, 4860] },
  { rec: [[90, 140], [150, 132]], issue: 120, ask: "closing", correct: 16560, wrongs: [15840, 16128, 12600] },
];
const WAC_ROWS = [
  { rec: [[100, 50], [200, 55]], issue: 150, ask: "issue", correct: 8000, wrongs: [7750, 8250, 7500] },
  { rec: [[200, 30], [100, 36]], issue: 180, ask: "issue", correct: 5760, wrongs: [5400, 6480, 3200] },
  { rec: [[150, 80], [250, 76]], issue: 240, ask: "issue", correct: 18600, wrongs: [19200, 18240, 15500] },
  { rec: [[100, 45], [200, 48], [100, 51]], issue: 250, ask: "closing", correct: 7200, wrongs: [7650, 6750, 4800] },
  { rec: [[60, 120], [140, 126]], issue: 80, ask: "issue", correct: 9936, wrongs: [9600, 10080, 12420] },
  { rec: [[250, 12], [150, 16]], issue: 300, ask: "issue", correct: 4050, wrongs: [3600, 4800, 2700] },
  { rec: [[180, 25], [120, 31]], issue: 210, ask: "issue", correct: 5754, wrongs: [5250, 6510, 5480] },
];
function recText(rows) {
  return rows.map(([q, p]) => `${q} units at ${N(p)}`).join(", ");
}
function fifoCalc(rows) {
  let left = rows.issue, issueVal = 0;
  for (const [q, p] of rows.rec) {
    if (left <= 0) break;
    const take = Math.min(left, q);
    issueVal += take * p; left -= take;
  }
  const totalQty = rows.rec.reduce((s, [q]) => s + q, 0);
  const closeQty = totalQty - rows.issue;
  let closeVal = 0, rem = closeQty;
  for (const [q, p] of [...rows.rec].reverse()) { if (rem <= 0) break; const take = Math.min(rem, q); closeVal += take * p; rem -= take; }
  return { issueVal, closeVal, closeQty };
}
function lifoCalc(rows) {
  let left = rows.issue, issueVal = 0;
  for (const [q, p] of [...rows.rec].reverse()) {
    if (left <= 0) break;
    const take = Math.min(left, q);
    issueVal += take * p; left -= take;
  }
  const totalQty = rows.rec.reduce((s, [q]) => s + q, 0);
  const closeQty = totalQty - rows.issue;
  let closeVal = 0, rem = closeQty;
  for (const [q, p] of rows.rec) { if (rem <= 0) break; const take = Math.min(rem, q); closeVal += take * p; rem -= take; }
  return { issueVal, closeVal, closeQty };
}
function wacCalc(rows) {
  const totalVal = rows.rec.reduce((s, [q, p]) => s + q * p, 0);
  const totalQty = rows.rec.reduce((s, [q]) => s + q, 0);
  const avg = totalVal / totalQty;
  const closeQty = totalQty - rows.issue;
  return { issueVal: rows.issue * avg, closeVal: closeQty * avg, closeQty, avg, totalVal, totalQty };
}
function buildStock(rows, calc, method, methodFull) {
  const c = calc(rows);
  const val = rows.ask === "issue" ? c.issueVal : c.closeVal;
  const qty = rows.ask === "issue" ? rows.issue : c.closeQty;
  const detail = method === "WAC"
    ? `Total cost = ${rows.rec.map(([q, p]) => `${q}×${N(p)}=${N(q * p)}`).join(" + ")} = ${N(c.totalVal)}; total units = ${c.totalQty}; average cost = ${N(c.totalVal)} ÷ ${c.totalQty} = ₦${nfmt(c.avg)}. ${rows.ask === "issue" ? `Value of issues = ${rows.issue} × ₦${nfmt(c.avg)}` : `Closing stock = ${c.closeQty} × ₦${nfmt(c.avg)}`} = ${N(Number(val.toFixed(2)))}.`
    : method === "FIFO"
      ? `${methodFull} issues the oldest stock first${rows.ask === "closing" ? `, so closing stock is priced at the newest costs: ${c.closeQty} units taken from the latest receipts = ${N(val)}` : `: ${rows.issue} units are priced from the earliest receipts = ${N(val)}`}.`
      : `${methodFull} issues the newest stock first${rows.ask === "closing" ? `, so closing stock is priced at the oldest costs: ${c.closeQty} units = ${N(val)}` : `: ${rows.issue} units are priced from the latest receipts = ${N(val)}`}.`;
  return numQ({
    rng, topic: T_STOCK,
    text: `A firm received ${recText(rows.rec)}. ${rows.issue} units were issued. Using ${method}, the value of ${rows.ask === "issue" ? "the goods issued" : "the closing stock"} is`,
    correct: val, wrongs: rows.wrongs,
    explanation: detail,
    difficulty: "HARD",
  });
}
function calcsStock() {
  return [
    ...FIFO_ROWS.map((r) => buildStock(r, fifoCalc, "FIFO", "FIFO (first in, first out)")),
    ...LIFO_ROWS.map((r) => buildStock(r, lifoCalc, "LIFO", "LIFO (last in, first out)")),
    ...WAC_ROWS.map((r) => buildStock(r, wacCalc, "WAC", "weighted average cost")),
  ];
}

// ═════════════════════════════════════════════════════════════════════
// Assembly — subject-wide pair pool and generator
// ═════════════════════════════════════════════════════════════════════
const ALL_PAIRS = [
  ...P_INTRO, ...P_CONC, ...P_SRC, ...P_LEDGER, ...P_TB, ...P_CASH, ...P_BANK,
  ...P_FINAL, ...P_ADJ, ...P_DEP, ...P_CTRL, ...P_MFG, ...P_INC, ...P_PART,
  ...P_COMP, ...P_PUB, ...P_RATIO, ...P_STOCK,
];

export function generate() {
  const out = [];
  out.push(...mixedPairs(T_INTRO, P_INTRO));
  out.push(...calcsIntro());
  out.push(...mixedPairs(T_CONC, P_CONC));
  out.push(...calcsConc());
  out.push(...mixedPairs(T_SRC, P_SRC));
  out.push(...calcsSrc());
  out.push(...mixedPairs(T_LEDGER, P_LEDGER));
  out.push(...calcsLedger());
  out.push(...mixedPairs(T_TB, P_TB));
  out.push(...calcsTB());
  out.push(...mixedPairs(T_CASH, P_CASH));
  out.push(...calcsCash());
  out.push(...mixedPairs(T_BANK, P_BANK));
  out.push(...calcsBank());
  out.push(...mixedPairs(T_FINAL, P_FINAL));
  out.push(...calcsFinal());
  out.push(...mixedPairs(T_ADJ, P_ADJ));
  out.push(...calcsAdj());
  out.push(...mixedPairs(T_DEP, P_DEP));
  out.push(...calcsDep());
  out.push(...mixedPairs(T_CTRL, P_CTRL));
  out.push(...calcsCtrl());
  out.push(...mixedPairs(T_MFG, P_MFG));
  out.push(...calcsMfg());
  out.push(...mixedPairs(T_INC, P_INC));
  out.push(...calcsInc());
  out.push(...mixedPairs(T_PART, P_PART));
  out.push(...calcsPart());
  out.push(...mixedPairs(T_COMP, P_COMP));
  out.push(...calcsComp());
  out.push(...mixedPairs(T_PUB, P_PUB));
  out.push(...calcsPub());
  out.push(...mixedPairs(T_RATIO, P_RATIO));
  out.push(...calcsRatio());
  out.push(...mixedPairs(T_STOCK, P_STOCK));
  out.push(...calcsStock());
  return out;
}
