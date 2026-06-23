// ============================================
// 01. IMPORTS
// ============================================
import { createContext, useContext, useEffect, useState } from 'react';

// ============================================
// 02. CONTEXT SETUP
// ============================================
const ThemeContext = createContext(null);

// ============================================
// 03. PROVIDER
// ============================================
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  // Load saved preference on mount
  useEffect(() => {
    const saved = window.localStorage?.getItem?.('safaro-theme');
    if (saved === 'dark' || saved === 'light') {
      setTheme(saved);
    }
  }, []);

  // Apply theme to document root + persist
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage?.setItem?.('safaro-theme', theme);
    } catch {
      // localStorage unavailable — theme still works for this session
    }
  }, [theme]);

  function toggleTheme() {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// ============================================
// 04. HOOK
// ============================================
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}