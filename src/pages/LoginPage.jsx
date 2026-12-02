// ============================================
// 01. IMPORTS
// ============================================
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import {
  AuthLayout,
  BoardingPass,
  RoleSwitch,
  PasswordField,
  AuthDoneModal,
  validateEmail,
} from '../components/auth/AuthParts';
import { useAuth } from '../context/AuthContext';
import { destinationImages } from '../data/mockData';
import { MailIcon, ArrowRightIcon } from '../components/icons';

// ============================================
// 02. COMPONENT — STATIC login page
// Validates the fields, shows a "Done" popup and puts a demo name in the
// navbar. No request is made and nothing is stored.
// ============================================
export default function LoginPage() {
  const navigate = useNavigate();
  const { demoSignIn } = useAuth();

  const [role, setRole] = useState('traveller');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null); // { name, role } after submit

  function handleSubmit(e) {
    e.preventDefault();
    const found = {
      email: validateEmail(email),
      password: password ? undefined : 'Enter your password.',
    };
    setErrors(found);
    if (found.email) return document.getElementById('login-email')?.focus();
    if (found.password) return document.getElementById('login-password')?.focus();

    // Demo sign-in: uses the sample name for the chosen role
    const name = demoSignIn(role);
    setDone({ name, role });
  }

  function handleContinue() {
    navigate(done?.role === 'agency' ? '/agency-dashboard' : '/');
  }

  const passenger = email.includes('@') ? email.split('@')[0] : email || 'Returning traveller';

  return (
    <AuthLayout
      image={destinationImages.ladakhFlags}
      posterTitle={<>Welcome <span className="accent-italic">back.</span></>}
      pass={<BoardingPass passenger={passenger} role={role} label="Returning pass" />}
    >
      <h1 className="auth__title">Log in</h1>
      <p className="auth__subtitle">Pick up where you left off — your requests, quotes and bookings.</p>

      <RoleSwitch role={role} onChange={setRole} />

      <form className="auth__form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label className="field__label" htmlFor="login-email">
            <MailIcon size={14} /> Email
          </label>
          <input
            id="login-email"
            className="field__input"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
            }}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'login-email-error' : undefined}
          />
          {errors.email && <span className="field__error" id="login-email-error">{errors.email}</span>}
        </div>

        <PasswordField
          id="login-password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
          }}
          error={errors.password}
          autoComplete="current-password"
          placeholder="Your password"
        />

        <Button type="submit" variant="primary" size="lg" fullWidth icon={<ArrowRightIcon size={18} />} iconPosition="right">
          Log in as {role === 'agency' ? 'agency' : 'traveller'}
        </Button>
      </form>

      <p className="auth__switch">
        New to Safaro? <Link to={`/signup${role === 'agency' ? '?role=agency' : ''}`}>Create an account</Link>
      </p>

      <AuthDoneModal
        open={!!done}
        name={done?.name}
        role={done?.role}
        heading="Done! You’re logged in."
        onContinue={handleContinue}
      />
    </AuthLayout>
  );
}
