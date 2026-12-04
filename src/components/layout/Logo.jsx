// ============================================
// 01. IMPORTS
// ============================================
import './Logo.css';

// The real Safaro mark (S-road → flight path → infinity loop), cropped
// from the brand logo onto its own sky-blue tile. Lives in /public/brand.
const MARK_SRC = `${import.meta.env.BASE_URL}brand/safaro-mark.webp`;

// ============================================
// 02. HELPERS
// ============================================
// The wordmark's "A" has no crossbar (like a Λ). Drawn as a stroke so it
// matches the font at any size and follows the text colour.
export function LetterA({ className = 'logo__a' }) {
  return (
    <svg className={className} viewBox="0 0 20 24" aria-hidden="true" focusable="false">
      <path d="M1.6 24 L10 1.4 L18.4 24" />
    </svg>
  );
}

// ============================================
// 03. COMPONENT
// ============================================
export default function Logo({ size = 40, withWord = true, tagline = false, className = '' }) {
  return (
    <span className={`logo ${className}`}>
      <span className="logo__tile" style={{ width: size, height: size }}>
        <img
          src={MARK_SRC}
          alt=""
          width={size}
          height={size}
          className="logo__img"
          decoding="async"
        />
      </span>

      {withWord && (
        <span className="logo__text">
          <span className="logo__word" aria-hidden="true">
            S<LetterA />F<LetterA />R<span className="logo__o">O</span>
          </span>
          <span className="visually-hidden">Safaro</span>
          {tagline && (
            <span className="logo__tagline">Journeys. Connected. Limitless.</span>
          )}
        </span>
      )}
    </span>
  );
}
