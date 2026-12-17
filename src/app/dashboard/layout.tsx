import { requireRoleRedirect } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { DashboardShell } from "@/components/dashboard-shell";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await requireRoleRedirect(
    ["STUDENT", "ADMIN", "SUPER_ADMIN", "INSTRUCTOR"],
    "/dashboard",
  );

  const unread = await prisma.notification.count({ where: { userId: session.id, isRead: false } });

  return (
    <DashboardShell userName={`${session.firstName} ${session.lastName}`} regId={session.regId} unread={unread}>
      {children}
    </DashboardShell>
  );
}
