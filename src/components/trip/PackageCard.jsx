// ============================================
// 01. IMPORTS
// ============================================
import { Link } from 'react-router-dom';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { MapPinIcon, ClockIcon, UsersIcon, StarIcon } from '../icons';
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
// 03. COMPONENT
// ============================================
export default function PackageCard({ pkg }) {
  return (
    <Link to={`/trip/${pkg.id}`} className="package-card-link">
      <Card hoverable padding="none" className="package-card">
        {/* Image */}
        <div className="package-card__image-wrap">
          <img src={pkg.image} alt={pkg.title} className="package-card__image" />
          <Badge variant={DIFFICULTY_VARIANT[pkg.difficulty] ?? 'neutral'} className="package-card__difficulty">
            {pkg.difficulty}
          </Badge>
        </div>

        {/* Content */}
        <div className="package-card__body">
          <div className="package-card__region">
            <MapPinIcon size={14} />
            <span>{pkg.region}</span>
          </div>

          <h3 className="package-card__title">{pkg.title}</h3>

          <div className="package-card__meta">
            <span className="package-card__meta-item">
              <ClockIcon size={14} />
              {pkg.duration}
            </span>
            <span className="package-card__meta-item">
              <UsersIcon size={14} />
              {pkg.groupSize}
            </span>
          </div>

          <div className="package-card__tags">
            {pkg.tags.slice(0, 2).map((tag) => (
              <Badge key={tag} variant="neutral" size="sm">{tag}</Badge>
            ))}
          </div>

          <div className="package-card__footer">
            <div className="package-card__rating">
              <StarIcon size={14} className="package-card__star" />
              <span>{pkg.rating}</span>
              <span className="package-card__reviews">({pkg.reviews})</span>
            </div>
            <div className="package-card__price">
              <span className="package-card__price-value">₹{pkg.price.toLocaleString('en-IN')}</span>
              <span className="package-card__price-label">per person</span>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}