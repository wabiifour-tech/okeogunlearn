import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { buildCertificatePdf } from "@/lib/cert-pdf";

export const dynamic = "force-dynamic";

/** Certificate PDF download — the certificate owner or an admin only. */
export async function GET(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Login required." }, { status: 401 });
  }

  const { id } = await ctx.params;
  const cert = await prisma.certificate.findUnique({
    where: { id },
    include: { course: { select: { name: true } }, user: { select: { id: true, firstName: true, lastName: true } } },
  });
  if (!cert) return NextResponse.json({ error: "Certificate not found." }, { status: 404 });

  const isOwner = cert.user.id === session.id;
  const isStaff = session.role === "ADMIN" || session.role === "SUPER_ADMIN";
  if (!isOwner && !isStaff) {
    return NextResponse.json({ error: "Not permitted." }, { status: 403 });
  }

  const pdf = buildCertificatePdf({
    studentName: `${cert.user.firstName} ${cert.user.lastName}`,
    courseName: cert.course.name,
    completionPct: cert.completionPct,
    serial: cert.serial,
    verifyCode: cert.verifyCode,
    issuedAt: cert.issuedAt,
  });

  const filename = `OGL-${cert.serial}.pdf`;
  return new NextResponse(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
