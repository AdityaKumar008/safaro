// ============================================
// 01. IMPORTS
// ============================================
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import PaymentTracker from '../components/trip/PaymentTracker';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Stamp from '../components/ui/Stamp';
import { activeGroupRequest, groupMembers, proposals, getProposalById } from '../data/mockData';
import { useToast } from '../context/ToastContext';
import { formatINR } from '../utils/format';
import {
  MapPinIcon,
  CalendarIcon,
  ShieldCheckIcon,
  WalletIcon,
  CheckCircleIcon,
  ArrowLeftIcon,
} from '../components/icons';
import './PaymentTrackerPage.css';

// ============================================
// 02. COMPONENT
// ============================================
export default function PaymentTrackerPage() {
  const location = useLocation();
  const { notify } = useToast();

  // The proposal accepted on the compare page (falls back to the first one
  // if this page is opened directly). Previously always showed agency #1.
  const accepted = getProposalById(location.state?.proposalId) ?? proposals[0];
  const share = accepted.pricePerPerson;

  const [members, setMembers] = useState(groupMembers);
  const you = members.find((m) => m.isYou);
  const youPaid = you?.status === 'paid';
  const allPaid = members.every((m) => m.status === 'paid');

  // Simulates the current traveller paying their own share (demo only)
  function handlePayMyShare() {
    if (youPaid) return;
    setMembers((prev) => prev.map((m) => (m.isYou ? { ...m, status: 'paid' } : m)));
    notify(`Demo payment of ${formatINR(share)} recorded — no real money moved.`, 'success');
  }

  function handleNudge(member) {
    notify(`Reminder sent to ${member.name.split(' ')[0]} (demo).`);
  }

  return (
    <div className="pay page">
      <div className="container">
        <Link to={`/proposals/${activeGroupRequest.id}`} className="pay__back">
          <ArrowLeftIcon size={15} /> Back to proposals
        </Link>

        <div className="pay__layout">
          {/* Main column */}
          <div className="pay__main">
            <header className="pay__header" data-reveal>
              <Badge variant={allPaid ? 'success' : 'warning'} icon={<WalletIcon size={12} />}>
                {allPaid ? 'Fully funded' : 'Collecting payments'}
              </Badge>
              <h1 className="page-title">{activeGroupRequest.destination}</h1>
              <div className="pay__meta">
                <span><MapPinIcon size={14} /> Organised by {activeGroupRequest.organizer}</span>
                <span><CalendarIcon size={14} /> {activeGroupRequest.dates}</span>
                <span><ShieldCheckIcon size={14} /> {accepted.agency.name}</span>
              </div>
            </header>

            <PaymentTracker members={members} share={share} onNudge={handleNudge} />

            {allPaid && (
              <div className="pay__confirmed">
                <Stamp size={92} tone="ocean" text="CONFIRMED • FULLY FUNDED • " spin={false}>
                  <CheckCircleIcon size={24} />
                </Stamp>
                <div>
                  <h3>Booking confirmed with {accepted.agency.name}</h3>
                  <p>The digital itinerary and trip kit would now go out to everyone in the group.</p>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="pay__aside" data-reveal="right" style={{ '--reveal-delay': '120ms' }}>
            <div className="pay__share">
              <span className="pay__share-label">Your share · {you?.name ?? 'You'}</span>
              <span className="pay__share-value">{formatINR(share)}</span>
              <span className="pay__share-sub">
                {formatINR(share)} × {members.length} travellers = {formatINR(share * members.length)}
              </span>

              <hr className="perforation pay__perf" />

              <Button
                variant={youPaid ? 'ink' : 'primary'}
                fullWidth
                size="lg"
                onClick={handlePayMyShare}
                disabled={youPaid}
                icon={youPaid ? <CheckCircleIcon size={17} /> : null}
              >
                {youPaid ? 'You’ve paid your share' : 'Pay my share via UPI'}
              </Button>
              <p className="pay__share-note">Demo only — no payment gateway is connected.</p>
            </div>

            <div className="pay__agency">
              <ShieldCheckIcon size={18} />
              <div>
                <span>Booking with</span>
                <strong>{accepted.agency.name}</strong>
                <Link to={`/proposals/${activeGroupRequest.id}`}>Change agency</Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
