/**
 * AI Classroom backfill — generates + stores teaching scripts for every
 * published lesson that has notes, and enables the AI Classroom.
 * Checks are attached from the authored seed-checks when the title matches.
 * Run: node scripts/backfill-ai.mjs   (uses DATABASE_URL from .env)
 */
import fs from "node:fs";
import { PrismaClient } from "@prisma/client";
import { buildTeachingScript } from "../src/lib/ai/script-builder";
import { CHECKS_BY_TITLE } from "../src/lib/ai/seed-checks";

const env = Object.fromEntries(
  fs.readFileSync(new URL("../.env", import.meta.url), "utf8")
    .split("\n")
    .filter((l) => l.includes("="))
    .map((l) => {
      const i = l.indexOf("=");
      return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^"|"$/g, "")];
    }),
);

// The dev database in this sandbox resolves through Prisma's own env logic;
// use the absolute path directly to avoid relative-path ambiguity.
const prisma = new PrismaClient({ datasources: { db: { url: "file:/home/z/my-project/db/custom.db" } } });

const lessons = await prisma.lesson.findMany({
  where: { isPublished: true, notes: { not: null } },
  include: { course: { select: { slug: true } } },
});

let updated = 0;
for (const lesson of lessons) {
  if (lesson.scriptStatus === "READY") continue;
  const slug = lesson.course.slug;
  const subject = slug === "mathematics" ? "mathematics" : slug === "english" ? "english" : "general";
  const check = CHECKS_BY_TITLE[lesson.title];
  const script = buildTeachingScript({
    title: lesson.title,
    summary: lesson.summary,
    notes: lesson.notes ?? "",
    subject,
    checks: check ? [check] : [],
  });
  await prisma.lesson.update({
    where: { id: lesson.id },
    data: {
      narrationScript: JSON.stringify(script),
      scriptStatus: "READY",
      aiClassroomEnabled: true,
    },
  });
  updated += 1;
}

console.log(JSON.stringify({ total: lessons.length, updated }));
await prisma.$disconnect();
