// ============================================
// 01. IMPORTS
// ============================================
import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Stamp from '../components/ui/Stamp';
import SmartImage from '../components/ui/SmartImage';
import PackageCard from '../components/trip/PackageCard';
import NotFoundPage from './NotFoundPage';
import { packages, getPackageById, heroImage, durationLabel } from '../data/mockData';
import { useToast } from '../context/ToastContext';
import CountUp from '../components/ui/CountUp';
import { formatINR } from '../utils/format';
import {
  MapPinIcon,
  ClockIcon,
  UsersIcon,
  StarIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
  ArrowLeftIcon,
  GavelIcon,
  TicketIcon,
  PlusIcon,
  MinusIcon,
} from '../components/icons';
import './TripDetailPage.css';

// ============================================
// 02. HELPERS
// ============================================
const DIFFICULTY_VARIANT = {
  Easy: 'success',
  Moderate: 'warning',
  Challenging: 'danger',
};

// ============================================
// 03. COMPONENT
// ============================================
export default function TripDetailPage() {
  const { tripId } = useParams();
  const pkg = getPackageById(tripId);

  // Unknown ids used to silently show the first package — now a real "not found"
  if (!pkg) {
    return (
      <NotFoundPage
        title="That trip isn't on the board."
        message="The link may be old or mistyped. Browse the current packages instead."
        ctaLabel="Browse all trips"
        ctaTo="/browse"
      />
    );
  }

  // `key` resets the traveller count when moving between trips
  return <TripDetail key={pkg.id} pkg={pkg} />;
}

function TripDetail({ pkg }) {
  const { notify } = useToast();
  const [travellers, setTravellers] = useState(Math.min(2, pkg.groupSize.max));

  // Closest matches first (same style / region), then the most-booked trips,
  // so every trip shows suggestions — some (e.g. Spiti) have no exact match.
  const similarity = (p) => (p.style === pkg.style ? 2 : 0) + (p.region === pkg.region ? 1 : 0);
  const related = packages
    .filter((p) => p.id !== pkg.id)
    .sort((a, b) => similarity(b) - similarity(a) || b.bookings - a.bookings)
    .slice(0, 3);

  const total = pkg.price * travellers;
  const changeTravellers = (delta) =>
    setTravellers((n) => Math.min(pkg.groupSize.max, Math.max(1, n + delta)));

  return (
    <div className="trip">
      {/* ============================================
          HERO BANNER
          ============================================ */}
      <section className="trip__hero">
        <SmartImage src={heroImage(pkg.image)} alt={pkg.title} className="trip__hero-img" eager />
        <div className="trip__hero-shade" />
        <div className="container trip__hero-content">
          <Link to="/browse" className="trip__back">
            <ArrowLeftIcon size={16} /> All trips
          </Link>
          <span className="trip__code mono" data-reveal>{pkg.code} · {pkg.style}</span>
          <h1 className="trip__title" data-reveal style={{ '--reveal-delay': '90ms' }}>{pkg.title}</h1>
          <p className="trip__region" data-reveal style={{ '--reveal-delay': '160ms' }}>
            <MapPinIcon size={16} /> {pkg.region}
          </p>
        </div>
      </section>

      <div className="container trip__layout">
        {/* ============================================
            MAIN COLUMN
            ============================================ */}
        <div className="trip__main">
          <div className="trip__facts" data-reveal>
            <span><ClockIcon size={16} /> {durationLabel(pkg.days)}</span>
            <span><UsersIcon size={16} /> {pkg.groupSize.min}–{pkg.groupSize.max} travellers</span>
            <span className="trip__stars"><StarIcon size={16} /> {pkg.rating} · {pkg.reviews} reviews</span>
            <Badge variant={DIFFICULTY_VARIANT[pkg.difficulty] ?? 'neutral'}>{pkg.difficulty}</Badge>
          </div>

          <div className="trip__tags">
            {pkg.tags.map((tag) => (
              <Badge key={tag} variant="neutral" size="sm">{tag}</Badge>
            ))}
            {pkg.groupTypes.map((g) => (
              <Badge key={g} variant="ocean" size="sm">Good for {g.toLowerCase()}</Badge>
            ))}
          </div>

          <section className="trip__section" data-reveal>
            <span className="eyebrow">About this trip</span>
            <p className="trip__about">
              A {pkg.days}-day {pkg.style.toLowerCase()} from {pkg.from} to {pkg.to}, run by{' '}
              <strong>{pkg.agency}</strong> — a verified operator on Safaro. Rated{' '}
              <strong>{pkg.difficulty.toLowerCase()}</strong>, built for groups of{' '}
              {pkg.groupSize.min}–{pkg.groupSize.max}, with every inclusion and the full day-wise
              plan listed below. No hidden extras.
            </p>
          </section>

          <section className="trip__section" data-reveal>
            <span className="eyebrow">Day-wise itinerary</span>
            <ol className="itinerary">
              {pkg.itinerary.map((day, i) => (
                <li key={day.title} className="itinerary__day">
                  <span className="itinerary__num">
                    <small>Day</small>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3>{day.title}</h3>
                    <p>{day.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="trip__section" data-reveal>
            <span className="eyebrow">What&apos;s included</span>
            <ul className="trip__inclusions">
              {pkg.inclusions.map((item) => (
                <li key={item}>
                  <CheckCircleIcon size={17} />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="trip__section trip__agency" data-reveal>
            <Stamp size={96} tone="ocean" text="VERIFIED • AADHAAR • PAN • GSTIN • " spin={false}>
              <ShieldCheckIcon size={24} />
            </Stamp>
            <div>
              <span className="eyebrow eyebrow--plain">Hosted by</span>
              <h3>{pkg.agency}</h3>
              <p>
                Identity and business documents checked by Safaro. Booked {pkg.bookings.toLocaleString('en-IN')}{' '}
                times on this package.
              </p>
            </div>
          </section>
        </div>

        {/* ============================================
            BOARDING-PASS BOOKING CARD
            ============================================ */}
        <aside className="trip__aside" data-reveal="right" style={{ '--reveal-delay': '120ms' }}>
          <div className="pass">
            <div className="pass__top">
              <span className="pass__label"><TicketIcon size={14} /> Boarding pass</span>
              <span className="pass__code mono">{pkg.code}</span>
            </div>

            <div className="pass__route">
              <div>
                <small>From</small>
                <strong>{pkg.from}</strong>
              </div>
              <span className="pass__route-line" aria-hidden="true" />
              <div className="pass__route-to">
                <small>To</small>
                <strong>{pkg.to}</strong>
              </div>
            </div>

            <dl className="pass__grid">
              <div><dt>Duration</dt><dd>{pkg.days}D / {Math.max(pkg.days - 1, 0)}N</dd></div>
              <div><dt>Fare / pp</dt><dd>{formatINR(pkg.price)}</dd></div>
            </dl>

            <div className="pass__travellers">
              <span id="travellers-label">Travellers</span>
              <div className="pass__stepper" role="group" aria-labelledby="travellers-label">
                <button type="button" onClick={() => changeTravellers(-1)} disabled={travellers <= 1} aria-label="Remove a traveller">
                  <MinusIcon size={16} />
                </button>
                <output aria-live="polite">{travellers}</output>
                <button type="button" onClick={() => changeTravellers(1)} disabled={travellers >= pkg.groupSize.max} aria-label="Add a traveller">
                  <PlusIcon size={16} />
                </button>
              </div>
            </div>

            <hr className="perforation pass__perf" />

            <div className="pass__total">
              <span>Total</span>
              <strong><CountUp value={total} format={formatINR} duration={600} /></strong>
            </div>

            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={() => notify('Demo only — bookings and UPI payments are not live yet.')}
            >
              Book this package
            </Button>
            <Button
              as={Link}
              to={`/group-request?destination=${encodeURIComponent(pkg.title)}`}
              variant="outline"
              fullWidth
              icon={<GavelIcon size={16} />}
            >
              Get competing quotes instead
            </Button>

            <p className="pass__note">Free cancellation up to 7 days before departure.</p>
          </div>
        </aside>
      </div>

      {/* ============================================
          RELATED
          ============================================ */}
      {related.length > 0 && (
        <section className="section trip__related">
          <div className="container">
            <div className="section__head">
              <span className="eyebrow">You might also like</span>
              <h2 className="section__title">More trips to <span className="accent-italic">explore</span></h2>
            </div>
            <div className="trip__related-grid">
              {related.map((p, i) => <PackageCard key={p.id} pkg={p} revealDelay={i * 110} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
