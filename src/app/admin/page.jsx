import Link from 'next/link';
import { redirect } from 'next/navigation';
import { FORMS, LISTS } from '../../components/admin/lists';
import { requireAdmin } from '../../lib/session';

export const metadata = { title: 'Admin · Overview', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

const count = async (q) => (await q).count ?? 0;

export default async function AdminPage({ searchParams }) {
  const { supabase } = await requireAdmin('/admin');
  // Addresses from the earlier admin (/admin?tab=patentListings) still work.
  const tab = String(searchParams?.tab || '');
  if (Object.hasOwn(LISTS, tab) || Object.hasOwn(FORMS, tab)) redirect(`/admin/settings/${tab}`);
  const head = { count: 'exact', head: true };
  const [newEnquiries, pendingCourses, pendingInterns, activeCourses, activeInterns, reviewed, interns] = await Promise.all([
    count(supabase.from('enquiries').select('id', head).eq('status', 'new')),
    count(supabase.from('course_enrollments').select('id', head).eq('status', 'pending')),
    count(supabase.from('internship_enrollments').select('id', head).eq('status', 'pending')),
    count(supabase.from('course_enrollments').select('id', head).eq('status', 'active')),
    count(supabase.from('internship_enrollments').select('id', head).eq('status', 'active')),
    supabase.from('internship_reviews').select('enrollment_id, internship_enrollments!inner(status)').eq('reviewed', true).eq('internship_enrollments.status', 'active'),
    supabase.from('internship_enrollments').select('weeks_total').eq('status', 'active'),
  ]);
  const weeksDue = (interns.data || []).reduce((n, e) => n + e.weeks_total, 0) - (reviewed.data || []).length;

  const tiles = [
    ['New enquiries', newEnquiries, '/admin/enquiries'],
    ['Course requests to approve', pendingCourses, '/admin/courses'],
    ['Internship applications', pendingInterns, '/admin/internships'],
    ['Students in active courses', activeCourses, '/admin/courses'],
    ['Active interns', activeInterns, '/admin/internships'],
    ['Internship weeks not reviewed', Math.max(0, weeksDue), '/admin/internships'],
  ];

  return (
    <>
      <div className="admin-toolbar"><h1>Overview</h1></div>
      <div className="card-grid" style={{ marginBottom: 20 }}>
        {tiles.map(([label, n, href]) => (
          <Link key={label} href={href} className="service-card">
            <p className="form-hint" style={{ margin: 0 }}>{label}</p>
            <h3 style={{ fontSize: 30, margin: '6px 0 0' }}>{n}</h3>
          </Link>
        ))}
      </div>
      <div className="admin-card">
        <div className="admin-card-head"><strong>Edit the website</strong></div>
        <div className="row-actions">
          {['patentListings', 'authorBooks', 'courses', 'demoLectures', 'internshipPlans', 'contact'].map((id) => (
            <Link key={id} href={`/admin/settings/${id}`} className="button button-light">{(LISTS[id] || FORMS[id]).label}</Link>
          ))}
        </div>
      </div>
    </>
  );
}
