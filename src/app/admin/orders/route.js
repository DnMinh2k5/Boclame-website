import { NextResponse } from 'next/server';
import { products } from '@/data/products';
import { getAdminProducts } from '@/data/admin-products';
import { calculateOrderFinancials } from '@/data/orders';
import { mapDatabaseOrder } from '@/data/database-orders';
import { getInventory } from '@/data/inventory-store';
import { getDatabase, databaseErrorResponse } from '@/lib/database';
import { verifyAdminSession } from '@/lib/admin-auth';

export const runtime = 'nodejs';

function denied() {
  return NextResponse.json({ message: 'Bạn cần đăng nhập Admin.' }, { status: 401 });
}

export async function GET() {
  if (!(await verifyAdminSession())) return denied();
  const { getAllProductsAsync, getLocalOrders } = await import('@/lib/storage');
  const allProds = await getAllProductsAsync();
  const adminProducts = getAdminProducts(allProds);

  if (!process.env.DATABASE_URL) {
    const orders = getLocalOrders();
    return NextResponse.json(orders.map((ord) => calculateOrderFinancials(ord, adminProducts)), {
      headers: { 'Cache-Control': 'no-store' },
    });
  }

  try {
    const sql = getDatabase();
    const rows = await sql`SELECT * FROM blm_orders ORDER BY created_at DESC LIMIT 500`;
    return NextResponse.json(rows.map((row) => calculateOrderFinancials(mapDatabaseOrder(row), adminProducts)), {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch (error) {
    console.warn('Neon connection failed in admin orders, using local:', error.message);
    const orders = getLocalOrders();
    return NextResponse.json(orders.map((ord) => calculateOrderFinancials(ord, adminProducts)), {
      headers: { 'Cache-Control': 'no-store' },
    });
  }
}

export async function POST(request) {
  if (!(await verifyAdminSession())) return denied();
  let body;
  try { body = await request.json(); } catch {
    return NextResponse.json({ message: 'Thông tin đơn tại quầy không hợp lệ.' }, { status: 400 });
  }

  const fullName = String(body?.customer?.fullName || '').trim();
  const phone = String(body?.customer?.phone || '').replace(/[\s-]/g, '');
  if (!fullName || !/^0\d{9}$/.test(phone) || !Array.isArray(body?.items) || !body.items.length) {
    return NextResponse.json({ message: 'Vui lòng nhập tên, số điện thoại hợp lệ và ít nhất một sản phẩm.' }, { status: 400 });
  }

  const { getAllProducts, saveLocalOrder } = await import('@/lib/storage');
  const allProds = getAllProducts();
  const items = [];
  const seen = new Set();
  for (const entry of body.items) {
    const id = Number(entry?.id);
    const quantity = Number(entry?.quantity);
    const product = allProds.find((item) => item.id === id);
    if (!product || seen.has(id) || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > 100) {
      return NextResponse.json({ message: 'Sản phẩm hoặc số lượng không hợp lệ.' }, { status: 400 });
    }
    seen.add(id);
    items.push({ id, code: product.code, name: product.name, quantity, price: product.price });
  }

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const payload = {
    customer: { ...body.customer, fullName, phone },
    paymentMethod: 'cash',
    shippingMethod: 'direct',
    shippingFee: 0,
    discount: 0,
    couponCode: '',
    total,
    status: 'completed',
    items,
  };

  if (!process.env.DATABASE_URL) {
    const saved = saveLocalOrder(payload);
    return NextResponse.json(calculateOrderFinancials(saved, getAdminProducts(allProds)), { status: 201 });
  }

  try {
    await getInventory();
    const sql = getDatabase();
    const [created] = await sql`SELECT blm_place_order(${JSON.stringify(payload)}::jsonb) AS result`;
    const [row] = await sql`SELECT * FROM blm_orders WHERE order_id = ${created.result.orderId}`;
    return NextResponse.json(calculateOrderFinancials(mapDatabaseOrder(row), getAdminProducts(allProds)), { status: 201 });
  } catch (error) {
    console.warn('Neon place_order failed, falling back to local:', error.message);
    const saved = saveLocalOrder(payload);
    return NextResponse.json(calculateOrderFinancials(saved, getAdminProducts(allProds)), { status: 201 });
  }
}

export async function PATCH(request) {
  if (!(await verifyAdminSession())) return denied();
  let body;
  try { body = await request.json(); } catch {
    return NextResponse.json({ message: 'Thông tin cập nhật không hợp lệ.' }, { status: 400 });
  }
  const orderId = String(body?.orderId || '').trim().toUpperCase();
  if (!orderId) {
    return NextResponse.json({ message: 'Mã đơn hàng không hợp lệ.' }, { status: 400 });
  }

  const { updateLocalOrderStatus, updateLocalOrderItems } = await import('@/lib/storage');

  // Case 1: Update items / quantities (supports both Neon PostgreSQL and local storage)
  if (body.action === 'update_items' && Array.isArray(body.items)) {
    if (process.env.DATABASE_URL) {
      try {
        const sql = getDatabase();
        const rows = await sql`SELECT * FROM blm_orders WHERE order_id = ${orderId} LIMIT 1`;
        if (rows.length > 0) {
          const existing = mapDatabaseOrder(rows[0]);
          const oldItems = existing.items || [];
          const newItems = body.items;

          const oldQtys = {};
          for (const it of oldItems) {
            const pId = Number(it.productId || (typeof it.id === 'string' && it.id.includes('-') ? it.id.split('-')[0] : it.id));
            const units = Number(it.unitsDeducted || (it.unitsPerPack ? it.unitsPerPack * it.quantity : it.quantity) || 1);
            oldQtys[pId] = (oldQtys[pId] || 0) + units;
          }
          const newQtys = {};
          for (const it of newItems) {
            const pId = Number(it.productId || (typeof it.id === 'string' && it.id.includes('-') ? it.id.split('-')[0] : it.id));
            const units = Number(it.unitsDeducted || (it.unitsPerPack ? it.unitsPerPack * it.quantity : it.quantity) || 1);
            newQtys[pId] = (newQtys[pId] || 0) + units;
          }

          for (const idKey of new Set([...Object.keys(oldQtys), ...Object.keys(newQtys)])) {
            const diff = (newQtys[idKey] || 0) - (oldQtys[idKey] || 0);
            const pId = Number(idKey);
            if (diff !== 0) {
              await sql`
                UPDATE blm_inventory
                SET stock = GREATEST(0, stock - ${diff}), updated_at = NOW()
                WHERE product_id = ${pId}
              `;
            }
          }

          const subtotal = newItems.reduce((sum, it) => sum + (Number(it.price) || 0) * (Number(it.quantity) || 1), 0);
          const nextTotal = Math.max(0, subtotal - (Number(existing.discount) || 0));
          const [updatedRow] = await sql`
            UPDATE blm_orders
            SET items = ${JSON.stringify(newItems)}::jsonb, total = ${nextTotal}
            WHERE order_id = ${orderId}
            RETURNING *
          `;
          return NextResponse.json({ success: true, order: mapDatabaseOrder(updatedRow) });
        }
      } catch (err) {
        console.warn('Neon update_items failed, fallback local:', err.message);
      }
    }

    try {
      const updatedOrder = updateLocalOrderItems(orderId, body.items);
      return NextResponse.json({ success: true, order: updatedOrder });
    } catch (err) {
      return NextResponse.json({ message: err.message || 'Không thể cập nhật số lượng món.' }, { status: 400 });
    }
  }

  // Case 2: Update status
  const status = String(body?.status || '');
  if (!['pending', 'processing', 'delivering', 'completed', 'cancelled'].includes(status)) {
    return NextResponse.json({ message: 'Trạng thái không hợp lệ.' }, { status: 400 });
  }

  if (!process.env.DATABASE_URL) {
    try {
      const updated = updateLocalOrderStatus(orderId, status);
      return NextResponse.json({ success: true, orderId, status });
    } catch (err) {
      return NextResponse.json({ message: err.message }, { status: 400 });
    }
  }

  try {
    const sql = getDatabase();
    const [result] = await sql`SELECT blm_update_order_status(${orderId}, ${status}) AS result`;
    return NextResponse.json(result.result);
  } catch (error) {
    console.warn('Neon status update failed, fallback local:', error.message);
    try {
      updateLocalOrderStatus(orderId, status);
      return NextResponse.json({ success: true, orderId, status });
    } catch (err) {
      const failure = databaseErrorResponse(error);
      return NextResponse.json({ message: failure.message }, { status: failure.status });
    }
  }
}
