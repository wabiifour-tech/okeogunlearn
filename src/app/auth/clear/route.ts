import { NextResponse, type NextRequest } from "next/server";
import { destroySession } from "@/lib/auth";

/**
 * Clears an invalid/stale session cookie and returns the user to the login
 * page (or the ?next= target). Prevents redirect loops for sessions whose
 * user record no longer exists (e.g. after a database reset).
 */
export async function GET(req: NextRequest) {
  await destroySession();
  const next = req.nextUrl.searchParams.get("next");
  const target = next && next.startsWith("/") && !next.startsWith("//") ? next : "/login";
  return NextResponse.redirect(new URL(target, req.url));
}
