import { NextResponse } from 'next/server';
import { products } from '@/data/products';
import { getInventory } from '@/data/inventory-store';
import { getDatabase, databaseErrorResponse } from '@/lib/database';

export const runtime = 'nodejs';

function badRequest(message) {
  return NextResponse.json({ message }, { status: 400 });
}

export async function POST(request) {
  let body;
  try { body = await request.json(); } catch { return badRequest('Thông tin đặt hàng không hợp lệ.'); }

  const customer = body?.customer || {};
  const fullName = String(customer.fullName || '').trim();
  const phone = String(customer.phone || '').replace(/[\s-]/g, '');
  const email = String(customer.email || '').trim();
  const address = String(customer.address || '').trim();
  const province = String(customer.province || '').trim();
  if (!fullName || !/^0\d{9}$/.test(phone) || !address || !province) {
    return badRequest('Vui lòng nhập họ tên, số điện thoại 10 chữ số, tỉnh/thành và địa chỉ nhận hàng.');
  }
  if (province !== 'Hà Nội') {
    return badRequest('Hiện tại shop chỉ nhận giao hàng tại khu vực Hà Nội (Freeship 100%).');
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return badRequest('Email không hợp lệ.');
  if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 50) {
    return badRequest('Giỏ hàng không hợp lệ.');
  }

  const { getAllProducts, saveLocalOrder, getLocalInventory } = await import('@/lib/storage');
  const allProds = getAllProducts();
  const localInventory = getLocalInventory();

  const items = [];
  const seen = new Set();
  for (const requested of body.items) {
    const rawId = String(requested?.id || '');
    let baseProductId = Number(requested?.productId);
    let packOption = String(requested?.packOption || 'single');

    if (!baseProductId || isNaN(baseProductId)) {
      if (rawId.includes('-')) {
        const parts = rawId.split('-');
        baseProductId = Number(parts[0]);
        packOption = parts[1] || 'single';
      } else {
        baseProductId = Number(rawId);
      }
    }

    const quantity = Number(requested?.quantity);
    const product = allProds.find((entry) => entry.id === baseProductId) || products.find((entry) => entry.id === baseProductId);
    const itemKey = `${baseProductId}-${packOption}`;

    if (!product || seen.has(itemKey) || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > 100) {
      return badRequest('Sản phẩm hoặc số lượng trong giỏ hàng không hợp lệ.');
    }
    seen.add(itemKey);

    // Calculate pack pricing and units
    let packPrice = product.price;
    let packLabel = '1 Hộp lẻ';
    let unitsPerPack = 1;

    if (product.packPricing && product.packPricing[packOption]) {
      packPrice = Number(product.packPricing[packOption].price);
      packLabel = product.packPricing[packOption].label;
      unitsPerPack = Number(product.packPricing[packOption].units) || 1;
    } else if (packOption === 'combo3') {
      packPrice = Math.round(product.price * 3 * 0.85);
      packLabel = 'Combo 3 hộp';
      unitsPerPack = 3;
    } else if (packOption === 'combo6') {
      packPrice = Math.round(product.price * 6 * 0.8);
      packLabel = 'Combo 6 hộp';
      unitsPerPack = 6;
    } else if (packOption === 'set24') {
      packPrice = Math.round(product.price * 24 * 0.6);
      packLabel = 'Nguyên set 24 hộp';
      unitsPerPack = 24;
    }

    const unitsDeducted = quantity * unitsPerPack;
    const currentStock = localInventory[baseProductId]?.stock ?? product.stock;
    if (currentStock < unitsDeducted) {
      return badRequest(`Sản phẩm "${product.name}" hiện chỉ còn ${currentStock} hộp trong kho, không đủ số lượng ${unitsDeducted} hộp theo quy cách bạn chọn.`);
    }

    const itemName = packOption !== 'single' ? `${product.name} (${packLabel})` : product.name;

    items.push({
      id: rawId || (packOption === 'single' ? baseProductId : `${baseProductId}-${packOption}`),
      productId: baseProductId,
      code: product.code,
      name: itemName,
      packOption,
      packLabel,
      unitsPerPack,
      unitsDeducted,
      quantity,
      price: packPrice,
    });
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingMethod = 'freeship_hn';
  const shippingFee = 0; // Luôn miễn phí vận chuyển 100% tại Hà Nội
  const couponCode = String(body.couponCode || '').trim().toUpperCase();
  const discount = couponCode === 'BOCLAME10'
    ? Math.round(subtotal * 0.1)
    : couponCode === 'BOCLAME20K'
      ? Math.min(subtotal, 20000)
      : 0;
  const total = Math.max(0, subtotal - discount);

  const paymentMethod = ['cod', 'qr'].includes(body.paymentMethod) ? body.paymentMethod : 'cod';
  const payload = {
    customer: { fullName, phone, email, address, province, note: String(customer.note || '').trim() },
    paymentMethod,
    shippingMethod,
    shippingFee,
    discount,
    couponCode: discount ? couponCode : '',
    total,
    status: 'pending',
    items,
  };

  if (!process.env.DATABASE_URL) {
    const { saveLocalOrder } = await import('@/lib/storage');
    const created = saveLocalOrder(payload);
    return NextResponse.json({
      success: true,
      order: {
        ...created,
        createdAt: new Date().toLocaleString('vi-VN', {
          day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit',
        }),
      },
    }, { status: 201 });
  }

  try {
    await getInventory();
    const sql = getDatabase();
    const [created] = await sql`SELECT blm_place_order(${JSON.stringify(payload)}::jsonb) AS result`;
    return NextResponse.json({
      success: true,
      order: {
        ...payload,
        orderId: created.result.orderId,
        createdAt: new Date(created.result.createdAt).toLocaleString('vi-VN', {
          day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit',
        }),
      },
    }, { status: 201 });
  } catch (error) {
    const failure = databaseErrorResponse(error);
    return NextResponse.json({ message: failure.message }, { status: failure.status });
  }
}
