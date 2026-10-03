import 'server-only';
import { createHmac, createHash, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

const COOKIE_NAME = 'blm_admin_session';
const SESSION_LIFETIME_SECONDS = 6 * 60 * 60;

function safeEqual(value, expected) {
  const valueHash = createHash('sha256').update(String(value ?? '')).digest();
  const expectedHash = createHash('sha256').update(String(expected ?? '')).digest();
  return timingSafeEqual(valueHash, expectedHash);
}

function sessionSignature(expiresAt) {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) return '';
  return createHmac('sha256', secret).update(String(expiresAt)).digest('base64url');
}

export function verifyAdminCredentials({ email, password, pin }) {
  const expectedEmail = process.env.ADMIN_EMAIL;
  const expectedPassword = process.env.ADMIN_PASSWORD;
  const expectedPin = process.env.ADMIN_PIN;
  if (!expectedEmail || !expectedPassword || !expectedPin || !process.env.ADMIN_SESSION_SECRET) return false;

  return safeEqual(String(email).trim().toLowerCase(), expectedEmail.toLowerCase())
    && safeEqual(password, expectedPassword)
    && /^\d{4}$/.test(String(pin))
    && safeEqual(pin, expectedPin);
}

export async function createAdminSession() {
  const expiresAt = Date.now() + SESSION_LIFETIME_SECONDS * 1000;
  const token = `${expiresAt}.${sessionSignature(expiresAt)}`;
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/admin',
    maxAge: SESSION_LIFETIME_SECONDS,
  });
}

export async function verifyAdminSession() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) return false;

  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (!token) return false;
  const [expiresAt, signature, extra] = token.split('.');
  if (extra !== undefined || !/^\d+$/.test(expiresAt) || Number(expiresAt) <= Date.now()) return false;
  return safeEqual(signature, sessionSignature(expiresAt));
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/admin',
    maxAge: 0,
  });
}
