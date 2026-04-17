'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { apiUrl } from '@/lib/api';

function mergeQuotePatch(existing, patch) {
  const id = patch.quoteId || patch.id;
  const nextForm =
    patch.formData != null
      ? { ...(existing?.formData || {}), ...(patch.formData || {}) }
      : existing?.formData != null
        ? existing.formData
        : {};
  const nextVehicles =
    patch.vehicles != null ? patch.vehicles : existing?.vehicles != null ? existing.vehicles : [];
  const out = {
    ...existing,
    ...patch,
    quoteId: id,
    id: id || existing?.id,
    formData: nextForm,
    vehicles: nextVehicles,
  };
  if (patch.progressUpdatedAt != null) {
    out.progressUpdatedAt = patch.progressUpdatedAt;
  }
  return out;
}

/**
 * Quote list for the signed-in website user (Firebase + GET /api/quotes/my).
 */
export function useQuotes() {
  const { user, getToken } = useAuth();
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const updateQuoteFromSocket = useCallback((updatedQuote) => {
    const id = updatedQuote?.quoteId || updatedQuote?.id;
    if (!id) return;

    setQuotes((prev) => {
      const idx = prev.findIndex((q) => q.quoteId === id || q.id === id);
      if (idx === -1) {
        const hasPayload =
          updatedQuote.formData != null ||
          updatedQuote.status != null ||
          updatedQuote.price != null ||
          updatedQuote.paidAmount != null ||
          updatedQuote.progressStage != null ||
          updatedQuote.progressUpdatedAt != null;
        if (!hasPayload) return prev;
        return [mergeQuotePatch({}, updatedQuote), ...prev];
      }
      const next = [...prev];
      next[idx] = mergeQuotePatch(prev[idx], updatedQuote);
      return next;
    });
  }, []);

  const fetchQuotes = useCallback(async () => {
    if (!user?.uid) {
      setQuotes([]);
      setLoading(false);
      return;
    }
    const token = getToken?.();
    if (!token) {
      setError('Please sign out and sign in again to load your quotes.');
      setQuotes([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(apiUrl('/api/quotes/my'), {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) {
        const message =
          data?.message ||
          data?.error ||
          (res.status === 401 ? 'Please sign out and sign in again to load your quotes.' : 'Failed to load quotes');
        setError(message);
        setQuotes(data?.quotes ?? []);
        return;
      }
      setQuotes(data?.quotes ?? []);
    } catch (err) {
      setError(err?.message || 'Failed to load quotes');
      setQuotes([]);
    } finally {
      setLoading(false);
    }
  }, [user?.uid, getToken]);

  useEffect(() => {
    if (!user?.uid) {
      setQuotes([]);
      setLoading(false);
      setError(null);
      return;
    }
    setLoading(true);
    fetchQuotes();
  }, [user?.uid, fetchQuotes]);

  return { quotes, loading, error, refetch: fetchQuotes, updateQuoteFromSocket };
}
