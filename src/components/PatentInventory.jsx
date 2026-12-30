'use client';

import React, { Fragment, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ButtonLink } from './ui';
import { PATENT_STATUS, openPlaces, ordinal, patentStatus } from '../data/content';
import { cn } from '../lib/utils';

const has = (v) => String(v || '').trim();
const FILTERS = { all: 'All', open: 'Available', full: 'Not available' };
const isOpen = (r) => !['closed', 'reserved'].includes(patentStatus(r.status)) && (!r.members.length || openPlaces(r).length > 0);

// "1, 2, 6, 7 available" when member places are set, otherwise the patent's own status.
const availability = (r) => {
  const s = patentStatus(r.status);
  if (!r.members.length || ['closed', 'reserved'].includes(s)) return PATENT_STATUS[s];
  const open = openPlaces(r);
  return open.length ? `${open.join(', ')} available` : 'All places filled';
};

const Badge = ({ on, children }) => <span className={cn('inline-block rounded-full px-3 py-1 text-sm font-semibold leading-snug', on ? 'bg-accent text-accent-foreground' : 'bg-secondary text-secondary-foreground')}>{children}</span>;

const Places = ({ row, design }) => {
  const closed = !isOpen(row);
  return (
    <div className="max-w-xl">
      {row.arrangement && <p className="no-justify mb-3 text-sm text-muted-foreground">Offered as: {row.arrangement}</p>}
      {row.members.length === 0 ? <p className="no-justify text-base">Member places and prices are not listed yet. Please ask us.</p> : (
        <table className="w-full border-collapse overflow-hidden rounded-lg border border-border bg-card text-base">
          <thead><tr className="bg-primary text-left text-sm text-primary-foreground"><th className="px-4 py-2.5 font-semibold">Member</th><th className="px-4 py-2.5 font-semibold">Price</th></tr></thead>
          <tbody className="divide-y divide-border">
            {row.members.map((m, i) => {
              const taken = m.taken || closed;
              return (
                <tr key={i} className={taken ? 'text-muted-foreground' : ''}>
                  <td className="px-4 py-2.5">{ordinal(i + 1)} member</td>
                  <td className="px-4 py-2.5">{taken ? 'Not available' : <span className="font-semibold text-primary">{has(m.price) || 'On request'}</span>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
      {!closed && <ButtonLink className="mt-4" href={`/patents?about=${encodeURIComponent(row.title)}&type=${design ? 'Design' : 'Utility'}#enquiry`}>Ask about this {design ? 'design' : 'patent'}</ButtonLink>}
    </div>
  );
};

// Searchable list of patents or designs. Clicking one opens its member places and prices.
const PatentInventory = ({ rows, kind }) => {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [opened, setOpened] = useState(null);
  const design = kind === 'design';
  const q = query.trim().toLowerCase();
  const shown = rows.map((r, i) => ({ r, i })).filter(({ r }) => (filter === 'all' || isOpen(r) === (filter === 'open'))
    && (!q || [r.title, r.field].some((v) => String(v || '').toLowerCase().includes(q))));
  const id = `${kind}-search`;

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor={id} className="mb-1.5 block text-sm font-medium">Search by title or {design ? 'product category' : 'field'}</label>
          <input id={id} type="search" className="form-input" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div>
          <label htmlFor={`${id}-status`} className="mb-1.5 block text-sm font-medium">Availability</label>
          <select id={`${id}-status`} className="form-select sm:!w-48" value={filter} onChange={(e) => setFilter(e.target.value)}>
            {Object.entries(FILTERS).map(([k, label]) => <option key={k} value={k}>{label}</option>)}
          </select>
        </div>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">Click a {design ? 'design' : 'patent'} to see its member places and prices.</p>
      <div className="mt-3" aria-live="polite">
        {shown.length === 0 ? <p className="rounded-xl border border-border bg-card px-5 py-8 text-center text-sm text-muted-foreground">Nothing matches. Try another word or availability.</p> : (
          <div className="paper-card overflow-hidden rounded-xl">
            <table className="w-full border-collapse text-base">
              <thead>
                <tr className="bg-secondary text-left text-sm font-semibold text-secondary-foreground">
                  <th className="hidden w-24 whitespace-nowrap px-4 py-3 sm:table-cell">Sr. no.</th>
                  <th className="px-4 py-3">{design ? 'Design title' : 'Patent title'}</th>
                  <th className="hidden px-4 py-3 md:table-cell">{design ? 'Product category' : 'Field'}</th>
                  <th className="px-4 py-3">Availability</th>
                </tr>
              </thead>
              <tbody>
                {shown.map(({ r, i }) => {
                  const open = opened === i;
                  return (
                    <Fragment key={i}>
                      <tr className={cn('cursor-pointer border-t border-border align-top transition-colors hover:bg-secondary/60', open && 'bg-secondary/60')} onClick={() => setOpened(open ? null : i)}>
                        <td className="hidden px-4 py-3.5 text-muted-foreground sm:table-cell">{i + 1}</td>
                        <td className="px-4 py-3.5">
                          <button type="button" aria-expanded={open} aria-controls={`${kind}-places-${i}`} className="flex w-full cursor-pointer items-start gap-2 text-left font-semibold text-foreground">
                            <ChevronDown aria-hidden="true" className={cn('mt-0.5 h-5 w-5 shrink-0 text-accent transition-transform', open && 'rotate-180')} />
                            <span>{r.title}</span>
                          </button>
                          {has(r.field) && <span className="mt-1 block pl-7 text-sm text-muted-foreground md:hidden">{r.field}</span>}
                        </td>
                        <td className="hidden px-4 py-3.5 text-muted-foreground md:table-cell">{has(r.field) || '—'}</td>
                        <td className="px-4 py-3.5"><Badge on={isOpen(r)}>{availability(r)}</Badge></td>
                      </tr>
                      {open && <tr id={`${kind}-places-${i}`} className="bg-secondary/60"><td colSpan={4} className="px-4 pb-5 pt-1 sm:pl-24"><Places row={r} design={design} /></td></tr>}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatentInventory;
