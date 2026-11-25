import { NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/admin-auth';
import { readContentCollection, writeContentCollection } from '@/lib/content-store';
import { products as baseProducts } from '@/data/products';

export const runtime = 'nodejs';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type') || 'all'; // 'unbox' | 'product' | 'all'
  const productId = searchParams.get('productId');
  const includeHidden = searchParams.get('includeHidden') === '1' && (await verifyAdminSession());

  const filterVis = (arr) => (includeHidden ? arr : arr.filter((item) => !item.hidden));

  if (type === 'unbox') {
    const unbox = filterVis(await readContentCollection('unbox_feedback'));
    return NextResponse.json(unbox, { headers: { 'Cache-Control': 'no-store' } });
  }

  if (type === 'product') {
    let reviews = filterVis(await readContentCollection('product_reviews'));
    if (productId) {
      reviews = reviews.filter((r) => String(r.productId) === String(productId));
    }
    return NextResponse.json(reviews, { headers: { 'Cache-Control': 'no-store' } });
  }

  const [unbox, productReviews] = await Promise.all([
    readContentCollection('unbox_feedback'),
    readContentCollection('product_reviews'),
  ]);

  return NextResponse.json(
    {
      unbox: filterVis(unbox),
      productReviews: filterVis(productReviews),
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Dữ liệu feedback không hợp lệ.' }, { status: 400 });
  }

  const isAdmin = await verifyAdminSession();
  const type = body.type === 'product' ? 'product' : 'unbox';

  if (type === 'unbox') {
    const user = String(body.user || body.name || '').trim();
    const figureName = String(body.figureName || '').trim();
    const text = String(body.text || body.review || '').trim();
    const image = String(body.image || '').trim();

    if (!user || !figureName || !text || !image) {
      return NextResponse.json(
        { message: 'Vui lòng điền đầy đủ tên, nhân vật bóc trúng, ảnh chụp và cảm nhận.' },
        { status: 400 }
      );
    }

    const list = await readContentCollection('unbox_feedback');
    const newItem = {
      id: Date.now(),
      user,
      collection: String(body.collection || 'Bộ sưu tập Capybara Chill').trim(),
      figureName,
      stars: Math.min(5, Math.max(1, Number(body.stars) || 5)),
      text,
      image,
      tag: figureName,
      verified: body.verified !== undefined ? Boolean(body.verified) : true,
      hidden: false,
      createdByAdmin: isAdmin,
      createdAt: new Date().toISOString(),
    };

    const updated = [newItem, ...list];
    await writeContentCollection('unbox_feedback', updated);
    return NextResponse.json({ success: true, item: newItem }, { status: 201 });
  }

  // type === 'product'
  const productId = Number(body.productId);
  const author = String(body.author || '').trim();
  const comment = String(body.comment || '').trim();
  if (!productId || !author || !comment) {
    return NextResponse.json({ message: 'Vui lòng nhập tên và nội dung đánh giá.' }, { status: 400 });
  }

  const prod = baseProducts.find((p) => p.id === productId);
  const list = await readContentCollection('product_reviews');
  const newItem = {
    id: `rev-${Date.now()}`,
    productId,
    productName: prod ? (prod.shortName || prod.name) : `Sản phẩm #${productId}`,
    author,
    stars: Math.min(5, Math.max(1, Number(body.stars) || 5)),
    date: new Date().toLocaleDateString('vi-VN'),
    verified: isAdmin ? Boolean(body.verified ?? true) : Boolean(body.verified),
    comment,
    hidden: false,
    createdByAdmin: isAdmin,
  };

  const updated = [newItem, ...list];
  await writeContentCollection('product_reviews', updated);
  return NextResponse.json({ success: true, item: newItem }, { status: 201 });
}

export async function PATCH(request) {
  if (!(await verifyAdminSession())) {
    return NextResponse.json({ message: 'Chỉ Quản trị viên mới có quyền kiểm duyệt feedback.' }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Dữ liệu không hợp lệ.' }, { status: 400 });
  }

  const type = body.type === 'product' ? 'product' : 'unbox';
  const key = type === 'product' ? 'product_reviews' : 'unbox_feedback';
  const id = String(body.id || '');
  if (!id) {
    return NextResponse.json({ message: 'Thiếu ID feedback.' }, { status: 400 });
  }

  const list = await readContentCollection(key);
  const idx = list.findIndex((item) => String(item.id) === id);
  if (idx === -1) {
    return NextResponse.json({ message: 'Không tìm thấy feedback.' }, { status: 404 });
  }

  const updated = [...list];
  updated[idx] = {
    ...updated[idx],
    ...(body.hidden !== undefined ? { hidden: Boolean(body.hidden) } : {}),
    ...(body.verified !== undefined ? { verified: Boolean(body.verified) } : {}),
  };

  await writeContentCollection(key, updated);
  return NextResponse.json({ success: true, item: updated[idx] });
}

export async function DELETE(request) {
  if (!(await verifyAdminSession())) {
    return NextResponse.json({ message: 'Chỉ Quản trị viên mới có quyền xóa feedback.' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type') === 'product' ? 'product' : 'unbox';
  const id = String(searchParams.get('id') || '');
  if (!id) {
    return NextResponse.json({ message: 'Thiếu ID feedback cần xóa.' }, { status: 400 });
  }

  const key = type === 'product' ? 'product_reviews' : 'unbox_feedback';
  const list = await readContentCollection(key);
  const nextList = list.filter((item) => String(item.id) !== id);
  if (nextList.length === list.length) {
    return NextResponse.json({ message: 'Không tìm thấy feedback.' }, { status: 404 });
  }

  await writeContentCollection(key, nextList);
  return NextResponse.json({ success: true });
}
