import 'server-only';
import { products } from '@/data/products';
import { getDatabase } from '@/lib/database';
import { getLocalInventory, updateLocalStock } from '@/lib/storage';

let inventoryTablesReady = false;

async function ensureInventoryTables(sql) {
  if (!inventoryTablesReady) {
    await sql`
      CREATE TABLE IF NOT EXISTS blm_inventory (
        product_id INTEGER PRIMARY KEY,
        stock INTEGER NOT NULL CHECK (stock >= 0),
        total_stock INTEGER NOT NULL CHECK (total_stock >= 0),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;
    await sql`
      CREATE TABLE IF NOT EXISTS blm_inventory_movements (
        id BIGSERIAL PRIMARY KEY,
        product_id INTEGER NOT NULL REFERENCES blm_inventory(product_id),
        movement_type TEXT NOT NULL CHECK (movement_type IN ('inbound', 'adjustment', 'sale', 'return')),
        quantity INTEGER NOT NULL,
        order_id TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `;
    inventoryTablesReady = true;
  }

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
    await ensureInventoryTables(sql);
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
        stock: Number(row.stock),
        totalStock: Number(row.total_stock),
        movements: result[row.product_id]?.movements || [],
      };
    }
    for (const row of movements) {
      const entry = result[row.product_id];
      if (entry && entry.movements.length < 20) {
        entry.movements.push({
          type: row.movement_type,
          quantity: Number(row.quantity),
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
  const pid = Number(productId);
  const qty = Number(quantity);

  if (!process.env.DATABASE_URL) {
    return updateLocalStock(pid, qty, mode);
  }

  try {
    const sql = getDatabase();
    await ensureInventoryTables(sql);

    // Đảm bảo dòng tồn kho tồn tại ngay cả với sản phẩm Admin mới thêm
    const existingProduct = products.find((p) => p.id === pid);
    await sql`
      INSERT INTO blm_inventory (product_id, stock, total_stock)
      VALUES (${pid}, ${existingProduct?.stock ?? 0}, ${existingProduct?.totalStock ?? 0})
      ON CONFLICT (product_id) DO NOTHING
    `;

    let updated;
    if (mode === 'set_total') {
      [updated] = await sql`
        UPDATE blm_inventory
        SET total_stock = ${qty}, updated_at = NOW()
        WHERE product_id = ${pid}
        RETURNING product_id AS "productId", stock, total_stock AS "totalStock"
      `;
    } else if (mode === 'set') {
      [updated] = await sql`
        UPDATE blm_inventory
        SET stock = ${qty},
            total_stock = GREATEST(total_stock, ${qty}),
            updated_at = NOW()
        WHERE product_id = ${pid}
        RETURNING product_id AS "productId", stock, total_stock AS "totalStock"
      `;
    } else {
      [updated] = await sql`
        UPDATE blm_inventory
        SET stock = stock + ${qty},
            total_stock = total_stock + ${qty},
            updated_at = NOW()
        WHERE product_id = ${pid}
        RETURNING product_id AS "productId", stock, total_stock AS "totalStock"
      `;
    }

    if (!updated) {
      return { error: 'Không tìm thấy sản phẩm trong kho.' };
    }

    // Ghi lịch sử biến động kho với movement_type hợp lệ theo CHECK constraint ('inbound' | 'adjustment')
    const movementType = mode === 'add' ? 'inbound' : 'adjustment';
    try {
      await sql`
        INSERT INTO blm_inventory_movements (product_id, movement_type, quantity)
        VALUES (${pid}, ${movementType}, ${qty})
      `;
    } catch (movErr) {
      console.warn('Inventory movement log warning:', movErr?.message || movErr);
    }

    return {
      productId: Number(updated.productId),
      stock: Number(updated.stock),
      totalStock: Number(updated.totalStock),
    };
  } catch (error) {
    console.error('Database receiveStock failed:', error);
    return updateLocalStock(pid, qty, mode);
  }
}
