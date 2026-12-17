import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ClipboardList, ExternalLink } from "lucide-react";
import { requireStudent } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { hasActiveEntitlement } from "@/lib/entitlements";
import { AssignmentSubmitForm } from "@/components/assignment-submit";

export const dynamic = "force-dynamic";

export default async function CourseAssignmentsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const session = await requireStudent();
  if (!session) redirect("/login");

  const course = await prisma.course.findUnique({ where: { slug } });
  if (!course) notFound();

  const allowed = await hasActiveEntitlement(session.id, slug);
  if (!allowed) {
    return (
      <div className="mx-auto max-w-lg">
        <div className="card text-center">
          <h1 className="font-display text-xl font-bold text-navy">Access required</h1>
          <p className="mt-3 text-sm text-slate-600">You need active access to {course.name} to view its assignments.</p>
          <Link href="/dashboard/payments" className="btn-primary mt-5">Purchase Access</Link>
        </div>
      </div>
    );
  }

  const assignments = await prisma.assignment.findMany({
    where: { courseId: course.id, isPublished: true },
    orderBy: { createdAt: "desc" },
    include: { submissions: { where: { userId: session.id } } },
  });

  return (
    <div className="space-y-6">
      <div>
        <Link href={`/dashboard/courses/${slug}`} className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-navy">
          <ArrowLeft size={15} /> {course.name}
        </Link>
        <h1 className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Assignments</h1>
        <p className="mt-1 text-sm text-slate-500">
          Submit your answers here. You can update a submission until it is graded; after grading the score and feedback appear below.
        </p>
      </div>

      {assignments.length === 0 && (
        <div className="card flex items-center gap-3 text-sm text-slate-500">
          <ClipboardList size={22} className="text-slate-300" />
          No assignments have been posted for this course yet.
        </div>
      )}

      {assignments.map((a) => {
        const sub = a.submissions[0];
        const graded = sub?.status === "GRADED";
        const late = a.dueAt && (!sub || sub.submittedAt > a.dueAt);
        return (
          <div key={a.id} className="card">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-navy">{a.title}</h2>
                <p className="mt-1 whitespace-pre-line text-sm text-slate-600">{a.instructions}</p>
                <p className="mt-2 text-xs text-slate-400">
                  {a.dueAt
                    ? `Due ${a.dueAt.toLocaleString("en-NG", { weekday: "short", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}`
                    : "No due date"}
                  {" · "}max {a.maxScore} pts
                  {late && <span className="ml-2 font-semibold text-red-500">LATE / AT RISK</span>}
                </p>
              </div>
              {graded && (
                <span className="badge !bg-teal-brand/10 !text-teal-brand">{sub?.score}/{a.maxScore}</span>
              )}
              {!graded && sub && <span className="badge !bg-gold/20 !text-navy">submitted — awaiting grade</span>}
            </div>

            {graded && sub?.feedback && (
              <p className="mt-3 rounded-lg bg-cream p-3 text-sm text-slate-600">Instructor feedback: {sub.feedback}</p>
            )}

            {graded ? (
              <p className="mt-3 text-xs text-slate-400">This submission has been graded and can no longer be edited.</p>
            ) : (
              <AssignmentSubmitForm
                assignmentId={a.id}
                existing={sub ? { content: sub.content, linkUrl: sub.linkUrl } : null}
              />
            )}

            {sub?.linkUrl && (
              <a href={sub.linkUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-brand hover:underline">
                <ExternalLink size={12} /> Your linked document
              </a>
            )}
          </div>
        );
      })}
    </div>
  );
}
