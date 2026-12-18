// Create demo accounts (student + instructor) for local preview
import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

type DemoUser = {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  currentClass: string;
  examType: string;
  role: Role;
};

async function upsertUser(u: DemoUser) {
  const existing = await prisma.user.findUnique({ where: { email: u.email } });
  const hash = await bcrypt.hash(u.password, 10);
  const base = {
    passwordHash: hash,
    firstName: u.firstName,
    lastName: u.lastName,
    phone: u.phone,
    whatsapp: u.phone,
    state: "Oyo",
    school: "Oke Ogun Demo College",
    currentClass: u.currentClass,
    examType: u.examType,
    examYear: "2027",
    role: u.role,
  };
  if (existing) {
    await prisma.user.update({ where: { email: u.email }, data: base });
    console.log("updated", u.email);
    return existing;
  }
  const count = await prisma.user.count();
  const regId = `OGL-2027-${String(count + 1).padStart(4, "0")}`;
  const created = await prisma.user.create({ data: { regId, email: u.email, ...base } });
  console.log("created", u.email, regId);
  return created;
}

async function main() {
  const student = await upsertUser({
    email: "student@okeogunlearn.test",
    password: "Student#2026",
    firstName: "Ade",
    lastName: "Demo",
    phone: "+2348000000002",
    currentClass: "SS3",
    examType: "WAEC",
    role: "STUDENT",
  });

  const instructor = await upsertUser({
    email: "instructor@okeogunlearn.test",
    password: "Instructor#2026",
    firstName: "Tunde",
    lastName: "Teach",
    phone: "+2348000000003",
    currentClass: "GRADUATE",
    examType: "WAEC",
    role: "INSTRUCTOR",
  });

// Give the demo student an active enrollment on the first course so the dashboard is alive
  const course = await prisma.course.findFirst({ orderBy: { sortOrder: "asc" } });
  if (course) {
    const existing = await prisma.enrolment.findFirst({
      where: { userId: student.id, courseId: course.id },
    });
    if (!existing) {
      await prisma.enrolment.create({
        data: {
          userId: student.id,
          courseId: course.id,
          status: "ACTIVE",
          source: "ADMIN",
          accessExpiresAt: new Date(Date.now() + 365 * 24 * 3600 * 1000),
        },
      });
      console.log("enrolled student in", course.name);
    }
  }

  console.log("\nDemo accounts:");
  console.log("  student    student@okeogunlearn.test    / Student#2026");
  console.log("  instructor instructor@okeogunlearn.test / Instructor#2026");
  await prisma.$disconnect();
}
main().catch((e) => { console.error(e); process.exit(1); });
