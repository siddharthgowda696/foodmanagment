// Helper functions for dates, ids and expiry status.

export const CATEGORIES = ['Dairy', 'Vegetables', 'Fruits', 'Grains', 'Meat', 'Snacks', 'Other'];

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

// Accepts YYYY-MM-DD and returns a local Date, or null if invalid.
export function parseDate(str) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(str || '')) return null;
  const [y, m, d] = str.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
  return dt;
}

export function todayString() {
  const t = new Date();
  const mm = String(t.getMonth() + 1).padStart(2, '0');
  const dd = String(t.getDate()).padStart(2, '0');
  return `${t.getFullYear()}-${mm}-${dd}`;
}

// Whole days from today until the expiry date (negative = already expired).
export function daysLeft(expiry, now = new Date()) {
  const dt = parseDate(expiry);
  if (!dt) return null;
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((dt - start) / 86400000);
}

export function statusOf(expiry, now = new Date()) {
  const d = daysLeft(expiry, now);
  if (d === null) return { key: 'unknown', label: 'No date', color: '#6b7280' };
  if (d < 0) return { key: 'expired', label: `Expired ${-d}d ago`, color: '#dc2626' };
  if (d === 0) return { key: 'soon', label: 'Expires today', color: '#ea580c' };
  if (d <= 3) return { key: 'soon', label: `${d}d left`, color: '#ea580c' };
  return { key: 'fresh', label: `${d}d left`, color: '#16a34a' };
}

export function sortByExpiry(items) {
  return [...items].sort((a, b) => {
    const da = daysLeft(a.expiry), db = daysLeft(b.expiry);
    return (da === null ? 99999 : da) - (db === null ? 99999 : db);
  });
}
