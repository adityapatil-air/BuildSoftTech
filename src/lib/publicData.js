// Cached reads of public rows (open courses and internships). Refreshed when an admin saves
// one (tag "batches"), and every five minutes in case the database was edited directly.
import { SUPABASE_ANON_KEY, SUPABASE_URL, isSupabaseConfigured } from './supabase/server';

export async function publicRows(table, query) {
  if (!isSupabaseConfigured()) return [];
  try {
    const res = await fetch(`${SUPABASE_URL.replace(/\/$/, '')}/rest/v1/${table}?${query}`, {
      headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}`, 'x-build': process.env.BUILD_STAMP },
      next: { tags: ['batches'], revalidate: 300 },
    });
    if (!res.ok) throw new Error(String(res.status));
    return await res.json();
  } catch (err) {
    console.error(`[public] could not read ${table}:`, err.message);
    return [];
  }
}
