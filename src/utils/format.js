// ============================================
// FORMATTING HELPERS
// ============================================

/** ₹14,500 — Indian digit grouping */
export function formatINR(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '₹0';
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
}

/** 0–100, safe against divide-by-zero */
export function percent(part, whole) {
  if (!whole) return 0;
  return Math.min(100, Math.max(0, Math.round((part / whole) * 100)));
}

/** "Aarav Singh" → "AS", tolerant of extra spaces */
export function initials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/** Today as YYYY-MM-DD in the user's local timezone (for <input type="date" min>) */
export function todayISO() {
  const d = new Date();
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}
