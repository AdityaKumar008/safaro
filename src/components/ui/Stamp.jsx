// ============================================
// 01. IMPORTS
// ============================================
import { useId } from 'react';
import './Stamp.css';

// ============================================
// 02. COMPONENT — circular "rubber stamp" with text on a ring
// Purely decorative (aria-hidden); always pair with real text nearby.
// ============================================
export default function Stamp({
  text = 'VERIFIED AGENCY • SAFARO • INDIA • ',
  size = 120,
  tone = 'brand', // brand | ocean | ink | sky
  spin = true,
  className = '',
  children,
}) {
  const pathId = `stamp-${useId().replace(/[^a-zA-Z0-9-_]/g, '')}`;

  return (
    <div
      className={`stamp stamp--${tone} ${spin ? 'stamp--spin' : ''} ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 100" className="stamp__ring">
        <defs>
          <path id={pathId} d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="50" cy="50" r="28" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2.4" />
        <text className="stamp__text">
          <textPath href={`#${pathId}`} textLength="230" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="stamp__center">{children}</div>
    </div>
  );
}
