'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Plus, X } from 'lucide-react';
import { ordinal } from '../../data/content';
import useLeaveWarning from './useLeaveWarning';

const blank = (fields) => Object.fromEntries(fields.map((f) => [f.k, f.members ? f.def() : f.lines || f.tags ? [] : f.check ? false : f.def ?? (f.options ? f.options[0].value : '')]));
const isList = (f) => f.lines || f.tags;

// While typing, list fields are plain text so Enter and commas work; they become arrays on save.
const toDraft = (row, fields) => ({ ...row, ...Object.fromEntries(fields.filter(isList).map((f) => [f.k, (row[f.k] || []).map((x) => String(x).trim()).filter(Boolean).join(f.lines ? '\n' : ', ')])) });
const toRow = (draft, fields) => ({ ...draft, ...Object.fromEntries(fields.filter(isList).map((f) => [f.k, draft[f.k].split(f.lines ? '\n' : ',').map((x) => x.trim()).filter(Boolean)])) });

// Numbered member places, each with a price and an Available tick. Only the last place can be
// removed, so the others always keep their number.
const Members = ({ field, value, onChange }) => {
  const rows = Array.isArray(value) ? value : [];
  const patch = (i, p) => onChange(rows.map((m, j) => (j === i ? { ...m, ...p } : m)));
  const add = (n) => onChange([...rows, ...Array.from({ length: n }, () => ({ price: '', taken: false }))]);
  return (
    <fieldset className="form-group is-full members-field">
      <legend>{field.label}</legend>
      {rows.map((m, i) => (
        <div key={i} className={`member-row${m.taken ? ' is-taken' : ''}`}>
          <span>{ordinal(i + 1)}</span>
          <input className="form-input" aria-label={`Price of the ${ordinal(i + 1)} member place`} placeholder="₹ 10,000" value={m.price || ''} onChange={(e) => patch(i, { price: e.target.value })} />
          <label className="admin-check"><input type="checkbox" checked={!m.taken} onChange={(e) => patch(i, { taken: !e.target.checked })} /> Available</label>
        </div>
      ))}
      <div className="row-actions">
        {rows.length < field.max && <button type="button" className="button button-light button-small" onClick={() => add(1)}><Plus size={14} /> Add {ordinal(rows.length + 1)} place</button>}
        {rows.length < field.max && <button type="button" className="button button-light button-small" onClick={() => onChange(field.def())}>Reset to {field.max} places</button>}
        {rows.length > 0 && <button type="button" className="button button-light button-small" onClick={() => onChange(rows.slice(0, -1))}><X size={14} /> Remove {ordinal(rows.length)} place</button>}
      </div>
      <div className="form-hint">{field.hint}</div>
    </fieldset>
  );
};

// Side panel for one row. onSave(row, position, goNext) resolves when stored and throws on failure.
export default function RowEditor({ list, row, index, total, hasNext, onSave, onClose }) {
  const ref = useRef(null);
  const isNew = !row;
  const titleKey = list.titleKey || 'title';
  const start = useMemo(() => toDraft(row || blank(list.fields), list.fields), [row, list]);
  const [draft, setDraft] = useState(start);
  const [position, setPosition] = useState(String(index + 1));
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const dirty = JSON.stringify(draft) !== JSON.stringify(start) || Number(position) !== index + 1;
  const max = isNew ? total + 1 : total;
  useLeaveWarning(dirty);

  useEffect(() => {
    const el = ref.current;
    if (!el.open) el.showModal();
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = before; };
  }, []);

  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }));
  const tryClose = () => { if (!saving && (!dirty || window.confirm('Close without saving your changes?'))) onClose(); };
  const submit = async (goNext) => {
    if (!String(draft[titleKey] || '').trim()) { setError(`Please fill in “${list.fields.find((f) => f.k === titleKey).label}”.`); return; }
    const pos = Math.min(max, Math.max(1, Math.round(Number(position)) || index + 1));
    setSaving(true);
    setError('');
    try { await onSave(toRow(draft, list.fields), pos - 1, goNext); } catch (err) { setError(err.message); setSaving(false); }
  };

  return (
    <dialog
      ref={ref}
      className="admin-drawer"
      aria-labelledby="drawer-title"
      onCancel={(e) => { e.preventDefault(); tryClose(); }}
      onClose={onClose}
      onMouseDown={(e) => { if (e.target === ref.current) tryClose(); }}
    >
      <form onSubmit={(e) => { e.preventDefault(); submit(false); }}>
        <header>
          <div><small>{isNew ? `New ${list.item}` : `Edit ${list.item} · No. ${index + 1}`}</small><h2 id="drawer-title">{draft[titleKey] || `New ${list.item}`}</h2></div>
          <button type="button" className="admin-icon-btn" onClick={tryClose} aria-label="Close"><X size={16} /></button>
        </header>
        <div className="drawer-body">
          <div className="form-grid">
            {list.fields.map((f) => {
              const id = `row-${f.k}`;
              const value = f.alias?.[draft[f.k]] || draft[f.k];
              if (f.members) return <Members key={f.k} field={f} value={value} onChange={(v) => set(f.k, v)} />;
              if (f.check) return <label key={f.k} className="admin-check"><input type="checkbox" checked={!!value} onChange={(e) => set(f.k, e.target.checked)} /> {f.label}</label>;
              return (
                <div key={f.k} className={`form-group${f.full ? ' is-full' : ''}`}>
                  <label htmlFor={id}>{f.label}</label>
                  {f.options ? (
                    <select id={id} className="form-select" value={value ?? f.options[0].value} onChange={(e) => set(f.k, e.target.value)}>
                      {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                  ) : f.lines || f.area ? (
                    <textarea id={id} className="form-textarea" value={value || ''} placeholder={f.ph} onChange={(e) => set(f.k, e.target.value)} />
                  ) : (
                    <input id={id} className="form-input" value={value || ''} placeholder={f.ph} onChange={(e) => set(f.k, e.target.value)} />
                  )}
                  {f.hint && <div className="form-hint">{f.hint}</div>}
                </div>
              );
            })}
            <div className="form-group">
              <label htmlFor="row-position">Position in the list</label>
              <input id="row-position" className="form-input" type="number" min={1} max={max} value={position} onChange={(e) => setPosition(e.target.value)} />
              <div className="form-hint">1 is the top, {max} is the bottom.</div>
            </div>
            {!list.min && <label className="admin-check"><input type="checkbox" checked={!draft.hidden} onChange={(e) => set('hidden', !e.target.checked)} /> Show on the website</label>}
          </div>
        </div>
        <footer>
          {error && <p className="admin-alert is-error" role="alert">{error}</p>}
          <button type="submit" className="button button-primary" disabled={saving || (!dirty && !isNew)}>{saving ? 'Saving…' : 'Save'}</button>
          {hasNext && <button type="button" className="button button-light" disabled={saving || !dirty} onClick={() => submit(true)}>Save and open next</button>}
          <button type="button" className="button button-light" disabled={saving} onClick={tryClose}>Cancel</button>
        </footer>
      </form>
    </dialog>
  );
}
