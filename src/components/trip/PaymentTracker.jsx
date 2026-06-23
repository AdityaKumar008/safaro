// ============================================
// 01. IMPORTS
// ============================================
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import { WalletIcon, CheckCircleIcon, ClockIcon } from '../icons';
import './PaymentTracker.css';

// ============================================
// 02. COMPONENT
// ============================================
export default function PaymentTracker({ groupRequest, onNudge }) {
  const { members, perPersonShare, totalBudget } = groupRequest;
  const paidMembers = members.filter((m) => m.status === 'paid');
  const pendingMembers = members.filter((m) => m.status === 'pending');
  const collected = paidMembers.length * perPersonShare;
  const percent = Math.round((collected / totalBudget) * 100);

  return (
    <div className="payment-tracker">
      {/* Header */}
      <div className="payment-tracker__header">
        <div className="payment-tracker__title">
          <WalletIcon size={20} />
          <h3>Group Payment Status</h3>
        </div>
        <Badge variant={percent === 100 ? 'success' : 'warning'}>
          {percent}% collected
        </Badge>
      </div>

      {/* Avatar row — the signature element */}
      <div className="payment-tracker__avatars">
        {members.map((member) => (
          <div key={member.id} className="payment-tracker__avatar-item">
            <Avatar name={member.name} size={52} status={member.status} />
            <span className="payment-tracker__member-name">{member.name.split(' ')[0]}</span>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="payment-tracker__bar-track">
        <div className="payment-tracker__bar-fill" style={{ width: `${percent}%` }} />
      </div>

      {/* Stats row */}
      <div className="payment-tracker__stats">
        <div className="payment-tracker__stat">
          <span className="payment-tracker__stat-value">₹{collected.toLocaleString('en-IN')}</span>
          <span className="payment-tracker__stat-label">Collected of ₹{totalBudget.toLocaleString('en-IN')}</span>
        </div>
        <div className="payment-tracker__stat">
          <span className="payment-tracker__stat-value">{paidMembers.length}/{members.length}</span>
          <span className="payment-tracker__stat-label">Members paid</span>
        </div>
      </div>

      {/* Pending list with nudge action */}
      {pendingMembers.length > 0 && (
        <div className="payment-tracker__pending">
          <h4>
            <ClockIcon size={14} />
            Waiting on {pendingMembers.length} {pendingMembers.length === 1 ? 'person' : 'people'}
          </h4>
          <ul>
            {pendingMembers.map((member) => (
              <li key={member.id}>
                <span>{member.name}</span>
                <button className="payment-tracker__nudge-btn" onClick={() => onNudge?.(member)}>
                  Send reminder
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {percent === 100 && (
        <div className="payment-tracker__complete">
          <CheckCircleIcon size={16} />
          All members have paid — booking confirmed with the agency.
        </div>
      )}
    </div>
  );
}