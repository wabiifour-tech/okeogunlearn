// Phase 4 E2E prep: test student/instructor/admin users, entitlements,
// published lessons, ≥80% lesson progress, seeded CBT attempts, session cookies.
// Run with the dev server DATABASE_URL: node scripts/phase4-auth-test.mjs
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";
import fs from "node:fs";

const prisma = new PrismaClient();
const AUTH_SECRET = process.env.AUTH_SECRET ?? "phase3-test-secret";

async function upsertUser(data) {
  let user = await prisma.user.findUnique({ where: { email: data.email } });
  if (!user) user = await prisma.user.create({ data });
  return user;
}

async function mint(user, file) {
  const token = await new SignJWT({
    sub: user.id, regId: user.regId, email: user.email,
    firstName: user.firstName, lastName: user.lastName, role: user.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(new TextEncoder().encode(AUTH_SECRET));
  fs.writeFileSync(file, `ngl_session=${token}`);
}

async function main() {
  const student = await upsertUser({
    regId: "OGL-2027-P4001",
    email: "phase4student@okeogunlearn.ng",
    passwordHash: await bcrypt.hash("TestPass123!", 10),
    firstName: "Adaeze", lastName: "Obi",
    phone: "08011112222", whatsapp: "08011112222",
    state: "Anambra", school: "Phase Four College",
    currentClass: "SS2", examType: "WAEC", examYear: "2027",
    role: "STUDENT", status: "ACTIVE",
  });

  const instructor = await upsertUser({
    regId: "OGL-2027-P4002",
    email: "phase4instructor@okeogunlearn.ng",
    passwordHash: await bcrypt.hash("TestPass123!", 10),
    firstName: "Ibrahim", lastName: "Yusuf",
    phone: "08033334444", whatsapp: "08033334444",
    state: "Kano", school: "Phase Four College",
    currentClass: "GRADUATE", examType: "WAEC", examYear: "2020",
    role: "INSTRUCTOR", status: "ACTIVE",
  });

  const admin = await upsertUser({
    regId: "OGL-2027-P4003",
    email: "phase4admin@okeogunlearn.ng",
    passwordHash: await bcrypt.hash("TestPass123!", 10),
    firstName: "Grace", lastName: "Bello",
    phone: "08055556666", whatsapp: "08055556666",
    state: "Lagos", school: "Phase Four College",
    currentClass: "GRADUATE", examType: "WAEC", examYear: "2018",
    role: "ADMIN", status: "ACTIVE",
  });

  // mathematics course + published module/lessons
  let course = await prisma.course.findUnique({ where: { slug: "mathematics" } });
  if (!course) throw new Error("mathematics course missing — run seed first");
  let lessons = await prisma.lesson.findMany({ where: { courseId: course.id, isPublished: true } });
  if (lessons.length < 5) {
    let module = await prisma.lessonModule.findFirst({ where: { courseId: course.id } });
    if (!module) {
      module = await prisma.lessonModule.create({
        data: { courseId: course.id, title: "Phase 4 Test Module", sortOrder: 0 },
      });
    }
    const titles = ["Algebraic Foundations", "Quadratic Techniques", "Trigonometric Ratios", "Mensuration Basics", "Statistics in Practice"];
    for (let i = 0; i < titles.length; i++) {
      await prisma.lesson.upsert({
        where: { id: `p4lesson${i + 1}` },
        update: { isPublished: true, title: titles[i] },
        create: {
          id: `p4lesson${i + 1}`, moduleId: module.id, courseId: course.id,
          title: titles[i], summary: "Phase 4 test lesson", isPublished: true, sortOrder: i,
        },
      });
    }
    lessons = await prisma.lesson.findMany({ where: { courseId: course.id, isPublished: true } });
  }
  const total = lessons.length;

  // entitlement (expires in 12 months)
  const expires = new Date();
  expires.setMonth(expires.getMonth() + 12);
  await prisma.enrolment.upsert({
    where: { userId_courseId: { userId: student.id, courseId: course.id } },
    update: { status: "ACTIVE", accessExpiresAt: expires, source: "PHASE4-TEST" },
    create: {
      userId: student.id, courseId: course.id, status: "ACTIVE",
      source: "PHASE4-TEST", accessExpiresAt: expires,
    },
  });

  // instructor assignment on the course
  await prisma.instructorAssignment.upsert({
    where: { userId_courseId: { userId: instructor.id, courseId: course.id } },
    update: {},
    create: { userId: instructor.id, courseId: course.id },
  });

  // clean previous Phase 4 test data for the student
  await prisma.certificate.deleteMany({ where: { userId: student.id } });
  await prisma.lessonProgress.deleteMany({ where: { userId: student.id } });
  await prisma.cbtAttempt.deleteMany({ where: { userId: student.id } });

  // ≥80% lesson progress (4 of 5+ lessons — for 5 lessons: complete 4 → 80%)
  const need = total > 5 ? total - 1 : 4;
  for (let i = 0; i < need; i++) {
    await prisma.lessonProgress.create({ data: { userId: student.id, lessonId: lessons[i].id } });
  }

  // seed CBT attempts: two submitted sessions with topic details
  const subject = await prisma.subject.findUnique({ where: { slug: "mathematics" } });
  const mkDetails = (topics, correctFlags) =>
    JSON.stringify(topics.map((t, i) => ({ id: `t${i}`, topic: t, text: `Q${i}`, options: ["a", "b", "c", "d"], chosen: correctFlags[i] ? 0 : 1, correctIndex: 0, correct: correctFlags[i], explanation: "", isVerifiedPast: false, sourceLabel: "Oke Ogun Practice (WAEC-style)" })));
  const session1 = {
    userId: student.id, subjectId: subject.id, mode: "TOPIC", topic: "Sequences and Series",
    totalQuestions: 5, correctCount: 4, scorePercent: 80, grade: "B2", durationSec: 600, timeSpentSec: 420,
    details: mkDetails(
      ["Number and Numeration", "Sequences and Series", "Statistics", "Probability", "Indices and Logarithms"],
      [true, true, true, false, true],
    ),
    submittedAt: new Date(Date.now() - 3 * 86400000),
  };
  const session2 = {
    userId: student.id, subjectId: subject.id, mode: "TOPIC", topic: "Statistics",
    totalQuestions: 5, correctCount: 3, scorePercent: 60, grade: "C4", durationSec: 600, timeSpentSec: 380,
    details: mkDetails(
      ["Statistics", "Statistics", "Probability", "Probability", "Circle Geometry"],
      [true, true, false, false, true],
    ),
    submittedAt: new Date(Date.now() - 1 * 86400000),
  };
  const s1 = await prisma.cbtAttempt.create({ data: session1 });
  const s2 = await prisma.cbtAttempt.create({ data: session2 });

  await mint(student, "/tmp/p4student.txt");
  await mint(instructor, "/tmp/p4instructor.txt");
  await mint(admin, "/tmp/p4admin.txt");

  console.log("student:", student.email, "| lessons:", total, "| completed:", need, `(${Math.round((need / total) * 100)}%)`);
  console.log("attempts seeded:", s1.id, s2.id);
  console.log("cookies: /tmp/p4student.txt /tmp/p4instructor.txt /tmp/p4admin.txt");
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
