// Chronology grading. The final guide: answers before 1750 count within 50 years.
// After 1750 this site expects the guide's own years (its reading of the guide).

// Parse one side of a date range. Returns {y, era} where era is -1 (BCE), 1 (CE) or 0 (not written).
function side(raw) {
  const s = raw.toLowerCase().replace(/[~≈c.]+\s*(?=\d)/g, '').trim();
  if (/early\s*(ce|ad)?/.test(s) && !/\d/.test(s)) return {y: 50, era: 1, early: true};
  const m = s.match(/(-?\d[\d,]*)\s*(s\b)?\s*(bce|bc|ce|ad)?/);
  if (!m) return null;
  let y = Number(m[1].replace(/,/g, ''));
  let era = m[3] ? (/b/.test(m[3]) ? -1 : 1) : 0;
  if (y < 0) {y = -y; era = -1;}
  if (m[2]) y += 50; // "1400s"
  return {y, era};
}

export function parseRange(text) {
  const t = String(text || '').trim().replace(/^-/, 'neg');
  const parts = t.split(/\s*(?:–|—|-|\bto\b)\s*/i).filter(Boolean).map(p => p.replace(/^neg/, '-'));
  if (parts.length !== 2) return null;
  const a = side(parts[0]), b = side(parts[1]);
  if (!a || !b) return null;
  const eraA = a.era || b.era || 1;
  const eraB = b.era || (eraA === -1 && b.y <= a.y ? -1 : 1);
  return [a.y * eraA, b.y * eraB];
}

export const tolFor = y => y > 1750 ? 0 : 50;

export function gradeRange(p, text) {
  const r = parseRange(text);
  if (!r) return {ok: false, parsed: false, pts: 0};
  const [s, e] = r;
  const sOk = Math.abs(s - p.start) <= tolFor(p.start);
  const eOk = Math.abs(e - p.end) <= tolFor(p.end);
  return {ok: sOk && eOk, parsed: true, sOk, eOk, pts: (sOk ? 1 : 0) + (eOk ? 1 : 0)};
}

const yr = y => y < 0 ? `${-y} BCE` : `${y}`;
export const span = p => p.start < 0 && p.end < 0 ? `${-p.start}–${-p.end} BCE` : p.start < 0 ? `${yr(p.start)}–${p.end} CE` : `${p.start}–${p.end}`;
export const RULE = 'Before 1750, within 50 years counts. After 1750, use the guide’s years.';
