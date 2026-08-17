import { createHmac, timingSafeEqual } from "node:crypto";
import type { NextFunction, Request, Response } from "express";

export const ADMIN_SESSION_COOKIE = "sspd_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8;

function getSessionSecret() {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error("SESSION_SECRET must be set for admin authentication.");
  }
  return secret;
}

function getAdminPassword() {
  // ADMIN_PASSWORD can be supplied for a separate password. Keeping the
  // existing session secret as the fallback makes this usable immediately in
  // the imported project without adding another required secret.
  return process.env.ADMIN_PASSWORD ?? getSessionSecret();
}

function sign(payload: string) {
  return createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");
}

export function isAdminPasswordValid(password: string) {
  const expected = Buffer.from(getAdminPassword());
  const actual = Buffer.from(password);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export function createAdminSession() {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = `admin.${expiresAt}`;
  return `${payload}.${sign(payload)}`;
}

export function isValidAdminSession(value: string | undefined) {
  if (!value) return false;
  const [role, expiresAt, signature] = value.split(".");
  if (role !== "admin" || !expiresAt || !signature) return false;
  if (Number(expiresAt) < Math.floor(Date.now() / 1000)) return false;

  const expected = Buffer.from(sign(`${role}.${expiresAt}`));
  const actual = Buffer.from(signature);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export function setAdminSession(res: Response) {
  res.cookie(ADMIN_SESSION_COOKIE, createAdminSession(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: SESSION_TTL_SECONDS * 1000,
    path: "/",
  });
}

export function clearAdminSession(res: Response) {
  res.clearCookie(ADMIN_SESSION_COOKIE, { path: "/" });
}

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (!isValidAdminSession(req.cookies?.[ADMIN_SESSION_COOKIE])) {
    res.status(401).json({ error: "Admin login required." });
    return;
  }
  next();
}