// ============================================
// 01. IMPORTS
// ============================================
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import { WalletIcon, CheckCircleIcon, ClockIcon, BellIcon } from '../icons';
import CountUp from '../ui/CountUp';
import { formatINR, percent as toPercent } from '../../utils/format';
import './PaymentTracker.css';

// ============================================
// 02. COMPONENT
// `share` = per-person price of the accepted proposal.
// ============================================
export default function PaymentTracker({ members, share, onNudge }) {
  const paidMembers = members.filter((m) => m.status === 'paid');
  const pendingMembers = members.filter((m) => m.status !== 'paid');
  const total = share * members.length;
  const collected = share * paidMembers.length;
  const pct = toPercent(collected, total);
  const complete = members.length > 0 && pendingMembers.length === 0;

  return (
    <section className="tracker" aria-labelledby="tracker-title" data-reveal>
      {/* Header */}
      <div className="tracker__header">
        <div className="tracker__title">
          <WalletIcon size={20} />
          <h3 id="tracker-title">Group payment status</h3>
        </div>
        <Badge variant={complete ? 'success' : 'warning'}>
          <CountUp value={pct} format={(n) => `${Math.round(n)}% collected`} duration={800} />
        </Badge>
      </div>

      {/* Seats — one per traveller */}
      <ul className="tracker__seats">
        {members.map((member, i) => (
          <li
            key={member.id}
            className={`tracker__seat tracker__seat--${member.status}`}
            data-reveal="zoom"
            style={{ '--reveal-delay': `${150 + i * 70}ms` }}
          >
            <span className="tracker__seat-no">Seat {String(i + 1).padStart(2, '0')}</span>
            <Avatar name={member.name} size={52} status={member.status} />
            <span className="tracker__seat-name">
              {member.name.split(' ')[0]}
              {member.isYou && <em> (you)</em>}
            </span>
            <span className="tracker__seat-status">{member.status === 'paid' ? 'Paid' : 'Pending'}</span>
          </li>
        ))}
      </ul>

      {/* Rail-track progress */}
      <div
        className="tracker__track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        aria-label="Share of the trip cost collected"
      >
        <div className="tracker__fill" style={{ width: `${pct}%` }} />
        <span className="tracker__engine" style={{ left: `${pct}%` }} />
      </div>

      {/* Stats */}
      <div className="tracker__stats">
        <div>
          <span className="tracker__stat-value"><CountUp value={collected} format={formatINR} /></span>
          <span className="tracker__stat-label">collected of {formatINR(total)}</span>
        </div>
        <div>
          <span className="tracker__stat-value"><CountUp value={paidMembers.length} format={(n) => `${Math.round(n)}/${members.length}`} duration={800} /></span>
          <span className="tracker__stat-label">travellers paid</span>
        </div>
        <div>
          <span className="tracker__stat-value"><CountUp value={share} format={formatINR} /></span>
          <span className="tracker__stat-label">per person</span>
        </div>
      </div>

      {/* Pending list */}
      {pendingMembers.length > 0 && (
        <div className="tracker__pending">
          <h4>
            <ClockIcon size={14} />
            Waiting on {pendingMembers.length} {pendingMembers.length === 1 ? 'person' : 'people'}
          </h4>
          <ul>
            {pendingMembers.map((member) => (
              <li key={member.id}>
                <span>
                  {member.name}
                  {member.isYou && <em> (you)</em>}
                </span>
                {!member.isYou && (
                  <button type="button" className="tracker__nudge" onClick={() => onNudge?.(member)}>
                    <BellIcon size={13} /> Send reminder
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {complete && (
        <div className="tracker__complete">
          <CheckCircleIcon size={16} />
          Everyone has paid — the booking is confirmed with the agency.
        </div>
      )}
    </section>
  );
}
