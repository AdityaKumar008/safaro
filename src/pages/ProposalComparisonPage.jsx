// ============================================
// 01. IMPORTS
// ============================================
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProposalCard from '../components/trip/ProposalCard';
import Button from '../components/ui/Button';
import { proposals, activeGroupRequest } from '../data/mockData';
import { MapPinIcon, CalendarIcon, UsersIcon } from '../components/icons';
import './ProposalComparisonPage.css';

// ============================================
// 02. COMPONENT
// ============================================
export default function ProposalComparisonPage() {
  const navigate = useNavigate();
  const [acceptedId, setAcceptedId] = useState(null);

  // Lowest price-per-person is flagged as best value
  const lowestPrice = Math.min(...proposals.map((p) => p.pricePerPerson));

  function handleAccept(proposal) {
    setAcceptedId(proposal.id);
  }

  function handleContinue() {
    navigate('/payment-tracker/grp-001');
  }

  return (
    <div className="proposal-page">
      <div className="container">
        {/* Trip summary header */}
        <div className="proposal-page__header">
          <h1>Compare Proposals</h1>
          <p>{proposals.length} agencies responded to your trip request</p>

          <div className="proposal-page__summary">
            <span className="proposal-page__summary-item">
              <MapPinIcon size={15} />
              {activeGroupRequest.destination}
            </span>
            <span className="proposal-page__summary-item">
              <CalendarIcon size={15} />
              {activeGroupRequest.dates}
            </span>
            <span className="proposal-page__summary-item">
              <UsersIcon size={15} />
              {activeGroupRequest.groupSize} travellers
            </span>
          </div>
        </div>

        {/* Proposal grid */}
        <div className="proposal-page__grid">
          {proposals.map((proposal) => (
            <ProposalCard
              key={proposal.id}
              proposal={proposal}
              isBestValue={proposal.pricePerPerson === lowestPrice}
              onAccept={handleAccept}
            />
          ))}
        </div>

        {/* Confirmation bar when one is accepted */}
        {acceptedId && (
          <div className="proposal-page__confirm-bar">
            <div>
              <strong>Proposal accepted.</strong> Next, your group pays their individual shares.
            </div>
            <Button variant="accent" size="lg" onClick={handleContinue}>
              Continue to Group Payment
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}