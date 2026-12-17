import { redirect } from "next/navigation";
import { requireRole, ADMIN_ROLES } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Audit Logs" };

const ACTION_COLORS: Record<string, string> = {
  PAYMENT_APPROVE: "bg-teal-brand/10 text-teal-brand",
  PAYMENT_REJECT: "bg-red-100 text-red-600",
  ACCESS_GRANT: "bg-blue-brand/10 text-blue-brand",
  ACCESS_REVOKE: "bg-red-100 text-red-600",
  SETUP_SUPER_ADMIN: "bg-navy text-white",
  SETUP_DENIED: "bg-red-100 text-red-600",
};

export default async function AdminAuditPage() {
  const session = await requireRole(ADMIN_ROLES);
  if (!session) redirect("/login?next=/admin/audit");

  const logs = await prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 150 });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Audit Logs</h1>
        <p className="mt-1 text-sm text-slate-500">
          Every administrative action is recorded: who did it, what changed and when. This record is append-only.
        </p>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wider text-slate-400">
              <th className="pb-3 pr-4">Time</th>
              <th className="pb-3 pr-4">Action</th>
              <th className="pb-3 pr-4">Actor</th>
              <th className="pb-3 pr-4">Entity</th>
              <th className="pb-3">Details</th>
            </tr>
          </thead>
          <tbody>
            {logs.length === 0 && (
              <tr><td colSpan={5} className="py-6 text-center text-slate-400">No audit entries yet.</td></tr>
            )}
            {logs.map((log) => (
              <tr key={log.id} className="border-b border-slate-100 last:border-0">
                <td className="py-2.5 pr-4 whitespace-nowrap text-slate-500">
                  {log.createdAt.toLocaleString("en-NG", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                </td>
                <td className="py-2.5 pr-4">
                  <span className={`badge whitespace-nowrap ${ACTION_COLORS[log.action] ?? "bg-slate-100 text-slate-600"}`}>{log.action}</span>
                </td>
                <td className="py-2.5 pr-4 text-slate-600">{log.actorEmail}</td>
                <td className="py-2.5 pr-4 font-mono text-xs text-slate-500">{log.entity}{log.entityId ? `:${log.entityId.slice(-8)}` : ""}</td>
                <td className="py-2.5 font-mono text-xs text-slate-500">{log.details ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
