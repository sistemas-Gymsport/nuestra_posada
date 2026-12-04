const ALLOWED_HOSTS = ['google.com', 'google.com.mx', 'goo.gl', 'maps.app.goo.gl', 'g.co'];

export function getSafeMapsUrl(raw) {
  if (typeof raw !== 'string' || !raw.trim()) return null;
  try {
    const url = new URL(raw.trim());
    if (url.protocol !== 'https:') return null;
    const host = url.hostname.toLowerCase();
    const allowed = ALLOWED_HOSTS.some((h) => host === h || host.endsWith(`.${h}`));
    return allowed ? url.href : null;
  } catch {
    return null;
  }
}

export function hasLocation(location) {
  return Boolean(location?.venueName?.trim() || location?.address?.trim() || getSafeMapsUrl(location?.mapsUrl));
}

export function getSafeMapsEmbedUrl(raw) {
  if (typeof raw !== 'string' || !raw.trim()) return null;
  try {
    const url = new URL(raw.trim());
    const host = url.hostname.toLowerCase();
    const isGoogle = host === 'www.google.com' || host === 'maps.google.com' || host === 'www.google.com.mx';
    return url.protocol === 'https:' && isGoogle && url.pathname.startsWith('/maps/embed') ? url.href : null;
  } catch {
    return null;
  }
}
