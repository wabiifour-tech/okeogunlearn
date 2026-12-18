import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, BadgeCheck, Clock, Lock } from "lucide-react";
import { requireStudent } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { naira } from "@/lib/settings";
import { getEntitlements } from "@/lib/entitlements";

export const dynamic = "force-dynamic";
export const metadata = { title: "My Courses" };

export default async function MyCoursesPage() {
  const session = await requireStudent();
  if (!session) redirect("/login");

  const [courses, entitlements] = await Promise.all([
    prisma.course.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } }),
    getEntitlements(session.id),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">My Courses</h1>
        <p className="mt-1 text-sm text-slate-500">
          Each course opens on its own payment — paying for Mathematics does not open English Language.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {courses.map((c) => {
          const ent = entitlements.find((e) => e.slug === c.slug);
          const active = ent?.status === "ACTIVE";
          return (
            <div key={c.id} className={`card flex flex-col ${active ? "border-teal-brand/50" : ""}`}>
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-navy">{c.name}</h2>
                {active
                  ? <span className="badge bg-teal-brand/10 text-teal-brand"><BadgeCheck size={13} /> Active</span>
                  : <span className="badge bg-slate-100 text-slate-500"><Lock size={13} /> Locked</span>}
              </div>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{c.description.split(". ")[0]}.</p>
              {active && ent ? (
                <p className="mt-3 flex items-center gap-1.5 text-sm font-semibold text-teal-brand">
                  <Clock size={15} /> Access until {ent.accessExpiresAt?.toLocaleDateString("en-NG", { day: "numeric", month: "long", year: "numeric" })}
                </p>
              ) : (
                <p className="mt-3 text-sm text-slate-500">
                  {naira(c.price)} · {c.durationMonths} months access
                </p>
              )}
              <div className="mt-5">
                {active ? (
                  <Link href={`/dashboard/courses/${c.slug}`} className="btn-primary w-full">
                    Open Course <ArrowRight size={16} />
                  </Link>
                ) : (
                  <Link href="/dashboard/payments" className="btn-outline w-full">
                    {ent?.status === "EXPIRED" ? "Renew Access" : "Purchase & Unlock"}
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
