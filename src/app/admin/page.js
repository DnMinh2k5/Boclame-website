import { redirect } from 'next/navigation';
import AdminDashboardClient from './DashboardClient';
import { getAllProducts } from '@/lib/storage';
import { getAdminProducts } from '@/data/admin-products';
import { verifyAdminSession } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  if (!(await verifyAdminSession())) redirect('/admin/login');

  const allProds = getAllProducts();
  const protectedProducts = getAdminProducts(allProds);
  return <AdminDashboardClient products={protectedProducts} />;
}
