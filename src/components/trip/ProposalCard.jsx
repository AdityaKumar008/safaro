// ============================================
// 01. IMPORTS
// ============================================
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { ShieldCheckIcon, ClockIcon, StarIcon, CheckCircleIcon, MapPinIcon } from '../icons';
import { formatINR } from '../../utils/format';
import './ProposalCard.css';

// ============================================
// 02. COMPONENT — an agency's bid, drawn as a quote slip
// ============================================
export default function ProposalCard({
  proposal,
  groupSize = 1,
  isBestValue = false,
  isSelected = false,
  onAccept,
  revealDelay = 0,
}) {
  const { agency, pricePerPerson, itinerarySummary, inclusions, responseTime, rating } = proposal;
  const total = pricePerPerson * groupSize;

  const classes = [
    'quote',
    isBestValue ? 'quote--best' : '',
    isSelected ? 'quote--selected' : '',
  ].filter(Boolean).join(' ');

  return (
    <article
      className={classes}
      data-tilt="3"
      data-reveal
      style={{ '--reveal-delay': `${revealDelay}ms` }}
      aria-label={`Proposal from ${agency.name}`}
    >
      {isBestValue && <span className="quote__ribbon">Best fare</span>}

      {/* Agency header */}
      <header className="quote__header">
        <div>
          <h3 className="quote__agency">{agency.name}</h3>
          <div className="quote__agency-meta">
            {agency.verified && (
              <span className="quote__verified">
                <ShieldCheckIcon size={14} /> Verified
              </span>
            )}
            <span><MapPinIcon size={13} /> {agency.city}</span>
          </div>
        </div>
        <span className="quote__rating" aria-label={`Rated ${rating} out of 5`}>
          <StarIcon size={14} /> {rating}
        </span>
      </header>

      {/* Price */}
      <div className="quote__price">
        <span className="quote__price-label">Quoted fare / person</span>
        <span className="quote__price-value">{formatINR(pricePerPerson)}</span>
        <span className="quote__price-sub">
          {formatINR(total)} for {groupSize} {groupSize === 1 ? 'traveller' : 'travellers'}
        </span>
      </div>

      <hr className="perforation" />

      <p className="quote__summary">{itinerarySummary}</p>

      <ul className="quote__inclusions">
        {inclusions.map((item) => (
          <li key={item}>
            <CheckCircleIcon size={14} />
            {item}
          </li>
        ))}
      </ul>

      <footer className="quote__footer">
        <span className="quote__response">
          <ClockIcon size={13} /> Replied in {responseTime}
        </span>
        <Button
          variant={isSelected ? 'ink' : isBestValue ? 'primary' : 'outline'}
          fullWidth
          onClick={() => onAccept?.(proposal)}
          aria-pressed={isSelected}
          icon={isSelected ? <CheckCircleIcon size={16} /> : null}
        >
          {isSelected ? 'Selected' : 'Accept this quote'}
        </Button>
      </footer>

      {isSelected && (
        <Badge variant="ink" size="sm" className="quote__selected-tag">Your pick</Badge>
      )}
    </article>
  );
}
