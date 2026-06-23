// ============================================
// 01. IMPORTS
// ============================================
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { ShieldCheckIcon, ClockIcon, StarIcon, CheckCircleIcon } from '../icons';
import './ProposalCard.css';

// ============================================
// 02. COMPONENT
// ============================================
export default function ProposalCard({ proposal, isBestValue = false, onAccept }) {
  const { agency, pricePerPerson, totalPrice, itinerarySummary, inclusions, responseTime, rating } = proposal;

  return (
    <Card padding="lg" className={`proposal-card ${isBestValue ? 'proposal-card--best' : ''}`}>
      {isBestValue && <Badge variant="accent" className="proposal-card__best-tag">Best Value</Badge>}

      {/* Agency header */}
      <div className="proposal-card__header">
        <div className="proposal-card__agency">
          <h3>{agency.name}</h3>
          {agency.verified && (
            <span className="proposal-card__verified">
              <ShieldCheckIcon size={15} />
              Verified
            </span>
          )}
        </div>
        <div className="proposal-card__rating">
          <StarIcon size={14} className="proposal-card__star" />
          {rating}
        </div>
      </div>

      {/* Price */}
      <div className="proposal-card__price-block">
        <span className="proposal-card__price">₹{pricePerPerson.toLocaleString('en-IN')}</span>
        <span className="proposal-card__price-sub">per person · ₹{totalPrice.toLocaleString('en-IN')} total</span>
      </div>

      {/* Itinerary summary */}
      <p className="proposal-card__summary">{itinerarySummary}</p>

      {/* Inclusions */}
      <ul className="proposal-card__inclusions">
        {inclusions.map((item) => (
          <li key={item}>
            <CheckCircleIcon size={14} className="proposal-card__check" />
            {item}
          </li>
        ))}
      </ul>

      {/* Response time */}
      <div className="proposal-card__response-time">
        <ClockIcon size={13} />
        Responded in {responseTime}
      </div>

      {/* Action */}
      <Button
        variant={isBestValue ? 'accent' : 'outline'}
        fullWidth
        onClick={() => onAccept?.(proposal)}
      >
        Accept Proposal
      </Button>
    </Card>
  );
}