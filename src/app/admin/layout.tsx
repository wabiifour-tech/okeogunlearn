import { redirect } from "next/navigation";
import { requireRoleRedirect, ADMIN_ROLES } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { AdminShell } from "@/components/dashboard-shell";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await requireRoleRedirect(ADMIN_ROLES, "/admin");

  const unread = await prisma.notification.count({ where: { userId: session.id, isRead: false } });
  void unread; // staff notifications arrive in Phase 2

  return (
    <AdminShell userName={`${session.firstName} ${session.lastName}`} role={session.role.replace("_", " ")}>
      {children}
    </AdminShell>
  );
}
