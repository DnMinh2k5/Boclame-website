import 'server-only';

import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { products } from '@/data/products';

const inventoryFile = path.join(process.cwd(), '.local', 'inventory.json');
let writeQueue = Promise.resolve();

function initialInventory() {
  return Object.fromEntries(products.map((product) => [product.id, {
    productId: product.id,
    stock: product.stock,
    totalStock: product.totalStock,
    movements: [],
  }]));
}

async function readInventory() {
  try {
    const parsed = JSON.parse(await readFile(inventoryFile, 'utf8'));
    const defaults = initialInventory();
    return Object.fromEntries(products.map((product) => {
      const saved = parsed[product.id];
      return [product.id, saved && Number.isSafeInteger(saved.stock) && saved.stock >= 0
        ? { ...defaults[product.id], ...saved, productId: product.id }
        : defaults[product.id]];
    }));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    const inventory = initialInventory();
    await writeInventory(inventory);
    return inventory;
  }
}

async function writeInventory(inventory) {
  await mkdir(path.dirname(inventoryFile), { recursive: true });
  const temporaryFile = `${inventoryFile}.${process.pid}.tmp`;
  await writeFile(temporaryFile, JSON.stringify(inventory, null, 2), 'utf8');
  await rename(temporaryFile, inventoryFile);
}

export async function getInventory() {
  return readInventory();
}

export async function receiveStock(productId, quantity, mode = 'add') {
  const operation = writeQueue.then(async () => {
    const inventory = await readInventory();
    const product = products.find((item) => item.id === Number(productId));
    if (!product) return { error: 'Không tìm thấy sản phẩm.' };

    const entry = inventory[product.id];
    const stock = mode === 'set' ? quantity : entry.stock + quantity;
    const totalStock = mode === 'set' ? Math.max(entry.totalStock, quantity) : entry.totalStock + quantity;
    if (!Number.isSafeInteger(stock) || stock > 1_000_000) {
      return { error: 'Số lượng tồn kho vượt giới hạn cho phép.' };
    }

    inventory[product.id] = {
      ...entry,
      stock,
      totalStock,
      movements: [{ type: mode === 'set' ? 'adjustment' : 'inbound', quantity, createdAt: new Date().toISOString() }, ...(entry.movements || [])].slice(0, 20),
    };
    await writeInventory(inventory);
    return { productId: product.id, stock, totalStock };
  });
  writeQueue = operation.catch(() => {});
  return operation;
}
