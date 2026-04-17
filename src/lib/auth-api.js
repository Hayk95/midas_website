/**
 * Website auth API – same backend as the app (MidasWay).
 * Uses NEXT_PUBLIC_API_URL or NEXT_PUBLIC_SOCKET_URL (e.g. http://localhost:4000).
 */

const getApiUrl = () =>
  typeof window !== 'undefined'
    ? (process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:4000')
    : '';

export const AUTH_STORAGE_KEYS = {
  user: 'midas_user',
  token: 'midas_token',
};

/**
 * Map backend user to site shape: { uid, email, displayName, phone, photoURL }.
 * Supports AppUser (id) and Agent (agentId) from backend.
 * @param {{ id?: string, agentId?: string, email?: string, name?: string, lastName?: string }} apiUser
 */
export function mapApiUserToSiteUser(apiUser) {
  const uid = apiUser?.id ?? apiUser?.agentId;
  if (!uid) return null;
  const displayName = [apiUser.name, apiUser.lastName].filter(Boolean).join(' ').trim() || null;
  return {
    uid: String(uid),
    email: apiUser.email || '',
    displayName,
    phone: apiUser.phone != null ? String(apiUser.phone) : '',
    photoURL: null,
  };
}

/**
 * Login with email and password.
 * @returns {{ user: object, token: string }}
 */
export async function login(email, password) {
  const base = getApiUrl();
  if (!base) throw new Error('API URL not configured');
  const res = await fetch(`${base}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: (email || '').trim().toLowerCase(), password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || data.message || 'Sign in failed');
  }
  return { user: data.user, token: data.token };
}

/**
 * Register with email, password, and optional name/lastName/phone.
 * @returns {{ user: object, token: string }}
 */
export async function register({ email, password, name, lastName, phone }) {
  const base = getApiUrl();
  if (!base) throw new Error('API URL not configured');
  const res = await fetch(`${base}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: (email || '').trim().toLowerCase(),
      password,
      name: name ? String(name).trim() : undefined,
      lastName: lastName ? String(lastName).trim() : undefined,
      phone: phone ? String(phone).trim() : undefined,
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || data.message || 'Sign up failed');
  }
  return { user: data.user, token: data.token };
}

/**
 * Register a logistics company – creates Company + Agent (super_admin).
 * Body: { companyName, name, email, password, phone?, mcNumber?, dotNumber? }
 * @returns {{ user: object, token: string }}
 */
export async function registerCompany({ companyName, name, email, password, phone, mcNumber, dotNumber }) {
  const base = getApiUrl();
  if (!base) throw new Error('API URL not configured');
  const res = await fetch(`${base}/api/auth/register-company`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      companyName: (companyName || '').trim(),
      name: (name || '').trim(),
      email: (email || '').trim().toLowerCase(),
      password,
      phone: (phone || '').trim() || undefined,
      mcNumber: (mcNumber || '').trim() || undefined,
      dotNumber: (dotNumber || '').trim() || undefined,
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || data.message || 'Company registration failed');
  }
  return { user: data.user, token: data.token };
}

/**
 * Get current user from backend using stored token (for init/validation).
 * @param {string} token
 * @returns {Promise<object|null>} user or null
 */
export async function getMe(token) {
  const base = getApiUrl();
  if (!base || !token) return null;
  const clientTz =
    typeof window !== 'undefined' && Intl.DateTimeFormat
      ? Intl.DateTimeFormat().resolvedOptions().timeZone
      : '';
  const res = await fetch(`${base}/api/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
      ...(clientTz ? { 'X-Client-Timezone': clientTz } : {}),
    },
  });
  if (!res.ok) return null;
  const data = await res.json().catch(() => ({}));
  return data.user || null;
}
