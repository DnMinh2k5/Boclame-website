import { redirect } from 'next/navigation';
import AdminDashboardClient from './DashboardClient';
import { products } from '@/data/products';
import { getAdminProducts } from '@/data/admin-products';
import { verifyAdminSession } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  if (!(await verifyAdminSession())) redirect('/admin/login');

  const protectedProducts = getAdminProducts(products);
  return <AdminDashboardClient products={protectedProducts} />;
}
