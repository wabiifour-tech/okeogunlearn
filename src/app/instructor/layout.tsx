import { redirect } from "next/navigation";
import { requireRoleRedirect, STAFF_ROLES } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { InstructorShell } from "@/components/dashboard-shell";

export const dynamic = "force-dynamic";

export default async function InstructorLayout({ children }: { children: React.ReactNode }) {
  const session = await requireRoleRedirect(STAFF_ROLES, "/instructor");

  return (
    <InstructorShell userName={`${session.firstName} ${session.lastName}`} role={session.role.replace("_", " ")}>
      {children}
    </InstructorShell>
  );
}
