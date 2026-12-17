/** One-off: regenerate stored teaching scripts (e.g. after builder fixes). */
import { PrismaClient } from "@prisma/client";
import { buildTeachingScript } from "../src/lib/ai/script-builder";
import { CHECKS_BY_TITLE } from "../src/lib/ai/seed-checks";

const prisma = new PrismaClient({ datasources: { db: { url: "file:/home/z/my-project/db/custom.db" } } });

const lessons = await prisma.lesson.findMany({ include: { course: { select: { slug: true } } } });
for (const l of lessons) {
  const subject = l.course.slug === "mathematics" ? "mathematics" : l.course.slug === "english" ? "english" : "general";
  const check = CHECKS_BY_TITLE[l.title];
  const s = buildTeachingScript({ title: l.title, summary: l.summary, notes: l.notes || "", subject, checks: check ? [check] : [] });
  await prisma.lesson.update({ where: { id: l.id }, data: { narrationScript: JSON.stringify(s) } });
}
console.log("regenerated", lessons.length);
await prisma.$disconnect();
