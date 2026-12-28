import { NextResponse } from 'next/server';
import { DEFAULT_SETTINGS } from '../../../data/defaults';
import { getSession, isAdminSession } from '../../../lib/session';
import { getSettings, saveSettings, storageBackend } from '../../../lib/store';

export const dynamic = 'force-dynamic';

const isObject = (v) => Boolean(v) && typeof v === 'object' && !Array.isArray(v);
const LOCKED = ['version', 'updatedAt'];

// A section must exist and keep its shape: a list of rows, or a group of fields.
const validSection = ([key, value]) => Object.hasOwn(DEFAULT_SETTINGS, key) && !LOCKED.includes(key)
  && (Array.isArray(DEFAULT_SETTINGS[key]) ? Array.isArray(value) && value.every(isObject) : isObject(value));

export async function GET() {
  return NextResponse.json(await getSettings());
}

// Body: { changes: { patentListings: [...] } }. Sections not named are left as they are.
export async function PATCH(request) {
  const session = await getSession();
  if (!isAdminSession(session)) return NextResponse.json({ error: 'Your admin session has ended. Sign in again, then save.' }, { status: 401 });
  let body;
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Invalid JSON.' }, { status: 400 }); }
  const entries = isObject(body?.changes) ? Object.entries(body.changes) : [];
  if (!entries.length || !entries.every(validSection)) return NextResponse.json({ error: 'Invalid settings.' }, { status: 400 });
  try {
    const saved = await saveSettings(body.changes, session.supabase);
    return NextResponse.json({ ok: true, saved: Object.fromEntries(entries.map(([k]) => [k, saved[k]])) });
  } catch (err) {
    console.error('[settings] save failed:', err);
    const hint = storageBackend() === 'file'
      ? ' The server could not write .data/settings.json. On Vercel, set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY so settings persist.'
      : ' Nothing was changed. Please try again.';
    return NextResponse.json({ error: `Could not save settings.${hint}` }, { status: 500 });
  }
}
