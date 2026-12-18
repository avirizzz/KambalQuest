import { isRole } from "./roles";
import type { SessionUser } from "./users";

export const COOKIE = "kq_session";
export const MAX_AGE = 60 * 60 * 24 * 7;

const enc = new TextEncoder();
const b64 = (bytes: Uint8Array) => Buffer.from(bytes).toString("base64url");
const bytes = (s: string) => new Uint8Array(Buffer.from(s, "base64url"));

function key() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 16) throw new Error("SESSION_SECRET is missing. Add it to .env.");
  return crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

export async function sign(user: SessionUser) {
  const body = b64(enc.encode(JSON.stringify({ ...user, exp: Date.now() + MAX_AGE * 1000 })));
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", await key(), enc.encode(body)));
  return `${body}.${b64(sig)}`;
}

export async function verify(token?: string): Promise<SessionUser | null> {
  const [body, sig] = token?.split(".") ?? [];
  if (!body || !sig) return null;
  if (!(await crypto.subtle.verify("HMAC", await key(), bytes(sig), enc.encode(body)))) return null;
  const data = JSON.parse(Buffer.from(body, "base64url").toString());
  if (!(data.exp > Date.now()) || !isRole(data.role)) return null;
  return { id: String(data.id), name: String(data.name), role: data.role };
}
