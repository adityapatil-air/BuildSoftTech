'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Flash from './Flash';

const Notice = () => {
  const q = useSearchParams();
  const searchParams = { ok: q.get('ok'), error: q.get('error') };
  return searchParams.ok || searchParams.error ? <div className="wrap" style={{ paddingTop: 24 }}><Flash searchParams={searchParams} /></div> : null;
};

// Flash for the cached public pages, which cannot read the address on the server.
const QueryFlash = () => <Suspense fallback={null}><Notice /></Suspense>;

export default QueryFlash;
