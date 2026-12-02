// ============================================
// 01. IMPORTS
// ============================================
import { useId } from 'react';
import './Logo.css';

// ============================================
// 02. COMPONENT — sun over a mountain, inside a coral seal
// ============================================
export default function Logo({ size = 32, withWord = true, className = '' }) {
  const clipId = `logo-${useId().replace(/[^a-zA-Z0-9-_]/g, '')}`;

  return (
    <span className={`logo ${className}`}>
      <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className="logo__mark">
        <defs>
          <clipPath id={clipId}>
            <circle cx="16" cy="16" r="15" />
          </clipPath>
          <linearGradient id={`${clipId}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#E85A2E" />
            <stop offset="1" stopColor="#F4A23A" />
          </linearGradient>
        </defs>
        <circle cx="16" cy="16" r="15" fill={`url(#${clipId}-sky)`} />
        <g clipPath={`url(#${clipId})`}>
          <circle className="logo__sun" cx="20.5" cy="12.5" r="5" fill="#FFD27A" />
          <path d="M-1 27 L10 14.5 L15.5 20.5 L20 16 L33 27 V33 H-1Z" fill="#0E5A5C" />
          <path d="M10 14.5 L12.7 17.5 L11.1 17 L9.4 18.3 L8.1 16.7Z" fill="#F2F7F5" />
        </g>
        <circle cx="16" cy="16" r="15" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
      </svg>
      {withWord && <span className="logo__word">Safaro</span>}
    </span>
  );
}
