import 'server-only';
import fs from 'fs';
import path from 'path';
import { products as baseProducts } from '@/data/products';
import { getDatabase } from '@/lib/database';

const DB_FILE_PATH = path.join(process.cwd(), 'src', 'data', 'local-db.json');
let memoryDb = null;

// Initialize local DB with default inventory if not exists
function readDb() {
  if (memoryDb) return memoryDb;
  try {
    if (!fs.existsSync(DB_FILE_PATH)) {
      const initial = {
        customProducts: [],
        orders: [],
        productCostOverrides: {},
        inventory: Object.fromEntries(
          baseProducts.map((p) => [
            p.id,
            {
              productId: p.id,
              stock: p.stock,
              totalStock: p.totalStock,
              movements: [],
            },
          ])
        ),
      };
      memoryDb = initial;
      try {
        fs.writeFileSync(DB_FILE_PATH, JSON.stringify(initial, null, 2), 'utf-8');
      } catch {}
      return initial;
    }
    const content = fs.readFileSync(DB_FILE_PATH, 'utf-8');
    const parsed = JSON.parse(content);
    // Ensure all base products exist in inventory
    parsed.inventory = parsed.inventory || {};
    parsed.orders = parsed.orders || [];
    parsed.customProducts = parsed.customProducts || [];
    parsed.productCostOverrides = parsed.productCostOverrides || {};
    let updated = false;
    for (const p of baseProducts) {
      if (!parsed.inventory[p.id]) {
        parsed.inventory[p.id] = {
          productId: p.id,
          stock: p.stock,
          totalStock: p.totalStock,
          movements: [],
        };
        updated = true;
      }
    }
    memoryDb = parsed;
    if (updated) {
      try {
        fs.writeFileSync(DB_FILE_PATH, JSON.stringify(parsed, null, 2), 'utf-8');
      } catch {}
    }
    return parsed;
  } catch (err) {
    console.error('Error reading local-db.json:', err);
    memoryDb = { customProducts: [], orders: [], productCostOverrides: {}, inventory: {} };
    return memoryDb;
  }
}

function writeDb(data) {
  memoryDb = data;
  try {
    fs.writeFileSync(DB_FILE_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing local-db.json (kept in memory):', err.message);
  }
}

// ===== CUSTOM PRODUCTS =====
export function getAllProducts() {
  const db = readDb();
  const custom = db.customProducts || [];
  const overrides = db.productCostOverrides || {};
  const all = [...baseProducts, ...custom];
  return all.map((p) => {
    const ov = overrides[p.code] || overrides[String(p.id)] || {};
    return {
      ...p,
      ...ov,
      price: ov.price !== undefined ? Number(ov.price) : p.price,
    };
  });
}

export function updateProductPricing(codeOrId, updates) {
  const db = readDb();
  db.productCostOverrides = db.productCostOverrides || {};
  const key = String(codeOrId);
  const existing = db.productCostOverrides[key] || {};
  
  const sanitized = {};
  if (updates.setCost !== undefined) sanitized.setCost = Number(updates.setCost);
  if (updates.costPrice !== undefined) sanitized.costPrice = Number(updates.costPrice);
  if (updates.extraCost !== undefined) sanitized.extraCost = Number(updates.extraCost);
  if (updates.suggestedPrice !== undefined) sanitized.suggestedPrice = Number(updates.suggestedPrice);
  if (updates.price !== undefined) sanitized.price = Number(updates.price);
  
  db.productCostOverrides[key] = {
    ...existing,
    ...sanitized,
    updatedAt: new Date().toISOString(),
  };

  // If this product is also in customProducts, update it directly
  const customIdx = (db.customProducts || []).findIndex(
    p => String(p.id) === key || String(p.code) === key
  );
  if (customIdx >= 0) {
    const cp = db.customProducts[customIdx];
    const newPrice = sanitized.price !== undefined ? sanitized.price : cp.price;
    db.customProducts[customIdx] = {
      ...cp,
      ...sanitized,
      price: newPrice,
      packPricing: {
        single: { price: newPrice, units: 1, label: '1 Hộp lẻ', sub: 'Mở thử 1 bé' },
        combo3: { price: Math.round(newPrice * 3 * 0.85), units: 3, label: 'Combo 3 hộp', sub: 'Tiết kiệm' },
        combo6: { price: Math.round(newPrice * 6 * 0.8), units: 6, label: 'Combo 6 hộp', sub: 'Tiết kiệm nhiều' },
        set24: { price: Math.round(newPrice * 24 * 0.6), units: 24, label: 'Nguyên set 24 hộp', sub: 'Bóc thả ga' },
      }
    };
  }

  writeDb(db);
  return db.productCostOverrides[key];
}

export function saveCustomProduct(productData) {
  const db = readDb();
  const allProds = [...baseProducts, ...db.customProducts];
  const newId = productData.id ? Number(productData.id) : (allProds.length > 0 ? Math.max(...allProds.map(p => Number(p.id) || 0)) + 1 : 1);
  const code = productData.code || `SP${String(newId).padStart(2, '0')}`;
  
  // Format slug from name
  const slug = (productData.slug || productData.name || `san-pham-${newId}`)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  const setCost = Number(productData.setCost) || (Number(productData.costPrice) ? Number(productData.costPrice) * 24 : 108000);
  const costPrice = Number(productData.costPrice) || (Number(productData.setCost) ? Math.round(Number(productData.setCost) / 24) : 4500);
  const extraCost = productData.extraCost !== undefined ? Number(productData.extraCost) : 300;
  const suggestedPrice = Number(productData.suggestedPrice) || Math.round((Number(productData.price) || 15000) * 0.85);

  const newProduct = {
    id: newId,
    code,
    slug,
    name: productData.name,
    shortName: productData.shortName || productData.name,
    unit: productData.unit || 'Hộp',
    price: Number(productData.price) || 15000,
    originalPrice: Number(productData.originalPrice) || (Number(productData.price) ? Math.round(Number(productData.price) * 1.5) : 25000),
    packPricing: productData.packPricing || {
      single: { price: Number(productData.price) || 15000, units: 1, label: '1 Hộp lẻ', sub: 'Mở thử 1 bé' },
      combo3: { price: Math.round((Number(productData.price) || 15000) * 3 * 0.85), units: 3, label: 'Combo 3 hộp', sub: 'Tiết kiệm' },
      combo6: { price: Math.round((Number(productData.price) || 15000) * 6 * 0.8), units: 6, label: 'Combo 6 hộp', sub: 'Tiết kiệm nhiều' },
      set24: { price: Math.round((Number(productData.price) || 15000) * 24 * 0.6), units: 24, label: 'Nguyên set 24 hộp', sub: 'Bóc thả ga' },
    },
    collection: productData.collection || 'Bộ sưu tập mới',
    category: productData.category || 'other',
    image: productData.image || '/images/product-capybara-display.jpg',
    images: Array.isArray(productData.images) && productData.images.length > 0
      ? productData.images
      : [productData.image || '/images/product-capybara-display.jpg'],
    stock: Number(productData.stock) >= 0 ? Number(productData.stock) : 50,
    totalStock: Number(productData.totalStock) || Number(productData.stock) || 50,
    badges: productData.badges || ['new'],
    description: productData.description || 'Mô hình blindbox mới nguyên seal 100%.',
    models: Number(productData.models) || 8,
    secretModels: Number(productData.secretModels) || 1,
    size: productData.size || '6-8cm',
    material: productData.material || 'PVC an toàn',
    brand: productData.brand || 'Bóc Là Mê',
    reviews: { avg: 5.0, count: 0, stars: [0, 0, 0, 0, 0] },
    // Admin cost attributes
    setCost,
    costPrice,
    extraCost,
    suggestedPrice,
  };

  const existingIdx = db.customProducts.findIndex(p => p.id === newId || p.code === code);
  if (existingIdx >= 0) {
    db.customProducts[existingIdx] = { ...db.customProducts[existingIdx], ...newProduct };
  } else {
    db.customProducts.push(newProduct);
  }

  // Update inventory for this product
  db.inventory[newId] = {
    productId: newId,
    stock: newProduct.stock,
    totalStock: newProduct.totalStock,
    movements: [{
      type: 'inbound',
      quantity: newProduct.stock,
      orderId: null,
      createdAt: new Date().toISOString(),
    }],
  };

  writeDb(db);
  return newProduct;
}

export function deleteCustomProduct(id) {
  const db = readDb();
  const numId = Number(id);
  db.customProducts = db.customProducts.filter(p => p.id !== numId);
  delete db.inventory[numId];
  writeDb(db);
  return { success: true };
}

// ===== INVENTORY =====
export function getLocalInventory() {
  const db = readDb();
  return db.inventory;
}

export function updateLocalStock(productId, quantity, mode = 'add') {
  const db = readDb();
  const numId = Number(productId);
  const item = db.inventory[numId] || {
    productId: numId,
    stock: 0,
    totalStock: 0,
    movements: [],
  };

  const q = Number(quantity);
  if (mode === 'set_total') {
    item.totalStock = q;
  } else if (mode === 'set') {
    item.stock = q;
    item.totalStock = Math.max(item.totalStock, q);
  } else {
    item.stock = item.stock + q;
    item.totalStock = item.totalStock + q;
  }

  item.movements = item.movements || [];
  item.movements.unshift({
    type: mode === 'set_total' ? 'adjustment_total' : mode === 'set' ? 'adjustment' : 'inbound',
    quantity: q,
    createdAt: new Date().toISOString(),
  });
  if (item.movements.length > 50) item.movements.pop();

  db.inventory[numId] = item;
  writeDb(db);
  return item;
}

// ===== ORDERS =====
export function getLocalOrders() {
  const db = readDb();
  return db.orders;
}

export function saveLocalOrder(orderData) {
  const db = readDb();
  const orderId = orderData.orderId || `BLM-${Date.now().toString().slice(-6)}`;
  const newOrder = {
    ...orderData,
    orderId,
    createdAt: orderData.createdAt || new Date().toISOString(),
    status: orderData.status || 'pending',
  };

  // Deduct inventory
  for (const item of (newOrder.items || [])) {
    const rawId = item.productId || (typeof item.id === 'string' && item.id.includes('-') ? item.id.split('-')[0] : item.id);
    const pId = Number(rawId);
    const unitsDeducted = Number(item.unitsDeducted || (item.unitsPerPack ? item.unitsPerPack * item.quantity : item.quantity) || 1);
    if (db.inventory[pId]) {
      db.inventory[pId].stock = Math.max(0, db.inventory[pId].stock - unitsDeducted);
      db.inventory[pId].movements = db.inventory[pId].movements || [];
      db.inventory[pId].movements.unshift({
        type: 'sale',
        quantity: -unitsDeducted,
        orderId,
        createdAt: new Date().toISOString(),
      });
    }
  }

  db.orders.unshift(newOrder);
  writeDb(db);
  return newOrder;
}

export function updateLocalOrderStatus(orderId, newStatus) {
  const db = readDb();
  const order = db.orders.find(o => o.orderId === orderId);
  if (!order) throw new Error('Không tìm thấy đơn hàng: ' + orderId);

  const oldStatus = order.status;
  order.status = newStatus;

  // If cancelling, restore inventory
  if (newStatus === 'cancelled' && oldStatus !== 'cancelled') {
    for (const item of (order.items || [])) {
      const rawId = item.productId || (typeof item.id === 'string' && item.id.includes('-') ? item.id.split('-')[0] : item.id);
      const pId = Number(rawId);
      const unitsRestored = Number(item.unitsDeducted || (item.unitsPerPack ? item.unitsPerPack * item.quantity : item.quantity) || 1);
      if (db.inventory[pId]) {
        db.inventory[pId].stock += unitsRestored;
        db.inventory[pId].movements.unshift({
          type: 'return',
          quantity: unitsRestored,
          orderId,
          createdAt: new Date().toISOString(),
        });
      }
    }
  }

  writeDb(db);
  return order;
}

export function updateLocalOrderItems(orderId, updatedItems) {
  const db = readDb();
  const order = db.orders.find(o => o.orderId === orderId);
  if (!order) throw new Error('Không tìm thấy đơn hàng: ' + orderId);

  const oldItems = order.items || [];
  
  // Calculate inventory difference
  const oldQtys = {};
  for (const it of oldItems) {
    oldQtys[it.id] = (oldQtys[it.id] || 0) + Number(it.quantity || 1);
  }
  const newQtys = {};
  for (const it of updatedItems) {
    newQtys[it.id] = (newQtys[it.id] || 0) + Number(it.quantity || 1);
  }

  // Adjust stock
  for (const id of new Set([...Object.keys(oldQtys), ...Object.keys(newQtys)])) {
    const diff = (newQtys[id] || 0) - (oldQtys[id] || 0);
    const pId = Number(id);
    if (diff !== 0 && db.inventory[pId]) {
      db.inventory[pId].stock = Math.max(0, db.inventory[pId].stock - diff);
      db.inventory[pId].movements.unshift({
        type: diff > 0 ? 'sale' : 'return',
        quantity: -diff,
        orderId,
        createdAt: new Date().toISOString(),
      });
    }
  }

  order.items = updatedItems;
  // Recalculate total
  const subtotal = updatedItems.reduce((sum, it) => sum + (Number(it.price) || 0) * (Number(it.quantity) || 1), 0);
  order.total = Math.max(0, subtotal - (order.discount || 0));

  writeDb(db);
  return order;
}


// ===== ASYNC PERSISTENCE FOR PRODUCTS & COST OVERRIDES (NEON + LOCAL) =====

let metaTableReady = false;
async function ensureMetaTable(sql) {
  if (metaTableReady) return;
  await sql`
    CREATE TABLE IF NOT EXISTS blm_cms_store (
      key TEXT PRIMARY KEY,
      value JSONB NOT NULL,
      updated_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;
  metaTableReady = true;
}

async function readMetaJson(key, fallback) {
  if (!process.env.DATABASE_URL) return fallback;
  try {
    const sql = getDatabase();
    await ensureMetaTable(sql);
    const rows = await sql`SELECT value FROM blm_cms_store WHERE key = ${key} LIMIT 1`;
    return rows.length > 0 ? rows[0].value : fallback;
  } catch (err) {
    console.warn(`Meta read fallback (${key}):`, err?.message || err);
    return fallback;
  }
}

async function writeMetaJson(key, value) {
  if (!process.env.DATABASE_URL) return;
  try {
    const sql = getDatabase();
    await ensureMetaTable(sql);
    await sql`
      INSERT INTO blm_cms_store (key, value, updated_at)
      VALUES (${key}, ${JSON.stringify(value)}::jsonb, NOW())
      ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()
    `;
  } catch (err) {
    console.warn(`Meta write fallback (${key}):`, err?.message || err);
  }
}

export async function getAllProductsAsync() {
  if (!process.env.DATABASE_URL) {
    return getAllProducts();
  }
  const [custom, overrides] = await Promise.all([
    readMetaJson('custom_products', []),
    readMetaJson('product_cost_overrides', {}),
  ]);
  const all = [...baseProducts, ...(Array.isArray(custom) ? custom : [])];
  const ovMap = overrides && typeof overrides === 'object' ? overrides : {};
  return all.map((p) => {
    const ov = ovMap[p.code] || ovMap[String(p.id)] || {};
    return {
      ...p,
      ...ov,
      price: ov.price !== undefined ? Number(ov.price) : p.price,
    };
  });
}

export async function updateProductPricingAsync(codeOrId, updates) {
  const savedLocal = updateProductPricing(codeOrId, updates);
  if (process.env.DATABASE_URL) {
    const overrides = await readMetaJson('product_cost_overrides', {});
    const key = String(codeOrId);
    const nextOverrides = {
      ...(overrides && typeof overrides === 'object' ? overrides : {}),
      [key]: {
        ...(overrides?.[key] || {}),
        ...savedLocal,
      },
    };
    await writeMetaJson('product_cost_overrides', nextOverrides);
  }
  return savedLocal;
}

export async function saveCustomProductAsync(productData) {
  const saved = saveCustomProduct(productData);
  if (process.env.DATABASE_URL) {
    const custom = await readMetaJson('custom_products', []);
    const list = Array.isArray(custom) ? [...custom] : [];
    const idx = list.findIndex((p) => p.id === saved.id || p.code === saved.code);
    if (idx >= 0) list[idx] = { ...list[idx], ...saved };
    else list.push(saved);
    await writeMetaJson('custom_products', list);
    try {
      const sql = getDatabase();
      await sql`
        INSERT INTO blm_inventory (product_id, stock, total_stock)
        VALUES (${saved.id}, ${saved.stock}, ${saved.totalStock})
        ON CONFLICT (product_id) DO UPDATE SET stock = EXCLUDED.stock, total_stock = EXCLUDED.total_stock, updated_at = NOW()
      `;
    } catch {}
  }
  return saved;
}

export async function deleteCustomProductAsync(id) {
  const res = deleteCustomProduct(id);
  if (process.env.DATABASE_URL) {
    const custom = await readMetaJson('custom_products', []);
    const list = (Array.isArray(custom) ? custom : []).filter((p) => Number(p.id) !== Number(id));
    await writeMetaJson('custom_products', list);
  }
  return res;
}
