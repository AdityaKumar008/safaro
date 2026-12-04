// ============================================
// 01. IMPORTS
// ============================================
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProposalCard from '../components/trip/ProposalCard';
import Button from '../components/ui/Button';
import { proposals, activeGroupRequest } from '../data/mockData';
import { formatINR } from '../utils/format';
import { MapPinIcon, CalendarIcon, UsersIcon, WalletIcon, ArrowRightIcon, StarIcon } from '../components/icons';
import './ProposalComparisonPage.css';

// ============================================
// 02. COMPONENT
// (static demo — always shows the sample request GRP-001)
// ============================================
export default function ProposalComparisonPage() {
  const navigate = useNavigate();
  const [acceptedId, setAcceptedId] = useState(null);
  const { groupSize } = activeGroupRequest;

  // Lowest price-per-person is flagged as best fare
  const lowestPrice = Math.min(...proposals.map((p) => p.pricePerPerson));
  const accepted = proposals.find((p) => p.id === acceptedId) ?? null;

  function handleAccept(proposal) {
    // Clicking the selected quote again un-selects it
    setAcceptedId((current) => (current === proposal.id ? null : proposal.id));
  }

  function handleContinue() {
    // Pass the chosen proposal along, so the payment page shows the right agency + price
    navigate(`/payment-tracker/${activeGroupRequest.id}`, { state: { proposalId: acceptedId } });
  }

  return (
    <div className={`compare page ${accepted ? 'compare--has-bar' : ''}`}>
      <div className="container">
        {/* Header */}
        <header className="compare__header" data-reveal>
          <span className="eyebrow eyebrow--brand">{activeGroupRequest.id.toUpperCase()} · Compare proposals</span>
          <h1 className="page-title">
            {proposals.length} agencies want <span className="accent-italic">your trip.</span>
          </h1>

          <ul className="compare__summary">
            <li><MapPinIcon size={15} /> {activeGroupRequest.destination}</li>
            <li><CalendarIcon size={15} /> {activeGroupRequest.dates}</li>
            <li><UsersIcon size={15} /> {groupSize} travellers</li>
            <li><WalletIcon size={15} /> Budget {formatINR(activeGroupRequest.budgetPerPerson)} / person</li>
          </ul>
        </header>

        {/* At-a-glance table */}
        <div className="compare__table-wrap" data-reveal style={{ '--reveal-delay': '100ms' }}>
          <table className="compare__table">
            <caption className="visually-hidden">Proposals at a glance</caption>
            <thead>
              <tr>
                <th scope="col">Agency</th>
                <th scope="col">Per person</th>
                <th scope="col">Group total</th>
                <th scope="col">vs. budget</th>
                <th scope="col">Inclusions</th>
                <th scope="col">Rating</th>
                <th scope="col">Replied in</th>
              </tr>
            </thead>
            <tbody>
              {proposals.map((p) => {
                const diff = p.pricePerPerson - activeGroupRequest.budgetPerPerson;
                return (
                  <tr key={p.id} className={p.id === acceptedId ? 'is-selected' : ''}>
                    <th scope="row">{p.agency.name}</th>
                    <td className={p.pricePerPerson === lowestPrice ? 'is-best' : ''}>{formatINR(p.pricePerPerson)}</td>
                    <td>{formatINR(p.pricePerPerson * groupSize)}</td>
                    <td className={diff > 0 ? 'is-over' : 'is-under'}>
                      {diff > 0 ? `+${formatINR(diff)}` : `−${formatINR(Math.abs(diff))}`}
                    </td>
                    <td>{p.inclusions.length} items</td>
                    <td><StarIcon size={13} className="compare__star" /> {p.rating}</td>
                    <td>{p.responseTime}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Proposal slips */}
        <div className="compare__grid">
          {proposals.map((proposal, i) => (
            <ProposalCard
              key={proposal.id}
              revealDelay={i * 120}
              proposal={proposal}
              groupSize={groupSize}
              isBestValue={proposal.pricePerPerson === lowestPrice}
              isSelected={proposal.id === acceptedId}
              onAccept={handleAccept}
            />
          ))}
        </div>
      </div>

      {/* Sticky confirmation bar */}
      {accepted && (
        <div className="compare__bar" role="region" aria-label="Selected proposal">
          <div className="container compare__bar-inner">
            <p>
              <span className="mono">Your pick</span>
              <strong>{accepted.agency.name}</strong> at {formatINR(accepted.pricePerPerson)} / person
            </p>
            <Button variant="accent" size="lg" onClick={handleContinue} icon={<ArrowRightIcon size={18} />} iconPosition="right">
              Continue to group payment
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
