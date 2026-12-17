import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { prisma } from "./db";
import type { Role } from "@prisma/client";

export const SESSION_COOKIE = "ngl_session";
const SESSION_DAYS = 7;

export type SessionUser = {
  id: string;
  regId: string;
  email: string;
  firstName: string;
  lastName: string;
  role: Role;
};

function secretKey(): Uint8Array {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error("AUTH_SECRET is missing or too short");
  }
  return new TextEncoder().encode(secret);
}

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 10);
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export async function createSession(user: SessionUser): Promise<void> {
  const token = await new SignJWT({
    sub: user.id,
    regId: user.regId,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    role: user.role,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DAYS}d`)
    .sign(secretKey());

  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
}

export async function destroySession(): Promise<void> {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

export async function getSession(): Promise<SessionUser | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey());
    return {
      id: String(payload.sub),
      regId: String(payload.regId ?? ""),
      email: String(payload.email ?? ""),
      firstName: String(payload.firstName ?? ""),
      lastName: String(payload.lastName ?? ""),
      role: (payload.role as Role) ?? "STUDENT",
    };
  } catch {
    return null;
  }
}

/**
 * Server-side authorisation: re-checks the user's CURRENT role and status from
 * the database, not just the JWT claim. Every admin API/action must use this.
 */
export async function requireRole(roles: Role[]): Promise<SessionUser | null> {
  const session = await getSession();
  if (!session) return null;
  const dbUser = await prisma.user.findUnique({ where: { id: session.id } });
  if (!dbUser || dbUser.status !== "ACTIVE") return null;
  if (!roles.includes(dbUser.role)) return null;
  return {
    id: dbUser.id,
    regId: dbUser.regId,
    email: dbUser.email,
    firstName: dbUser.firstName,
    lastName: dbUser.lastName,
    role: dbUser.role,
  };
}

export async function requireStudent(): Promise<SessionUser | null> {
  return requireRole(["STUDENT", "ADMIN", "SUPER_ADMIN", "INSTRUCTOR"]);
}

export const ADMIN_ROLES: Role[] = ["SUPER_ADMIN", "ADMIN"];
export const STAFF_ROLES: Role[] = ["SUPER_ADMIN", "ADMIN", "INSTRUCTOR"];

/**
 * Role check for layouts/pages. When the session cookie exists but the role
 * check fails (deleted/inactive user, stale token), route through /auth/clear
 * so the invalid cookie is removed — otherwise middleware would bounce the
 * user between /login and the guarded area forever.
 */
export async function requireRoleRedirect(roles: Role[], nextPath: string): Promise<SessionUser> {
  const session = await requireRole(roles);
  if (session) return session;
  const store = await cookies();
  const hadCookie = Boolean(store.get(SESSION_COOKIE)?.value);
  redirect(hadCookie ? `/auth/clear?next=${encodeURIComponent(nextPath)}` : `/login?next=${encodeURIComponent(nextPath)}`);
}
