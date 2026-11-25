import { NextResponse } from 'next/server';
import {
  getAllProductsAsync,
  saveCustomProductAsync,
  deleteCustomProductAsync,
  updateProductPricingAsync,
} from '@/lib/storage';
import { verifyAdminSession } from '@/lib/admin-auth';

export const runtime = 'nodejs';

export async function GET() {
  try {
    const products = await getAllProductsAsync();
    return NextResponse.json(products, {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ message: 'Không thể tải danh sách sản phẩm.' }, { status: 500 });
  }
}

export async function POST(request) {
  if (!(await verifyAdminSession())) {
    return NextResponse.json({ message: 'Bạn cần đăng nhập quyền Quản trị viên (Admin).' }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Dữ liệu sản phẩm không hợp lệ.' }, { status: 400 });
  }

  const name = String(body.name || '').trim();
  if (!name) {
    return NextResponse.json({ message: 'Vui lòng nhập tên sản phẩm.' }, { status: 400 });
  }

  const price = Number(body.price);
  if (!price || price < 1000) {
    return NextResponse.json({ message: 'Vui lòng nhập giá bán hợp lệ (tối thiểu 1.000đ).' }, { status: 400 });
  }

  try {
    const saved = await saveCustomProductAsync(body);
    return NextResponse.json({ success: true, product: saved }, { status: 201 });
  } catch (error) {
    console.error('Error saving product:', error);
    return NextResponse.json({ message: 'Không thể lưu sản phẩm: ' + error.message }, { status: 500 });
  }
}

export async function PATCH(request) {
  if (!(await verifyAdminSession())) {
    return NextResponse.json({ message: 'Bạn cần đăng nhập quyền Quản trị viên (Admin).' }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Dữ liệu không hợp lệ.' }, { status: 400 });
  }

  const codeOrId = body.code || body.id;
  if (!codeOrId) {
    return NextResponse.json({ message: 'Thiếu mã hoặc ID sản phẩm.' }, { status: 400 });
  }

  try {
    const updated = await updateProductPricingAsync(codeOrId, body);
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error('Error updating product pricing:', error);
    return NextResponse.json({ message: 'Không thể cập nhật giá: ' + error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  if (!(await verifyAdminSession())) {
    return NextResponse.json({ message: 'Bạn cần đăng nhập quyền Quản trị viên (Admin).' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) {
    return NextResponse.json({ message: 'Thiếu mã ID sản phẩm cần xóa.' }, { status: 400 });
  }

  try {
    await deleteCustomProductAsync(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
