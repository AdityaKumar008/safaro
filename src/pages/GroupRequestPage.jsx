// ============================================
// 01. IMPORTS
// ============================================
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import {
  MapPinIcon,
  CalendarIcon,
  UsersIcon,
  WalletIcon,
  RouteIcon,
  CheckCircleIcon,
} from '../components/icons';
import './GroupRequestPage.css';

// ============================================
// 02. FORM STEPS CONFIG
// ============================================
const TRIP_STYLES = ['Trekking', 'Road Trip', 'Pilgrimage', 'Beach', 'Cultural', 'Wildlife'];

// ============================================
// 03. COMPONENT
// ============================================
export default function GroupRequestPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    destination: '',
    startDate: '',
    endDate: '',
    groupSize: 6,
    budgetPerPerson: '',
    tripStyle: 'Trekking',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="container group-request-success">
        <div className="group-request-success__icon">
          <CheckCircleIcon size={48} />
        </div>
        <h1>Your trip request is live</h1>
        <p>
          We've notified verified agencies matching <strong>{form.tripStyle}</strong> trips near{' '}
          <strong>{form.destination || 'your destination'}</strong>. You'll typically hear back
          within 24–48 hours.
        </p>
        <div className="group-request-success__actions">
          <Button variant="primary" size="lg" onClick={() => navigate('/proposals/grp-001')}>
            View Incoming Proposals
          </Button>
          <Button variant="outline" onClick={() => setSubmitted(false)}>
            Edit Request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="group-request">
      <div className="container group-request__inner">
        {/* Left: form */}
        <form className="group-request__form" onSubmit={handleSubmit}>
          <div className="group-request__header">
            <span className="group-request__eyebrow">
              <RouteIcon size={14} />
              Custom Trip Request
            </span>
            <h1>Plan a group trip together</h1>
            <p>Fill this once — every agency that responds will quote against the same details.</p>
          </div>

          {/* Destination */}
          <div className="form-field">
            <label htmlFor="destination">
              <MapPinIcon size={15} />
              Destination
            </label>
            <input
              id="destination"
              type="text"
              placeholder="e.g. Spiti Valley, Leh-Ladakh, Kedarnath"
              value={form.destination}
              onChange={(e) => updateField('destination', e.target.value)}
              required
            />
          </div>

          {/* Dates */}
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="startDate">
                <CalendarIcon size={15} />
                Start Date
              </label>
              <input
                id="startDate"
                type="date"
                value={form.startDate}
                onChange={(e) => updateField('startDate', e.target.value)}
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="endDate">
                <CalendarIcon size={15} />
                End Date
              </label>
              <input
                id="endDate"
                type="date"
                value={form.endDate}
                onChange={(e) => updateField('endDate', e.target.value)}
                required
              />
            </div>
          </div>

          {/* Group size + budget */}
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="groupSize">
                <UsersIcon size={15} />
                Group Size
              </label>
              <input
                id="groupSize"
                type="number"
                min="2"
                max="50"
                value={form.groupSize}
                onChange={(e) => updateField('groupSize', e.target.value)}
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="budget">
                <WalletIcon size={15} />
                Budget per Person (₹)
              </label>
              <input
                id="budget"
                type="number"
                placeholder="e.g. 15000"
                value={form.budgetPerPerson}
                onChange={(e) => updateField('budgetPerPerson', e.target.value)}
                required
              />
            </div>
          </div>

          {/* Trip style pills */}
          <div className="form-field">
            <label>Trip Style</label>
            <div className="group-request__style-pills">
              {TRIP_STYLES.map((style) => (
                <button
                  key={style}
                  type="button"
                  className={`group-request__pill ${form.tripStyle === style ? 'group-request__pill--active' : ''}`}
                  onClick={() => updateField('tripStyle', style)}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="form-field">
            <label htmlFor="notes">Anything else agencies should know?</label>
            <textarea
              id="notes"
              rows={3}
              placeholder="e.g. We'd prefer homestays over hotels, need vegetarian meals, etc."
              value={form.notes}
              onChange={(e) => updateField('notes', e.target.value)}
            />
          </div>

          <Button type="submit" variant="accent" size="lg" fullWidth>
            Send Request to Agencies
          </Button>
        </form>

        {/* Right: explainer sidebar */}
        <div className="group-request__sidebar">
          <Card padding="lg">
            <h3>What happens next?</h3>
            <ul className="group-request__steps">
              <li>
                <span className="group-request__step-num">1</span>
                Verified agencies matching your destination and style get notified instantly.
              </li>
              <li>
                <span className="group-request__step-num">2</span>
                Multiple agencies send competing proposals with pricing and itineraries.
              </li>
              <li>
                <span className="group-request__step-num">3</span>
                Your group compares proposals together and picks the best one.
              </li>
              <li>
                <span className="group-request__step-num">4</span>
                Each person pays their own share — no one has to front the full cost.
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}