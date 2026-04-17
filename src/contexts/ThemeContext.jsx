"use client"
import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const ThemeContext = createContext(undefined);

/** Must match globals.css --bg-color (light / dark) for status bar + page chrome */
const THEME_COLOR_HEX = {
  light: "#fbfbfe",
  dark: "#0f172a",
};

function readStoredTheme() {
  if (typeof window === 'undefined') return 'light';
  try {
    const s = localStorage.getItem('theme');
    if (s === 'dark' || s === 'light') return s;
  } catch (_) {}
  return 'light';
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState('light');
  const skipPersistRef = useRef(true);

  useEffect(() => {
    const t = readStoredTheme();
    setThemeState(t);
  }, []);

  useEffect(() => {
    if (skipPersistRef.current) {
      skipPersistRef.current = false;
      return;
    }
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch (_) {}

    const hex = THEME_COLOR_HEX[theme] || THEME_COLOR_HEX.light;
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'theme-color');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', hex);

    const appleBar = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
    if (appleBar) {
      appleBar.setAttribute('content', theme === 'dark' ? 'black' : 'default');
    }
  }, [theme]);

  const setTheme = useCallback((mode) => {
    if (mode === 'light' || mode === 'dark') setThemeState(mode);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
