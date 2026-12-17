/**
 * Phase 2 test harness: creates test staff/student accounts, mints session
 * cookies (same JWT format as src/lib/auth.ts) and prints IDs for curl tests.
 * Run: node scripts/phase2-test.mjs
 */
import fs from "node:fs";
import { SignJWT } from "jose";
import { PrismaClient } from "@prisma/client";

// load .env
const env = Object.fromEntries(
  fs.readFileSync(new URL("../.env", import.meta.url), "utf8")
    .split("\n")
    .filter((l) => l.includes("="))
    .map((l) => {
      const i = l.indexOf("=");
      const v = l.slice(i + 1).trim().replace(/^"|"$/g, "");
      return [l.slice(0, i).trim(), v];
    }),
);

const prisma = new PrismaClient();
const secret = new TextEncoder().encode(env.AUTH_SECRET);

async function mint(user) {
  return new SignJWT({
    sub: user.id,
    regId: user.regId,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    role: user.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);
}

async function ensureUser(data) {
  const { _password, ...fields } = data;
  const existing = await prisma.user.findUnique({ where: { email: fields.email } });
  if (existing) {
    await prisma.user.update({ where: { id: existing.id }, data: { role: fields.role, status: "ACTIVE" } });
    return prisma.user.findUnique({ where: { email: fields.email } });
  }
  const bcrypt = (await import("bcryptjs")).default;
  const year = 2027;
  const count = await prisma.user.count({ where: { regId: { startsWith: `OGL-${year}-` } } });
  return prisma.user.create({
    data: {
      ...fields,
      regId: `OGL-${year}-${String(count + 1).padStart(4, "0")}`,
      passwordHash: await bcrypt.hash(_password, 10),
      state: "Test State",
      school: "Test School",
    },
  });
}

const student = await ensureUser({ email: "student.test@okeogunlearn.ng", firstName: "Ada", lastName: "Tester", phone: "+2348000000001", whatsapp: "+2348000000001", currentClass: "SS2", examType: "WAEC", examYear: "2027", role: "STUDENT", _password: "TestPass#123" });
const instructor = await ensureUser({ email: "instructor.test@okeogunlearn.ng", firstName: "Bola", lastName: "Teacher", phone: "+2348000000002", whatsapp: "+2348000000002", currentClass: "STAFF", examType: "STAFF", examYear: "2027", role: "INSTRUCTOR", _password: "TeachPass#123" });

// assign instructor to mathematics only
const maths = await prisma.course.findUnique({ where: { slug: "mathematics" } });
await prisma.instructorAssignment.upsert({
  where: { userId_courseId: { userId: instructor.id, courseId: maths.id } },
  create: { userId: instructor.id, courseId: maths.id },
  update: {},
});

// ensure the student has NO entitlement (clean slate) for english; none for maths either
await prisma.enrolment.deleteMany({ where: { userId: student.id } });

fs.writeFileSync("/tmp/ngl_student_cookie.txt", `ngl_session=${await mint(student)}`);
fs.writeFileSync("/tmp/ngl_instructor_cookie.txt", `ngl_session=${await mint(instructor)}`);

const english = await prisma.course.findUnique({ where: { slug: "english" } });
console.log(JSON.stringify({
  studentId: student.id,
  instructorId: instructor.id,
  mathsCourseId: maths.id,
  englishCourseId: english.id,
  studentCookie: "/tmp/ngl_student_cookie.txt",
  instructorCookie: "/tmp/ngl_instructor_cookie.txt",
}));
await prisma.$disconnect();
