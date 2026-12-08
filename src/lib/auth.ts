import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "nkm_admin";
const SESSION_HOURS = 12;

type Session = { email: string; exp: number };

function secret(): string | null {
  const s = process.env.SESSION_SECRET;
  return s && s.length >= 32 ? s : null;
}

export function authConfigured(): boolean {
  return Boolean(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD && secret());
}

function sign(payload: string, key: string): string {
  return createHmac("sha256", key).update(payload).digest("base64url");
}

function safeEqual(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

export function checkCredentials(email: string, password: string): boolean {
  if (!authConfigured()) return false;
  const okEmail = safeEqual(email.trim().toLowerCase(), String(process.env.ADMIN_EMAIL).trim().toLowerCase());
  const okPassword = safeEqual(password, String(process.env.ADMIN_PASSWORD));
  return okEmail && okPassword;
}

export function createSessionToken(email: string): { token: string; maxAge: number } {
  const key = secret();
  if (!key) throw new Error("SESSION_SECRET is not set");
  const maxAge = SESSION_HOURS * 60 * 60;
  const session: Session = { email, exp: Math.floor(Date.now() / 1000) + maxAge };
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
  return { token: `${payload}.${sign(payload, key)}`, maxAge };
}

export function verifySessionToken(token: string | undefined): Session | null {
  const key = secret();
  if (!key || !token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature || !safeEqual(signature, sign(payload, key))) return null;
  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString()) as Session;
    if (typeof session.exp !== "number" || session.exp < Date.now() / 1000) return null;
    return session;
  } catch {
    return null;
  }
}

// Use in server components and route handlers.
export async function getSession(): Promise<Session | null> {
  const store = await cookies();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}
