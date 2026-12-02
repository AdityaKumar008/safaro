// ============================================
// 01. IMPORTS
// ============================================
import { useState } from 'react';
import { MountainIcon } from '../icons';
import './SmartImage.css';

// ============================================
// 02. COMPONENT
// <img> that lazy-loads and, if the remote image ever fails (dead link,
// offline), shows a branded placeholder instead of a broken-image icon.
// ============================================
export default function SmartImage({ src, alt = '', className = '', eager = false, ...props }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const failed = !src || failedSrc === src;

  if (failed) {
    return (
      <div className={`smart-img smart-img--fallback ${className}`} role="img" aria-label={alt}>
        <MountainIcon size={28} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailedSrc(src)}
      className={`smart-img ${className}`}
      {...props}
    />
  );
}
