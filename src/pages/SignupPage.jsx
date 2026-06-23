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
export default function SignupPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [role, setRole] = useState('traveller');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    // Mock signup — swap for real auth API later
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

        <h1>Create your account</h1>
        <p className="auth-card__subtitle">Join as a traveller planning a trip, or an agency looking for group leads.</p>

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
            <label htmlFor="name">
              {role === 'agency' ? <BuildingIcon size={15} /> : <UsersIcon size={15} />}
              {role === 'agency' ? 'Agency Name' : 'Full Name'}
            </label>
            <input
              id="name"
              type="text"
              placeholder={role === 'agency' ? 'e.g. Highland Trail Expeditions' : 'e.g. Aarav Singh'}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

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
              placeholder="At least 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
            />
          </div>

          <Button type="submit" variant="accent" size="lg" fullWidth>
            Create {role === 'agency' ? 'Agency' : 'Traveller'} Account
          </Button>
        </form>

        <p className="auth-card__footer">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  );
}