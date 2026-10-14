import 'server-only';
import { products } from '@/data/products';
import { getDatabase } from '@/lib/database';
import { getLocalInventory, updateLocalStock } from '@/lib/storage';

async function ensureInventoryRows(sql) {
  await Promise.all(products.map((product) => sql`
    INSERT INTO blm_inventory (product_id, stock, total_stock)
    VALUES (${product.id}, ${product.stock}, ${product.totalStock})
    ON CONFLICT (product_id) DO NOTHING
  `));
}

export async function getInventory() {
  if (!process.env.DATABASE_URL) {
    return getLocalInventory();
  }
  try {
    const sql = getDatabase();
    await ensureInventoryRows(sql);
    const [rows, movements] = await Promise.all([
      sql`SELECT product_id, stock, total_stock FROM blm_inventory ORDER BY product_id`,
      sql`SELECT product_id, movement_type, quantity, order_id, created_at
          FROM blm_inventory_movements ORDER BY created_at DESC LIMIT 100`,
    ]);

    const result = Object.fromEntries(products.map((product) => [product.id, {
      productId: product.id,
      stock: product.stock,
      totalStock: product.totalStock,
      movements: [],
    }]));

    for (const row of rows) {
      result[row.product_id] = {
        ...result[row.product_id],
        productId: row.product_id,
        stock: row.stock,
        totalStock: row.total_stock,
      };
    }
    for (const row of movements) {
      const entry = result[row.product_id];
      if (entry && entry.movements.length < 20) {
        entry.movements.push({
          type: row.movement_type,
          quantity: row.quantity,
          orderId: row.order_id,
          createdAt: row.created_at,
        });
      }
    }
    return result;
  } catch (error) {
    console.warn('Neon DB unavailable, falling back to local inventory:', error.message);
    return getLocalInventory();
  }
}

export async function receiveStock(productId, quantity, mode = 'add') {
  if (!process.env.DATABASE_URL) {
    return updateLocalStock(productId, quantity, mode);
  }
  try {
    const sql = getDatabase();
    await ensureInventoryRows(sql);
    if (mode === 'set_total') {
      const [updated] = await sql`
        UPDATE blm_inventory
        SET total_stock = ${quantity}, updated_at = NOW()
        WHERE product_id = ${productId}
        RETURNING product_id AS "productId", stock, total_stock AS "totalStock"
      `;
      if (!updated) return { error: 'Không tìm thấy sản phẩm trong kho.' };
      await sql`
        INSERT INTO blm_inventory_movements (product_id, movement_type, quantity)
        VALUES (${productId}, 'adjustment_total', ${quantity})
      `;
      return updated;
    }
    const [result] = await sql`SELECT blm_receive_stock(${productId}, ${quantity}, ${mode}) AS result`;
    return result.result;
  } catch (error) {
    console.warn('Database error, falling back to local stock update:', error.message);
    return updateLocalStock(productId, quantity, mode);
  }
}

