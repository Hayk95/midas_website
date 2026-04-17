/**
 * API base: env first, then local dev fallback so /api/support-chat hits the backend
 * (Express :4000) when NEXT_PUBLIC_* is missing from the client bundle.
 */
function computeApiBase() {
  const fromEnv = (process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_SOCKET_URL || '').replace(/\/$/, '');
  if (fromEnv) return fromEnv;
  if (typeof window !== 'undefined') {
    const { protocol, hostname } = window.location;
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
      return `${protocol}//${hostname}:4000`;
    }
  }
  return '';
}

export function apiUrl(path) {
  const p = path.startsWith('/') ? path : `/${path}`;
  const base = computeApiBase().replace(/\/$/, '');
  return base ? `${base}${p}` : p;
}

export function getApiBase() {
  return computeApiBase().replace(/\/$/, '');
}

/** Socket.io server (same host as API in normal setups). */
export function getSocketUrl() {
  const b = getApiBase();
  return b || 'http://localhost:4000';
}

/** Resolve a relative file URL (e.g. /uploads/chat/xxx) to absolute API URL when using backend. */
export function resolveFileUrl(url) {
  if (!url) return url;
  const base = getApiBase();
  if (!base) return url;
  return url.startsWith('/') ? `${base}${url}` : url;
}
