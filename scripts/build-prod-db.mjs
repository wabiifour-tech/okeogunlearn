/**
 * Builds the pristine production SQLite database for deployment:
 *   1. prisma db push (schema)  → done by the caller before this script
 *   2. seed data                → done by the caller before this script
 *   3. copies the existing Super Admin row (same bcrypt hash → same credentials)
 * Run with: DATABASE_URL=file:<target> node scripts/build-prod-db.mjs <source-db-abs-path>
 */
import { PrismaClient } from "@prisma/client";

const sourcePath = process.argv[2];
if (!sourcePath) {
  console.error("Usage: node scripts/build-prod-db.mjs <source-db-abs-path>");
  process.exit(1);
}

const target = new PrismaClient(); // uses DATABASE_URL from the environment
const source = new PrismaClient({
  datasources: { db: { url: `file:${sourcePath}` } },
});

async function main() {
  const admin = await source.user.findFirst({ where: { role: "SUPER_ADMIN" } });
  if (!admin) throw new Error("No Super Admin found in source database");

  const dup = await target.user.findUnique({ where: { email: admin.email } });
  if (dup) {
    console.log("Super Admin already present in target — skipping.");
    return;
  }

  await target.user.create({
    data: {
      regId: admin.regId,
      email: admin.email,
      passwordHash: admin.passwordHash,
      firstName: admin.firstName,
      lastName: admin.lastName,
      phone: admin.phone,
      whatsapp: admin.whatsapp,
      state: admin.state,
      school: admin.school,
      currentClass: admin.currentClass,
      examType: admin.examType,
      examYear: admin.examYear,
      role: admin.role,
      status: admin.status,
    },
  });
  console.log("Super Admin copied:", admin.email, admin.regId);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => {
    await target.$disconnect();
    await source.$disconnect();
  });
