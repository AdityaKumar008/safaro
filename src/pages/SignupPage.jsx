// ============================================
// 01. IMPORTS
// ============================================
import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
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
import { MailIcon, UsersIcon, BuildingIcon, ArrowRightIcon } from '../components/icons';

// ============================================
// 02. COMPONENT — STATIC signup page
// Validates the fields, shows a "Done" popup and shows the typed name in
// the navbar as a demo account. No request is made and nothing is stored.
// ============================================
export default function SignupPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { demoSignIn } = useAuth();

  const [role, setRole] = useState(() => (searchParams.get('role') === 'agency' ? 'agency' : 'traveller'));
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null); // { name, role } after submit

  const isAgency = role === 'agency';

  function clearError(field) {
    if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();
    const found = {
      name: trimmed.length >= 2 ? undefined : isAgency ? 'Enter your agency’s name.' : 'Enter your full name.',
      email: validateEmail(email),
      password: password.length >= 8 ? undefined : 'Use at least 8 characters.',
    };
    setErrors(found);
    const first = ['name', 'email', 'password'].find((k) => found[k]);
    if (first) {
      document.getElementById(`signup-${first}`)?.focus();
      return;
    }

    // Demo sign-in: shows the typed name in the navbar
    const shown = demoSignIn(role, trimmed);
    setDone({ name: shown, role });
  }

  function handleContinue() {
    navigate(done?.role === 'agency' ? '/agency-dashboard' : '/');
  }

  return (
    <AuthLayout
      image={destinationImages.kerala}
      posterTitle={<>Every trip starts with a <span className="accent-italic">ticket.</span></>}
      pass={<BoardingPass passenger={name.trim() || (isAgency ? 'Your agency' : 'Your name')} role={role} label="New pass" />}
    >
      <h1 className="auth__title">Create your account</h1>
      <p className="auth__subtitle">
        {isAgency
          ? 'List packages, bid on custom trip requests and manage bookings in one place.'
          : 'Browse verified packages or post a trip request and let agencies compete for it.'}
      </p>

      <RoleSwitch role={role} onChange={setRole} />

      <form className="auth__form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label className="field__label" htmlFor="signup-name">
            {isAgency ? <BuildingIcon size={14} /> : <UsersIcon size={14} />}
            {isAgency ? 'Agency name' : 'Full name'}
          </label>
          <input
            id="signup-name"
            className="field__input"
            type="text"
            autoComplete={isAgency ? 'organization' : 'name'}
            placeholder={isAgency ? 'e.g. Highland Trail Expeditions' : 'e.g. Aarav Singh'}
            value={name}
            maxLength={60}
            onChange={(e) => {
              setName(e.target.value);
              clearError('name');
            }}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'signup-name-error' : undefined}
          />
          {errors.name && <span className="field__error" id="signup-name-error">{errors.name}</span>}
        </div>

        <div className="field">
          <label className="field__label" htmlFor="signup-email">
            <MailIcon size={14} /> Email
          </label>
          <input
            id="signup-email"
            className="field__input"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={isAgency ? 'bookings@youragency.in' : 'you@example.com'}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearError('email');
            }}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'signup-email-error' : undefined}
          />
          {errors.email && <span className="field__error" id="signup-email-error">{errors.email}</span>}
        </div>

        <PasswordField
          id="signup-password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            clearError('password');
          }}
          error={errors.password}
          autoComplete="new-password"
          placeholder="At least 8 characters"
          hint="At least 8 characters."
        />

        <Button type="submit" variant="primary" size="lg" fullWidth icon={<ArrowRightIcon size={18} />} iconPosition="right">
          Create {isAgency ? 'agency' : 'traveller'} account
        </Button>
      </form>

      <p className="auth__switch">
        Already have an account? <Link to="/login">Log in</Link>
      </p>

      <AuthDoneModal
        open={!!done}
        name={done?.name}
        role={done?.role}
        heading="Done! Welcome aboard."
        onContinue={handleContinue}
      />
    </AuthLayout>
  );
}
