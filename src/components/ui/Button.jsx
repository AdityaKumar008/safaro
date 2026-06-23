// ============================================
// 01. IMPORTS
// ============================================
import './Button.css';

// ============================================
// 02. COMPONENT
// ============================================
export default function Button({
  children,
  variant = 'primary', // primary | accent | outline | ghost
  size = 'md', // sm | md | lg
  icon = null,
  iconPosition = 'left', // left | right
  fullWidth = false,
  as = 'button',
  ...props
}) {
  const Tag = as;
  const classes = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth ? 'btn--full' : '',
  ].filter(Boolean).join(' ');

  return (
    <Tag className={classes} {...props}>
      {icon && iconPosition === 'left' && <span className="btn__icon">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="btn__icon">{icon}</span>}
    </Tag>
  );
}