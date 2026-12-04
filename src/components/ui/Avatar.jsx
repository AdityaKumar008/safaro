// ============================================
// 01. IMPORTS
// ============================================
import { initials } from '../../utils/format';
import './Avatar.css';

// ============================================
// 02. HELPERS
// ============================================
// Deterministic colour pick from the brand palette
const PALETTE = ['#14446D', '#088189', '#2E5C9A', '#0C2753', '#1F7A8C', '#5B4B9A'];
function colorForName(name = '') {
  const sum = name.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return PALETTE[sum % PALETTE.length];
}

// ============================================
// 03. COMPONENT
// ============================================
export default function Avatar({
  name = '',
  size = 40,
  status = null, // 'paid' | 'pending' | null
  image = null,
}) {
  const label = status ? `${name} — ${status === 'paid' ? 'paid' : 'payment pending'}` : name;

  return (
    <span
      className={`avatar ${status ? `avatar--${status}` : ''}`}
      style={{ width: size, height: size }}
      title={label}
      role="img"
      aria-label={label}
    >
      {image ? (
        <img src={image} alt="" className="avatar__img" />
      ) : (
        <span
          className="avatar__initials"
          style={{ background: colorForName(name), fontSize: Math.round(size * 0.36) }}
          aria-hidden="true"
        >
          {initials(name)}
        </span>
      )}
      {status === 'paid' && <span className="avatar__check" aria-hidden="true">✓</span>}
    </span>
  );
}
