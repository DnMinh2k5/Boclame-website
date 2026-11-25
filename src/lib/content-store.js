import 'server-only';
import fs from 'fs';
import path from 'path';
import { getDatabase } from '@/lib/database';
import { blogPosts as defaultBlogPosts } from '@/data/blog';
import { products as baseProducts, unboxReviews as defaultUnboxReviews } from '@/data/products';

const LOCAL_CMS_PATH = path.join(process.cwd(), 'src', 'data', 'cms-store.json');

// Bộ nhớ đệm trong tiến trình (dùng khi local FS chỉ đọc & chưa cấu hình DB)
const memoryCache = {
  blog_posts: null,
  unbox_feedback: null,
  product_reviews: null,
};

let tableInitialized = false;

function buildDefaultProductReviews() {
  const list = [];
  for (const p of baseProducts) {
    for (const rev of p.initialReviews || []) {
      list.push({
        id: String(rev.id),
        productId: p.id,
        productName: p.shortName || p.name,
        author: rev.author,
        stars: Number(rev.stars) || 5,
        date: rev.date,
        verified: Boolean(rev.verified),
        comment: rev.comment,
        hidden: false,
      });
    }
  }
  return list;
}

function getDefaultData(key) {
  if (key === 'blog_posts') return defaultBlogPosts.map((p) => ({ ...p }));
  if (key === 'unbox_feedback') return defaultUnboxReviews.map((r) => ({ ...r, hidden: false }));
  if (key === 'product_reviews') return buildDefaultProductReviews();
  return [];
}

function readLocalFile() {
  try {
    if (fs.existsSync(LOCAL_CMS_PATH)) {
      return JSON.parse(fs.readFileSync(LOCAL_CMS_PATH, 'utf8'));
    }
  } catch {}
  return {};
}

function writeLocalFile(data) {
  try {
    fs.writeFileSync(LOCAL_CMS_PATH, JSON.stringify(data, null, 2), 'utf8');
  } catch {
    // Ignore read-only FS errors on serverless
  }
}

async function ensureDbTable() {
  if (tableInitialized) return;
  const sql = getDatabase();
  await sql`
    CREATE TABLE IF NOT EXISTS blm_cms_store (
      key TEXT PRIMARY KEY,
      value JSONB NOT NULL,
      updated_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;
  tableInitialized = true;
}

export async function readContentCollection(key) {
  // 1. Ưu tiên Neon PostgreSQL nếu có DATABASE_URL
  if (process.env.DATABASE_URL) {
    try {
      await ensureDbTable();
      const sql = getDatabase();
      const rows = await sql`SELECT value FROM blm_cms_store WHERE key = ${key} LIMIT 1`;
      if (rows.length > 0 && Array.isArray(rows[0].value)) {
        memoryCache[key] = rows[0].value;
        return rows[0].value;
      }
      const seeded = getDefaultData(key);
      await sql`
        INSERT INTO blm_cms_store (key, value, updated_at)
        VALUES (${key}, ${JSON.stringify(seeded)}::jsonb, NOW())
        ON CONFLICT (key) DO NOTHING
      `;
      memoryCache[key] = seeded;
      return seeded;
    } catch (err) {
      console.error(`CMS DB read fallback for ${key}:`, err?.message || err);
    }
  }

  // 2. Fallback file JSON cục bộ
  const local = readLocalFile();
  if (Array.isArray(local[key])) {
    memoryCache[key] = local[key];
    return local[key];
  }

  // 3. Fallback memory cache hoặc dữ liệu mặc định
  if (Array.isArray(memoryCache[key])) {
    return memoryCache[key];
  }
  const seeded = getDefaultData(key);
  memoryCache[key] = seeded;
  return seeded;
}

export async function writeContentCollection(key, items) {
  memoryCache[key] = items;

  if (process.env.DATABASE_URL) {
    try {
      await ensureDbTable();
      const sql = getDatabase();
      await sql`
        INSERT INTO blm_cms_store (key, value, updated_at)
        VALUES (${key}, ${JSON.stringify(items)}::jsonb, NOW())
        ON CONFLICT (key) DO UPDATE
        SET value = EXCLUDED.value, updated_at = NOW()
      `;
    } catch (err) {
      console.error(`CMS DB write fallback for ${key}:`, err?.message || err);
    }
  }

  const local = readLocalFile();
  local[key] = items;
  writeLocalFile(local);
  return items;
}

export function slugifyVi(text) {
  return String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || `bai-viet-${Date.now()}`;
}
