'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowDown, ArrowUp, ExternalLink, Eye, EyeOff, GripVertical, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { openPlaces } from '../../data/content';
import RowEditor from './RowEditor';
import { LISTS } from './lists';
import { saveSections } from './save';

const GOOD = ['available', 'open', 'Active', 'Patent Granted'];

const reorder = (rows, from, to) => {
  const next = [...rows];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
};

// Numbered, searchable table for one list. Every action (save, move, show/hide, delete) is
// stored straight away, so there is no separate "save all" step.
export default function ListManager({ id, initial }) {
  const list = LISTS[id];
  const titleKey = list.titleKey || 'title';
  const field = (k) => list.fields.find((f) => f.k === k);
  const router = useRouter();
  const [rows, setRows] = useState(initial);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('');
  const [editing, setEditing] = useState(null); // row number, or 'new'
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState(null);
  const [drag, setDrag] = useState(null); // { from, over }
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);
  const notify = (t) => {
    clearTimeout(timer.current);
    setToast(t);
    timer.current = setTimeout(() => setToast(null), t.undo ? 9000 : t.error ? 8000 : 3500);
  };

  const persist = async (next) => {
    const before = rows;
    setBusy(true);
    setRows(next);
    try {
      const saved = await saveSections({ [id]: next });
      setRows(saved[id]);
      router.refresh();
    } catch (err) {
      setRows(before);
      throw err;
    } finally {
      setBusy(false);
    }
  };
  const quick = async (next, text, undo) => {
    try { await persist(next); notify({ text, undo }); } catch (err) { notify({ text: err.message, error: true }); }
  };

  const raw = (row, k) => { const f = field(k); const v = f?.alias?.[row[k]] || row[k]; return f?.options && !f.options.some((o) => o.value === v) ? f.options[0].value : v; };
  const labelOf = (row, k) => { const f = field(k); const v = raw(row, k); return f?.options ? f.options.find((o) => o.value === v)?.label : v; };
  const nameOf = (row) => row[titleKey] || `Untitled ${list.item}`;

  const q = query.trim().toLowerCase();
  const choices = !list.filter ? [] : field(list.filter).options
    || [...new Set(rows.map((r) => r[list.filter]).filter(Boolean))].map((v) => ({ value: v, label: v }));
  const shown = rows.map((row, i) => ({ row, i })).filter(({ row }) => (
    (!filter || (filter === '__hidden' ? row.hidden : raw(row, list.filter) === filter))
    && (!q || [titleKey, ...list.fields.map((f) => f.k)].some((k) => String([row[k]].flat().join(' ')).toLowerCase().includes(q) || String(labelOf(row, k) ?? '').toLowerCase().includes(q)))
  ));
  const filtering = Boolean(q || filter);
  const hiddenCount = rows.filter((r) => r.hidden).length;

  const move = (from, to) => { if (to >= 0 && to < rows.length && to !== from) quick(reorder(rows, from, to), `Moved to No. ${to + 1}.`); };
  const remove = (i) => {
    if (!window.confirm(`Delete “${nameOf(rows[i])}”?`)) return;
    const before = rows;
    quick(rows.filter((_, j) => j !== i), `Deleted “${nameOf(rows[i])}”.`, () => quick(before, 'Restored.'));
  };
  const toggle = (i) => quick(rows.map((r, j) => (j === i ? { ...r, hidden: !r.hidden } : r)), rows[i].hidden ? 'Now shown on the website.' : 'Hidden from the website.');

  const saveRow = async (row, to, goNext) => {
    const isNew = editing === 'new';
    const only = list.fields.filter((f) => f.only && row[f.k]).map((f) => ({ [f.k]: false }));
    const others = only.length ? rows.map((r) => Object.assign({}, r, ...only)) : rows;
    const next = isNew ? [...others, row] : others.map((r, j) => (j === editing ? row : r));
    const from = isNew ? rows.length : editing;
    const after = shown[shown.findIndex((s) => s.i === editing) + 1]?.i;
    await persist(reorder(next, from, to));
    setEditing(goNext && to === from && after !== undefined ? after : null);
    notify({ text: isNew ? `Added as No. ${to + 1}.` : 'Saved.' });
  };

  const cell = (row, k) => {
    if (field(k)?.check) return row[k] ? <span className="tag is-brand">Yes</span> : <span className="muted">—</span>;
    if (field(k)?.members) return row[k]?.length ? `${openPlaces(row).length} of ${row[k].length} open` : <span className="muted">Not set</span>;
    const v = labelOf(row, k);
    if (!v) return <span className="muted">—</span>;
    if (['status', 'indexing', 'label'].includes(k) && field(k).options) return <span className={`tag ${GOOD.includes(raw(row, k)) ? 'is-success' : ''}`}>{v}</span>;
    if (/url$|^link$/i.test(k)) return <span className="tag is-success">Added</span>;
    return <span className="cell-clip" title={v}>{v}</span>;
  };
  const colLabel = (k) => ({ videoUrl: 'Video', link: 'Demo link', featured: 'Highlighted', price: 'Price', indexing: 'Indexing', field: 'Field', admission: 'Admission', members: 'Places' }[k] || field(k).label);

  const at = editing === 'new' ? rows.length : editing;
  return (
    <>
      <div className="admin-toolbar">
        <div><h1>{list.label}</h1><p className="form-hint">{list.help}</p></div>
        <div className="row-actions">
          <a href={list.page} target="_blank" rel="noreferrer" className="button button-light"><ExternalLink size={15} /> View page</a>
          <button type="button" className="button button-primary" disabled={busy} onClick={() => setEditing('new')}><Plus size={16} /> Add {list.item}</button>
        </div>
      </div>

      {rows.length > 0 && (
        <div className="list-tools">
          <label className="list-search"><Search size={16} /><input type="search" className="form-input" placeholder={`Search ${list.label.toLowerCase()}`} aria-label={`Search ${list.label.toLowerCase()}`} value={query} onChange={(e) => setQuery(e.target.value)} /></label>
          {(choices.length > 1 || hiddenCount > 0) && (
            <select className="form-select" aria-label="Filter" value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="">All</option>
              {choices.filter((o) => o.value).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              {hiddenCount > 0 && <option value="__hidden">Hidden from website</option>}
            </select>
          )}
          <span className="form-hint" aria-live="polite">{filtering ? `${shown.length} of ${rows.length}` : `${rows.length} total`}{hiddenCount > 0 && `, ${hiddenCount} hidden`}</span>
        </div>
      )}

      {rows.length === 0 ? <div className="portal-empty"><p>Nothing here yet.</p><button type="button" className="button button-primary button-small" onClick={() => setEditing('new')}>Add the first {list.item}</button></div>
        : shown.length === 0 ? <div className="portal-empty"><p>Nothing matches your search.</p><button type="button" className="button button-light button-small" onClick={() => { setQuery(''); setFilter(''); }}>Clear search</button></div> : (
          <div className="table-wrap">
            <table className="data-table list-table" aria-busy={busy}>
              <thead><tr><th className="col-no">No.</th><th>{field(titleKey).label}</th>{list.cols.map((k) => <th key={k} className="col-extra">{colLabel(k)}</th>)}{!list.min && <th>Website</th>}<th className="col-actions"><span className="sr-only">Actions</span></th></tr></thead>
              <tbody>
                {shown.map(({ row, i }) => (
                  <tr
                    key={i}
                    className={`${row.hidden ? 'is-hidden' : ''}${drag?.from === i ? ' is-dragging' : ''}${drag && drag.over === i && drag.from !== i ? (drag.from < i ? ' drop-after' : ' drop-before') : ''}`}
                    onDragOver={(e) => { if (drag) { e.preventDefault(); if (drag.over !== i) setDrag({ ...drag, over: i }); } }}
                    onDrop={(e) => { e.preventDefault(); const from = drag?.from; setDrag(null); if (from !== undefined) move(from, i); }}
                  >
                    <td className="col-no">
                      <span
                        className="drag-handle"
                        draggable={!filtering && !busy}
                        title={filtering ? 'Clear the search to drag' : 'Drag to reorder'}
                        onDragStart={(e) => { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(i)); e.dataTransfer.setDragImage(e.currentTarget.closest('tr'), 20, 20); setDrag({ from: i, over: i }); }}
                        onDragEnd={() => setDrag(null)}
                      ><GripVertical size={15} aria-hidden="true" />{i + 1}</span>
                    </td>
                    <td className="col-title"><button type="button" className="row-link" onClick={() => setEditing(i)}>{nameOf(row)}</button></td>
                    {list.cols.map((k) => <td key={k} className={`col-extra${/^(price|members|fee|status|type|duration|applicationNo|quartile)$/.test(k) ? ' is-tight' : ''}`}>{cell(row, k)}</td>)}
                    {!list.min && <td><button type="button" className={`vis-btn${row.hidden ? '' : ' is-on'}`} disabled={busy} onClick={() => toggle(i)} aria-label={`${row.hidden ? 'Show' : 'Hide'} ${nameOf(row)}`} title={row.hidden ? 'Click to show on the website' : 'Click to hide from the website'}>{row.hidden ? <EyeOff size={14} /> : <Eye size={14} />}<span>{row.hidden ? 'Hidden' : 'Shown'}</span></button></td>}
                    <td className="col-actions">
                      <div>
                        <button type="button" className="admin-icon-btn move-btn" disabled={busy || filtering || i === 0} onClick={() => move(i, i - 1)} aria-label={`Move ${nameOf(row)} up`} title="Move up"><ArrowUp size={14} /></button>
                        <button type="button" className="admin-icon-btn move-btn" disabled={busy || filtering || i === rows.length - 1} onClick={() => move(i, i + 1)} aria-label={`Move ${nameOf(row)} down`} title="Move down"><ArrowDown size={14} /></button>
                        <button type="button" className="admin-icon-btn" onClick={() => setEditing(i)} aria-label={`Edit ${nameOf(row)}`} title="Edit"><Pencil size={14} /></button>
                        <button type="button" className="admin-icon-btn is-danger" disabled={busy || rows.length <= (list.min || 0)} onClick={() => remove(i)} aria-label={`Delete ${nameOf(row)}`} title="Delete"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      {shown.length > 1 && !filtering && <p className="form-hint list-foot">Click a title to edit. Drag a row by its number to change the order. Changes save straight away.</p>}

      {editing !== null && (
        <RowEditor
          key={editing}
          list={list}
          row={editing === 'new' ? null : rows[editing]}
          index={at}
          total={rows.length}
          hasNext={editing !== 'new' && shown.findIndex((s) => s.i === editing) < shown.length - 1}
          onSave={saveRow}
          onClose={() => setEditing(null)}
        />
      )}
      {toast && (
        <div className={`admin-toast${toast.error ? ' is-error' : ''}`} role="status">
          {toast.text}{toast.undo && <button type="button" onClick={() => { setToast(null); toast.undo(); }}>Undo</button>}
        </div>
      )}
    </>
  );
}
