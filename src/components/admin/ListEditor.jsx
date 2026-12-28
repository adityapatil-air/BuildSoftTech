'use client';

import React from 'react';
import Icon from '../Icon';

const blank = (fields) => Object.fromEntries(fields.map((f) => [f.k, f.lines ? [] : f.options ? f.options[0].value : '']));

// Editor for one list described in lists.js. onChange receives the whole new array.
const ListEditor = ({ id, list, rows, onChange }) => {
  const titleKey = list.titleKey || 'title';
  const update = (i, k, v) => onChange(rows.map((r, j) => (j === i ? { ...r, [k]: v } : r)));
  const move = (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= rows.length) return;
    const next = [...rows];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  return (
    <>
      <p className="form-hint" style={{ marginBottom: 14 }}>{list.help} <a href={list.page} target="_blank" rel="noreferrer">View page</a>. Remember to save.</p>
      {!rows.length && <div className="portal-empty" style={{ marginBottom: 16 }}><p>Nothing here yet. Add the first {list.item} below.</p></div>}
      {rows.map((row, i) => (
        <div className="admin-card" key={i}>
          <div className="admin-card-head">
            <strong>{row[titleKey] || `New ${list.item}`}</strong>
            <div className="row-actions">
              <button type="button" className="admin-icon-btn" onClick={() => move(i, -1)} aria-label="Move up">↑</button>
              <button type="button" className="admin-icon-btn" onClick={() => move(i, 1)} aria-label="Move down">↓</button>
              <button type="button" className="admin-icon-btn is-danger" aria-label={`Delete ${list.item}`} onClick={() => { if (window.confirm(`Delete “${row[titleKey] || `this ${list.item}`}”?`)) onChange(rows.filter((_, j) => j !== i)); }}><Icon name="x" size={14} /></button>
            </div>
          </div>
          <div className="form-grid">
            {list.fields.map((f) => {
              const fid = `${id}-${i}-${f.k}`;
              const value = f.alias?.[row[f.k]] || row[f.k];
              return (
                <div key={f.k} className={`form-group${f.full ? ' is-full' : ''}`}>
                  <label htmlFor={fid}>{f.label}</label>
                  {f.options ? (
                    <select id={fid} className="form-select" value={value ?? f.options[0].value} onChange={(e) => update(i, f.k, e.target.value)}>
                      {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                  ) : f.lines ? (
                    <textarea id={fid} className="form-textarea" value={(value || []).join('\n')} onChange={(e) => update(i, f.k, e.target.value.split('\n'))} />
                  ) : (
                    <input id={fid} className="form-input" value={value || ''} placeholder={f.ph} onChange={(e) => update(i, f.k, e.target.value)} />
                  )}
                  {f.hint && <div className="form-hint">{f.hint}</div>}
                </div>
              );
            })}
          </div>
        </div>
      ))}
      <button type="button" className="button button-light" onClick={() => onChange([...rows, blank(list.fields)])}><Icon name="plus" size={14} /> Add {list.item}</button>
    </>
  );
};

export default ListEditor;
