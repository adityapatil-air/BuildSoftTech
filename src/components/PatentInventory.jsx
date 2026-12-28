'use client';

import React, { useState } from 'react';
import { ButtonLink, Table } from './ui';
import { PATENT_STATUS, patentStatus } from '../data/content';
import { cn } from '../lib/utils';

const has = (v) => String(v || '').trim();
const BREAKDOWN = [['serviceFee', 'Professional fee'], ['govFee', 'Government fee'], ['gst', 'GST'], ['otherFee', 'Other charges']];

const Price = ({ row }) => {
  const parts = BREAKDOWN.filter(([k]) => has(row[k]));
  return (
    <>
      <span className="whitespace-nowrap font-display font-semibold text-primary">{has(row.price) || 'On request'}</span>
      {parts.length > 0 && <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{parts.map(([k, label]) => <span key={k} className="block whitespace-nowrap">{label}: {row[k]}</span>)}</span>}
    </>
  );
};

// Searchable list of patent or design opportunities with availability filters.
const PatentInventory = ({ rows, kind }) => {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const design = kind === 'design';
  const q = query.trim().toLowerCase();
  const shown = rows.filter((r) => (status === 'all' || patentStatus(r.status) === status)
    && (!q || [r.title, r.applicationNo, r.field].some((v) => String(v || '').toLowerCase().includes(q))));
  const id = `${kind}-search`;

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor={id} className="mb-1.5 block text-sm font-medium">Search by title, application number or {design ? 'product category' : 'field'}</label>
          <input id={id} type="search" className="form-input" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div>
          <label htmlFor={`${id}-status`} className="mb-1.5 block text-sm font-medium">Availability</label>
          <select id={`${id}-status`} className="form-select sm:!w-48" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">All</option>
            {Object.entries(PATENT_STATUS).map(([k, label]) => <option key={k} value={k}>{label}</option>)}
          </select>
        </div>
      </div>
      <div className="mt-5" aria-live="polite">
        {shown.length === 0 ? <p className="rounded-xl border border-border bg-card px-5 py-8 text-center text-sm text-muted-foreground">Nothing matches. Try another word or availability.</p> : (
          <Table
            minWidth={820}
            head={['Sr. no.', design ? 'Design title' : 'Patent title', 'Application no.', design ? 'Product category' : 'Field', 'Availability', 'Total price', 'Enquiry']}
            rows={shown.map((r) => {
              const s = patentStatus(r.status);
              return [
                <span key="n" className="text-muted-foreground">{rows.indexOf(r) + 1}</span>,
                <span key="t"><strong className="font-semibold text-foreground">{r.title}</strong>{has(r.arrangement) && <span className="mt-0.5 block text-xs text-muted-foreground">{r.arrangement}</span>}</span>,
                <span key="a" className="whitespace-nowrap">{has(r.applicationNo) || '—'}</span>,
                <span key="f" className="text-muted-foreground">{has(r.field) || '—'}</span>,
                <span key="s" className={cn('inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold', s === 'available' ? 'bg-accent text-accent-foreground' : 'bg-secondary text-secondary-foreground')}>{PATENT_STATUS[s]}</span>,
                <Price key="p" row={r} />,
                ['closed', 'reserved'].includes(s) ? <span key="e" className="text-muted-foreground">—</span>
                  : <ButtonLink key="e" variant="outline" className="whitespace-nowrap px-3 py-1.5 text-xs" href={`/patents?about=${encodeURIComponent(r.title)}&type=${design ? 'Design' : 'Utility'}#enquiry`}>Enquire</ButtonLink>,
              ];
            })}
          />
        )}
      </div>
    </div>
  );
};

export default PatentInventory;
