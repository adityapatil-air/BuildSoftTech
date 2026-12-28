'use client';

import React, { useId, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ExternalLink } from 'lucide-react';
import { FORMS } from './lists';
import { saveSections } from './save';
import useLeaveWarning from './useLeaveWarning';

const Field = ({ label, value, onChange, hint, type = 'text', textarea, full, placeholder }) => {
  const id = useId();
  const props = { id, value: value || '', placeholder, onChange: (e) => onChange(e.target.value) };
  return (
    <div className={`form-group${full ? ' is-full' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {textarea ? <textarea className="form-textarea" {...props} /> : <input className="form-input" type={type} {...props} />}
      {hint && <div className="form-hint">{hint}</div>}
    </div>
  );
};

const digits = (v) => v.replace(/[^+\d]/g, '');

// Top bar and numbers, downloads, contact and social: one form each, with a save bar that
// stays in view while there are unsaved changes.
export default function SettingsForm({ id, initial }) {
  const router = useRouter();
  const [saved, setSaved] = useState(initial);
  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null);
  const dirty = JSON.stringify(form) !== JSON.stringify(saved);
  useLeaveWarning(dirty);

  const set = (key, k, v) => { setStatus(null); setForm((f) => ({ ...f, [key]: { ...f[key], [k]: v } })); };
  const setStat = (i, k, v) => { setStatus(null); setForm((f) => ({ ...f, stats: f.stats.map((s, j) => (j === i ? { ...s, [k]: v } : s)) })); };
  const input = (key, k, label, extra = {}, fix = (v) => v) => <Field label={label} value={form[key][k]} onChange={(v) => set(key, k, fix(v))} {...extra} />;

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      const next = await saveSections(form);
      setSaved(next);
      setForm(next);
      setStatus({ text: 'Saved. The website now shows the new values.' });
      router.refresh();
    } catch (err) {
      setStatus({ text: err.message, error: true });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="admin-form">
      <div className="admin-toolbar">
        <h1>{FORMS[id].label}</h1>
        <a href={FORMS[id].page} target="_blank" rel="noreferrer" className="button button-light"><ExternalLink size={15} /> View page</a>
      </div>

      {id === 'home' && (
        <>
          <div className="admin-card">
            <div className="admin-card-head"><strong>Top bar announcement</strong></div>
            <div className="form-grid">
              {input('topbar', 'pill', 'Badge', { placeholder: 'New' })}
              {input('topbar', 'text', 'Text', { hint: 'Leave empty to hide the announcement.' })}
              {input('topbar', 'linkLabel', 'Link label')}
              {input('topbar', 'link', 'Link to', { hint: 'A page on this site, e.g. /training' }, (v) => (v.startsWith('/') ? v : `/${v}`))}
            </div>
          </div>
          <div className="admin-card">
            <div className="admin-card-head"><strong>Numbers under the home page hero</strong></div>
            <p className="form-hint" style={{ marginBottom: 14 }}>Use real figures only. All four need a number and a label, otherwise the strip is hidden.</p>
            <div className="form-grid">
              {form.stats.map((s, i) => (
                <React.Fragment key={i}>
                  <Field label={`Number ${i + 1}`} value={s.value} onChange={(v) => setStat(i, 'value', v)} placeholder="500+" />
                  <Field label={`Label ${i + 1}`} value={s.label} onChange={(v) => setStat(i, 'label', v)} placeholder="Students trained" />
                </React.Fragment>
              ))}
            </div>
          </div>
        </>
      )}

      {id === 'downloads' && (
        <div className="admin-card">
          <p className="form-hint" style={{ marginBottom: 14 }}>Upload the file to Google Drive (or similar), share it as “Anyone with the link” and paste the address here. A button appears on the Internship page only when its link is set.</p>
          {input('downloads', 'internshipBrochure', 'Internship brochure', { placeholder: 'https://' })}
          {input('downloads', 'sampleOfferLetter', 'Sample offer letter', { placeholder: 'https://' })}
          {input('downloads', 'sampleCertificate', 'Sample certificate', { placeholder: 'https://' })}
        </div>
      )}

      {id === 'contact' && (
        <>
          <div className="admin-card">
            <div className="admin-card-head"><strong>Contact details</strong></div>
            <div className="form-grid">
              {input('contact', 'email', 'Email', { type: 'email' })}
              {input('contact', 'researchEmail', 'Research email', { type: 'email', hint: 'Optional. Shown on the Contact page.' })}
              {input('contact', 'phoneDisplay', 'Phone (as displayed)')}
              {input('contact', 'phoneLink', 'Phone (dial link)', { hint: 'Digits with country code, e.g. +91 and the number.' }, digits)}
              {input('contact', 'whatsapp', 'WhatsApp number', { hint: 'With country code. Leave empty to hide the WhatsApp button.' }, digits)}
              {input('contact', 'hours', 'Office hours')}
              {input('contact', 'address', 'Address', { full: true, textarea: true })}
              {input('contact', 'mapQuery', 'Map search (optional)', { full: true, hint: 'What to search on Google Maps for the Contact page map, if the address alone does not find the office.' })}
            </div>
          </div>
          <div className="admin-card">
            <div className="admin-card-head"><strong>Social links (footer)</strong></div>
            <p className="form-hint" style={{ marginBottom: 14 }}>Full page addresses. Empty ones are not shown.</p>
            <div className="form-grid">
              {[['linkedin', 'LinkedIn'], ['youtube', 'YouTube'], ['instagram', 'Instagram'], ['facebook', 'Facebook']].map(([k, label]) => <React.Fragment key={k}>{input('social', k, label, { placeholder: 'https://' }, (v) => v.trim())}</React.Fragment>)}
            </div>
          </div>
        </>
      )}

      <div className="save-bar">
        <span className={status?.error ? 'is-error' : ''} role="status">{status?.text || (dirty ? 'You have unsaved changes.' : 'No unsaved changes.')}</span>
        <div className="row-actions">
          {dirty && <button type="button" className="button button-light" disabled={saving} onClick={() => { setForm(saved); setStatus(null); }}>Discard</button>}
          <button type="submit" className="button button-primary" disabled={saving || !dirty}>{saving ? 'Saving…' : 'Save changes'}</button>
        </div>
      </div>
    </form>
  );
}
