import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { redirect } from "next/navigation";

/*
 * Single-admin login. The password comes from ADMIN_PASSWORD (.env.local or
 * the host's environment). The session cookie holds an expiry signed with
 * ADMIN_SECRET, so it can't be forged or extended.
 */
export const SESSION_COOKIE = "acry_admin";
const SESSION_DAYS = 7;

function secret() {
  const s = process.env.ADMIN_SECRET || "";
  return s.length >= 32 ? s : null;
}

export function isConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD && secret());
}

function sign(value) {
  return createHmac("sha256", secret()).update(value).digest("base64url");
}

function safeEqual(a, b) {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

export function checkPassword(input) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || typeof input !== "string") return false;
  // Compare HMACs so length differences don't leak through timing.
  const key = "acry-password-check";
  const h = (v) => createHmac("sha256", key).update(v).digest();
  return timingSafeEqual(h(input), h(expected));
}

export async function createSession() {
  await connection(); // request-time only: we read the clock below
  const store = await cookies();
  const expires = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000;
  const value = `${expires}.${sign(String(expires))}`;
  store.set(SESSION_COOKIE, value, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: new Date(expires),
  });
}

export async function destroySession() {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function isAdmin() {
  if (!isConfigured()) return false;
  const value = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!value) return false;
  const [expires, sig] = value.split(".");
  if (!expires || !sig || !safeEqual(sig, sign(expires))) return false;
  await connection();
  return Number(expires) > Date.now();
}

/** Guard for admin pages and every admin action. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
