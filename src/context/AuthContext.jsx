// ============================================
// 01. IMPORTS
// ============================================
import { createContext, useContext, useState } from 'react';
import { mockUsers } from '../data/mockData';

// ============================================
// 02. CONTEXT SETUP
// ============================================
const AuthContext = createContext(null);

// ============================================
// 03. PROVIDER
// ============================================
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // null = logged out

  // Mock login — picks a demo user based on role.
  // Swap this out for a real API call when the backend is ready.
  function login(role = 'traveller') {
    setUser(mockUsers[role] ?? mockUsers.traveller);
  }

  function logout() {
    setUser(null);
  }

  const value = {
    user,
    isAuthenticated: !!user,
    isAgency: user?.role === 'agency',
    isTraveller: user?.role === 'traveller',
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// ============================================
// 04. HOOK
// ============================================
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}