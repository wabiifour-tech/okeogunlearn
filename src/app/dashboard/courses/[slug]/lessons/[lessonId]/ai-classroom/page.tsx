import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Lock } from "lucide-react";
import { requireStudent } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { hasActiveEntitlement } from "@/lib/entitlements";
import { getSettings } from "@/lib/settings";
import { parseScript } from "@/lib/ai/script-builder";
import { AiClassroom } from "@/components/aiclassroom/AiClassroom";

export const dynamic = "force-dynamic";
export const metadata = { title: "AI Classroom" };

export default async function AiClassroomPage({
  params,
}: {
  params: Promise<{ slug: string; lessonId: string }>;
}) {
  const { slug, lessonId } = await params;
  const session = await requireStudent();
  if (!session) redirect("/login");

  const course = await prisma.course.findUnique({ where: { slug } });
  if (!course) notFound();

  const entitled = await hasActiveEntitlement(session.id, slug);
  if (!entitled) {
    return (
      <div className="mx-auto max-w-lg pt-10">
        <div className="card text-center">
          <Lock size={36} className="mx-auto text-gold" />
          <h1 className="mt-4 font-display text-xl font-bold text-navy">Access required</h1>
          <p className="mt-3 text-sm text-slate-600">The AI Classroom is part of the paid {course.name} programme.</p>
          <Link href="/dashboard/payments" className="btn-primary mt-5">Purchase Access</Link>
        </div>
      </div>
    );
  }

  const lesson = await prisma.lesson.findUnique({ where: { id: lessonId } });
  if (!lesson || lesson.courseId !== course.id || !lesson.isPublished) notFound();

  const settings = await getSettings();
  const script = parseScript(lesson.narrationScript);
  const tutorEnabled = settings.ai_classroom_enabled === "true" && settings.ai_tutor_enabled === "true";

  if (settings.ai_classroom_enabled !== "true" || !lesson.aiClassroomEnabled || !script) {
    return (
      <div className="mx-auto max-w-lg pt-10">
        <div className="card text-center">
          <h1 className="font-display text-xl font-bold text-navy">AI Classroom not ready</h1>
          <p className="mt-3 text-sm text-slate-600">
            The narrated classroom for this lesson has not been published yet. You can still study the lesson notes
            on the lesson page — your instructor will enable the AI Classroom as soon as the teaching script is validated.
          </p>
          <Link href={`/dashboard/courses/${slug}/lessons/${lessonId}`} className="btn-primary mt-5">Back to lesson</Link>
        </div>
      </div>
    );
  }

  const history = await prisma.aiTutorMessage.findMany({
    where: { userId: session.id, lessonId },
    orderBy: { createdAt: "asc" },
    take: 10,
    select: { role: true, content: true },
  });

  return (
    <AiClassroom
      script={script}
      lessonId={lesson.id}
      courseSlug={slug}
      courseName={course.name}
      revisionHref={`/api/lessons/${lesson.id}/revision-sheet`}
      voicePref={settings.ai_narration_voice || "en-NG"}
      tutorEnabled={tutorEnabled}
      narrationAudioUrl={lesson.narrationAudioUrl}
      initialTutorHistory={history.map((h) => ({ role: h.role === "STUDENT" ? "STUDENT" as const : "TUTOR" as const, content: h.content }))}
    />
  );
}
