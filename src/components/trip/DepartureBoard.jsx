// ============================================
// 01. IMPORTS
// ============================================
import { useEffect, useState } from 'react';
import { liveRequests } from '../../data/mockData';
import { formatINR } from '../../utils/format';
import './DepartureBoard.css';

// ============================================
// 02. HELPERS
// ============================================
const VISIBLE_ROWS = 5;
const TICK_MS = 3800;

function prefersReducedMotion() {
  return typeof window !== 'undefined'
    && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

// ============================================
// 03. COMPONENT — split-flap style board of open trip requests
// (static demo data, rotated on a timer)
// ============================================
export default function DepartureBoard() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const id = setInterval(() => setOffset((o) => (o + 1) % liveRequests.length), TICK_MS);
    return () => clearInterval(id);
  }, []);

  const rows = Array.from({ length: VISIBLE_ROWS }, (_, i) => liveRequests[(offset + i) % liveRequests.length]);

  return (
    <div className="board" role="table" aria-label="Open trip requests waiting for agency bids (demo data)">
      <div className="board__top">
        <span className="board__live"><i aria-hidden="true" /> Live requests</span>
        <span className="board__note">Agencies are bidding on these right now</span>
      </div>

      <div className="board__head" role="row">
        <span role="columnheader">Request</span>
        <span role="columnheader">Destination</span>
        <span role="columnheader">Pax</span>
        <span role="columnheader">Budget / pp</span>
        <span role="columnheader">Bids</span>
        <span role="columnheader">Closes</span>
      </div>

      <div className="board__rows">
        {rows.map((r, i) => (
          <div
            key={`${r.id}-${offset}`}
            className="board__row"
            role="row"
            style={{ animationDelay: `${i * 70}ms` }}
          >
            <span role="cell" className="board__cell board__cell--dim">{r.id}</span>
            <span role="cell" className="board__cell board__cell--dest">{r.destination}</span>
            <span role="cell" className="board__cell">{String(r.pax).padStart(2, '0')}</span>
            <span role="cell" className="board__cell">{formatINR(r.budget)}</span>
            <span role="cell" className="board__cell board__cell--bids">{r.bids}</span>
            <span role="cell" className="board__cell board__cell--dim">{r.closesIn}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
