import { NextResponse } from 'next/server';
import { getDatabase, databaseErrorResponse } from '@/lib/database';

export const runtime = 'nodejs';

export async function GET(request) {
  const url = new URL(request.url);
  const orderId = (url.searchParams.get('code') || '').trim().toUpperCase();
  const phone = (url.searchParams.get('phone') || '').replace(/\D/g, '');
  if (!/^BLM-\d{5,10}$/i.test(orderId) || !/^\d{10}$/.test(phone)) {
    return NextResponse.json({ message: 'Mã đơn hoặc số điện thoại không hợp lệ.' }, { status: 400 });
  }

  if (!process.env.DATABASE_URL) {
    const { getLocalOrders } = await import('@/lib/storage');
    const orders = getLocalOrders();
    const order = orders.find(
      (o) => o.orderId === orderId && String(o.customer?.phone || '').replace(/\D/g, '') === phone
    );
    if (!order) return NextResponse.json({ message: 'Không tìm thấy đơn hàng với thông tin trên.' }, { status: 404 });
    return NextResponse.json({
      orderId: order.orderId,
      createdAt: order.createdAt,
      status: order.status,
      items: order.items,
    }, { headers: { 'Cache-Control': 'no-store' } });
  }

  try {
    const sql = getDatabase();
    const [order] = await sql`
      SELECT order_id, created_at, status, items
      FROM blm_orders
      WHERE order_id = ${orderId} AND regexp_replace(customer->>'phone', '[^0-9]', '', 'g') = ${phone}
      LIMIT 1
    `;
    if (!order) return NextResponse.json({ message: 'Không tìm thấy đơn hàng với thông tin trên.' }, { status: 404 });
    return NextResponse.json({
      orderId: order.order_id,
      createdAt: order.created_at,
      status: order.status,
      items: order.items,
    }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    const failure = databaseErrorResponse(error);
    return NextResponse.json({ message: failure.message }, { status: failure.status });
  }
}
