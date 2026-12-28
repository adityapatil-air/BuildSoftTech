import React from 'react';
import Link from 'next/link';
import { Container } from './ui';
import BatchAction from './BatchAction';
import { publicRows } from '../lib/publicData';
import { fmtDate } from '../lib/forms';

// Live list of open courses or internships from the database, with an Enrol button.
// Renders nothing when Supabase is not configured or nothing is open.
const OpenBatches = async ({ kind, back, alt = true }) => {
  const isCourse = kind === 'course';
  const items = await publicRows(isCourse ? 'courses' : 'internships', `select=*&status=in.(${isCourse ? 'open,running' : 'open'})&order=created_at.desc`);
  if (!items.length) return null;

  return (
    <section id="batches" className={`scroll-mt-24 ${alt ? 'border-y border-border bg-secondary' : ''}`}>
      <Container className="py-14">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Now enrolling</p>
        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight">{isCourse ? 'Open course batches' : 'Open internship batches'}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{isCourse ? 'Enrol with your student account. You get class recordings, notes and your certificate in your dashboard.' : 'Apply with your student account. Your problem statement, weekly reviews and certificate appear in your dashboard.'}</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
              <div key={it.id} className="paper-card flex flex-col rounded-xl p-6">
                <h3 className="font-display text-xl font-semibold tracking-tight">{it.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{[isCourse ? it.duration : it.domain, isCourse ? it.mode : it.duration, it.fee].filter(Boolean).join(' · ')}</p>
                {isCourse && it.start_date && <p className="mt-1 text-xs font-semibold text-primary">Starts {fmtDate(it.start_date)}</p>}
                {it.description && <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{it.description}</p>}
                <div className="mt-5"><BatchAction kind={kind} id={it.id} back={back} /></div>
              </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-muted-foreground">New here? <Link href={`/register?next=${encodeURIComponent(back)}`} className="font-semibold text-primary">Create a student account</Link> — it takes a minute.</p>
      </Container>
    </section>
  );
};

export default OpenBatches;
