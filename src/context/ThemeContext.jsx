import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();
const STORAGE_KEY = 'nano-theme';

function readStoredTheme() {
  try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
}

function initialIsDark() {
  if (typeof window === 'undefined') return true;
  const stored = readStoredTheme();
  if (stored === 'dark') return true;
  if (stored === 'light') return false;
  try { return window.matchMedia('(prefers-color-scheme: dark)').matches; } catch { return true; }
}

export function ThemeProvider({ children }) {
  // Synchronous initial value matches the pre-paint script in index.html,
  // so first paint already uses the correct theme (no dark->light flash).
  const [isDark, setIsDark] = useState(initialIsDark);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try { localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light'); } catch { /* storage blocked: theme still applies for this session */ }
      return next;
    });
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
