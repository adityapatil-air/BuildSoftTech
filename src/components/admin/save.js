// Saves only the named sections, e.g. saveSections({ patentListings: rows }). Returns them as stored.
export async function saveSections(changes) {
  let res;
  try {
    res = await fetch('/api/settings', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ changes }) });
  } catch {
    throw new Error('Could not reach the server. Check your internet connection and try again.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Could not save. Please try again.');
  return data.saved;
}
