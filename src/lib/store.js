// Server-side settings store. Two backends:
//  - Supabase when NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set.
//    Table: site_settings (key text primary key, value jsonb). Anyone may read it; only a
//    signed-in admin may write (policies in supabase/schema.sql). No service key needed.
//  - A local JSON file (.data/settings.json) otherwise, for development. Vercel's filesystem
//    does not persist, so production needs Supabase.
import fs from 'fs/promises';
import path from 'path';
import { DEFAULT_SETTINGS, mergeSettings } from '../data/defaults';
import { SUPABASE_ANON_KEY, SUPABASE_URL, isSupabaseConfigured } from './supabase/server';

const FILE = path.join(process.cwd(), '.data', 'settings.json');
const KEY = 'site';

export const storageBackend = () => (isSupabaseConfigured() ? 'supabase' : 'file');

export async function getSettings() {
  try {
    if (isSupabaseConfigured()) {
      const res = await fetch(`${SUPABASE_URL.replace(/\/$/, '')}/rest/v1/site_settings?key=eq.${KEY}&select=value`, {
        headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` }, cache: 'no-store',
      });
      if (!res.ok) throw new Error(`Supabase read failed: ${res.status}`);
      const rows = await res.json();
      return mergeSettings(rows[0]?.value);
    }
    const raw = await fs.readFile(FILE, 'utf8');
    return mergeSettings(JSON.parse(raw));
  } catch (err) {
    if (err?.code !== 'ENOENT') console.error('[settings] falling back to defaults:', err.message);
    return DEFAULT_SETTINGS;
  }
}

// `supabase` is the signed-in admin's client (getSession), so the database checks the role too.
export async function saveSettings(settings, supabase) {
  const value = { ...mergeSettings(settings), updatedAt: new Date().toISOString() };
  if (isSupabaseConfigured()) {
    const { error } = await supabase.from('site_settings').upsert({ key: KEY, value });
    if (error) throw new Error(`Supabase write failed: ${error.code} ${error.message}`);
    return value;
  }
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(value, null, 2), 'utf8');
  return value;
}
