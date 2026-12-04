// ============================================
// 01. IMPORTS
// ============================================
import './Badge.css';

// ============================================
// 02. COMPONENT
// ============================================
export default function Badge({
  children,
  variant = 'neutral', // neutral | ink | primary | accent | ocean | success | warning | danger
  icon = null,
  size = 'md', // sm | md
  className = '', // previously ignored — positioning classes never applied
}) {
  const classes = ['badge', `badge--${variant}`, `badge--${size}`, className]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes}>
      {icon && <span className="badge__icon" aria-hidden="true">{icon}</span>}
      {children}
    </span>
  );
}
