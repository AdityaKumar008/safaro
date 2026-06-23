// ============================================
// 01. IMPORTS
// ============================================
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from './ThemeToggle';
import Button from '../ui/Button';
import { CompassIcon, MenuIcon, CloseIcon, LogOutIcon, UsersIcon, BuildingIcon } from '../icons';
import './Navbar.css';

// ============================================
// 02. NAV LINKS CONFIG
// ============================================
const NAV_LINKS = [
  { label: 'Browse Trips', to: '/browse' },
  { label: 'Plan a Group Trip', to: '/group-request' },
];

// ============================================
// 03. COMPONENT
// ============================================
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated, isAgency, user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    setMenuOpen(false);
    navigate('/');
  }

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo" onClick={() => setMenuOpen(false)}>
          <CompassIcon size={26} strokeWidth={2} />
          <span>Safaro</span>
        </Link>

        {/* Desktop links */}
        <nav className="navbar__links navbar__links--desktop">
          {NAV_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="navbar__link">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side actions */}
        <div className="navbar__actions">
          <ThemeToggle />

          {isAuthenticated ? (
            <div className="navbar__user">
              <Link
                to={isAgency ? '/agency-dashboard' : '/group-request'}
                className="navbar__user-pill"
              >
                {isAgency ? <BuildingIcon size={16} /> : <UsersIcon size={16} />}
                <span>{user.name}</span>
              </Link>
              <button className="navbar__icon-btn" onClick={handleLogout} aria-label="Log out">
                <LogOutIcon size={18} />
              </button>
            </div>
          ) : (
            <div className="navbar__auth-actions navbar__auth-actions--desktop">
              <Button as={Link} to="/login" variant="ghost" size="sm">
                Log in
              </Button>
              <Button as={Link} to="/signup" variant="primary" size="sm">
                Sign up
              </Button>
            </div>
          )}

          {/* Mobile menu trigger */}
          <button
            className="navbar__icon-btn navbar__menu-trigger"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="navbar__mobile-panel">
          <nav className="navbar__links navbar__links--mobile">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="navbar__link"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          {!isAuthenticated && (
            <div className="navbar__auth-actions navbar__auth-actions--mobile">
              <Button as={Link} to="/login" variant="outline" fullWidth onClick={() => setMenuOpen(false)}>
                Log in
              </Button>
              <Button as={Link} to="/signup" variant="primary" fullWidth onClick={() => setMenuOpen(false)}>
                Sign up
              </Button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}