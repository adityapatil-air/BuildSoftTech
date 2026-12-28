// Downloads enquiries as a CSV file that opens in Excel. Admin only.
import { getSession, isAdminSession } from '../../../../lib/session';
import { LEAD_STATUS, categoryOf } from '../../../../lib/enquiries';
import { DETAIL_LABELS } from '../../../../data/forms';

export const dynamic = 'force-dynamic';

// Values starting with = + - @ would run as formulas in Excel, so they get a leading quote.
const cell = (v) => {
  const s = String(v ?? '');
  return `"${(/^[=+\-@\t\r]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`;
};

export async function GET() {
  const session = await getSession();
  if (!isAdminSession(session)) return new Response('Admin sign-in required.', { status: 401 });
  const rows = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await session.supabase.from('enquiries').select('*').order('created_at', { ascending: false }).order('id').range(from, from + 999);
    if (error) return new Response(`Could not export: ${error.message}`, { status: 500 });
    rows.push(...data);
    if (data.length < 1000) break;
  }
  const keys = Object.keys(DETAIL_LABELS);
  const head = ['Received (IST)', 'Category', 'Status', 'Name', 'Mobile', 'Email', 'Topic', 'Message', ...keys.map((k) => DETAIL_LABELS[k])];
  const body = rows.map((r) => [
    new Date(r.created_at).toLocaleString('en-GB', { timeZone: 'Asia/Kolkata' }), categoryOf(r), LEAD_STATUS[r.status] || r.status,
    r.full_name, r.mobile, r.email, r.topic, r.message, ...keys.map((k) => r.details?.[k]),
  ]);
  const csv = [head, ...body].map((r) => r.map(cell).join(',')).join('\r\n');
  return new Response(`\uFEFF${csv}`, {
    headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="enquiries.csv"', 'Cache-Control': 'no-store' },
  });
}
