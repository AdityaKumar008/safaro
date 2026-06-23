// ============================================
// 01. IMPORTS
// ============================================
import './Avatar.css';

// ============================================
// 02. HELPERS
// ============================================
function getInitials(name = '') {
  const parts = name.trim().split(' ');
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

// Deterministic color pick from a small, on-brand palette
const PALETTE = ['#0B5345', '#E8871E', '#146C5A', '#C66E0F', '#2E7D32', '#8A857A'];
function colorForName(name = '') {
  const sum = name.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return PALETTE[sum % PALETTE.length];
}

// ============================================
// 03. COMPONENT
// ============================================
export default function Avatar({
  name,
  size = 40,
  status = null, // 'paid' | 'pending' | null
  image = null,
}) {
  const bg = colorForName(name);

  return (
    <div
      className={`avatar ${status ? `avatar--${status}` : ''}`}
      style={{ width: size, height: size }}
      title={name}
    >
      {image ? (
        <img src={image} alt={name} className="avatar__img" />
      ) : (
        <span
          className="avatar__initials"
          style={{ background: bg, fontSize: size * 0.38 }}
        >
          {getInitials(name)}
        </span>
      )}
      {status === 'paid' && <span className="avatar__check">✓</span>}
    </div>
  );
}