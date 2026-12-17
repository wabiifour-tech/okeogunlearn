import Link from "next/link";
import { redirect } from "next/navigation";
import {
  AlertCircle, ArrowRight, BookOpen, CalendarDays, Clock, Flame, Megaphone,
  Medal, ShieldAlert, Sparkles, Trophy, Wallet,
} from "lucide-react";
import { requireStudent } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getSettings, naira } from "@/lib/settings";
import { getEntitlements } from "@/lib/entitlements";
import { getLeaderboard, getStreak, isGamificationEnabled } from "@/lib/gamification";

export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const session = await requireStudent();
  if (!session) redirect("/login");

  const [user, entitlements, announcements, attempts, payments] = await Promise.all([
    prisma.user.findUnique({ where: { id: session.id } }),
    getEntitlements(session.id),
    prisma.announcement.findMany({ where: { isActive: true, audience: { in: ["ALL", "STUDENTS"] } }, orderBy: { createdAt: "desc" }, take: 3 }),
    prisma.cbtAttempt.findMany({ where: { userId: session.id, submittedAt: { not: null } }, orderBy: { submittedAt: "desc" }, take: 5, include: { subject: { select: { name: true } } } }),
    prisma.payment.findMany({ where: { userId: session.id }, orderBy: { createdAt: "desc" }, include: { course: { select: { name: true } } } }),
  ]);
  if (!user) redirect("/login");
  const settings = await getSettings();

  const activeCourses = entitlements.filter((e) => e.status === "ACTIVE");
  const pendingPayments = payments.filter((p) => p.status === "PENDING");
  const rejectedPayments = payments.filter((p) => p.status === "REJECTED");
  const avgScore = attempts.length
    ? Math.round(attempts.reduce((s, a) => s + a.scorePercent, 0) / attempts.length)
    : null;

  // Phase 2: next incomplete lesson + pending assignments per active course
  const learning = await Promise.all(
    activeCourses.map(async (e) => {
      const lessons = await prisma.lesson.findMany({
        where: { courseId: e.courseId, isPublished: true },
        orderBy: [{ module: { sortOrder: "asc" } }, { sortOrder: "asc" }],
        select: { id: true, title: true },
      });
      const done = lessons.length
        ? await prisma.lessonProgress.findMany({ where: { userId: session.id, lessonId: { in: lessons.map((l) => l.id) } }, select: { lessonId: true } })
        : [];
      const doneSet = new Set(done.map((d) => d.lessonId));
      const next = lessons.find((l) => !doneSet.has(l.id)) ?? null;
      const percent = lessons.length ? Math.round((doneSet.size / lessons.length) * 100) : 0;
      const pendingAssignments = await prisma.assignment.count({
        where: { courseId: e.courseId, isPublished: true, submissions: { none: { userId: session.id } } },
      });
      return { slug: e.slug, name: e.name, next, percent, lessons: lessons.length, pendingAssignments };
    }),
  );

  // Phase 5: engagement summary (streak, badges, all-time rank)
  const gamification = await (async () => {
    if (!(await isGamificationEnabled())) return { on: false as const };
    const [streak, badges, board] = await Promise.all([
      getStreak(session.id),
      prisma.badgeAward.count({ where: { userId: session.id } }),
      getLeaderboard(session.id, "all"),
    ]);
    return { on: true as const, streak, badges, rank: board.myRank };
  })();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Welcome back, {user.firstName} 👋</h1>
          <p className="mt-1 text-sm text-slate-500">
            Registration ID <span className="font-mono font-semibold text-navy">{user.regId}</span> · {user.examType} {user.examYear} · {settings.current_session} session
          </p>
        </div>
        <Link href="/free-cbt" className="btn-outline !py-2.5"><Sparkles size={16} /> Free CBT Practice</Link>
      </div>

      {/* Alerts */}
      {pendingPayments.length > 0 && (
        <div className="flex items-start gap-3 rounded-2xl border border-gold/50 bg-gold/10 p-4">
          <AlertCircle size={20} className="mt-0.5 shrink-0 text-yellow-600" />
          <div className="text-sm">
            <p className="font-semibold text-navy">
              {pendingPayments.length === 1 ? "1 payment" : `${pendingPayments.length} payments`} awaiting verification
            </p>
            <p className="mt-1 text-slate-600">
              Transfer {naira(pendingPayments[0].amount)} for {pendingPayments[0].course.name} and send the receipt to WhatsApp{" "}
              <strong>{settings.contact_whatsapp}</strong>. Access activates after verification.
            </p>
            <Link href="/dashboard/payments" className="mt-2 inline-flex items-center gap-1 font-semibold text-blue-brand hover:underline">
              View payment details <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      )}
      {rejectedPayments.length > 0 && (
        <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4">
          <ShieldAlert size={20} className="mt-0.5 shrink-0 text-red-500" />
          <div className="text-sm">
            <p className="font-semibold text-red-700">
              {rejectedPayments.length === 1 ? "1 payment was" : `${rejectedPayments.length} payments were`} not approved
            </p>
            <p className="mt-1 text-slate-600">Reason: {rejectedPayments[0].adminNote ?? "Contact support"}. Need help? WhatsApp {settings.contact_whatsapp}.</p>
          </div>
        </div>
      )}

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card">
          <BookOpen size={20} className="text-blue-brand" />
          <p className="mt-3 font-display text-3xl font-extrabold text-navy">{activeCourses.length}</p>
          <p className="text-sm text-slate-500">Active course{activeCourses.length === 1 ? "" : "s"}</p>
        </div>
        <div className="card">
          <Clock size={20} className="text-teal-brand" />
          <p className="mt-3 font-display text-3xl font-extrabold text-navy">{activeCourses[0]?.daysRemaining ?? 0}</p>
          <p className="text-sm text-slate-500">days left on {activeCourses[0]?.name ?? "—"}</p>
        </div>
        <div className="card">
          <Wallet size={20} className="text-gold" />
          <p className="mt-3 font-display text-3xl font-extrabold text-navy">{attempts.length}</p>
          <p className="text-sm text-slate-500">CBT sessions completed</p>
        </div>
        <div className="card">
          <CalendarDays size={20} className="text-teal-brand" />
          <p className="mt-3 font-display text-3xl font-extrabold text-navy">{avgScore !== null ? `${avgScore}%` : "—"}</p>
          <p className="text-sm text-slate-500">average recent score</p>
        </div>
      </div>

      {/* Phase 5: engagement strip — streak, badges, leaderboard rank */}
      {gamification.on && (
        <div className="card flex flex-wrap items-center gap-4 !py-4">
          <Link href="/dashboard/achievements" className="flex min-w-36 items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gold/15 text-gold"><Flame size={20} /></span>
            <span>
              <span className="block font-display text-lg font-extrabold leading-tight text-navy">{gamification.streak.currentStreak} day{gamification.streak.currentStreak === 1 ? "" : "s"}</span>
              <span className="text-xs text-slate-500">streak — keep it burning</span>
            </span>
          </Link>
          <Link href="/dashboard/achievements" className="flex min-w-36 items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-brand/10 text-teal-brand"><Medal size={20} /></span>
            <span>
              <span className="block font-display text-lg font-extrabold leading-tight text-navy">{gamification.badges}</span>
              <span className="text-xs text-slate-500">badges earned</span>
            </span>
          </Link>
          <Link href="/dashboard/leaderboard" className="flex min-w-36 items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-navy/10 text-navy"><Trophy size={20} /></span>
            <span>
              <span className="block font-display text-lg font-extrabold leading-tight text-navy">{gamification.rank ? `#${gamification.rank}` : "Unranked"}</span>
              <span className="text-xs text-slate-500">leaderboard (all-time)</span>
            </span>
          </Link>
          <Link href="/dashboard/leaderboard" className="ml-auto text-sm font-semibold text-blue-brand hover:underline">View leaderboard →</Link>
        </div>
      )}

      {/* Continue learning (Phase 2 LMS) */}
      {learning.length > 0 && (
        <div className="card">
          <h2 className="font-display text-lg font-bold text-navy">Continue learning</h2>
          <ul className="mt-4 space-y-3">
            {learning.map((l) => (
              <li key={l.slug} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4">
                <div className="min-w-0">
                  <p className="font-semibold text-navy">{l.name}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {l.lessons === 0
                      ? "Lessons are being prepared — check back soon"
                      : `${l.percent}% complete (${l.lessons - Math.round((l.percent / 100) * l.lessons)} lessons left)`}
                    {l.pendingAssignments > 0 && ` · ${l.pendingAssignments} assignment${l.pendingAssignments === 1 ? "" : "s"} to submit`}
                  </p>
                </div>
                {l.next ? (
                  <Link href={`/dashboard/courses/${l.slug}/lessons/${l.next.id}`} className="btn-primary !px-4 !py-2 text-xs whitespace-nowrap">
                    {l.percent > 0 ? "Continue" : "Start"} — {l.next.title.slice(0, 30)}{l.next.title.length > 30 ? "…" : ""}
                  </Link>
                ) : (
                  <Link href={`/dashboard/courses/${l.slug}`} className="btn-outline !px-4 !py-2 text-xs whitespace-nowrap">Open course</Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Courses */}
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-navy">My courses</h2>
            <Link href="/dashboard/courses" className="text-sm font-semibold text-blue-brand hover:underline">Manage →</Link>
          </div>
          {entitlements.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">
              No course access yet. After your payment is verified, your courses appear here.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {entitlements.map((e) => (
                <li key={e.courseId} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4">
                  <div>
                    <p className="font-semibold text-navy">{e.name}</p>
                    <p className="text-xs text-slate-500">
                      {e.status === "ACTIVE"
                        ? `Expires ${e.accessExpiresAt?.toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" })} · ${e.daysRemaining} days left`
                        : e.status === "EXPIRED" ? "Access expired — renew to continue" : "Access revoked"}
                    </p>
                  </div>
                  <span className={`badge ${e.status === "ACTIVE" ? "bg-teal-brand/10 text-teal-brand" : e.status === "EXPIRED" ? "bg-gold/15 text-yellow-700" : "bg-red-100 text-red-600"}`}>
                    {e.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Announcements */}
        <div className="card">
          <h2 className="font-display text-lg font-bold text-navy">Announcements</h2>
          {announcements.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">No announcements yet.</p>
          ) : (
            <ul className="mt-4 space-y-4">
              {announcements.map((a) => (
                <li key={a.id} className="border-l-2 border-teal-brand pl-3">
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-navy"><Megaphone size={14} className="text-teal-brand" /> {a.title}</p>
                  <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-slate-600">{a.body}</p>
                  <p className="mt-1 text-[11px] text-slate-400">{a.createdAt.toLocaleDateString("en-NG", { day: "numeric", month: "short" })}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Recent results */}
      <div className="card">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-navy">Recent CBT results</h2>
          <Link href="/dashboard/results" className="text-sm font-semibold text-blue-brand hover:underline">All results →</Link>
        </div>
        {attempts.length === 0 ? (
          <p className="mt-4 text-sm text-slate-500">
            No practice sessions yet. <Link href="/free-cbt" className="font-semibold text-blue-brand hover:underline">Try the free CBT centre →</Link>
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs uppercase tracking-wider text-slate-400">
                  <th className="pb-2 pr-4">Subject</th>
                  <th className="pb-2 pr-4">Mode</th>
                  <th className="pb-2 pr-4">Score</th>
                  <th className="pb-2">Date</th>
                </tr>
              </thead>
              <tbody>
                {attempts.map((a) => (
                  <tr key={a.id} className="border-b border-slate-100 last:border-0">
                    <td className="py-2.5 pr-4 font-semibold text-navy">{a.subject.name}</td>
                    <td className="py-2.5 pr-4 text-slate-500">{a.mode}</td>
                    <td className="py-2.5 pr-4">
                      <span className={`font-bold ${a.scorePercent >= 70 ? "text-teal-brand" : a.scorePercent >= 50 ? "text-yellow-600" : "text-red-500"}`}>
                        {a.correctCount}/{a.totalQuestions} ({a.scorePercent}%)
                      </span>
                    </td>
                    <td className="py-2.5 text-slate-500">{a.submittedAt?.toLocaleDateString("en-NG", { day: "numeric", month: "short" })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
