import { redirect } from "next/navigation";
import { Bell } from "lucide-react";
import { requireStudent } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { markNotificationsReadAction } from "@/app/actions/student";

export const dynamic = "force-dynamic";
export const metadata = { title: "Notifications" };

export default async function NotificationsPage() {
  const session = await requireStudent();
  if (!session) redirect("/login");

  const notifications = await prisma.notification.findMany({
    where: { userId: session.id },
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Notifications</h1>
          <p className="mt-1 text-sm text-slate-500">Payment decisions, course access changes and platform updates.</p>
        </div>
        {notifications.some((n) => !n.isRead) && (
          <form action={markNotificationsReadAction}>
            <button className="btn-outline !py-2 text-sm">Mark all as read</button>
          </form>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="card text-sm text-slate-500">
          <Bell size={22} className="mb-2 text-slate-300" />
          No notifications yet. When an administrator approves or rejects a payment, you will be notified here.
        </div>
      ) : (
        <ul className="space-y-3">
          {notifications.map((n) => (
            <li key={n.id} className={`card flex items-start gap-3 !p-4 ${!n.isRead ? "border-teal-brand/50 bg-teal-brand/5" : ""}`}>
              <Bell size={17} className={`mt-0.5 shrink-0 ${n.isRead ? "text-slate-300" : "text-teal-brand"}`} />
              <div>
                <p className="font-semibold text-navy">{n.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{n.body}</p>
                {n.link && (
                  <a href={n.link} className="mt-1.5 inline-block text-xs font-semibold text-blue-brand hover:underline">Open →</a>
                )}
                <p className="mt-1.5 text-xs text-slate-400">{n.createdAt.toLocaleString("en-NG", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
