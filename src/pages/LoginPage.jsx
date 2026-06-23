// ============================================
// 01. IMPORTS
// ============================================
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { CompassIcon, MailIcon, LockIcon, UsersIcon, BuildingIcon } from '../components/icons';
import './AuthPages.css';

// ============================================
// 02. COMPONENT
// ============================================
export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [role, setRole] = useState('traveller'); // traveller | agency
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    // Mock login — swap for real auth API later
    login(role);
    navigate(role === 'agency' ? '/agency-dashboard' : '/');
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-card__logo">
          <CompassIcon size={26} strokeWidth={2} />
          <span>Safaro</span>
        </Link>

        <h1>Welcome back</h1>
        <p className="auth-card__subtitle">Log in to manage your trips or agency listings.</p>

        {/* Role switch */}
        <div className="auth-role-switch">
          <button
            type="button"
            className={`auth-role-switch__btn ${role === 'traveller' ? 'auth-role-switch__btn--active' : ''}`}
            onClick={() => setRole('traveller')}
          >
            <UsersIcon size={16} />
            Traveller
          </button>
          <button
            type="button"
            className={`auth-role-switch__btn ${role === 'agency' ? 'auth-role-switch__btn--active' : ''}`}
            onClick={() => setRole('agency')}
          >
            <BuildingIcon size={16} />
            Agency
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-field">
            <label htmlFor="email">
              <MailIcon size={15} />
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="password">
              <LockIcon size={15} />
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <Button type="submit" variant="primary" size="lg" fullWidth>
            Log in as {role === 'traveller' ? 'Traveller' : 'Agency'}
          </Button>
        </form>

        <p className="auth-card__footer">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
}