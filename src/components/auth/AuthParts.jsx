// ============================================
// 01. IMPORTS
// Shared pieces for the static Login + Signup pages.
// ============================================
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../layout/Logo';
import Modal from '../ui/Modal';
import Stamp from '../ui/Stamp';
import Button from '../ui/Button';
import SmartImage from '../ui/SmartImage';
import FlightLoop from '../ui/FlightLoop';
import {
  UsersIcon,
  BuildingIcon,
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  CheckCircleIcon,
  ArrowRightIcon,
} from '../icons';
import '../../pages/AuthPages.css';

// ============================================
// 02. AUTH LAYOUT — poster panel + form panel
// ============================================
export function AuthLayout({ image, posterTitle, pass, children }) {
  return (
    <div className="auth">
      {/* Poster side */}
      <aside className="auth__poster" aria-hidden="true">
        <SmartImage src={image} alt="" className="auth__poster-img" eager />
        <div className="auth__poster-shade" />
        <FlightLoop tone="light" duration={18} className="auth__poster-loop" />
        <div className="auth__poster-content">
          <h2 className="auth__poster-title" data-reveal>{posterTitle}</h2>
          <div data-reveal style={{ '--reveal-delay': '160ms' }}>{pass}</div>
        </div>
      </aside>

      {/* Form side */}
      <section className="auth__panel">
        <div className="auth__card" data-reveal style={{ '--reveal-delay': '80ms' }}>
          <Link to="/" className="auth__logo" aria-label="Safaro home">
            <Logo size={42} />
          </Link>
          {children}
        </div>
      </section>
    </div>
  );
}

// ============================================
// 03. LIVE BOARDING PASS (decorative)
// ============================================
export function BoardingPass({ passenger, role, label = 'Boarding pass' }) {
  return (
    <div className="bpass">
      <div className="bpass__main">
        <div className="bpass__row bpass__row--head">
          <span>{label}</span>
          <span>Safaro</span>
        </div>
        <div className="bpass__field">
          <small>Passenger</small>
          <strong className="bpass__name">{passenger}</strong>
        </div>
        <div className="bpass__row">
          <div className="bpass__field">
            <small>From</small>
            <strong>Anywhere</strong>
          </div>
          <span className="bpass__plane">→</span>
          <div className="bpass__field">
            <small>To</small>
            <strong>Everywhere</strong>
          </div>
        </div>
      </div>
      <div className="bpass__stub">
        <small>Class</small>
        <strong>{role === 'agency' ? 'AGENCY' : 'TRAVELLER'}</strong>
        <div className="bpass__barcode" />
      </div>
    </div>
  );
}

// ============================================
// 04. ROLE SWITCH — Traveller / Agency
// ============================================
export function RoleSwitch({ role, onChange }) {
  return (
    <div className="role-switch" role="radiogroup" aria-label="Account type">
      {[
        { id: 'traveller', label: 'Traveller', icon: <UsersIcon size={16} /> },
        { id: 'agency', label: 'Agency', icon: <BuildingIcon size={16} /> },
      ].map((opt) => (
        <button
          key={opt.id}
          type="button"
          role="radio"
          aria-checked={role === opt.id}
          className="role-switch__btn"
          onClick={() => onChange(opt.id)}
        >
          {opt.icon}
          {opt.label}
        </button>
      ))}
      <span className={`role-switch__thumb ${role === 'agency' ? 'role-switch__thumb--right' : ''}`} aria-hidden="true" />
    </div>
  );
}

// ============================================
// 05. PASSWORD FIELD — with show / hide toggle
// ============================================
export function PasswordField({ id, value, onChange, error, autoComplete, placeholder, hint }) {
  const [visible, setVisible] = useState(false);
  const describedBy = [error ? `${id}-error` : null, hint ? `${id}-hint` : null].filter(Boolean).join(' ') || undefined;

  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        <LockIcon size={14} /> Password
      </label>
      <div className="field__control">
        <input
          id={id}
          className="field__input auth__password-input"
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-invalid={!!error}
          aria-describedby={describedBy}
        />
        <button
          type="button"
          className="auth__eye"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
        >
          {visible ? <EyeOffIcon size={17} /> : <EyeIcon size={17} />}
        </button>
      </div>
      {hint && !error && <span className="field__hint" id={`${id}-hint`}>{hint}</span>}
      {error && <span className="field__error" id={`${id}-error`}>{error}</span>}
    </div>
  );
}

// ============================================
// 06. "DONE" POPUP — shown after a (demo) submit
// ============================================
export function AuthDoneModal({ open, name, role, heading, onContinue }) {
  return (
    <Modal open={open} onClose={onContinue} labelledBy="auth-done-title" describedBy="auth-done-desc">
      <div className="auth-done">
        <Stamp size={118} tone="ocean" text="DONE • WELCOME ABOARD • SAFARO • ">
          <CheckCircleIcon size={34} />
        </Stamp>
        <h2 id="auth-done-title">{heading}</h2>
        <p id="auth-done-desc">
          You&apos;re signed in as <strong>{name}</strong>
          <span className="auth-done__role">{role === 'agency' ? 'Agency' : 'Traveller'}</span>
        </p>
        <p className="auth-done__demo">Demo mode · nothing was sent or saved</p>
        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={onContinue}
          data-autofocus
          icon={<ArrowRightIcon size={18} />}
          iconPosition="right"
        >
          Continue
        </Button>
      </div>
    </Modal>
  );
}

// ============================================
// 07. VALIDATION HELPERS
// ============================================
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// eslint-disable-next-line react-refresh/only-export-components
export function validateEmail(email) {
  if (!email.trim()) return 'Enter your email address.';
  if (!EMAIL_RE.test(email.trim())) return 'That email doesn’t look right.';
  return undefined;
}
