import { Award, Download } from "lucide-react";
import { requireRoleRedirect, ADMIN_ROLES } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Certificates — Admin" };

/**
 * Phase 4 — Admin view of every issued certificate, with search and
 * verification links. Revocation is NOT available here by design:
 * certificates record genuine completion and stay verifiable.
 */
export default async function AdminCertificatesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  await requireRoleRedirect(ADMIN_ROLES, "/admin/certificates");
  const { q } = await searchParams;
  const query = (q ?? "").trim();

  const where = query
    ? {
        OR: [
          { serial: { contains: query } },
          { verifyCode: { contains: query.toUpperCase() } },
          { user: { OR: [{ firstName: { contains: query } }, { lastName: { contains: query } }, { email: { contains: query } }] } },
          { course: { name: { contains: query } } },
        ],
      }
    : {};

  const [certs, total] = await Promise.all([
    prisma.certificate.findMany({
      where,
      include: {
        user: { select: { firstName: true, lastName: true, email: true, regId: true } },
        course: { select: { name: true } },
      },
      orderBy: { issuedAt: "desc" },
      take: 200,
    }),
    prisma.certificate.count(),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Certificates</h1>
          <p className="mt-1 text-sm text-slate-500">
            {total} issued in total · each certificate is publicly verifiable via its code at /verify.
          </p>
        </div>
        <form className="flex gap-2">
          <input
            name="q"
            defaultValue={query}
            placeholder="Search serial, code, student…"
            className="input !w-64"
          />
          <button className="btn-navy !px-4 !py-2 !text-xs">Search</button>
        </form>
      </div>

      {certs.length === 0 ? (
        <div className="card text-sm text-slate-500">
          {query ? `No certificates match “${query}”.` : "No certificates issued yet — they are auto-issued when a student completes at least the required percentage of a course."}
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wider text-slate-400">
                <th className="pb-2 pr-4">Serial</th>
                <th className="pb-2 pr-4">Student</th>
                <th className="pb-2 pr-4">Course</th>
                <th className="pb-2 pr-4">Completion</th>
                <th className="pb-2 pr-4">Issued</th>
                <th className="pb-2 pr-4">Verification</th>
                <th className="pb-2">PDF</th>
              </tr>
            </thead>
            <tbody>
              {certs.map((c) => (
                <tr key={c.id} className="border-b border-slate-100 last:border-0">
                  <td className="py-2.5 pr-4 font-mono text-xs font-bold text-navy">{c.serial}</td>
                  <td className="py-2.5 pr-4">
                    <p className="font-semibold text-navy">{c.user.firstName} {c.user.lastName}</p>
                    <p className="text-[11px] text-slate-400">{c.user.regId}</p>
                  </td>
                  <td className="py-2.5 pr-4 text-slate-600">{c.course.name}</td>
                  <td className="py-2.5 pr-4">
                    <span className="badge bg-teal-brand/10 font-bold text-teal-brand">
                      <Award size={12} /> {Math.round(c.completionPct)}%
                    </span>
                  </td>
                  <td className="py-2.5 pr-4 text-slate-500">
                    {c.issuedAt.toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" })}
                  </td>
                  <td className="py-2.5 pr-4">
                    <a href={`/verify/${c.verifyCode}`} target="_blank" rel="noreferrer" className="font-mono text-xs font-semibold text-blue-brand hover:underline">
                      {c.verifyCode}
                    </a>
                  </td>
                  <td className="py-2.5">
                    <a
                      href={`/api/certificates/${c.id}/pdf`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-blue-brand"
                    >
                      <Download size={13} /> Open
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {total > 200 && !query && (
            <p className="mt-3 text-xs text-slate-400">Showing the 200 most recent of {total} certificates — search to find others.</p>
          )}
        </div>
      )}
    </div>
  );
}
