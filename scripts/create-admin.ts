/**
 * Creates a Super Admin account. No credentials are hardcoded:
 *   npx tsx scripts/create-admin.ts "FirstName LastName" email@domain.com
 * The password is generated randomly and printed ONCE to the terminal.
 * Copy it immediately and store it securely.
 */
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

function randomPassword(): string {
  const parts = ["NG", "Learn", "#", String(Math.floor(Math.random() * 9000) + 1000)];
  const symbols = "!@$%&*";
  parts.push(symbols[Math.floor(Math.random() * symbols.length)]);
  return parts.join("") + String.fromCharCode(65 + Math.floor(Math.random() * 26));
}

async function main() {
  const [firstName = "", lastName = "", email = "", phone = "", passwordOverride = ""] = process.argv.slice(2);
  if (!firstName || !lastName || !email.includes("@") || !phone) {
    console.log('Usage: npx tsx scripts/create-admin.ts "First" "Last" email@domain.com "+2348000000000" [optional-password]');
    process.exit(1);
  }
  const existing = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
  if (existing) {
    console.error("A user with this email already exists:", existing.email, "role:", existing.role);
    process.exit(1);
  }
  const year = String(new Date().getFullYear() + 1);
  const count = await prisma.user.count({ where: { regId: { startsWith: `OGL-${year}-` } } });
  const regId = `OGL-${year}-${String(count + 1).padStart(4, "0")}`;
  const password = passwordOverride || randomPassword();
  const user = await prisma.user.create({
    data: {
      regId,
      email: email.toLowerCase(),
      passwordHash: await bcrypt.hash(password, 10),
      firstName,
      lastName,
      phone,
      whatsapp: phone,
      state: "—",
      school: "Oke Ogun Learn",
      currentClass: "STAFF",
      examType: "STAFF",
      examYear: year,
      role: "SUPER_ADMIN",
    },
  });
  console.log("Super Admin created successfully.");
  console.log("  Email:   ", user.email);
  console.log("  Password:", password);
  console.log("Store these credentials securely. This password is not stored anywhere in plain text.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
