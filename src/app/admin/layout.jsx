import { cookies } from 'next/headers';
import AdminShell from '../../components/admin/AdminShell';
import { requireAdmin } from '../../lib/session';

export const dynamic = 'force-dynamic';

export default async function AdminLayout({ children }) {
  const { profile } = await requireAdmin('/admin');
  return (
    <AdminShell name={profile?.full_name || profile?.email} startCollapsed={cookies().get('admin_nav')?.value === 'small'}>
      {children}
    </AdminShell>
  );
}
