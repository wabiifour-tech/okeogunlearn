import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

/** Toggle a bookmark for the signed-in student. */
export async function POST(req: NextRequest) {
  const ip = clientIp(req.headers);
  if (!rateLimit(`cbt-bookmark:${ip}`, 60, 60_000)) {
    return NextResponse.json({ error: "Too many requests. Slow down." }, { status: 429 });
  }
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Sign in to bookmark questions.", needsAuth: true }, { status: 401 });
  }
  const body = (await req.json().catch(() => null)) as { questionId?: string } | null;
  if (!body?.questionId) {
    return NextResponse.json({ error: "questionId is required." }, { status: 400 });
  }

  const q = await prisma.question.findUnique({ where: { id: body.questionId }, select: { id: true } });
  if (!q) return NextResponse.json({ error: "Question not found." }, { status: 404 });

  const existing = await prisma.bookmark.findUnique({
    where: { userId_questionId: { userId: session.id, questionId: body.questionId } },
  });
  if (existing) {
    await prisma.bookmark.delete({ where: { id: existing.id } });
    return NextResponse.json({ bookmarked: false });
  }
  await prisma.bookmark.create({ data: { userId: session.id, questionId: body.questionId } });
  return NextResponse.json({ bookmarked: true });
}

/** List the student's bookmarks for a subject (id + question preview). */
export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Sign in to view bookmarks.", needsAuth: true }, { status: 401 });
  }
  const subjectSlug = req.nextUrl.searchParams.get("subject") ?? undefined;
  const where = {
    userId: session.id,
    ...(subjectSlug ? { question: { subject: { slug: subjectSlug } } } : {}),
  };
  const items = await prisma.bookmark.findMany({
    where,
    orderBy: { createdAt: "desc" },
    take: 200,
    select: {
      id: true,
      createdAt: true,
      question: {
        select: { id: true, topic: true, questionText: true, subject: { select: { name: true, slug: true } } },
      },
    },
  });
  return NextResponse.json({
    bookmarks: items.map((b) => ({
      id: b.id,
      createdAt: b.createdAt,
      questionId: b.question.id,
      topic: b.question.topic,
      text: b.question.questionText,
      subject: b.question.subject,
    })),
  });
}
