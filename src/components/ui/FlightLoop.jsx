// ============================================
// 01. IMPORTS
// ============================================
import { useId } from 'react';
import './FlightLoop.css';

// ============================================
// 02. SHAPES
// ============================================
// The logo's "limitless" loop as a figure-of-eight flight route
const LOOP =
  'M300 200 C350 118 520 96 522 200 C524 304 352 284 300 200 ' +
  'C248 116 78 96 78 200 C78 304 250 282 300 200 Z';

// The logo's aeroplane, pointing right (24×24 box)
const PLANE =
  'M21.5 12c0-.8-.7-1.4-1.5-1.4h-5.2L10.2 3.5H8.4l2.3 7.1H6.1L4.4 8.4H3l1 3.6-1 3.6h1.4' +
  'l1.7-2.2h4.6l-2.3 7.1h1.8l4.6-7.1H20c.8 0 1.5-.6 1.5-1.4z';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// ============================================
// 03. COMPONENT — a dotted ∞ route with a plane flying round it
// Decorative (aria-hidden). With reduced motion the plane stays put.
// tone: "brand" (navy → teal, for light areas) | "light" (for dark bands)
// ============================================
export default function FlightLoop({ tone = 'brand', duration = 16, className = '' }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const routeId = `loop-route-${uid}`;
  const gradId = `loop-grad-${uid}`;
  const still = prefersReducedMotion();

  return (
    <svg
      className={`flight-loop flight-loop--${tone} ${className}`}
      viewBox="0 0 600 400"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" className="flight-loop__stop-a" />
          <stop offset="0.5" className="flight-loop__stop-b" />
          <stop offset="1" className="flight-loop__stop-c" />
        </linearGradient>
      </defs>

      {/* soft halo under the route */}
      <path id={routeId} className="flight-loop__halo" d={LOOP} />
      {/* the dotted route itself — dots march along it */}
      <path className="flight-loop__route" d={LOOP} stroke={`url(#${gradId})`} />

      <g className="flight-loop__plane">
        {still ? (
          <animateMotion dur="0.01s" fill="freeze" keyPoints="0.12;0.12" keyTimes="0;1" calcMode="linear" rotate="auto">
            <mpath href={`#${routeId}`} />
          </animateMotion>
        ) : (
          <animateMotion dur={`${duration}s`} repeatCount="indefinite" rotate="auto">
            <mpath href={`#${routeId}`} />
          </animateMotion>
        )}
        <path d={PLANE} transform="translate(-15 -15) scale(1.25)" />
      </g>
    </svg>
  );
}
