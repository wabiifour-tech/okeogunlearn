import Link from "next/link";
import { redirect } from "next/navigation";
import { Award, Download, Info, ShieldCheck } from "lucide-react";
import { requireStudent } from "@/lib/auth";
import { getStudentCertificateOverview } from "@/lib/certificates";

export const dynamic = "force-dynamic";
export const metadata = { title: "Certificates" };

export default async function CertificatesPage() {
  const session = await requireStudent();
  if (!session) redirect("/login");

  const { required, progress, issuedCertificates } = await getStudentCertificateOverview(session.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Certificates</h1>
        <p className="mt-1 text-sm text-slate-500">
          Complete at least {required}% of a course&apos;s published lessons to earn its certificate — issued
          automatically and verifiable by any school or employer.
        </p>
      </div>

      <div className="card flex items-start gap-3">
        <Info size={20} className="mt-0.5 shrink-0 text-blue-brand" />
        <div className="text-sm leading-relaxed text-slate-600">
          <p>
            <strong className="text-navy">How it works:</strong> your certificate is generated the moment your
            lesson progress crosses the {required}% threshold. Payment alone never qualifies a student —
            completion is verified from your actual lesson progress. Every certificate carries a unique serial
            and verification code that anyone can check on our public verification page.
          </p>
        </div>
      </div>

      {issuedCertificates.length > 0 && (
        <div className="card">
          <h2 className="font-display text-lg font-bold text-navy">Issued certificates</h2>
          <ul className="mt-4 space-y-3">
            {issuedCertificates.map((c) => (
              <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4">
                <div>
                  <p className="font-semibold text-navy">{c.courseName} Certificate</p>
                  <p className="text-xs text-slate-500">
                    Serial {c.serial} · issued{" "}
                    {c.issuedAt.toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" })} ·
                    verification code {c.verifyCode}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="badge bg-teal-brand/10 text-teal-brand">
                    <Award size={13} /> {Math.round(c.completionPct)}% completion
                  </span>
                  <a
                    href={`/api/certificates/${c.id}/pdf`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-navy inline-flex items-center gap-2 !px-4 !py-2 !text-xs"
                  >
                    <Download size={14} /> PDF
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {progress.length > 0 ? (
        <div className="card">
          <h2 className="font-display text-lg font-bold text-navy">Progress towards certificates</h2>
          <ul className="mt-4 space-y-3">
            {progress.map((p) => (
              <li key={p.slug} className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <div>
                    <p className="font-semibold text-navy">{p.name}</p>
                    <p className="text-xs text-slate-500">
                      {p.done}/{p.total} lessons completed
                      {p.issued && p.verifyCode ? (
                        <>
                          {" "}· verify at <span className="font-mono">/verify/{p.verifyCode}</span>
                        </>
                      ) : null}
                    </p>
                  </div>
                  <div className="text-right">
                    {p.issued ? (
                      <span className="badge bg-teal-brand/10 font-bold text-teal-brand">
                        <ShieldCheck size={13} /> EARNED · {Math.round(p.pct)}%
                      </span>
                    ) : p.total === 0 ? (
                      <span className="badge bg-slate-100 text-slate-500">Lessons coming soon</span>
                    ) : (
                      <span className={`badge font-bold ${p.pct >= required * 0.7 ? "bg-gold/15 text-yellow-700" : "bg-slate-100 text-slate-500"}`}>
                        {p.pct}% / {required}%
                      </span>
                    )}
                  </div>
                </div>
                <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${p.pct >= required ? "bg-teal-brand" : p.pct >= required * 0.7 ? "bg-gold" : "bg-blue-brand"}`}
                    style={{ width: `${Math.min(100, p.pct)}%` }}
                  />
                </div>
                {!p.issued && p.total > 0 && (
                  <div className="mt-3">
                    <Link href={`/dashboard/courses/${p.slug}`} className="text-xs font-semibold text-blue-brand hover:underline">
                      Continue lessons →
                    </Link>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="card text-sm text-slate-500">
          No active course enrolment yet — enroll in a course and complete its lessons to earn certificates.
        </div>
      )}
    </div>
  );
}
