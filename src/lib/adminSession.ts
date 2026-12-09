import { createHmac, timingSafeEqual } from "crypto";
import type { NextRequest } from "next/server";

// Server-only: signed, httpOnly admin session cookie.
export const ADMIN_COOKIE = "admin_session";
const MAX_AGE = 60 * 60 * 8; // 8 hours

// Key includes ADMIN_PASSWORD, so changing the password logs every admin out.
const sign = (exp: string) =>
  createHmac("sha256", `${process.env.ADMIN_PASSWORD}:${process.env.SUPABASE_SERVICE_ROLE_KEY}`)
    .update(exp)
    .digest("hex");

export function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function createSessionCookie() {
  const exp = String(Date.now() + MAX_AGE * 1000);
  return {
    name: ADMIN_COOKIE,
    value: `${exp}.${sign(exp)}`,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/api/admin",
    maxAge: MAX_AGE,
  };
}

export function isAdmin(request: NextRequest) {
  if (!process.env.ADMIN_PASSWORD || !process.env.SUPABASE_SERVICE_ROLE_KEY) return false;
  const [exp, sig] = (request.cookies.get(ADMIN_COOKIE)?.value ?? "").split(".");
  return !!exp && !!sig && Number(exp) > Date.now() && safeEqual(sig, sign(exp));
}
