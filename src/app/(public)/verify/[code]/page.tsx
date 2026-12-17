import { BadgeCheck, ShieldCheck, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata = { title: "Verify a Certificate — OKE OGUN LEARN" };

/** Public certificate verification: /verify/<code> — no login required. */
export default async function VerifyPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const norm = decodeURIComponent(code).trim().toUpperCase();

  const cert = await prisma.certificate.findUnique({
    where: { verifyCode: norm },
    include: {
      course: { select: { name: true } },
      user: { select: { firstName: true, lastName: true } },
    },
  });

  return (
    <main className="mx-auto flex min-h-[80vh] max-w-2xl flex-col justify-center px-4 py-16">
      <div className="card p-8 text-center">
        <div className="flex justify-center">
          {cert ? (
            <span className="inline-flex items-center justify-center rounded-full bg-teal-brand/10 p-4">
              <ShieldCheck size={34} className="text-teal-brand" />
            </span>
          ) : (
            <span className="inline-flex items-center justify-center rounded-full bg-red-50 p-4">
              <AlertTriangle size={34} className="text-red-500" />
            </span>
          )}
        </div>

        {cert ? (
          <>
            <h1 className="mt-5 font-display text-2xl font-extrabold text-navy">Certificate Verified</h1>
            <p className="mt-1 text-sm text-slate-500">
              This certificate was genuinely issued by OKE OGUN LEARN.
            </p>

            <dl className="mt-8 space-y-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-6 text-left">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-slate-500">Holder</dt>
                <dd className="text-right font-semibold text-navy">{cert.user.firstName} {cert.user.lastName}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-slate-500">Course</dt>
                <dd className="text-right font-semibold text-navy">{cert.course.name}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-slate-500">Completion score</dt>
                <dd className="text-right font-semibold text-navy">{Math.round(cert.completionPct)}%</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-slate-500">Serial number</dt>
                <dd className="font-mono text-sm font-semibold text-navy">{cert.serial}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-slate-500">Issued on</dt>
                <dd className="text-right font-semibold text-navy">
                  {cert.issuedAt.toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" })}
                </dd>
              </div>
            </dl>

            <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-brand">
              <BadgeCheck size={16} /> Authentic record confirmed on {new Date().toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" })}
            </p>
          </>
        ) : (
          <>
            <h1 className="mt-5 font-display text-2xl font-extrabold text-navy">Certificate Not Found</h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              No certificate in our records matches the verification code
              <span className="mx-1 font-mono font-semibold text-navy">{norm || "— (empty)"}</span>.
              Check the code printed on the certificate and try again. If you believe this is an error,
              contact our support team.
            </p>
          </>
        )}

        <div className="mt-8 text-sm">
          <Link href="/" className="font-semibold text-blue-brand hover:underline">
            Back to OKE OGUN LEARN
          </Link>
        </div>
      </div>
    </main>
  );
}
