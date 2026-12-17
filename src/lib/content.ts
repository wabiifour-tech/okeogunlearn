import "server-only";
import { prisma } from "./db";
import { STAFF_ROLES } from "./auth";
import type { SessionUser } from "./auth";

/**
 * Phase 2 content library — server-side authorisation for the LMS.
 * Instructors may ONLY manage courses they are explicitly assigned to;
 * Super Admin / Admin manage everything. Every content action re-checks
 * the live role from the database.
 */
export async function canManageCourse(
  session: SessionUser,
  courseId: string,
): Promise<boolean> {
  if (STAFF_ROLES.includes(session.role) === false) return false;
  if (session.role === "SUPER_ADMIN" || session.role === "ADMIN") return true;
  const assigned = await prisma.instructorAssignment.findUnique({
    where: { userId_courseId: { userId: session.id, courseId } },
  });
  return Boolean(assigned);
}

/** Resolve a course by slug and verify the session may manage it. */
export async function requireManageableCourse(
  session: SessionUser,
  slug: string,
): Promise<{ id: string; slug: string; name: string } | null> {
  const course = await prisma.course.findUnique({ where: { slug } });
  if (!course) return null;
  const ok = await canManageCourse(session, course.id);
  return ok ? { id: course.id, slug: course.slug, name: course.name } : null;
}

/** Courses a staff member can manage (for dashboards/listings). */
export async function manageableCourses(session: SessionUser) {
  if (session.role === "SUPER_ADMIN" || session.role === "ADMIN") {
    return prisma.course.findMany({ orderBy: { sortOrder: "asc" } });
  }
  const rows = await prisma.instructorAssignment.findMany({
    where: { userId: session.id },
    include: { course: true },
    orderBy: { createdAt: "asc" },
  });
  return rows.map((r) => r.course);
}

export type CourseProgress = {
  totalPublished: number;
  completed: number;
  percent: number;
};

export async function getCourseProgress(
  userId: string,
  courseId: string,
): Promise<CourseProgress> {
  const [published, completed] = await Promise.all([
    prisma.lesson.count({ where: { courseId, isPublished: true } }),
    prisma.lessonProgress.count({
      where: { userId, lesson: { courseId, isPublished: true } },
    }),
  ]);
  const percent = published === 0 ? 0 : Math.round((completed / published) * 100);
  return { totalPublished: published, completed, percent };
}

/**
 * Normalise an instructor-supplied video URL to an embeddable URL.
 * Supports YouTube watch/short/youtu.be links (rendered via the
 * privacy-enhanced nocookie player). Other URLs are returned as-is for
 * generic iframe embedding; anything suspicious returns null.
 */
export function embedUrl(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const url = raw.trim();
  if (!/^https:\/\//i.test(url)) return null;
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "");
    if (host === "youtube.com" || host === "m.youtube.com") {
      const v = u.searchParams.get("v");
      if (v) return `https://www.youtube-nocookie.com/embed/${v}`;
      if (u.pathname.startsWith("/embed/")) {
        return `https://www.youtube-nocookie.com/embed/${u.pathname.split("/embed/")[1].split("/")[0]}`;
      }
      if (u.pathname.startsWith("/live/")) {
        return `https://www.youtube-nocookie.com/embed/${u.pathname.split("/live/")[1].split("/")[0]}`;
      }
    }
    if (host === "youtu.be") {
      return `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1).split("/")[0]}`;
    }
    if (host === "vimeo.com") {
      return `https://player.vimeo.com/video/${u.pathname.slice(1).split("/")[0]}`;
    }
    // Allow other https embeds (Google Drive preview, Loom, etc.)
    if (host === "drive.google.com") return url.replace(/\/view.*$/, "/preview");
    return url;
  } catch {
    return null;
  }
}
