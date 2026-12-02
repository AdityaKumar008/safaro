// ============================================
// 01. IMPORTS
// ============================================
import './Button.css';

// ============================================
// 02. COMPONENT
// ============================================
export default function Button({
  children,
  variant = 'primary', // primary | ink | accent | outline | ghost
  size = 'md', // sm | md | lg
  icon = null,
  iconPosition = 'left', // left | right
  fullWidth = false,
  as = 'button',
  className = '',
  type,
  ...props
}) {
  const Tag = as;
  const classes = [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth ? 'btn--full' : '',
    className,
  ].filter(Boolean).join(' ');

  // Native <button>s default to type="submit", which made any Button
  // inside a form submit it by accident. Default to "button" instead.
  const typeProp = Tag === 'button' ? { type: type ?? 'button' } : {};

  return (
    <Tag className={classes} {...typeProp} {...props}>
      {icon && iconPosition === 'left' && <span className="btn__icon" aria-hidden="true">{icon}</span>}
      <span className="btn__label">{children}</span>
      {icon && iconPosition === 'right' && <span className="btn__icon" aria-hidden="true">{icon}</span>}
    </Tag>
  );
}
