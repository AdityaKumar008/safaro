// ============================================
// 01. IMPORTS
// ============================================
import './Card.css';

// ============================================
// 02. COMPONENT
// ============================================
export default function Card({
  children,
  hoverable = false,
  padding = 'md', // none | sm | md | lg
  className = '',
  ...props
}) {
  const classes = [
    'card',
    hoverable ? 'card--hoverable' : '',
    `card--pad-${padding}`,
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}