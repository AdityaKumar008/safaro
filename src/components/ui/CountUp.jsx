// ============================================
// 01. IMPORTS
// ============================================
import { useEffect, useRef, useState } from 'react';
import './CountUp.css';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// ============================================
// 02. COUNT UP
// Counts from 0 the first time it scrolls into view, then glides
// from the old value to the new one whenever `value` changes
// (e.g. the booking total as travellers are added).
// Screen readers get the final value straight away.
// ============================================
export default function CountUp({ value, format = (n) => String(Math.round(n)), duration = 1100, className = '' }) {
  const ref = useRef(null);
  const reduced = prefersReducedMotion();
  const [shown, setShown] = useState(reduced ? value : 0);
  const currentRef = useRef(reduced ? value : 0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      currentRef.current = value;
      setShown(value);
      return undefined;
    }

    let frame = 0;
    let io = null;

    const animate = () => {
      const from = currentRef.current;
      const to = value;
      const t0 = performance.now();
      const step = (t) => {
        const p = Math.min((t - t0) / duration, 1);
        const eased = 1 - (1 - p) ** 3; // ease-out cubic
        const next = p === 1 ? to : from + (to - from) * eased;
        currentRef.current = next;
        setShown(next);
        if (p < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    if (startedRef.current || !('IntersectionObserver' in window)) {
      startedRef.current = true;
      animate();
    } else {
      io = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          startedRef.current = true;
          io.disconnect();
          animate();
        }
      }, { threshold: 0.3 });
      io.observe(ref.current);
    }

    return () => {
      if (frame) cancelAnimationFrame(frame);
      io?.disconnect();
    };
  }, [value, duration]);

  return (
    <span ref={ref} className={`countup ${className}`}>
      <span aria-hidden="true">{format(shown)}</span>
      <span className="visually-hidden">{format(value)}</span>
    </span>
  );
}

// ============================================
// 03. COUNT UP TEXT
// For display strings like "1.4 B+", "40,000+", "~8%", "₹1.8L":
// animates the first number and keeps the text around it.
// ============================================
export function CountUpText({ text, ...rest }) {
  const str = String(text);
  const match = str.match(/\d[\d,]*(?:\.\d+)?/);
  if (!match) return <span>{str}</span>;

  const raw = match[0];
  const prefix = str.slice(0, match.index);
  const suffix = str.slice(match.index + raw.length);
  const decimals = raw.includes('.') ? raw.split('.')[1].length : 0;
  const grouped = raw.includes(',');
  const target = Number(raw.replace(/,/g, ''));

  const format = (n) => {
    const body = grouped
      ? n.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
      : n.toFixed(decimals);
    return `${prefix}${body}${suffix}`;
  };

  return <CountUp value={target} format={format} {...rest} />;
}
