// ============================================
// 01. IMPORTS
// ============================================
import { createContext, useContext, useState } from 'react';
import { demoUsers } from '../data/mockData';

// ============================================
// 02. CONTEXT SETUP
// ============================================
const AuthContext = createContext(null);

// ============================================
// 03. PROVIDER
// STATIC DEMO ONLY — there is no backend, database or token here.
// "Signing in" just keeps a demo user in React memory so the navbar can
// show a name. Nothing is sent anywhere or stored; a page refresh
// signs the demo user out again.
// ============================================
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // null = signed out

  /**
   * Demo sign-in.
   * @param {'traveller'|'agency'} role
   * @param {string} [displayName] name typed on the signup form (optional)
   */
  function demoSignIn(role = 'traveller', displayName = '') {
    const base = demoUsers[role] ?? demoUsers.traveller;
    const name = displayName.trim() || base.name;
    setUser({ ...base, name });
    return name;
  }

  function signOut() {
    setUser(null);
  }

  const value = {
    user,
    isAuthenticated: !!user,
    isAgency: user?.role === 'agency',
    isTraveller: user?.role === 'traveller',
    demoSignIn,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// ============================================
// 04. HOOK
// ============================================
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
