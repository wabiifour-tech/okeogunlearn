// Fast production import: consumes the JSON dump produced by
//   QBANK_DUMP=/tmp/qbank.json node scripts/qbank/build.mjs
// and streams it into the production DB with createMany batches (no giant
// transaction — Supabase's pooler kills long transactions).
// Idempotent: existing (subjectId, questionText) pairs are skipped, so re-run
// until every subject reports exactly 1000.
import { PrismaClient } from "@prisma/client";
import fs from "node:fs";
import { curriculum } from "./qbank/curriculum.mjs";
import { hashSeed, mulberry32 } from "./qbank/engine.mjs";

const DUMP = process.argv[2] ?? "/tmp/qbank.json";
const CHUNK = 250;
const TARGET = 1000;

const prisma = new PrismaClient();

async function importSubject(slug, picked) {
  const subject = await prisma.subject.findFirst({ where: { slug } });
  if (!subject) throw new Error(`Subject ${slug} missing in production DB`);

  // curriculum topics (small: one upsert each)
  const tops = curriculum[slug];
  let tOrder = 0;
  for (const t of tops) {
    const key = { subjectId_examBody_title: { subjectId: subject.id, examBody: t.examBody ?? "WAEC & NECO", title: t.title } };
    await prisma.curriculumTopic.upsert({
      where: key,
      update: { details: t.details ?? null, level: t.level ?? "GENERAL", sortOrder: tOrder },
      create: {
        subjectId: subject.id, examBody: t.examBody ?? "WAEC & NECO", title: t.title,
        details: t.details ?? null, level: t.level ?? "GENERAL", sortOrder: tOrder,
      },
    });
    tOrder += 1;
  }

  // existing texts — skip already-imported rows so the script is idempotent
  const existing = await prisma.question.findMany({
    where: { subjectId: subject.id, sourceLabel: { startsWith: "Oke Ogun Practice" } },
    select: { questionText: true },
  });
  const existingTexts = new Set(existing.map((r) => r.questionText));

  const rng = mulberry32(hashSeed(`${slug}::style`));
  const rows = [];
  for (const q of picked) {
    if (existingTexts.has(q.text)) continue;
    const examType = rng() < 0.55 ? "WAEC" : "NECO";
    rows.push({
      subjectId: subject.id, topic: q.topic, questionText: q.text,
      options: JSON.stringify(q.options), correctIndex: q.correctIndex,
      explanation: q.explanation, difficulty: q.difficulty ?? "MEDIUM",
      isVerifiedPast: false, sourceLabel: `Oke Ogun Practice (${examType}-style)`,
      examType, isActive: true,
    });
  }
  for (let i = 0; i < rows.length; i += CHUNK) {
    await prisma.question.createMany({ data: rows.slice(i, i + CHUNK) });
    process.stdout.write(".");
  }
  const final = await prisma.question.count({ where: { subjectId: subject.id, isActive: true } });
  console.log(`\n  ${slug}: created ${rows.length} → ${final}/1000 in DB${final === TARGET ? " OK" : ""}`);
  return { slug, created: rows.length, final };
}

async function main() {
  const banks = JSON.parse(fs.readFileSync(DUMP, "utf8"));
  const results = [];
  for (const { slug, questions } of banks) {
    results.push(await importSubject(slug, questions));
  }
  const bad = results.filter((r) => r.final !== TARGET);
  console.log(`\nSummary: ${results.reduce((a, r) => a + r.created, 0)} questions created.`);
  if (bad.length) {
    console.log("Rerun needed for:", bad.map((b) => `${b.slug}=${b.final}`).join(", "));
    process.exitCode = 2;
  } else {
    console.log("All 12 subjects have exactly 1000 active questions.");
  }
  await prisma.$disconnect();
}
main().catch((e) => { console.error(e); process.exit(1); });
