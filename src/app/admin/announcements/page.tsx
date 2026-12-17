import { redirect } from "next/navigation";
import { Megaphone } from "lucide-react";
import { requireRole, ADMIN_ROLES } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { saveAnnouncementAction, toggleAnnouncementAction } from "@/app/actions/admin";
import { ActionForm } from "@/components/action-form";

export const dynamic = "force-dynamic";
export const metadata = { title: "Announcements" };

export default async function AdminAnnouncementsPage() {
  const session = await requireRole(ADMIN_ROLES);
  if (!session) redirect("/login?next=/admin/announcements");

  const announcements = await prisma.announcement.findMany({ orderBy: { createdAt: "desc" }, take: 50 });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Announcements</h1>
        <p className="mt-1 text-sm text-slate-500">Platform-wide messages shown on the student dashboard.</p>
      </div>

      <div className="card">
        <h2 className="font-display text-lg font-bold text-navy">Publish an announcement</h2>
        <div className="mt-4">
          <ActionForm action={saveAnnouncementAction} hiddenFields={{}} submitLabel="Publish">
            <div className="space-y-3">
              <input name="title" required className="input" placeholder="Title, e.g. Live class schedule for December" />
              <textarea name="body" required rows={3} className="input" placeholder="Full message to students…" />
              <select name="audience" className="input max-w-xs" defaultValue="STUDENTS">
                <option value="STUDENTS">Students only</option>
                <option value="ALL">Everyone</option>
              </select>
            </div>
          </ActionForm>
        </div>
      </div>

      <div className="space-y-3">
        {announcements.length === 0 && <div className="card text-sm text-slate-500"><Megaphone size={20} className="mb-2 text-slate-300" /> No announcements yet.</div>}
        {announcements.map((a) => (
          <div key={a.id} className={`card !p-4 ${!a.isActive ? "opacity-60" : ""}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-navy">{a.title} <span className="badge ml-2 bg-slate-100 text-slate-500">{a.audience}</span></p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{a.body}</p>
                <p className="mt-1.5 text-xs text-slate-400">{a.createdAt.toLocaleString("en-NG", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}</p>
              </div>
              <ActionForm
                action={toggleAnnouncementAction}
                hiddenFields={{ id: a.id, isActive: String(!a.isActive) }}
                submitLabel={a.isActive ? "Hide" : "Publish"}
                submitClass="btn-outline !px-3 !py-1.5 text-xs"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
