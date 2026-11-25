import { NextResponse } from 'next/server';

// Danh sách email đăng ký nhận tin & ưu đãi (Email Marketing / Newsletter)
const subscribers = [
  {
    id: 1,
    email: 'minhanh.hust@gmail.com',
    source: 'Trang chủ',
    voucher: 'BOCLAME10',
    createdAt: '2026-11-20T09:15:00Z',
  },
  {
    id: 2,
    email: 'duchuy.blindbox@gmail.com',
    source: 'Blog Cẩm nang',
    voucher: 'BOCLAME10',
    createdAt: '2026-11-22T15:40:00Z',
  },
  {
    id: 3,
    email: 'thaochi.hn@gmail.com',
    source: 'Trang chủ',
    voucher: 'BOCLAME10',
    createdAt: '2026-11-24T11:10:00Z',
  },
];

export async function GET() {
  return NextResponse.json({
    total: subscribers.length,
    subscribers: subscribers.slice(0, 50),
  });
}

export async function POST(req) {
  try {
    const body = await req.json();
    const email = String(body?.email || '').trim().toLowerCase();
    const source = String(body?.source || 'Website').trim().slice(0, 60);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'Vui lòng nhập địa chỉ email hợp lệ.' },
        { status: 400 }
      );
    }

    const exists = subscribers.find((s) => s.email === email);
    if (!exists) {
      subscribers.unshift({
        id: Date.now(),
        email,
        source,
        voucher: 'BOCLAME10',
        createdAt: new Date().toISOString(),
      });
    }

    return NextResponse.json({
      success: true,
      alreadySubscribed: Boolean(exists),
      voucher: 'BOCLAME10',
      message: exists
        ? 'Email này đã đăng ký nhận tin! Bạn vẫn có thể dùng mã BOCLAME10 giảm 10% nhé.'
        : 'Đăng ký thành công! Tặng bạn mã giảm 10%: BOCLAME10.',
    });
  } catch {
    return NextResponse.json({ error: 'Yêu cầu không hợp lệ.' }, { status: 400 });
  }
}
