import { NextResponse } from 'next/server';
import { getInventory } from '@/data/inventory-store';
import { databaseErrorResponse } from '@/lib/database';

export const runtime = 'nodejs';

export async function GET() {
  try {
    const inventory = await getInventory();
    return NextResponse.json(Object.values(inventory).map(({ productId, stock, totalStock }) => ({ productId, stock, totalStock })), {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch (error) {
    const failure = databaseErrorResponse(error);
    return NextResponse.json({ message: failure.message }, { status: failure.status });
  }
}
