// Map Quiz answers: what counts as a right name for each of the 30 locations.
// Generic words (sea, mountains, the, greater…) are optional, every listed alias counts,
// and a one-letter slip (two in long names) still counts, as long as the answer is not
// the exact name of another location.
import {QUIZ, QUIZ_GROUPS, norm} from '../content';

export const quizById = Object.fromEntries(QUIZ.map(q => [q.id, q]));
export const KIND = {river: 'River', water: 'Body of water', feature: 'Geographic feature', area: 'Area'};
const KEY_OF = {river: 'water', water: 'water', feature: 'features', area: 'areas'};
export const GROUPS = QUIZ_GROUPS.map(g => ({...g, key: KEY_OF[g.kinds[0]], ids: QUIZ.filter(q => g.kinds.includes(q.kind)).map(q => q.id)}));
export const shapeOf = kind => KEY_OF[kind] === 'water' ? 'water' : kind;

const GENERIC = new Set(['the', 'sea', 'ocean', 'river', 'mountain', 'mountains', 'mount', 'mts', 'mt', 'mtns', 'range', 'greater', 'plateau']);
const clean = s => norm(s).replace(/a\.k\.a\./g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
const core = s => {
  const words = clean(s).split(' ').filter(Boolean);
  const kept = words.filter(w => !GENERIC.has(w));
  return (kept.length ? kept : words).join(' ');
};

function formsOf(q) {
  const out = new Set();
  for (const f of [q.name, q.short, ...(q.alias || [])].filter(Boolean)) {
    const outside = f.replace(/\([^)]*\)/g, ' ');
    for (const part of [outside, ...outside.split('/')]) out.add(core(part));
    for (const [, inside] of f.matchAll(/\(([^)]*)\)/g)) out.add(core(inside.replace(/\blater\b/gi, ' ')));
  }
  out.delete('');
  return [...out];
}
const FORMS = Object.fromEntries(QUIZ.map(q => [q.id, formsOf(q)]));
const OWNER = new Map();
for (const [id, forms] of Object.entries(FORMS)) for (const f of forms) if (!OWNER.has(f)) OWNER.set(f, id);

function lev(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 3;
  let prev = Array.from({length: b.length + 1}, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}
const slack = f => f.length >= 9 ? 2 : f.length >= 5 ? 1 : 0;

// {ok, exact}: ok when the answer names this location; exact when no spelling slip was needed.
export function grade(id, answer) {
  const a = core(answer || '');
  if (!a) return {ok: false, exact: false};
  const forms = FORMS[id];
  if (forms.includes(a)) return {ok: true, exact: true};
  if (OWNER.has(a)) return {ok: false, exact: false};
  return {ok: forms.some(f => lev(a, f) <= slack(f)), exact: false};
}
