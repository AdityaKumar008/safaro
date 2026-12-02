// ============================================
// 01. IMPORTS
// ============================================
import { Link } from 'react-router-dom';
import Badge from '../ui/Badge';
import SmartImage from '../ui/SmartImage';
import { ClockIcon, UsersIcon, StarIcon, ArrowRightIcon } from '../icons';
import { formatINR } from '../../utils/format';
import './PackageCard.css';

// ============================================
// 02. HELPERS
// ============================================
const DIFFICULTY_VARIANT = {
  Easy: 'success',
  Moderate: 'warning',
  Challenging: 'danger',
};

// ============================================
// 03. COMPONENT — a trip package drawn as a ticket stub
// ============================================
export default function PackageCard({ pkg, revealDelay = 0 }) {
  const nights = Math.max(pkg.days - 1, 0);

  return (
    <Link
      to={`/trip/${pkg.id}`}
      className="ticket-link"
      data-tilt="5"
      data-reveal
      style={{ '--reveal-delay': `${revealDelay}ms` }}
      aria-label={`${pkg.title}, ${pkg.region} — ${formatINR(pkg.price)} per person`}>
      <article className="ticket">
        {/* Photo */}
        <div className="ticket__media">
          <SmartImage src={pkg.image} alt={pkg.title} className="ticket__img" />
          <Badge variant={DIFFICULTY_VARIANT[pkg.difficulty] ?? 'neutral'} size="sm" className="ticket__difficulty">
            {pkg.difficulty}
          </Badge>
          <span className="ticket__code">{pkg.code}</span>
        </div>

        {/* Body */}
        <div className="ticket__body">
          <div className="ticket__route" aria-hidden="true">
            <span>{pkg.from}</span>
            <span className="ticket__route-line" />
            <span>{pkg.to}</span>
          </div>

          <h3 className="ticket__title">{pkg.title}</h3>
          <p className="ticket__region">{pkg.region} · {pkg.style}</p>

          <div className="ticket__meta">
            <span><ClockIcon size={14} /> {pkg.days}D / {nights}N</span>
            <span><UsersIcon size={14} /> {pkg.groupSize.min}–{pkg.groupSize.max}</span>
            <span className="ticket__rating">
              <StarIcon size={14} /> {pkg.rating}
              <em>({pkg.reviews})</em>
            </span>
          </div>
        </div>

        {/* Stub */}
        <div className="ticket__stub">
          <div className="ticket__fare">
            <span className="ticket__fare-label">Fare / person</span>
            <span className="ticket__fare-value">{formatINR(pkg.price)}</span>
          </div>
          <span className="ticket__go" aria-hidden="true">
            <ArrowRightIcon size={18} />
          </span>
        </div>
      </article>
    </Link>
  );
}
