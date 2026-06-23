// ============================================
// 01. IMPORTS
// ============================================
import { useParams, Link, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import { packages } from '../data/mockData';
import {
  MapPinIcon,
  ClockIcon,
  UsersIcon,
  StarIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
  ArrowRightIcon,
  MountainIcon,
} from '../components/icons';
import './TripDetailPage.css';

// ============================================
// 02. STATIC SAMPLE ITINERARY (per-day breakdown)
// ============================================
const SAMPLE_ITINERARY = [
  { day: 1, title: 'Arrival & Acclimatization', text: 'Arrive at base point, orientation briefing, short local walk to adjust to altitude.' },
  { day: 2, title: 'Scenic Drive to Core Region', text: 'Long scenic drive through mountain passes with photo stops at key viewpoints.' },
  { day: 3, title: 'Local Exploration', text: 'Explore villages, monasteries, or landmarks specific to the region with a local guide.' },
  { day: 4, title: 'Adventure Activity Day', text: 'Optional trekking, lake visit, or cultural immersion activity included in the package.' },
  { day: 5, title: 'Free Day / Buffer', text: 'Buffer day for weather delays or extra leisure time at your own pace.' },
  { day: 6, title: 'Return Journey', text: 'Begin return journey with stops at remaining points of interest.' },
];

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
  const navigate = useNavigate();
  const pkg = packages.find((p) => p.id === tripId) ?? packages[0];

  return (
    <div className="trip-detail">
      {/* Hero image */}
      <div className="trip-detail__hero">
        <img src={pkg.image} alt={pkg.title} />
        <div className="trip-detail__hero-overlay" />
      </div>

      <div className="container trip-detail__body">
        {/* Header block */}
        <div className="trip-detail__header">
          <div className="trip-detail__region">
            <MapPinIcon size={15} />
            {pkg.region}
          </div>
          <h1>{pkg.title}</h1>

          <div className="trip-detail__meta-row">
            <span className="trip-detail__meta-item">
              <ClockIcon size={15} />
              {pkg.duration}
            </span>
            <span className="trip-detail__meta-item">
              <UsersIcon size={15} />
              {pkg.groupSize}
            </span>
            <Badge variant={DIFFICULTY_VARIANT[pkg.difficulty]}>{pkg.difficulty}</Badge>
            <span className="trip-detail__meta-item">
              <StarIcon size={15} className="trip-detail__star" />
              {pkg.rating} ({pkg.reviews} reviews)
            </span>
          </div>

          <div className="trip-detail__tags">
            {pkg.tags.map((tag) => (
              <Badge key={tag} variant="neutral">{tag}</Badge>
            ))}
          </div>
        </div>

        <div className="trip-detail__grid">
          {/* Main content */}
          <div className="trip-detail__main">
            <section className="trip-detail__section">
              <h2>About this trip</h2>
              <p>
                Experience {pkg.region} on a {pkg.duration.toLowerCase()} journey designed for
                groups of {pkg.groupSize.toLowerCase()}. This {pkg.difficulty.toLowerCase()}-grade
                trip is run by {pkg.agency}, a verified operator with strong traveller ratings.
                Perfect for friend groups, college trip clubs, or anyone looking to split a
                well-planned itinerary without the usual coordination hassle.
              </p>
            </section>

            <section className="trip-detail__section">
              <h2>Day-wise Itinerary</h2>
              <div className="trip-detail__itinerary">
                {SAMPLE_ITINERARY.map((item) => (
                  <div key={item.day} className="trip-detail__itinerary-item">
                    <div className="trip-detail__itinerary-day">Day {item.day}</div>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="trip-detail__section">
              <h2>What's Included</h2>
              <ul className="trip-detail__inclusions">
                {['Accommodation', 'All meals', 'Private transport', 'Permits & entry fees', 'Local guide'].map((item) => (
                  <li key={item}>
                    <CheckCircleIcon size={16} className="trip-detail__check" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sticky booking sidebar */}
          <div className="trip-detail__sidebar">
            <Card padding="lg" className="trip-detail__booking-card">
              <div className="trip-detail__price-block">
                <span className="trip-detail__price">₹{pkg.price.toLocaleString('en-IN')}</span>
                <span className="trip-detail__price-label">per person</span>
              </div>

              <div className="trip-detail__agency-block">
                <ShieldCheckIcon size={16} className="trip-detail__verified-icon" />
                <span>Hosted by <strong>{pkg.agency}</strong></span>
              </div>

              <Button variant="accent" fullWidth size="lg">
                Book This Package
              </Button>
              <Button
                variant="outline"
                fullWidth
                icon={<ArrowRightIcon size={16} />}
                iconPosition="right"
                onClick={() => navigate('/group-request')}
              >
                Planning with a group instead?
              </Button>

              <p className="trip-detail__sidebar-note">
                <MountainIcon size={13} />
                Free cancellation up to 7 days before departure
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}