'use client';

import React from 'react';
import Link from 'next/link';
import { enrolCourse, enrolInternship } from '../app/dashboard/actions';
import useMe from '../lib/useMe';

const STATUS_LABEL = { pending: 'Request sent', active: 'Enrolled', completed: 'Completed', rejected: 'Not approved' };

// Enrol button for one open batch: sign in, enrol, or the state of an earlier request.
export default function BatchAction({ kind, id, back }) {
  const me = useMe();
  const isCourse = kind === 'course';
  const mine = me?.enrolled?.[kind]?.[id];
  if (mine) {
    return (
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-foreground">{STATUS_LABEL[mine.status]}</span>
        <Link href={isCourse ? `/dashboard/courses/${id}` : `/dashboard/internships/${mine.id}`} className="text-sm font-semibold text-primary hover:underline">Open →</Link>
      </div>
    );
  }
  if (me) {
    return (
      <form action={isCourse ? enrolCourse : enrolInternship}>
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="back" value={back} />
        <button type="submit" className="inline-flex w-full items-center justify-center rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90">
          {isCourse ? 'Enrol in this course' : 'Apply for this internship'}
        </button>
      </form>
    );
  }
  return (
    <Link href={`/login?next=${encodeURIComponent(back)}`} className="inline-flex w-full items-center justify-center rounded-md border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-secondary">
      Sign in to {isCourse ? 'enrol' : 'apply'}
    </Link>
  );
}
