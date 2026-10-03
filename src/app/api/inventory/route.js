import { NextResponse } from 'next/server';
import { getInventory } from '@/data/inventory-store';

export const runtime = 'nodejs';

export async function GET() {
  const inventory = await getInventory();
  return NextResponse.json(Object.values(inventory).map(({ productId, stock, totalStock }) => ({ productId, stock, totalStock })), {
    headers: { 'Cache-Control': 'no-store' },
  });
}
