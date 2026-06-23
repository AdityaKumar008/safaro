// ============================================
// 01. IMPORTS
// ============================================
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Avatar from '../components/ui/Avatar';
import PackageCard from '../components/trip/PackageCard';
import { packages, groupMembers } from '../data/mockData';
import {
  ArrowRightIcon,
  UsersIcon,
  WalletIcon,
  RouteIcon,
  MountainIcon,
  CheckCircleIcon,
  StarIcon,
} from '../components/icons';
import './LandingPage.css';

// ============================================
// 02. STATIC CONTENT
// ============================================
const HOW_IT_WORKS = [
  {
    icon: <UsersIcon size={22} />,
    title: 'Start a group trip',
    text: 'One person creates the trip — destination, dates, budget — and invites friends with a link.',
  },
  {
    icon: <RouteIcon size={22} />,
    title: 'Agencies send proposals',
    text: 'Verified agencies compete with itineraries and pricing. Compare them side by side.',
  },
  {
    icon: <WalletIcon size={22} />,
    title: 'Everyone pays their share',
    text: 'Each person pays their own portion via UPI. No more chasing friends for money.',
  },
  {
    icon: <CheckCircleIcon size={22} />,
    title: 'Booking confirms automatically',
    text: 'Once everyone has paid, the agency confirms — no manual follow-ups needed.',
  },
];

const TRUST_STATS = [
  { value: '3,000+', label: 'Travellers planning trips' },
  { value: '120+', label: 'Verified agencies' },
  { value: '₹2.4 Cr+', label: 'Trips coordinated' },
];

const featuredPackages = packages.slice(0, 3);

// ============================================
// 03. COMPONENT
// ============================================
export default function LandingPage() {
  return (
    <>
      {/* ============================================
          HERO SECTION
          ============================================ */}
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <span className="hero__eyebrow">
              <MountainIcon size={15} />
              Built for group travel in India
            </span>
            <h1 className="hero__title">
              Plan the trip together.<br />
              Split the cost <span className="hero__title-accent">fairly</span>.
            </h1>
            <p className="hero__subtitle">
              Stop chasing friends on WhatsApp for money. Safaro lets your group post a trip
              request, compare agency proposals, and pay individually — with everyone's
              status visible in one place.
            </p>
            <div className="hero__actions">
              <Button as={Link} to="/group-request" variant="accent" size="lg" icon={<ArrowRightIcon size={18} />} iconPosition="right">
                Plan a Group Trip
              </Button>
              <Button as={Link} to="/browse" variant="outline" size="lg">
                Browse Trip Packages
              </Button>
            </div>

            <div className="hero__stats">
              {TRUST_STATS.map((stat) => (
                <div key={stat.label} className="hero__stat">
                  <span className="hero__stat-value">{stat.value}</span>
                  <span className="hero__stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual: mini payment tracker preview */}
          <div className="hero__visual">
            <Card padding="lg" className="hero__preview-card">
              <div className="hero__preview-header">
                <WalletIcon size={18} />
                <span>Spiti Valley Circuit — Group of 6</span>
              </div>
              <div className="hero__preview-avatars">
                {groupMembers.map((m) => (
                  <Avatar key={m.id} name={m.name} size={44} status={m.status} />
                ))}
              </div>
              <div className="hero__preview-bar-track">
                <div className="hero__preview-bar-fill" style={{ width: '67%' }} />
              </div>
              <div className="hero__preview-footer">
                <span><strong>4 of 6</strong> have paid</span>
                <span className="hero__preview-amount">₹14,500 collected</span>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* ============================================
          HOW IT WORKS
          ============================================ */}
      <section className="section how-it-works">
        <div className="container">
          <div className="section__header">
            <h2>How a group trip comes together</h2>
            <p>Four steps, no WhatsApp spreadsheets required.</p>
          </div>

          <div className="how-it-works__grid">
            {HOW_IT_WORKS.map((step, i) => (
              <div key={step.title} className="how-it-works__step">
                <div className="how-it-works__icon">{step.icon}</div>
                <span className="how-it-works__number">{String(i + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          FEATURED PACKAGES
          ============================================ */}
      <section className="section featured-packages">
        <div className="container">
          <div className="section__header section__header--row">
            <div>
              <h2>Popular trips this season</h2>
              <p>Hand-picked packages from verified agencies across India.</p>
            </div>
            <Button as={Link} to="/browse" variant="ghost" icon={<ArrowRightIcon size={16} />} iconPosition="right">
              View all trips
            </Button>
          </div>

          <div className="featured-packages__grid">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          AGENCY CTA BAND
          ============================================ */}
      <section className="agency-cta">
        <div className="container agency-cta__inner">
          <div>
            <span className="agency-cta__eyebrow">
              <StarIcon size={14} />
              For travel agencies
            </span>
            <h2>Get group bookings, not group cancellations</h2>
            <p>
              See committed headcount rise in real time as travellers pay their share —
              before you lock in the itinerary.
            </p>
          </div>
          <Button as={Link} to="/signup" variant="primary" size="lg">
            List Your Agency
          </Button>
        </div>
      </section>
    </>
  );
}