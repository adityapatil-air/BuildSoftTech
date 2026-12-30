'use server';

// Public enquiry forms → public.enquiries (supabase/003_enquiries.sql).
// Written on the server with the service role when SUPABASE_SERVICE_ROLE_KEY is set. Without
// it (or if that fails) it falls back to the public key, which needs the insert-only policy in
// supabase/004_enquiries_public_insert.sql. Visitors can never read the table.
import { createSupabaseAdmin, createSupabaseServer } from '../../lib/supabase/server';
import { getSettings } from '../../lib/store';
import { DEFAULT_SETTINGS } from '../../data/defaults';
import { str } from '../../lib/forms';
import { CATEGORIES, FORMS } from '../../data/forms';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// A chat with the office, already filled in, that the visitor sends with one tap.
async function whatsappLink(row) {
  const { contact } = await getSettings().catch(() => DEFAULT_SETTINGS);
  const number = String(contact.whatsapp || contact.phoneLink || '').replace(/\D/g, '');
  if (!number) return '';
  const d = row.details;
  const text = [
    `New ${d.category || 'website'} enquiry`,
    `Name: ${row.full_name}`, `Mobile: ${row.mobile}`, row.topic && `Interested in: ${row.topic}`,
    d.duration && `Duration: ${d.duration}`, d.mode && `Mode: ${d.mode}`, d.college && `College: ${d.college}`,
  ].filter(Boolean).join('\n');
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export async function submitEnquiry(_prev, fd) {
  // Bots fill the hidden field; pretend it worked so they move on.
  if (str(fd, 'company_website')) return { ok: true, message: 'Thank you. We will get back to you within 24 hours.' };

  const name = str(fd, 'form', 20);
  const form = Object.hasOwn(FORMS, name) ? FORMS[name] : FORMS.contact;
  const topic = str(fd, 'topic', 120);
  const category = form.category || (CATEGORIES.includes(topic) ? topic : '');
  const consent = str(fd, 'consent', 3) === 'Yes';
  const row = {
    kind: form.kind,
    full_name: str(fd, 'full_name', 120),
    mobile: str(fd, 'mobile', 20),
    email: str(fd, 'email', 160).toLowerCase(),
    topic,
    message: str(fd, 'message', 3000),
    details: Object.fromEntries([
      ['category', category],
      ...form.fields.map((f) => [f.name, str(fd, f.name, f.max || 160)]),
      ['consent', consent ? 'Yes' : ''],
    ].filter(([, v]) => v)),
  };

  if (!row.full_name) return { ok: false, message: 'Please enter your name.' };
  if (row.mobile.replace(/\D/g, '').length < 10) return { ok: false, message: 'Please enter a valid mobile number.' };
  if (!EMAIL_RE.test(row.email)) return { ok: false, message: 'Please enter a valid email address.' };
  if (form.messageRequired && !row.message) return { ok: false, message: 'Please write a short message.' };
  if (!consent) return { ok: false, message: 'Please tick the box so we may contact you.' };

  let error = { message: 'Supabase is not configured.' };
  const admin = createSupabaseAdmin();
  if (admin) {
    ({ error } = await admin.from('enquiries').insert(row));
    if (error) console.error('[enquiry] service-role insert failed:', error.code, error.message);
  } else {
    console.error('[enquiry] SUPABASE_SERVICE_ROLE_KEY is not set; trying the public key.');
  }
  if (error) {
    const pub = createSupabaseServer();
    if (pub) ({ error } = await pub.from('enquiries').insert(row));
  }
  if (error) {
    console.error('[enquiry] save failed:', error.code, error.message);
    const { contact } = await getSettings().catch(() => DEFAULT_SETTINGS);
    return { ok: false, message: `Sorry, we could not send this right now. Please email ${contact.email}${contact.phoneDisplay ? ` or call ${contact.phoneDisplay}` : ''}.` };
  }
  return { ok: true, whatsapp: await whatsappLink(row), message: `Thank you, ${row.full_name.split(' ')[0]}. Your enquiry has reached us. ${form.reply}` };
}
