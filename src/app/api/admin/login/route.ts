import { NextResponse } from "next/server";
import { SESSION_COOKIE, authConfigured, checkCredentials, createSessionToken } from "@/lib/auth";

// Simple in-memory limit: 8 attempts per 10 minutes per IP address.
const attempts = new Map<string, { count: number; reset: number }>();

export async function POST(request: Request) {
  if (!authConfigured()) {
    return NextResponse.json({ ok: false, error: "Admin login is not set up. Add ADMIN_EMAIL, ADMIN_PASSWORD and SESSION_SECRET to .env.local." }, { status: 503 });
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const now = Date.now();
  const entry = attempts.get(ip);
  if (entry && entry.reset > now && entry.count >= 8) {
    return NextResponse.json({ ok: false, error: "Too many attempts. Try again in a few minutes." }, { status: 429 });
  }

  const body = (await request.json().catch(() => ({}))) as { email?: string; password?: string };
  if (!checkCredentials(String(body.email ?? ""), String(body.password ?? ""))) {
    attempts.set(ip, entry && entry.reset > now ? { count: entry.count + 1, reset: entry.reset } : { count: 1, reset: now + 10 * 60 * 1000 });
    return NextResponse.json({ ok: false, error: "Wrong email or password." }, { status: 401 });
  }

  attempts.delete(ip);
  const { token, maxAge } = createSessionToken(String(body.email).trim().toLowerCase());
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge,
  });
  return res;
}
