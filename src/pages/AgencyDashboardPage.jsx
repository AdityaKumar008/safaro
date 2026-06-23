// ============================================
// 01. IMPORTS
// ============================================
import { useState } from 'react';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { packages, activeGroupRequest } from '../data/mockData';
import {
  TrendingUpIcon,
  UsersIcon,
  WalletIcon,
  RouteIcon,
  MapPinIcon,
  CalendarIcon,
  ClockIcon,
  PlusIcon,
  StarIcon,
} from '../components/icons';
import './AgencyDashboardPage.css';

// ============================================
// 02. MOCK STATS + INCOMING LEADS
// ============================================
const STATS = [
  { label: 'Active Listings', value: '12', icon: <RouteIcon size={18} /> },
  { label: 'Pending Leads', value: '7', icon: <UsersIcon size={18} /> },
  { label: 'This Month Revenue', value: '₹1.8L', icon: <WalletIcon size={18} /> },
  { label: 'Avg. Rating', value: '4.8', icon: <StarIcon size={18} /> },
];

const INCOMING_LEADS = [
  {
    id: 'lead-1',
    destination: activeGroupRequest.destination,
    groupSize: activeGroupRequest.groupSize,
    budget: activeGroupRequest.perPersonShare,
    dates: activeGroupRequest.dates,
    paidSoFar: 3,
    status: 'awaiting_response',
  },
  {
    id: 'lead-2',
    destination: 'Kashmir Great Lakes Trek',
    groupSize: 8,
    budget: 17500,
    dates: 'Sep 5 - Sep 11, 2026',
    paidSoFar: 0,
    status: 'new',
  },
  {
    id: 'lead-3',
    destination: 'Valley of Flowers Trek',
    groupSize: 5,
    budget: 11800,
    dates: 'Aug 20 - Aug 25, 2026',
    paidSoFar: 5,
    status: 'fully_funded',
  },
];

const STATUS_CONFIG = {
  new: { label: 'New Lead', variant: 'accent' },
  awaiting_response: { label: 'Awaiting Your Response', variant: 'warning' },
  fully_funded: { label: 'Fully Funded — Confirm Now', variant: 'success' },
};

// ============================================
// 03. COMPONENT
// ============================================
export default function AgencyDashboardPage() {
  const [activeTab, setActiveTab] = useState('leads'); // leads | listings

  return (
    <div className="agency-dash">
      <div className="container">
        {/* Header */}
        <div className="agency-dash__header">
          <div>
            <h1>Agency Dashboard</h1>
            <p>Manage your listings and respond to group trip requests.</p>
          </div>
          <Button variant="accent" icon={<PlusIcon size={16} />}>
            Add New Package
          </Button>
        </div>

        {/* Stats grid */}
        <div className="agency-dash__stats">
          {STATS.map((stat) => (
            <Card key={stat.label} padding="md" className="agency-dash__stat-card">
              <div className="agency-dash__stat-icon">{stat.icon}</div>
              <div>
                <span className="agency-dash__stat-value">{stat.value}</span>
                <span className="agency-dash__stat-label">{stat.label}</span>
              </div>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <div className="agency-dash__tabs">
          <button
            className={`agency-dash__tab ${activeTab === 'leads' ? 'agency-dash__tab--active' : ''}`}
            onClick={() => setActiveTab('leads')}
          >
            Incoming Trip Requests
          </button>
          <button
            className={`agency-dash__tab ${activeTab === 'listings' ? 'agency-dash__tab--active' : ''}`}
            onClick={() => setActiveTab('listings')}
          >
            My Listings
          </button>
        </div>

        {/* Leads tab */}
        {activeTab === 'leads' && (
          <div className="agency-dash__leads">
            {INCOMING_LEADS.map((lead) => {
              const statusInfo = STATUS_CONFIG[lead.status];
              return (
                <Card key={lead.id} padding="lg" className="lead-card">
                  <div className="lead-card__main">
                    <div className="lead-card__top">
                      <h3>{lead.destination}</h3>
                      <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
                    </div>
                    <div className="lead-card__meta">
                      <span><MapPinIcon size={14} /> Group request</span>
                      <span><UsersIcon size={14} /> {lead.groupSize} travellers</span>
                      <span><CalendarIcon size={14} /> {lead.dates}</span>
                      <span><WalletIcon size={14} /> ₹{lead.budget.toLocaleString('en-IN')}/person budget</span>
                    </div>
                    <div className="lead-card__commitment">
                      <ClockIcon size={13} />
                      {lead.paidSoFar} of {lead.groupSize} travellers have already committed funds
                    </div>
                  </div>
                  <div className="lead-card__action">
                    <Button variant="primary">Send Proposal</Button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {/* Listings tab */}
        {activeTab === 'listings' && (
          <div className="agency-dash__listings">
            {packages.slice(0, 4).map((pkg) => (
              <Card key={pkg.id} padding="none" className="listing-row">
                <img src={pkg.image} alt={pkg.title} className="listing-row__image" />
                <div className="listing-row__body">
                  <h4>{pkg.title}</h4>
                  <span className="listing-row__region"><MapPinIcon size={13} /> {pkg.region}</span>
                </div>
                <div className="listing-row__stats">
                  <div>
                    <span className="listing-row__stat-value">₹{pkg.price.toLocaleString('en-IN')}</span>
                    <span className="listing-row__stat-label">per person</span>
                  </div>
                  <div>
                    <span className="listing-row__stat-value">{pkg.reviews}</span>
                    <span className="listing-row__stat-label">bookings</span>
                  </div>
                </div>
                <Button variant="outline" size="sm">Edit</Button>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}