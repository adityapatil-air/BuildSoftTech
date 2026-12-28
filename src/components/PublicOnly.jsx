'use client';

import { usePathname } from 'next/navigation';

// The admin panel has its own full-width layout, so the website header and footer step aside.
export default function PublicOnly({ children }) {
  const path = usePathname();
  return path === '/admin' || path.startsWith('/admin/') ? null : children;
}
