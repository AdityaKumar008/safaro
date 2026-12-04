// ============================================
// 01. IMPORTS
// ============================================
import { createContext, useContext, useEffect, useState } from 'react';

// ============================================
// 02. CONTEXT SETUP
// ============================================
const ThemeContext = createContext(null);
const STORAGE_KEY = 'safaro-theme';

// Reads the theme already applied by the inline script in index.html,
// so React starts with the same value (no flash, no overwrite on mount).
function getInitialTheme() {
  const applied = document.documentElement.getAttribute('data-theme');
  if (applied === 'dark' || applied === 'light') return applied;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // localStorage blocked (private mode / strict settings)
  }
  return 'light';
}

// ============================================
// 03. PROVIDER
// ============================================
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  // Apply theme to document root + persist
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#061226' : '#C5F3FF');
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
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
// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
