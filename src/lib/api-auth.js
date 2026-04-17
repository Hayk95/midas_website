import jwt from 'jsonwebtoken';
import admin from 'firebase-admin';

const JWT_SECRET = process.env.JWT_SECRET || 'midas-app-secret-key';

function getAdminAuth() {
  if (!admin.apps?.length) {
    const json = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
    if (!json) return null;
    try {
      const serviceAccount = typeof json === 'string' ? JSON.parse(json) : json;
      if (serviceAccount.private_key && typeof serviceAccount.private_key === 'string') {
        serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, '\n');
      }
      admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
    } catch (err) {
      console.error('firebase-admin init error:', err);
      return null;
    }
  }
  return admin.auth();
}

/** @returns true if Firebase Admin or backend JWT is available for auth */
export function isAuthConfigured() {
  return !!getAdminAuth() || !!JWT_SECRET;
}

/**
 * Verify Authorization: Bearer <token>.
 * Tries backend JWT first (same as app); if that fails, tries Firebase ID token.
 * @returns {{ uid: string } | { error: 'AUTH_NOT_CONFIGURED' } | { error: 'INVALID_TOKEN' } | null}
 */
export async function getUserIdFromToken(request) {
  const authHeader = request.headers.get('Authorization');
  if (!authHeader?.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  if (!token) return null;

  // 1) Backend JWT (same as MidasWay app)
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const userId = decoded?.userId ?? decoded?.id;
    if (userId) {
      return { uid: String(userId), email: decoded?.email ?? null };
    }
  } catch {
    // not a valid backend JWT, try Firebase below
  }

  // 2) Firebase ID token (legacy)
  const auth = getAdminAuth();
  if (!auth) {
    return { error: 'AUTH_NOT_CONFIGURED' };
  }
  try {
    const decoded = await auth.verifyIdToken(token);
    const uid = decoded?.uid ?? null;
    if (uid) {
      return { uid };
    }
    return { error: 'INVALID_TOKEN' };
  } catch (err) {
    return { error: 'INVALID_TOKEN' };
  }
}
