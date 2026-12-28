'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

let key = '';
let request = null;

// The signed-in visitor from /api/me, or null. Asks nothing when there is no session cookie,
// and once per page however many components use it.
export default function useMe() {
  const path = usePathname();
  const [me, setMe] = useState(null);
  useEffect(() => {
    const session = document.cookie.split('; ').filter((c) => /^sb-.+-auth-token/.test(c)).join(';');
    if (!session) { key = ''; request = null; setMe(null); return undefined; }
    if (key !== path + session) {
      key = path + session;
      request = fetch('/api/me').then((r) => (r.ok ? r.json() : null)).catch(() => null);
    }
    let live = true;
    request.then((d) => { if (live) setMe(d?.user ? d : null); });
    return () => { live = false; };
  }, [path]);
  return me;
}
