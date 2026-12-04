// ============================================
// 01. IMPORTS
// ============================================
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import ThemeToggle from './ThemeToggle';
import Logo from './Logo';
import FlightProgress from './FlightProgress';
import Button from '../ui/Button';
import Avatar from '../ui/Avatar';
import { MenuIcon, CloseIcon, LogOutIcon } from '../icons';
import './Navbar.css';

// ============================================
// 02. NAV LINKS CONFIG
// ============================================
const NAV_LINKS = [
  { label: 'Explore trips', to: '/browse', num: '01' },
  { label: 'Request a trip', to: '/group-request', num: '02' },
  { label: 'For agencies', to: '/agency-dashboard', num: '03' },
];

// ============================================
// 03. COMPONENT
// ============================================
export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, isAgency, user, signOut } = useAuth();
  const { notify } = useToast();

  // The menu is "open for a given path" — navigating anywhere closes it
  // automatically (previously it could stay open after a route change).
  const [menuPath, setMenuPath] = useState(null);
  const menuOpen = menuPath === location.pathname;
  const closeMenu = () => setMenuPath(null);
  const toggleMenu = () => setMenuPath((p) => (p === location.pathname ? null : location.pathname));

  // Escape closes the mobile menu
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMenuPath(null);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  function handleSignOut() {
    signOut();
    closeMenu();
    notify('Signed out of the demo account.');
    navigate('/');
  }

  const linkClass = ({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`;

  return (
    <header className={`navbar ${menuOpen ? 'navbar--open' : ''}`}>
      <div className="container navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo" onClick={closeMenu} aria-label="Safaro home">
          <Logo size={42} />
        </Link>

        {/* Desktop links */}
        <nav className="navbar__links" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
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
                title={`Signed in as ${user.name} (demo)`}
              >
                <Avatar name={user.name} size={30} />
                <span className="navbar__user-text">
                  <span className="navbar__user-name">{user.name}</span>
                  <span className="navbar__user-role">{isAgency ? 'Agency · demo' : 'Traveller · demo'}</span>
                </span>
              </Link>
              <button type="button" className="navbar__icon-btn" onClick={handleSignOut} aria-label="Sign out" title="Sign out">
                <LogOutIcon size={18} />
              </button>
            </div>
          ) : (
            <div className="navbar__auth">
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
            type="button"
            className="navbar__icon-btn navbar__menu-trigger"
            onClick={toggleMenu}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      {menuOpen && (
        <div className="navbar__mobile" id="mobile-menu">
          <nav className="navbar__mobile-links" aria-label="Main (mobile)">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass} onClick={closeMenu}>
                <span className="navbar__mobile-num">{link.num}</span>
                {link.label}
              </NavLink>
            ))}
          </nav>

          {isAuthenticated ? (
            <div className="navbar__mobile-user">
              <Avatar name={user.name} size={40} />
              <div className="navbar__mobile-user-text">
                <strong>{user.name}</strong>
                <span>{isAgency ? 'Agency' : 'Traveller'} · demo account</span>
              </div>
              <Button variant="outline" size="sm" icon={<LogOutIcon size={15} />} onClick={handleSignOut}>
                Sign out
              </Button>
            </div>
          ) : (
            <div className="navbar__mobile-auth">
              <Button as={Link} to="/login" variant="outline" fullWidth onClick={closeMenu}>
                Log in
              </Button>
              <Button as={Link} to="/signup" variant="primary" fullWidth onClick={closeMenu}>
                Sign up
              </Button>
            </div>
          )}
        </div>
      )}
      <FlightProgress />
    </header>
  );
}
