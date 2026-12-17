import Link from "next/link";
import { redirect } from "next/navigation";
import { BookOpen, Clock, GraduationCap, ListChecks, Wallet, Award } from "lucide-react";
import { requireRole, STAFF_ROLES } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getSettings, naira } from "@/lib/settings";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin Overview" };

export default async function AdminOverviewPage() {
  const session = await requireRole(STAFF_ROLES);
  if (!session) redirect("/login");

  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);

  const [studentCount, pendingCount, approvedAgg, monthApprovedAgg, activeEntitlements, questionCount, certificateCount, memoryCount, waitlistCount, recentPayments, recentStudents] =
    await Promise.all([
      prisma.user.count({ where: { role: "STUDENT" } }),
      prisma.payment.count({ where: { status: "PENDING" } }),
      prisma.payment.aggregate({ where: { status: "APPROVED" }, _sum: { amount: true }, _count: true }),
      prisma.payment.aggregate({ where: { status: "APPROVED", reviewedAt: { gte: monthStart } }, _sum: { amount: true }, _count: true }),
      prisma.enrolment.count({ where: { status: "ACTIVE" } }),
      prisma.question.count({ where: { isActive: true } }),
      prisma.certificate.count(),
      prisma.memoryBoxItem.count({ where: { isActive: true } }),
      prisma.waitlistEntry.count(),
      prisma.payment.findMany({ where: { status: "PENDING" }, orderBy: { createdAt: "asc" }, take: 5, include: { user: { select: { firstName: true, lastName: true, regId: true } }, course: { select: { name: true } } } }),
      prisma.user.findMany({ where: { role: "STUDENT" }, orderBy: { createdAt: "desc" }, take: 5, select: { id: true, firstName: true, lastName: true, regId: true, createdAt: true, school: true } }),
    ]);

  const settings = await getSettings();

  const stats = [
    { icon: GraduationCap, label: "Registered students", value: studentCount, href: "/admin/students" },
    { icon: Clock, label: "Pending verifications", value: pendingCount, href: "/admin/payments", accent: pendingCount > 0 ? "text-gold" : "text-slate-300" },
    { icon: Wallet, label: "Approved revenue (all time)", value: naira(approvedAgg._sum.amount ?? 0), href: "/admin/payments" },
    { icon: Wallet, label: `Approved revenue (${monthStart.toLocaleDateString("en-NG", { month: "long" })})`, value: naira(monthApprovedAgg._sum.amount ?? 0), href: "/admin/payments" },
    { icon: BookOpen, label: "Active course entitlements", value: activeEntitlements, href: "/admin/students" },
    { icon: ListChecks, label: "CBT questions in bank", value: questionCount, href: "/admin/questions" },
    { icon: Award, label: "Certificates issued", value: certificateCount, href: "/admin/certificates" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Admin Overview</h1>
          <p className="mt-1 text-sm text-slate-500">
            {settings.current_session} session · bank: {settings.bank_name} {settings.bank_account_number} ({settings.bank_account_name})
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/payments" className="btn-primary !py-2.5 text-sm">Verify Payments{pendingCount > 0 ? ` (${pendingCount})` : ""}</Link>
          <Link href="/admin/questions" className="btn-outline !py-2.5 text-sm">Question Bank</Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="card transition hover:shadow-md">
            <s.icon size={20} className={s.accent ?? "text-blue-brand"} />
            <p className="mt-3 font-display text-3xl font-extrabold text-navy">{s.value}</p>
            <p className="text-sm text-slate-500">{s.label}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-navy">Oldest pending payments</h2>
            <Link href="/admin/payments" className="text-sm font-semibold text-blue-brand hover:underline">Verify →</Link>
          </div>
          {recentPayments.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">No pending payments. Payments appear here the moment a student registers or adds a course.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {recentPayments.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3.5 text-sm">
                  <div>
                    <p className="font-semibold text-navy">{p.user.firstName} {p.user.lastName} <span className="font-mono text-xs text-slate-400">{p.user.regId}</span></p>
                    <p className="text-xs text-slate-500">{p.course.name} · {p.reference} · {p.createdAt.toLocaleDateString("en-NG", { day: "numeric", month: "short" })}</p>
                  </div>
                  <span className="font-display font-bold text-teal-brand">{naira(p.amount)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-navy">Newest students</h2>
            <Link href="/admin/students" className="text-sm font-semibold text-blue-brand hover:underline">All students →</Link>
          </div>
          {recentStudents.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">No students registered yet.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {recentStudents.map((s) => (
                <li key={s.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3.5 text-sm">
                  <div>
                    <Link href={`/admin/students/${s.id}`} className="font-semibold text-navy hover:underline">{s.firstName} {s.lastName}</Link>
                    <p className="text-xs text-slate-500">{s.school} · {s.regId}</p>
                  </div>
                  <span className="text-xs text-slate-400">{s.createdAt.toLocaleDateString("en-NG", { day: "numeric", month: "short" })}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card text-center">
          <p className="font-display text-2xl font-extrabold text-navy">{memoryCount}</p>
          <p className="text-sm text-slate-500">Memory Box cards live</p>
        </div>
        <div className="card text-center">
          <p className="font-display text-2xl font-extrabold text-navy">{waitlistCount}</p>
          <p className="text-sm text-slate-500">JAMB waitlist entries</p>
        </div>
        <div className="card text-center">
          <p className="font-display text-2xl font-extrabold text-navy">{settings.jamb_status.replace("_", " ")}</p>
          <p className="text-sm text-slate-500">JAMB programme status</p>
        </div>
      </div>
    </div>
  );
}
