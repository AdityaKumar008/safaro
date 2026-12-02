// ============================================
// 01. IMPORTS
// ============================================
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import { useScrollReveal, useCardTilt } from './hooks/useInteractions';

// ============================================
// 02. HELPERS
// ============================================
const AUTH_PATHS = ['/login', '/signup'];

// ============================================
// 03. COMPONENT
// ============================================
export default function App() {
  const location = useLocation();

  // Site-wide motion: things slide in on scroll, cards tilt toward the mouse
  useScrollReveal();
  useCardTilt();

  // Auth pages get a cleaner shell — no footer clutter during sign in/up.
  // Trailing slashes are stripped so "/login/" is treated the same as "/login".
  const path = location.pathname.replace(/\/+$/, '') || '/';
  const isAuthPage = AUTH_PATHS.includes(path);

  return (
    <div className="app-shell">
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main" className="app-main">
        <Outlet />
      </main>
      {!isAuthPage && <Footer />}

      {/* New pages start at the top instead of keeping the old scroll position */}
      <ScrollRestoration />
    </div>
  );
}
