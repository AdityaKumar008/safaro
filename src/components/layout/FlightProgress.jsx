// ============================================
// 01. IMPORTS
// ============================================
import { useEffect, useRef } from 'react';
import { PlaneIcon } from '../icons';
import './FlightProgress.css';

// ============================================
// 02. COMPONENT — scroll progress as a flight
// A dotted route runs along the bottom of the navbar; the logo's
// plane flies along it as you scroll, leaving a navy → teal trail.
// Decorative only (aria-hidden).
// ============================================
export default function FlightProgress() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let frame = 0;

    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      el.style.setProperty('--p', p.toFixed(4));
      el.classList.toggle('flight--airborne', p > 0.005);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="flight" aria-hidden="true">
      <span className="flight__trail" />
      <span className="flight__plane">
        <PlaneIcon size={15} />
      </span>
    </div>
  );
}
