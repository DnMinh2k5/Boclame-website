import { NextResponse } from 'next/server';
import { clearAdminSession, createAdminSession, verifyAdminCredentials } from '@/lib/admin-auth';

const failedAttempts = new Map();
const MAX_ATTEMPTS = 5;
const LOCK_TIME_MS = 15 * 60 * 1000;

function getClientKey(request) {
  const forwardedFor = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  return forwardedFor || 'local-client';
}

export async function POST(request) {
  const clientKey = getClientKey(request);
  const now = Date.now();
  const attempts = failedAttempts.get(clientKey);

  if (attempts?.lockedUntil > now) {
    return NextResponse.json({ message: 'Bạn đã thử quá nhiều lần. Hãy chờ 15 phút rồi thử lại.' }, { status: 429 });
  }

  let credentials;
  try {
    credentials = await request.json();
  } catch {
    return NextResponse.json({ message: 'Thông tin đăng nhập không hợp lệ.' }, { status: 400 });
  }

  if (!verifyAdminCredentials(credentials || {})) {
    const count = attempts?.lockedUntil && attempts.lockedUntil <= now ? 1 : (attempts?.count || 0) + 1;
    failedAttempts.set(clientKey, {
      count: count >= MAX_ATTEMPTS ? 0 : count,
      lockedUntil: count >= MAX_ATTEMPTS ? now + LOCK_TIME_MS : 0,
    });
    return NextResponse.json({ message: 'Email, mật khẩu hoặc mã xác thực chưa đúng.' }, { status: 401 });
  }

  failedAttempts.delete(clientKey);
  await createAdminSession();
  return NextResponse.json({ 
    success: true, 
    role: 'admin', 
    user: { 
      role: 'admin', 
      email: process.env.ADMIN_EMAIL || 'contact@boclame.shop',
      name: 'Admin Bóc Là Mê'
    } 
  });
}

export async function GET() {
  const { verifyAdminSession } = await import('@/lib/admin-auth');
  const isValid = await verifyAdminSession();
  if (isValid) {
    return NextResponse.json({
      authenticated: true,
      role: 'admin',
      user: {
        role: 'admin',
        email: process.env.ADMIN_EMAIL || 'contact@boclame.shop',
        name: 'Admin Bóc Là Mê'
      }
    });
  }
  return NextResponse.json({ authenticated: false }, { status: 200 });
}

export async function DELETE() {
  await clearAdminSession();
  return NextResponse.json({ success: true });
}
