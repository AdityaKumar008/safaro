// ============================================
// 01. IMPORTS
// ============================================
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PaymentTracker from '../components/trip/PaymentTracker';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { activeGroupRequest, proposals } from '../data/mockData';
import {
  MapPinIcon,
  CalendarIcon,
  ShieldCheckIcon,
  WalletIcon,
  ArrowRightIcon,
} from '../components/icons';
import './PaymentTrackerPage.css';

// ============================================
// 02. COMPONENT
// ============================================
export default function PaymentTrackerPage() {
  const navigate = useNavigate();
  const [groupRequest, setGroupRequest] = useState(activeGroupRequest);
  const acceptedAgency = proposals[0].agency; // demo: agency whose proposal was accepted

  // Simulates the current logged-in user paying their own share
  function handlePayMyShare() {
    setGroupRequest((prev) => ({
      ...prev,
      members: prev.members.map((m) =>
        m.name === 'Sanya Kapoor' ? { ...m, status: 'paid' } : m
      ),
    }));
  }

  function handleNudge(member) {
    alert(`Reminder sent to ${member.name} 👋`);
  }

  const allPaid = groupRequest.members.every((m) => m.status === 'paid');

  return (
    <div className="payment-page">
      <div className="container payment-page__inner">
        {/* Main column */}
        <div className="payment-page__main">
          <div className="payment-page__header">
            <Badge variant={allPaid ? 'success' : 'warning'} icon={<WalletIcon size={13} />}>
              {allPaid ? 'Fully Funded' : 'Collecting Payments'}
            </Badge>
            <h1>{groupRequest.destination}</h1>
            <div className="payment-page__meta">
              <span><MapPinIcon size={14} /> Organized by {groupRequest.organizer}</span>
              <span><CalendarIcon size={14} /> {groupRequest.dates}</span>
            </div>
          </div>

          <PaymentTracker groupRequest={groupRequest} onNudge={handleNudge} />

          {allPaid && (
            <Card padding="lg" className="payment-page__confirmed-card">
              <ShieldCheckIcon size={28} className="payment-page__confirmed-icon" />
              <div>
                <h3>Booking confirmed with {acceptedAgency.name}</h3>
                <p>Your trip kit and itinerary will be sent to everyone in the group shortly.</p>
              </div>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="payment-page__sidebar">
          <Card padding="lg">
            <h3>Your Payment</h3>
            <p className="payment-page__your-share">
              ₹{groupRequest.perPersonShare.toLocaleString('en-IN')}
            </p>
            <p className="payment-page__share-label">Your share of the total trip cost</p>

            <Button variant="accent" fullWidth size="lg" onClick={handlePayMyShare}>
              Pay My Share via UPI
            </Button>

            <div className="payment-page__agency-info">
              <ShieldCheckIcon size={15} />
              <span>Booking with <strong>{acceptedAgency.name}</strong></span>
            </div>

            <Button
              variant="ghost"
              fullWidth
              icon={<ArrowRightIcon size={15} />}
              iconPosition="right"
              onClick={() => navigate('/browse')}
            >
              Browse other trips
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}