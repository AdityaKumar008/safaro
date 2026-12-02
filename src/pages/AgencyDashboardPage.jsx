// ============================================
// 01. IMPORTS
// ============================================
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import SmartImage from '../components/ui/SmartImage';
import { CountUpText } from '../components/ui/CountUp';
import { packages, liveRequests, activeGroupRequest, groupMembers, demoUsers } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { formatINR } from '../utils/format';
import {
  UsersIcon,
  WalletIcon,
  RouteIcon,
  MapPinIcon,
  CalendarIcon,
  ClockIcon,
  PlusIcon,
  StarIcon,
  SendIcon,
  PencilIcon,
  GavelIcon,
} from '../components/icons';
import './AgencyDashboardPage.css';

// ============================================
// 02. MOCK DASHBOARD DATA
// ============================================
// Stat tiles are derived from the same listings and leads the tabs show,
// so the numbers on the page always agree with each other.
function buildStats(listings, leads) {
  const reviews = listings.reduce((sum, p) => sum + p.reviews, 0);
  const avgRating = reviews
    ? listings.reduce((sum, p) => sum + p.rating * p.reviews, 0) / reviews
    : 0;
  const bookings = listings.reduce((sum, p) => sum + p.bookings, 0);
  const openLeads = leads.filter((l) => l.status !== 'accepted').length;
  const won = leads.length - openLeads;

  return [
    { label: 'Active listings', value: String(listings.length), icon: <RouteIcon size={18} />, note: `${bookings.toLocaleString('en-IN')} bookings all-time` },
    { label: 'Open leads', value: String(openLeads), icon: <UsersIcon size={18} />, note: `${won} quote${won === 1 ? '' : 's'} won` },
    { label: 'Revenue (Nov)', value: '₹1.8L', icon: <WalletIcon size={18} />, note: 'sample · after commission' },
    { label: 'Avg. rating', value: avgRating.toFixed(1), icon: <StarIcon size={18} />, note: `from ${reviews.toLocaleString('en-IN')} reviews` },
  ];
}

const paidSoFar = groupMembers.filter((m) => m.status === 'paid').length;

const LEADS = [
  {
    id: 'GRP-001',
    destination: activeGroupRequest.destination,
    pax: activeGroupRequest.groupSize,
    budget: activeGroupRequest.budgetPerPerson,
    dates: activeGroupRequest.dates,
    bids: 3,
    note: `${paidSoFar} of ${activeGroupRequest.groupSize} travellers have already paid their share`,
    status: 'accepted',
  },
  ...liveRequests.slice(0, 3).map((r, i) => ({
    id: r.id,
    destination: r.destination,
    pax: r.pax,
    budget: r.budget,
    dates: ['May 29 – Jun 4, 2027', 'Jul 17 – Jul 24, 2027', 'Jan 9 – Jan 14, 2027'][i],
    bids: r.bids,
    note: `Bidding closes in ${r.closesIn.toLowerCase()}`,
    status: i === 0 ? 'new' : 'open',
  })),
];

const STATUS_CONFIG = {
  new: { label: 'New lead', variant: 'primary' },
  open: { label: 'Open for bids', variant: 'warning' },
  accepted: { label: 'Your quote won', variant: 'success' },
};

// ============================================
// 03. COMPONENT
// ============================================
export default function AgencyDashboardPage() {
  const { user, isAgency } = useAuth();
  const { notify } = useToast();
  const [activeTab, setActiveTab] = useState('leads'); // leads | listings

  const agencyName = isAgency ? user.name : demoUsers.agency.name;
  const ownListings = packages.filter((p) => p.agency === agencyName);
  // A freshly "signed-up" demo agency has no listings — show samples instead
  const listings = ownListings.length ? ownListings : packages.slice(0, 4);
  const stats = buildStats(listings, LEADS);
  const demo = (msg) => notify(`Demo only — ${msg}`);

  return (
    <div className="dash page">
      <div className="container">
        {/* Header */}
        <header className="dash__header" data-reveal>
          <div>
            <span className="eyebrow eyebrow--coral">Agency dashboard · demo</span>
            <h1 className="page-title">
              Namaste, <span className="accent-italic">{agencyName}</span>
            </h1>
            <p className="page-lede">Manage your packages and bid on custom trip requests from travellers.</p>
          </div>
          <Button variant="primary" icon={<PlusIcon size={16} />} onClick={() => demo('the package builder isn’t live yet.')}>
            Add new package
          </Button>
        </header>

        {!isAgency && (
          <p className="dash__preview-note">
            You&apos;re previewing the dashboard with a sample agency.{' '}
            <Link to="/signup?role=agency">Sign up as an agency</Link> to see your own name here.
          </p>
        )}

        {/* Stats */}
        <ul className="dash__stats">
          {stats.map((stat, i) => (
            <li key={stat.label} className="dash__stat" data-reveal style={{ '--reveal-delay': `${i * 90}ms` }}>
              <span className="dash__stat-icon">{stat.icon}</span>
              <span className="dash__stat-value"><CountUpText text={stat.value} /></span>
              <span className="dash__stat-label">{stat.label}</span>
              <span className="dash__stat-note">{stat.note}</span>
            </li>
          ))}
        </ul>

        {/* Tabs */}
        <div className="dash__tabs" role="tablist" aria-label="Dashboard sections">
          <button
            type="button"
            role="tab"
            id="tab-leads"
            aria-selected={activeTab === 'leads'}
            aria-controls="panel-leads"
            className="dash__tab"
            onClick={() => setActiveTab('leads')}
          >
            <GavelIcon size={16} /> Trip requests <span className="dash__tab-count">{LEADS.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            id="tab-listings"
            aria-selected={activeTab === 'listings'}
            aria-controls="panel-listings"
            className="dash__tab"
            onClick={() => setActiveTab('listings')}
          >
            <RouteIcon size={16} /> My listings <span className="dash__tab-count">{listings.length}</span>
          </button>
        </div>

        {/* Leads */}
        {activeTab === 'leads' && (
          <div className="dash__leads" role="tabpanel" id="panel-leads" aria-labelledby="tab-leads">
            {LEADS.map((lead, i) => {
              const status = STATUS_CONFIG[lead.status];
              return (
                <article key={lead.id} className="lead" data-reveal style={{ '--reveal-delay': `${i * 90}ms` }}>
                  <div className="lead__id mono">{lead.id}</div>
                  <div className="lead__main">
                    <div className="lead__top">
                      <h3>{lead.destination}</h3>
                      <Badge variant={status.variant} size="sm">{status.label}</Badge>
                    </div>
                    <div className="lead__meta">
                      <span><UsersIcon size={14} /> {lead.pax} travellers</span>
                      <span><CalendarIcon size={14} /> {lead.dates}</span>
                      <span><WalletIcon size={14} /> {formatINR(lead.budget)} / person</span>
                      <span><GavelIcon size={14} /> {lead.bids} {lead.bids === 1 ? 'bid' : 'bids'} so far</span>
                    </div>
                    <p className="lead__note"><ClockIcon size={13} /> {lead.note}</p>
                  </div>
                  <div className="lead__action">
                    {lead.status === 'accepted' ? (
                      <Button variant="outline" onClick={() => demo('booking confirmation isn’t live yet.')}>
                        View booking
                      </Button>
                    ) : (
                      <Button variant="ink" icon={<SendIcon size={15} />} onClick={() => demo('proposals can’t be sent yet.')}>
                        Send proposal
                      </Button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Listings */}
        {activeTab === 'listings' && (
          <div className="dash__listings" role="tabpanel" id="panel-listings" aria-labelledby="tab-listings">
            {listings.map((pkg, i) => (
              <article key={pkg.id} className="listing" data-reveal style={{ '--reveal-delay': `${i * 90}ms` }}>
                <SmartImage src={pkg.image} alt={pkg.title} className="listing__img" />
                <div className="listing__body">
                  <span className="mono listing__code">{pkg.code}</span>
                  <h3><Link to={`/trip/${pkg.id}`}>{pkg.title}</Link></h3>
                  <span className="listing__region"><MapPinIcon size={13} /> {pkg.region}</span>
                </div>
                <dl className="listing__stats">
                  <div><dt>Fare / pp</dt><dd>{formatINR(pkg.price)}</dd></div>
                  <div><dt>Bookings</dt><dd>{pkg.bookings.toLocaleString('en-IN')}</dd></div>
                  <div><dt>Rating</dt><dd>{pkg.rating}</dd></div>
                </dl>
                <Button variant="outline" size="sm" icon={<PencilIcon size={14} />} onClick={() => demo('editing listings isn’t live yet.')}>
                  Edit
                </Button>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
