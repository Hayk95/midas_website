'use client';

import { collection, addDoc, query, where, getDocs, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const QUOTES_COLLECTION = 'quotes';

/**
 * Make payload safe for Firestore: remove undefined, convert Date to string.
 */
function sanitizeForFirestore(obj) {
  if (obj === null || obj === undefined) return null;
  if (obj instanceof Date) return obj.toISOString();
  if (Array.isArray(obj)) return obj.map((item) => sanitizeForFirestore(item)).filter((v) => v !== undefined);
  if (typeof obj === 'object') {
    const out = {};
    for (const key of Object.keys(obj)) {
      const val = obj[key];
      if (val === undefined) continue;
      const sanitized = sanitizeForFirestore(val);
      if (sanitized !== undefined) out[key] = sanitized;
    }
    return out;
  }
  return obj;
}

function docToQuote(doc) {
  const data = doc.data();
  const createdAt = data.createdAt?.toDate?.();
  return {
    id: doc.id,
    ...data,
    createdAt: createdAt ? createdAt.toISOString() : null,
  };
}

function sortQuotes(list) {
  list.sort((a, b) => {
    const tA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const tB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    return tB - tA;
  });
  return list;
}

/**
 * Save a quote to Firestore for the signed-in user.
 * Adds status: 'pending', price: null for agent to fill.
 * Returns the new document id.
 */
export async function saveQuoteToFirebase(userId, payload) {
  if (!db || !userId) return null;
  const sanitizedFormData = sanitizeForFirestore(payload.formData);
  const sanitizedVehicles = sanitizeForFirestore(payload.vehicles);
  const docRef = await addDoc(collection(db, QUOTES_COLLECTION), {
    userId,
    formData: sanitizedFormData,
    vehicles: sanitizedVehicles,
    status: 'pending',
    price: null,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

/**
 * Get quote history for the current user, sorted by createdAt desc.
 */
export async function getQuotesByUserId(userId) {
  if (!db || !userId) return [];
  const q = query(
    collection(db, QUOTES_COLLECTION),
    where('userId', '==', userId)
  );
  const snapshot = await getDocs(q);
  const list = snapshot.docs.map(docToQuote);
  return sortQuotes(list);
}

/**
 * Real-time subscription to user's quotes. When agent adds price, callback runs.
 * Returns unsubscribe function.
 */
export function subscribeQuotesByUserId(userId, callback) {
  if (!db || !userId) return () => {};
  const q = query(
    collection(db, QUOTES_COLLECTION),
    where('userId', '==', userId)
  );
  const unsubscribe = onSnapshot(q, (snapshot) => {
    const list = snapshot.docs.map(docToQuote);
    callback(sortQuotes([...list]));
  }, (err) => {
    console.error('subscribeQuotesByUserId error:', err);
    callback([]);
  });
  return unsubscribe;
}
