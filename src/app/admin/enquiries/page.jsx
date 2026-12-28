import { requireAdmin } from '../../../lib/session';
import { deleteEnquiry, setEnquiryStatus } from '../actions';
import ConfirmButton from '../../../components/ConfirmButton';
import Flash from '../../../components/Flash';
import { CATEGORIES, DETAIL_LABELS } from '../../../data/forms';
import { LEAD_STATUS, categoryOf } from '../../../lib/enquiries';

export const metadata = { title: 'Admin · Enquiries', robots: { index: false } };
export const dynamic = 'force-dynamic';

const STATUS_TAG = { new: 'is-warning', contacted: 'is-brand', follow_up: 'is-warning', converted: 'is-success', closed: '' };
const STATUSES = [...Object.keys(LEAD_STATUS), 'all'];
const CATS = ['All', ...CATEGORIES, 'General'];

const when = (d) => new Date(d).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }) + ' IST';

export default async function AdminEnquiries({ searchParams }) {
  const { supabase } = await requireAdmin('/admin/enquiries');
  const filter = STATUSES.includes(searchParams?.status) ? searchParams.status : 'new';
  let q = supabase.from('enquiries').select('*').order('created_at', { ascending: false }).limit(1000);
  if (filter !== 'all') q = q.eq('status', filter);
  const { data, error } = await q;
  const cat = CATS.includes(searchParams?.category) ? searchParams.category : 'All';
  const rows = (data || []).filter((r) => cat === 'All' || categoryOf(r) === cat);
  const link = (status, category) => `/admin/enquiries?status=${status}&category=${category}`;
  const here = link(filter, cat);
  const missing = error && /enquiries/i.test(error.message);

  return (
    <>
      <div className="admin-toolbar">
        <h1>Enquiries</h1>
        <a href="/admin/enquiries/export" className="button button-light">Export to Excel (CSV)</a>
      </div>
      <div className="admin-tabs">
        {CATS.map((c) => <a key={c} href={link(filter, c)} className={`button button-small ${c === cat ? 'button-blue' : 'button-light'}`}>{c}</a>)}
      </div>
      <div className="admin-tabs">
        {STATUSES.map((f) => <a key={f} href={link(f, cat)} className={`button button-small ${f === filter ? 'button-blue' : 'button-light'}`}>{LEAD_STATUS[f] || 'All statuses'}</a>)}
      </div>
      <Flash searchParams={searchParams} />
      <p className="form-hint" style={{ marginBottom: 16 }}>Every form on the website arrives here, sorted by service.</p>
      {missing && <div className="admin-alert is-error">The enquiries table does not exist yet. Run <code>supabase/003_enquiries.sql</code> once in the Supabase SQL editor; until then the website forms show your email and phone instead.</div>}
      {error && !missing && <div className="admin-alert is-error">Could not load enquiries: {error.message}.</div>}
      {!error && !rows?.length && <div className="portal-empty"><p>No enquiries here.</p></div>}
      {!!rows?.length && (
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Received</th><th>From</th><th>About</th><th>Message</th><th>Status</th><th /></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td style={{ whiteSpace: 'nowrap' }}>{when(r.created_at)}<br /><span className="tag">{categoryOf(r)}</span></td>
                  <td>
                    <strong>{r.full_name}</strong><br />
                    {r.mobile && <><a href={`tel:${r.mobile.replace(/[^+\d]/g, '')}`}>{r.mobile}</a><br /></>}
                    {r.email && <a href={`mailto:${r.email}`}>{r.email}</a>}
                  </td>
                  <td>
                    {r.topic || '—'}
                    {Object.entries(r.details || {}).filter(([k]) => DETAIL_LABELS[k]).map(([k, v]) => <div key={k} className="form-hint">{DETAIL_LABELS[k]}: {String(v)}</div>)}
                  </td>
                  <td style={{ maxWidth: 320, whiteSpace: 'pre-line' }}>{r.message || '—'}</td>
                  <td>
                    <form action={setEnquiryStatus} className="row-actions">
                      <input type="hidden" name="id" value={r.id} />
                      <input type="hidden" name="back" value={here} />
                      <select name="status" defaultValue={r.status} className="form-select" style={{ width: 'auto', padding: '6px 8px', fontSize: 13 }}>
                        {Object.entries(LEAD_STATUS).map(([k, label]) => <option key={k} value={k}>{label}</option>)}
                      </select>
                      <button type="submit" className="button button-light button-small">Save</button>
                    </form>
                    <span className={`tag ${STATUS_TAG[r.status] || ''}`} style={{ marginTop: 6 }}>{LEAD_STATUS[r.status] || r.status}</span>
                  </td>
                  <td>
                    <form action={deleteEnquiry}>
                      <input type="hidden" name="id" value={r.id} />
                      <input type="hidden" name="back" value={here} />
                      <ConfirmButton message={`Delete the enquiry from ${r.full_name}? This cannot be undone.`}>Delete</ConfirmButton>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
