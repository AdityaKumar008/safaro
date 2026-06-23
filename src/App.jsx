// ============================================
// 01. IMPORTS
// ============================================
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// ============================================
// 02. COMPONENT
// ============================================
export default function App() {
  const location = useLocation();

  // Auth pages get a cleaner shell — no footer clutter during sign in/up
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';

  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <Outlet />
      </main>
      {!isAuthPage && <Footer />}
    </div>
  );
}