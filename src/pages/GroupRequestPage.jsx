// ============================================
// 01. IMPORTS
// ============================================
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Button from '../components/ui/Button';
import Stamp from '../components/ui/Stamp';
import { TRIP_STYLES, GROUP_TYPES } from '../data/mockData';
import { formatINR, todayISO } from '../utils/format';
import {
  MapPinIcon,
  CalendarIcon,
  UsersIcon,
  WalletIcon,
  GavelIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  PencilIcon,
} from '../components/icons';
import './GroupRequestPage.css';

// ============================================
// 02. CONSTANTS + HELPERS
// ============================================
const MIN_BUDGET = 1000;
const MAX_GROUP = 50;

const NEXT_STEPS = [
  'Verified agencies that know your destination are notified instantly.',
  'They send competing quotes — itinerary, inclusions and ₹ price.',
  'You (and your group) compare them side by side and pick one.',
  'Each traveller pays their own share by UPI. Nobody fronts the full cost.',
];

function tripDays(start, end) {
  if (!start || !end) return null;
  const ms = new Date(end) - new Date(start);
  if (Number.isNaN(ms) || ms < 0) return null;
  return Math.round(ms / 86400000) + 1;
}

function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function validate(form, today) {
  const errors = {};
  const size = Number(form.groupSize);
  const budget = Number(form.budgetPerPerson);

  if (!form.destination.trim()) errors.destination = 'Where do you want to go?';
  if (!form.startDate) errors.startDate = 'Pick a start date.';
  else if (form.startDate < today) errors.startDate = 'Start date can’t be in the past.';
  if (!form.endDate) errors.endDate = 'Pick an end date.';
  else if (form.startDate && form.endDate < form.startDate) errors.endDate = 'End date must be on or after the start date.';
  if (!Number.isInteger(size) || size < 1 || size > MAX_GROUP) errors.groupSize = `Enter 1 to ${MAX_GROUP} travellers.`;
  if (!form.budgetPerPerson) errors.budgetPerPerson = 'Add a rough budget per person.';
  else if (!Number.isFinite(budget) || budget < MIN_BUDGET) errors.budgetPerPerson = `Budget should be at least ${formatINR(MIN_BUDGET)}.`;

  return errors;
}

// ============================================
// 03. COMPONENT
// ============================================
export default function GroupRequestPage() {
  const [searchParams] = useSearchParams();
  const today = todayISO();

  const [form, setForm] = useState(() => ({
    destination: searchParams.get('destination') ?? '',
    startDate: '',
    endDate: '',
    groupSize: '6',
    budgetPerPerson: '',
    tripStyle: 'Trekking',
    groupType: 'Friends',
    notes: '',
  }));
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null); // { id } once "posted"

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    // Clear a field's error as soon as the user edits it
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const found = validate(form, today);
    setErrors(found);
    const firstError = Object.keys(found).find((k) => found[k]);
    if (firstError) {
      document.getElementById(`req-${firstError}`)?.focus();
      return;
    }
    // STATIC DEMO — nothing is sent anywhere
    setSubmitted({ id: `REQ-${2048 + Math.floor(Math.random() * 900)}` });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const days = tripDays(form.startDate, form.endDate);
  const size = Number(form.groupSize) || 0;
  const budget = Number(form.budgetPerPerson) || 0;

  // Shared "ticket" preview — what agencies would see
  const preview = (
    <div className="req-ticket">
      <div className="req-ticket__top">
        <span className="mono">{submitted?.id ?? 'REQ-DRAFT'}</span>
        <span className="req-ticket__style">{form.tripStyle}</span>
      </div>
      <h3 className="req-ticket__dest">{form.destination.trim() || 'Your destination'}</h3>
      <dl className="req-ticket__grid">
        <div><dt>Dates</dt><dd>{formatDate(form.startDate)} → {formatDate(form.endDate)}</dd></div>
        <div><dt>Length</dt><dd>{days ? `${days} ${days === 1 ? 'day' : 'days'}` : '—'}</dd></div>
        <div><dt>Travellers</dt><dd>{size || '—'} · {form.groupType}</dd></div>
        <div><dt>Budget / pp</dt><dd>{budget ? formatINR(budget) : '—'}</dd></div>
      </dl>
      <hr className="perforation" />
      <div className="req-ticket__foot">
        <span>Est. group budget</span>
        <strong>{budget && size ? formatINR(budget * size) : '—'}</strong>
      </div>
    </div>
  );

  // ============================================
  // SUCCESS STATE
  // ============================================
  if (submitted) {
    return (
      <div className="container req-success" data-reveal="zoom">
        <Stamp size={140} tone="brand" text="REQUEST POSTED • AGENCIES NOTIFIED • ">
          <CheckCircleIcon size={34} />
        </Stamp>
        <span className="eyebrow eyebrow--brand">You&apos;re on the board</span>
        <h1 className="page-title">Your trip request is live.</h1>
        <p className="page-lede">
          Verified agencies that run <strong>{form.tripStyle.toLowerCase()}</strong> trips around{' '}
          <strong>{form.destination}</strong> would now start sending quotes — usually within 24–48 hours.
        </p>
        <p className="req-success__demo mono">Static demo · nothing was actually sent</p>

        {preview}

        <div className="req-success__actions">
          <Button as={Link} to="/proposals/grp-001" variant="primary" size="lg" icon={<ArrowRightIcon size={18} />} iconPosition="right">
            See sample proposals
          </Button>
          <Button variant="outline" icon={<PencilIcon size={15} />} onClick={() => setSubmitted(null)}>
            Edit request
          </Button>
        </div>
      </div>
    );
  }

  // ============================================
  // FORM
  // ============================================
  return (
    <div className="req page">
      <div className="container req__layout">
        <form className="req__form" onSubmit={handleSubmit} noValidate data-reveal="left">
          <header className="req__header">
            <span className="eyebrow eyebrow--brand">
              Custom trip request
            </span>
            <h1 className="page-title">
              Describe the trip. <span className="accent-italic">Agencies bid.</span>
            </h1>
            <p className="page-lede">
              Fill this once — every agency quotes against the same details, so comparing is
              actually fair. Solo or a group of 30, it works the same.
            </p>
          </header>

          {/* Destination */}
          <div className="field">
            <label className="field__label" htmlFor="req-destination">
              <MapPinIcon size={14} /> Destination
            </label>
            <input
              id="req-destination"
              className="field__input"
              type="text"
              placeholder="e.g. Spiti Valley, Leh–Ladakh, Kerala backwaters"
              value={form.destination}
              onChange={(e) => updateField('destination', e.target.value)}
              aria-invalid={!!errors.destination}
              aria-describedby={errors.destination ? 'err-destination' : undefined}
              autoComplete="off"
            />
            {errors.destination && <span className="field__error" id="err-destination">{errors.destination}</span>}
          </div>

          {/* Dates */}
          <div className="form-row">
            <div className="field">
              <label className="field__label" htmlFor="req-startDate">
                <CalendarIcon size={14} /> Start date
              </label>
              <input
                id="req-startDate"
                className="field__input"
                type="date"
                min={today}
                value={form.startDate}
                onChange={(e) => updateField('startDate', e.target.value)}
                aria-invalid={!!errors.startDate}
                aria-describedby={errors.startDate ? 'err-startDate' : undefined}
              />
              {errors.startDate && <span className="field__error" id="err-startDate">{errors.startDate}</span>}
            </div>
            <div className="field">
              <label className="field__label" htmlFor="req-endDate">
                <CalendarIcon size={14} /> End date
              </label>
              <input
                id="req-endDate"
                className="field__input"
                type="date"
                min={form.startDate || today}
                value={form.endDate}
                onChange={(e) => updateField('endDate', e.target.value)}
                aria-invalid={!!errors.endDate}
                aria-describedby={errors.endDate ? 'err-endDate' : undefined}
              />
              {errors.endDate && <span className="field__error" id="err-endDate">{errors.endDate}</span>}
            </div>
          </div>

          {/* Group size + budget */}
          <div className="form-row">
            <div className="field">
              <label className="field__label" htmlFor="req-groupSize">
                <UsersIcon size={14} /> Travellers
              </label>
              <input
                id="req-groupSize"
                className="field__input"
                type="number"
                inputMode="numeric"
                min="1"
                max={MAX_GROUP}
                step="1"
                value={form.groupSize}
                onChange={(e) => updateField('groupSize', e.target.value)}
                aria-invalid={!!errors.groupSize}
                aria-describedby={errors.groupSize ? 'err-groupSize' : undefined}
              />
              {errors.groupSize && <span className="field__error" id="err-groupSize">{errors.groupSize}</span>}
            </div>
            <div className="field">
              <label className="field__label" htmlFor="req-budgetPerPerson">
                <WalletIcon size={14} /> Budget per person (₹)
              </label>
              <input
                id="req-budgetPerPerson"
                className="field__input"
                type="number"
                inputMode="numeric"
                min={MIN_BUDGET}
                step="500"
                placeholder="e.g. 15000"
                value={form.budgetPerPerson}
                onChange={(e) => updateField('budgetPerPerson', e.target.value)}
                aria-invalid={!!errors.budgetPerPerson}
                aria-describedby={errors.budgetPerPerson ? 'err-budgetPerPerson' : undefined}
              />
              {errors.budgetPerPerson && <span className="field__error" id="err-budgetPerPerson">{errors.budgetPerPerson}</span>}
            </div>
          </div>

          {/* Trip style */}
          <fieldset className="field req__fieldset">
            <legend className="field__label">Trip style</legend>
            <div className="chip-row">
              {TRIP_STYLES.map((style) => (
                <button
                  key={style}
                  type="button"
                  className="chip"
                  aria-pressed={form.tripStyle === style}
                  onClick={() => updateField('tripStyle', style)}
                >
                  {style}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Group type */}
          <fieldset className="field req__fieldset">
            <legend className="field__label">Travelling as</legend>
            <div className="chip-row">
              {GROUP_TYPES.map((g) => (
                <button
                  key={g}
                  type="button"
                  className="chip"
                  aria-pressed={form.groupType === g}
                  onClick={() => updateField('groupType', g)}
                >
                  {g}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Notes */}
          <div className="field">
            <label className="field__label" htmlFor="req-notes">Anything agencies should know?</label>
            <textarea
              id="req-notes"
              className="field__input"
              rows={4}
              maxLength={500}
              placeholder="e.g. Homestays over hotels, vegetarian meals, one senior traveller…"
              value={form.notes}
              onChange={(e) => updateField('notes', e.target.value)}
            />
            <span className="field__hint">{form.notes.length}/500</span>
          </div>

          <Button type="submit" variant="primary" size="lg" fullWidth icon={<GavelIcon size={18} />}>
            Send request to agencies
          </Button>
        </form>

        {/* Sidebar: live preview + next steps */}
        <aside className="req__aside" data-reveal="right" style={{ '--reveal-delay': '120ms' }}>
          <span className="eyebrow">What agencies will see</span>
          {preview}

          <div className="req__steps">
            <h2>What happens next</h2>
            <ol>
              {NEXT_STEPS.map((step, i) => (
                <li key={step}>
                  <span className="req__step-num">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </div>
  );
}
