import { NextResponse } from 'next/server';
import { getInventory, receiveStock } from '@/data/inventory-store';
import { verifyAdminSession } from '@/lib/admin-auth';
import { databaseErrorResponse } from '@/lib/database';

export const runtime = 'nodejs';

export async function GET() {
  if (!(await verifyAdminSession())) {
    return NextResponse.json({ message: 'Bạn cần đăng nhập Admin.' }, { status: 401 });
  }

  try {
    return NextResponse.json(Object.values(await getInventory()), {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch (error) {
    const failure = databaseErrorResponse(error);
    return NextResponse.json({ message: failure.message }, { status: failure.status });
  }
}

export async function POST(request) {
  if (!(await verifyAdminSession())) {
    return NextResponse.json({ message: 'Bạn cần đăng nhập Admin.' }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Dữ liệu nhập kho không hợp lệ.' }, { status: 400 });
  }

  const productId = Number(body?.productId);
  const quantity = Number(body?.quantity);
  const mode = ['set', 'set_total'].includes(body?.mode) ? body?.mode : 'add';
  const minimum = mode === 'add' ? 1 : 0;
  if (!Number.isSafeInteger(productId) || !Number.isSafeInteger(quantity) || quantity < minimum || quantity > 1_000_000) {
    return NextResponse.json({
      message: mode === 'set_total'
        ? 'Tổng lượng đã nhập phải là số nguyên từ 0 đến 1.000.000.'
        : mode === 'set'
          ? 'Tồn kho cần đặt là số nguyên từ 0 đến 1.000.000.'
          : 'Số lượng nhập phải là số nguyên từ 1 đến 1.000.000.'
    }, { status: 400 });
  }

  try {
    const result = await receiveStock(productId, quantity, mode);
    if (result.error) return NextResponse.json({ message: result.error }, { status: 404 });
    return NextResponse.json({ success: true, inventory: result });
  } catch (error) {
    const failure = databaseErrorResponse(error);
    return NextResponse.json({ message: failure.message }, { status: failure.status });
  }
}
