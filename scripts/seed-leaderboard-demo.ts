// Seed demo leaderboard activity: a few demo students with ranked CBT attempts
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const DEMO = [
  { firstName: "Blessing", lastName: "Adeyemi", points: 214, sessions: 6 },
  { firstName: "Kabir", lastName: "Olawale", points: 188, sessions: 5 },
  { firstName: "Grace", lastName: "Nwosu", points: 162, sessions: 4 },
  { firstName: "Samuel", lastName: "Ogunleye", points: 140, sessions: 4 },
  { firstName: "Aminat", lastName: "Bello", points: 118, sessions: 3 },
];

async function main() {
  const subjects = await prisma.subject.findMany({ orderBy: { sortOrder: "asc" }, take: 6 });
  if (subjects.length === 0) throw new Error("no subjects seeded");
  const hash = await bcrypt.hash("Demo#2026", 10);

  let i = 0;
  for (const d of DEMO) {
    i++;
    const email = `demo${i}@okeogunlearn.test`;
    let user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      const count = await prisma.user.count();
      user = await prisma.user.create({
        data: {
          regId: `OGL-2027-9${String(i).padStart(3, "0")}`,
          email,
          passwordHash: hash,
          firstName: d.firstName,
          lastName: d.lastName,
          phone: `+23480000009${i}`,
          whatsapp: `+23480000009${i}`,
          state: "Oyo",
          school: "Oke Ogun Demo College",
          currentClass: "SS3",
          examType: "WAEC",
          examYear: "2027",
          role: "STUDENT",
        },
      });
    }
    // spread attempts over the past few days so week/month windows have data
    const perSession = Math.round(d.points / 2 / d.sessions);
    for (let s = 0; s < d.sessions; s++) {
      const total = 10;
      const correct = Math.min(perSession, total);
      const subject = subjects[(i + s) % subjects.length];
      const submittedAt = new Date(Date.now() - s * 30 * 3600 * 1000 - i * 3600 * 1000);
      const pct = Math.round((correct / total) * 100);
      const grade = pct >= 75 ? "A1" : pct >= 70 ? "B2" : pct >= 65 ? "B3" : "C4";
      await prisma.cbtAttempt.create({
        data: {
          userId: user.id,
          subjectId: subject.id,
          mode: "QUICK",
          totalQuestions: total,
          correctCount: correct,
          scorePercent: pct,
          grade,
          durationSec: 300,
          timeSpentSec: 180 + s * 10,
          details: "[]",
          startedAt: new Date(submittedAt.getTime() - 240000),
          submittedAt,
        },
      });
    }
    console.log("seeded attempts for", d.firstName, d.lastName);
  }
  console.log("done");
  await prisma.$disconnect();
}
main().catch((e) => { console.error(e); process.exit(1); });
