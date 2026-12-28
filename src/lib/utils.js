import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Only http(s) URLs are accepted, so a stored link can never become javascript: or data:.
export const safeUrl = (value) => {
  const v = String(value ?? '').trim();
  if (!v) return '';
  try {
    const u = new URL(v);
    return u.protocol === 'http:' || u.protocol === 'https:' ? u.toString() : '';
  } catch {
    return '';
  }
};

// Video id from any common YouTube address, or '' when it is not one.
export const youtubeId = (value) => {
  const u = safeUrl(value);
  if (!u) return '';
  const { hostname, pathname, searchParams } = new URL(u);
  const host = hostname.replace(/^(www|m)\./, '');
  let id = '';
  if (host === 'youtu.be') id = pathname.slice(1);
  else if (host === 'youtube.com' || host === 'youtube-nocookie.com') id = searchParams.get('v') || (pathname.match(/^\/(?:embed|live|shorts)\/([^/]+)/) || [])[1] || '';
  return /^[\w-]{11}$/.test(id) ? id : '';
};
