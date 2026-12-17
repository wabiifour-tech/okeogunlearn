// Prepares Phase 3 E2E test: ensures a test student, mints a session cookie,
// clears guest usage counters. Run: node scripts/phase3-auth-test.mjs
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";
import fs from "node:fs";

const prisma = new PrismaClient();
const AUTH_SECRET = process.env.AUTH_SECRET ?? "phase3-test-secret";

async function main() {
  // 1. test student
  const email = "phase3student@okeogunlearn.ng";
  let user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    user = await prisma.user.create({
      data: {
        regId: `OGL-2027-${Math.floor(1000 + Math.random() * 9000)}`,
        email,
        passwordHash: await bcrypt.hash("TestPass123!", 10),
        firstName: "Phase", lastName: "Tester",
        phone: "08012345678", whatsapp: "08012345678",
        state: "Lagos", school: "Phase Test College",
        currentClass: "SS2", examType: "WAEC", examYear: "2027",
        role: "STUDENT", status: "ACTIVE",
      },
    });
    console.log("created student", user.id);
  } else {
    console.log("reusing student", user.id);
  }

  // 2. mint session JWT (same shape as lib/auth.ts)
  const token = await new SignJWT({
    sub: user.id, regId: user.regId, email: user.email,
    firstName: user.firstName, lastName: user.lastName, role: user.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(new TextEncoder().encode(AUTH_SECRET));
  fs.writeFileSync("/tmp/p3session.txt", `ngl_session=${token}`);
  console.log("session cookie written");

  // 3. clear guest usage for the test IP
  const cleared = await prisma.guestUsage.deleteMany({ where: { fingerprint: "::1" } });
  const cleared2 = await prisma.guestUsage.deleteMany({ where: { fingerprint: "127.0.0.1" } });
  console.log("guest usage cleared:", cleared.count + cleared2.count);

  // 4. clear prior mistake/bookmark data for a clean test
  await prisma.mistakeItem.deleteMany({ where: { userId: user.id } });
  await prisma.bookmark.deleteMany({ where: { userId: user.id } });
  console.log("student mistake/bookmark rows cleared");
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
