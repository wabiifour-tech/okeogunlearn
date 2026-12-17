// Phase 5 E2E prep: a FRESH test student (zero activity) so every badge,
// streak and leaderboard assertion is deterministic. Also exports the user id.
// Run with the dev server DATABASE_URL: node scripts/phase5-auth-test.mjs
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";
import fs from "node:fs";

const prisma = new PrismaClient();
const AUTH_SECRET = process.env.AUTH_SECRET ?? "phase3-test-secret";

async function main() {
  const email = "phase5student@okeogunlearn.ng";
  let user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    user = await prisma.user.create({
      data: {
        regId: "OGL-2027-P5001",
        email,
        passwordHash: await bcrypt.hash("TestPass123!", 10),
        firstName: "Chidera", lastName: "Nwachukwu",
        phone: "08077778888", whatsapp: "08077778888",
        state: "Abia", school: "Phase Five College",
        currentClass: "SS3", examType: "WAEC", examYear: "2027",
        role: "STUDENT", status: "ACTIVE",
      },
    });
  }

  // clean ALL activity so the run starts from a known zero state
  await prisma.cbtAttempt.deleteMany({ where: { userId: user.id } });
  await prisma.lessonProgress.deleteMany({ where: { userId: user.id } });
  await prisma.badgeAward.deleteMany({ where: { userId: user.id } });
  await prisma.userStreak.deleteMany({ where: { userId: user.id } });
  await prisma.notification.deleteMany({ where: { userId: user.id } });
  await prisma.mistakeItem.deleteMany({ where: { userId: user.id } });
  await prisma.setting.deleteMany({ where: { key: "gamification_enabled", value: "false" } }); // make sure it's on

  // make sure gamification_enabled is not stored as "false" from an earlier run
  const setting = await prisma.setting.findUnique({ where: { key: "gamification_enabled" } });
  if (setting?.value === "false") {
    await prisma.setting.update({ where: { key: "gamification_enabled" }, data: { value: "true" } });
  }

  const token = await new SignJWT({
    sub: user.id, regId: user.regId, email: user.email,
    firstName: user.firstName, lastName: user.lastName, role: user.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(new TextEncoder().encode(AUTH_SECRET));

  fs.writeFileSync("/tmp/p5student.txt", `ngl_session=${token}`);
  fs.writeFileSync("/tmp/p5studentid.txt", user.id);
  console.log("student:", user.email, user.id);
  console.log("cookies: /tmp/p5student.txt /tmp/p5studentid.txt");
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
