// Server-side settings store. Two backends:
//  - Supabase when NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set.
//    Table: site_settings (key text primary key, value jsonb). Anyone may read it; only a
//    signed-in admin may write (policies in supabase/schema.sql). No service key needed.
//  - A local JSON file (.data/settings.json) otherwise, for development. Vercel's filesystem
//    does not persist, so production needs Supabase.
import fs from 'fs/promises';
import path from 'path';
import { revalidatePath, revalidateTag } from 'next/cache';
import { DEFAULT_SETTINGS, mergeSettings, publicSettings } from '../data/defaults';
import { SUPABASE_ANON_KEY, SUPABASE_URL, isSupabaseConfigured } from './supabase/server';

const FILE = path.join(process.cwd(), '.data', 'settings.json');
const KEY = 'site';

export const storageBackend = () => (isSupabaseConfigured() ? 'supabase' : 'file');

// Cached copy for the public pages; an admin save refreshes it (TAG), and it is re-read every
// five minutes in case the database was edited directly. Admin screens always read afresh.
const TAG = 'settings';
const CACHED = { next: { tags: [TAG], revalidate: 300 } };

// Everything, including hidden rows. Throws when the store cannot be read, so an admin never
// edits (and then saves) the built-in defaults over real data.
export async function readSettings(cache = { cache: 'no-store' }) {
  if (isSupabaseConfigured()) {
    const res = await fetch(`${SUPABASE_URL.replace(/\/$/, '')}/rest/v1/site_settings?key=eq.${KEY}&select=value`, {
      headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}`, 'x-build': process.env.BUILD_STAMP }, ...cache,
    });
    if (!res.ok) throw new Error(`Supabase read failed: ${res.status}`);
    const rows = await res.json();
    return mergeSettings(rows[0]?.value);
  }
  try {
    return mergeSettings(JSON.parse(await fs.readFile(FILE, 'utf8')));
  } catch (err) {
    if (err?.code === 'ENOENT') return DEFAULT_SETTINGS;
    throw err;
  }
}

// For the public pages: hidden rows removed. If the store cannot be read while a cached page is
// being refreshed, this throws so the last good page stays up. Only a build uses the defaults.
export async function getSettings() {
  try {
    return publicSettings(await readSettings(CACHED));
  } catch (err) {
    console.error('[settings] read failed:', err.message);
    if (process.env.NEXT_PHASE !== 'phase-production-build') throw err;
    return publicSettings(DEFAULT_SETTINGS);
  }
}

// Replaces only the sections in `changes` ({ patentListings: [...] }) and keeps the rest as stored.
// `supabase` is the signed-in admin's client (getSession), so the database checks the role too.
export async function saveSettings(changes, supabase) {
  const value = { ...mergeSettings({ ...(await readSettings()), ...changes }), updatedAt: new Date().toISOString() };
  if (isSupabaseConfigured()) {
    const { error } = await supabase.from('site_settings').upsert({ key: KEY, value });
    if (error) throw new Error(`Supabase write failed: ${error.code} ${error.message}`);
    revalidateTag(TAG);
    return value;
  }
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(value, null, 2), 'utf8');
  revalidatePath('/', 'layout');
  return value;
}
