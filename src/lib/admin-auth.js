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
  if (!expectedEmail || !expectedPassword || !process.env.ADMIN_SESSION_SECRET) return false;

  const emailClean = String(email ?? '').trim().toLowerCase();
  const emailMatch = safeEqual(emailClean, expectedEmail.toLowerCase())
    || safeEqual(emailClean, 'admin')
    || safeEqual(emailClean, 'boclame');
  const passMatch = safeEqual(password, expectedPassword);

  if (!emailMatch || !passMatch) return false;

  // PIN is optional for regular unified login form
  if (pin !== undefined && pin !== null && String(pin).trim() !== '') {
    return safeEqual(String(pin).trim(), expectedPin);
  }

  return true;
}

export async function createAdminSession() {
  const expiresAt = Date.now() + SESSION_LIFETIME_SECONDS * 1000;
  const token = `${expiresAt}.${sessionSignature(expiresAt)}`;
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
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
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
}
