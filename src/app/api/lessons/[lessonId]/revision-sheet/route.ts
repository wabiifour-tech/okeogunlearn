import { NextResponse } from "next/server";
import katex from "katex";
import { prisma } from "@/lib/db";
import { requireStudent } from "@/lib/auth";
import { hasActiveEntitlement } from "@/lib/entitlements";
import { getSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

function renderMath(text: string): string {
  const parts = text.split(/(\$[^$]+\$)/g);
  return parts
    .map((seg) => {
      if (seg.startsWith("$") && seg.endsWith("$") && seg.length > 2) {
        try {
          return katex.renderToString(seg.slice(1, -1), { throwOnError: false, output: "html" });
        } catch {
          return seg.replace(/\$/g, "");
        }
      }
      return seg.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    })
    .join("");
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** Downloadable revision sheet — generated from the instructor's verified notes. */
export async function GET(_req: Request, { params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = await params;
  const session = await requireStudent();
  if (!session) return NextResponse.json({ error: "Not logged in." }, { status: 401 });

  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    include: { course: { select: { slug: true, name: true } }, module: { select: { title: true } } },
  });
  if (!lesson || !lesson.isPublished) return NextResponse.json({ error: "Lesson not found." }, { status: 404 });

  const entitled = await hasActiveEntitlement(session.id, lesson.course.slug);
  if (!entitled) return NextResponse.json({ error: "You need active access to this course." }, { status: 403 });

  const settings = await getSettings();
  const keywords = lesson.keywords ? (JSON.parse(lesson.keywords) as string[]) : [];
  const paragraphs = (lesson.notes ?? "").split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);

  const body = paragraphs
    .map((p) => `<p>${renderMath(p)}</p>`)
    .join("\n");

  const filename = `${lesson.title.replace(/[^a-z0-9]+/gi, "-").replace(/(^-|-$)/g, "").toLowerCase()}-revision-sheet.html`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${escapeHtml(lesson.title)} — Revision Sheet | ${escapeHtml(settings.site_name)}</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
<style>
  @page { margin: 18mm; }
  body { font-family: Georgia, 'Times New Roman', serif; color: #0B1F4D; max-width: 720px; margin: 0 auto; padding: 24px; line-height: 1.65; }
  header { border-bottom: 3px solid #08A6A6; padding-bottom: 12px; margin-bottom: 20px; }
  header h1 { margin: 0; font-size: 22px; }
  header p { margin: 6px 0 0; color: #1769AA; font-size: 13px; }
  .keywords { background: #FFF7E6; border: 1px solid #F59E0B; border-radius: 8px; padding: 10px 14px; font-size: 13px; margin: 14px 0 20px; }
  .keywords strong { color: #0B1F4D; }
  .kchip { display: inline-block; background: #0B1F4D; color: #fff; border-radius: 999px; padding: 2px 10px; margin: 2px 4px 2px 0; font-size: 12px; }
  section { margin-top: 18px; }
  h2 { color: #1769AA; font-size: 16px; border-left: 4px solid #08A6A6; padding-left: 8px; }
  p { margin: 8px 0; }
  footer { margin-top: 28px; border-top: 1px solid #ccc; padding-top: 10px; font-size: 11px; color: #555; }
  .katex { font-size: 1.05em; }
</style>
</head>
<body>
<header>
  <h1>${escapeHtml(lesson.title)}</h1>
  <p>${escapeHtml(lesson.course.name)} · ${escapeHtml(lesson.module.title)} · ${escapeHtml(settings.site_name)} — AI Classroom revision sheet</p>
</header>
${keywords.length ? `<div class="keywords"><strong>Key terms:</strong> ${keywords.map((k) => `<span class="kchip">${escapeHtml(k)}</span>`).join("")}</div>` : ""}
${lesson.summary ? `<section><h2>What this lesson covers</h2><p>${renderMath(lesson.summary)}</p></section>` : ""}
${body ? `<section><h2>Lesson notes</h2>${body}</section>` : `<section><p>Lesson notes are being prepared. Please check back soon.</p></section>`}
${lesson.tutorNotes ? `<section><h2>Instructor revision guidance</h2><p>${renderMath(lesson.tutorNotes)}</p></section>` : ""}
<footer>
  Generated from the verified teaching notes of ${escapeHtml(settings.site_name)} (${escapeHtml(settings.current_session)} session).
  Student copy — ${escapeHtml(session.firstName)} ${escapeHtml(session.lastName)} (${escapeHtml(session.regId)}).
  Print this page or save it as PDF from your browser for offline revision.
</footer>
</body>
</html>`;

  return new NextResponse(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
