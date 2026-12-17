import { prisma } from "./db";

/** Registration IDs like OGL-2027-0001 (prefix-year-sequence). */
export async function nextRegistrationId(prefix: string, year: string): Promise<string> {
  const yearPart = year.slice(0, 4);
  for (let attempt = 0; attempt < 50; attempt++) {
    const count = await prisma.user.count({
      where: { regId: { startsWith: `${prefix}-${yearPart}-` } },
    });
    const candidate = `${prefix}-${yearPart}-${String(count + 1).padStart(4, "0")}`;
    const clash = await prisma.user.findUnique({ where: { regId: candidate } });
    if (!clash) return candidate;
  }
  // extremely unlikely fallback
  return `${prefix}-${yearPart}-${Date.now().toString().slice(-6)}`;
}

/** Unique payment references like OGL-PAY-7F3K9Q2M. */
export function nextPaymentReference(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 8; i++) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `OGL-PAY-${code}`;
}

/** Generates the WhatsApp receipt message required by the payment workflow. */
export function buildWhatsAppMessage(params: {
  firstName: string;
  lastName: string;
  regId: string;
  email: string;
  courseName: string;
  amount: number;
  reference: string;
}): string {
  const naira = `₦${params.amount.toLocaleString("en-NG")}`;
  return [
    `Hello OKE OGUN LEARN, I have made a payment.`,
    ``,
    `Name: ${params.firstName} ${params.lastName}`,
    `Registration ID: ${params.regId}`,
    `Email: ${params.email}`,
    `Course: ${params.courseName}`,
    `Amount: ${naira}`,
    `Transaction Reference: ${params.reference}`,
    ``,
    `I have attached my payment receipt (bank transfer).`,
  ].join("\n");
}

export function whatsappLink(phoneDigits: string, message: string): string {
  const digits = phoneDigits.replace(/[^\d]/g, "").replace(/^0+/, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
