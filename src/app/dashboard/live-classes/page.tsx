import Link from "next/link";
import { redirect } from "next/navigation";
import { CalendarDays, ExternalLink, Video } from "lucide-react";
import { requireStudent } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getEntitlements } from "@/lib/entitlements";

export const dynamic = "force-dynamic";
export const metadata = { title: "Live Classes" };

export default async function LiveClassesPage() {
  const session = await requireStudent();
  if (!session) redirect("/login");

  const entitlements = await getEntitlements(session.id);
  const activeSlugs = entitlements.filter((e) => e.status === "ACTIVE").map((e) => e.slug);
  const allowedCourseIds = activeSlugs.length
    ? (await prisma.course.findMany({ where: { slug: { in: activeSlugs } } })).map((c) => c.id)
    : [];

  const now = new Date();
  const upcoming = allowedCourseIds.length ? await prisma.liveClass.findMany({
    where: { courseId: { in: allowedCourseIds }, status: { in: ["SCHEDULED", "LIVE"] }, scheduledFor: { gte: new Date(now.getTime() - 2 * 60 * 60 * 1000) } },
    orderBy: { scheduledFor: "asc" },
    include: { course: { select: { name: true } }, instructor: { select: { firstName: true, lastName: true } } },
  }) : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Live Classes</h1>
        <p className="mt-1 text-sm text-slate-500">
          Scheduled classes for your active courses appear here with a join link when the class is live.
        </p>
      </div>

      {activeSlugs.length === 0 ? (
        <div className="card text-sm text-slate-500">
          You have no active course yet — live classes become available for your enrolled courses once access is verified.
          <Link href="/dashboard/payments" className="ml-1 font-semibold text-blue-brand hover:underline">Purchase access →</Link>
        </div>
      ) : upcoming.length === 0 ? (
        <div className="card text-sm text-slate-500">
          <CalendarDays size={22} className="mb-2 text-slate-300" />
          No live classes are currently scheduled for your courses. When an instructor schedules one, it appears here with a join link.
        </div>
      ) : (
        <ul className="space-y-4">
          {upcoming.map((c) => (
            <li key={c.id} className="card">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="badge bg-teal-brand/10 text-teal-brand">{c.course.name}{c.status === "LIVE" ? " · LIVE NOW" : ""}</p>
                  <h2 className="mt-2 font-display text-lg font-bold text-navy">{c.title}</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {c.scheduledFor.toLocaleString("en-NG", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })}
                    {c.instructor ? ` · Instructor: ${c.instructor.firstName} ${c.instructor.lastName}` : ""}
                  </p>
                  {c.description && <p className="mt-2 text-sm text-slate-600">{c.description}</p>}
                </div>
                {c.joinUrl && c.status === "LIVE" && (
                  <a href={c.joinUrl} target="_blank" rel="noopener noreferrer" className="btn-gold">
                    <ExternalLink size={16} /> Join Class
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="card border-dashed">
        <div className="flex items-start gap-3">
          <Video size={22} className="mt-0.5 shrink-0 text-teal-brand" />
          <div>
            <h3 className="font-display font-bold text-navy">About live classes</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              OKE OGUN LEARN supports scheduled classes with external classroom links, embedded streams
              and YouTube Live. We are transparent about what each class is: when a class uses an
              external platform, the join button opens that platform — the platform itself does not
              pretend an embedded video is an interactive classroom.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
