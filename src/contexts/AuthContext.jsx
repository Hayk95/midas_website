'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  AUTH_STORAGE_KEYS,
  getMe,
  login as apiLogin,
  mapApiUserToSiteUser,
  register as apiRegister,
} from '@/lib/auth-api';

const AuthContext = createContext({ user: null, loading: true });

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const persistUser = useCallback((apiUser, token) => {
    const siteUser = mapApiUserToSiteUser(apiUser);
    if (typeof window !== 'undefined' && token) {
      localStorage.setItem(AUTH_STORAGE_KEYS.user, JSON.stringify(apiUser));
      localStorage.setItem(AUTH_STORAGE_KEYS.token, token);
    }
    setUser(siteUser);
  }, []);

  const clearStorage = useCallback(() => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(AUTH_STORAGE_KEYS.user);
      localStorage.removeItem(AUTH_STORAGE_KEYS.token);
    }
    setUser(null);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const stored = typeof window !== 'undefined' ? localStorage.getItem(AUTH_STORAGE_KEYS.user) : null;
    const token = typeof window !== 'undefined' ? localStorage.getItem(AUTH_STORAGE_KEYS.token) : null;
    if (!stored || !token) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const apiUser = JSON.parse(stored);
      setUser(mapApiUserToSiteUser(apiUser));
      setLoading(false);
      getMe(token).then((fresh) => {
        if (cancelled) return;
        if (fresh) persistUser(fresh, token);
        else clearStorage();
      }).catch(() => {
        if (!cancelled) clearStorage();
      });
    } catch {
      clearStorage();
      setLoading(false);
    }
    return () => { cancelled = true; };
  }, [persistUser, clearStorage]);

  const loginWithEmailPassword = async (email, password) => {
    const { user: apiUser, token } = await apiLogin(email, password);
    persistUser(apiUser, token);
  };

  const signUpWithEmailPassword = async (email, password, options = {}) => {
    const { name, lastName, phone } = options;
    const { user: apiUser, token } = await apiRegister({
      email,
      password,
      name,
      lastName,
      phone,
    });
    persistUser(apiUser, token);
  };

  const signOut = useCallback(() => {
    clearStorage();
  }, [clearStorage]);

  const getToken = useCallback(() => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(AUTH_STORAGE_KEYS.token);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        loginWithEmailPassword,
        signUpWithEmailPassword,
        signOut,
        getToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
