import admin from 'firebase-admin';
import { getFirestore } from 'firebase-admin/firestore';

let adminDb = null;

function getAdminFirestore() {
  if (adminDb) return adminDb;
  const json = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!json) return null;
  try {
    const serviceAccount = typeof json === 'string' ? JSON.parse(json) : json;
    if (serviceAccount.private_key && typeof serviceAccount.private_key === 'string') {
      serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, '\n');
    }
    if (!admin.apps?.length) {
      admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
    }
    adminDb = getFirestore();
    return adminDb;
  } catch (err) {
    console.error('firebase-admin init error:', err);
    return null;
  }
}

export { getAdminFirestore };
