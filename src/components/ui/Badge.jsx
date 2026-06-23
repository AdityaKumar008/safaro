// ============================================
// 01. IMPORTS
// ============================================
import './Badge.css';

// ============================================
// 02. COMPONENT
// ============================================
export default function Badge({
  children,
  variant = 'neutral', // neutral | success | warning | danger | accent | primary
  icon = null,
  size = 'md', // sm | md
}) {
  const classes = ['badge', `badge--${variant}`, `badge--${size}`].join(' ');

  return (
    <span className={classes}>
      {icon && <span className="badge__icon">{icon}</span>}
      {children}
    </span>
  );
}