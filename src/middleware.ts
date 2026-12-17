import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const SESSION_COOKIE = "ngl_session";

async function readSession(req: NextRequest): Promise<{ role: string } | null> {
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  if (!token || !process.env.AUTH_SECRET) return null;
  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(process.env.AUTH_SECRET));
    return { role: String(payload.role ?? "STUDENT") };
  } catch {
    return null;
  }
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const session = await readSession(req);

  // /admin/* requires Super Admin or Admin. Instructors work in /instructor.
  // Fine-grained role checks are re-enforced server-side on every API/action.
  // (The one-time Super Admin setup page lives at /setup-admin, outside this matcher.)
  if (pathname.startsWith("/admin")) {
    if (!session || !["SUPER_ADMIN", "ADMIN"].includes(session.role)) {
      const url = req.nextUrl.clone();
      url.pathname = "/login";
      url.search = `?next=${encodeURIComponent(pathname)}`;
      return NextResponse.redirect(url);
    }
  }

  // /instructor/* requires any staff session; per-course assignment is
  // re-enforced server-side on every page and action.
  if (pathname.startsWith("/instructor") && !session) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.search = `?next=${encodeURIComponent(pathname)}`;
    return NextResponse.redirect(url);
  }

  // /dashboard/* requires any authenticated session
  if (pathname.startsWith("/dashboard") && !session) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.search = `?next=${encodeURIComponent(pathname)}`;
    return NextResponse.redirect(url);
  }

  // Logged-in users skip the auth pages
  if (session && (pathname === "/login" || pathname === "/register")) {
    const url = req.nextUrl.clone();
    url.pathname = session.role === "STUDENT" ? "/dashboard" : "/admin";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/instructor/:path*", "/dashboard/:path*", "/login", "/register"],
};
