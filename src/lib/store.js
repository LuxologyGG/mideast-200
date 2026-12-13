// Progress lives only in this browser (localStorage). Nothing is sent anywhere.
import {useSyncExternalStore} from 'react';

const KEY = 'me200.progress.v3';
const blank = () => ({read: {}, beat: {}, checks: {}, q: {}, ids: {}, chrono: {}, map: {}, cards: {}, tests: {}, essays: {}, plan: {day: null, days: {}}, last: null});
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
    const s = {...blank(), ...saved};
    if (!s.plan || typeof s.plan !== 'object') s.plan = {day: null, days: {}};
    if (!s.plan.days) s.plan.days = {};
    return s;
  } catch {return blank();}
}
let state = load();
const subs = new Set();
function emit(next) {
  state = next;
  try {localStorage.setItem(KEY, JSON.stringify(state));} catch { /* storage full or blocked */ }
  subs.forEach(f => f());
}
export const getProgress = () => state;
export function useProgress() {
  return useSyncExternalStore(f => {subs.add(f); return () => subs.delete(f);}, () => state, () => state);
}
export function update(fn) {emit(fn(state));}
// streak counts right answers in a row, so a miss only clears after two rights.
const bump = (rec = {r: 0, w: 0}, ok) => ({...rec, r: rec.r + (ok ? 1 : 0), w: rec.w + (ok ? 0 : 1), streak: ok ? (rec.streak || 0) + 1 : 0, last: ok, at: Date.now()});

export const markQuestion = (id, ok) => update(s => ({...s, q: {...s.q, [id]: bump(s.q[id], ok)}}));
export const markChrono = (id, ok) => update(s => ({...s, chrono: {...s.chrono, [id]: bump(s.chrono[id], ok)}}));
export const scoreId = (key, score) => update(s => ({...s, ids: {...s.ids, [key]: {score, best: Math.max(score, s.ids[key]?.best || 0), n: (s.ids[key]?.n || 0) + 1, at: Date.now()}}}));
export const setBeat = (cls, i) => update(s => ({...s, beat: {...s.beat, [cls]: i}}));
export const markRead = cls => update(s => ({...s, read: {...s.read, [cls]: Date.now()}}));
export const passCheck = (cls, tries) => update(s => ({...s, checks: {...s.checks, [cls]: {at: Date.now(), tries}}}));
export const saveTest = (key, result) => update(s => ({...s, tests: {...s.tests, [key]: {last: result, best: Math.max(result.pct, s.tests[key]?.best || 0), n: (s.tests[key]?.n || 0) + 1}}}));
export const saveEssay = (key, text) => update(s => {const e = {...(s.essays || {})}; if (text.trim()) e[key] = {text, at: Date.now()}; else delete e[key]; return {...s, essays: e};});
export const setLast = href => {if (state.last !== href) update(s => ({...s, last: href}));};
export function rateCard(id, good) {
  update(s => {
    const old = s.cards[id] || {box: 0};
    const box = good ? Math.min(5, old.box + 1) : 0;
    const wait = [0, 1, 3, 7, 14, 30][box] * 86400000;
    return {...s, cards: {...s.cards, [id]: {box, due: Date.now() + (good ? wait : 60000), seen: (old.seen || 0) + 1}}};
  });
}
export function resetProgress() {emit(blank());}

// Weak = missed at least once and not yet right twice in a row since.
export const isWeak = rec => !!rec && rec.w > 0 && (rec.streak ?? (rec.last ? 1 : 0)) < 2;

// Final plan: one record per study day.
export const blankDay = () => ({step: 0, beat: {}, check: {}, retest: null, test: null, extra: {}, done: false, started: null, finished: null});
export const setPlanDay = n => update(s => ({...s, plan: {...s.plan, day: n}}));
export function updateDay(n, fn) {
  update(s => {
    const days = s.plan?.days || {};
    const cur = {...blankDay(), ...(days[n] || {})};
    const next = fn(cur);
    return {...s, plan: {...s.plan, days: {...days, [n]: {...next, started: next.started || cur.started || Date.now()}}}};
  });
}
export function resetDay(n) {
  update(s => {const days = {...(s.plan?.days || {})}; delete days[n]; return {...s, plan: {...s.plan, days}};});
}

// Theme: dark unless the visitor picked light.
const THEME_KEY = 'me200.theme';
export function initialTheme() {
  try {const t = localStorage.getItem(THEME_KEY); if (t === 'light' || t === 'dark') return t;} catch { /* ignore */ }
  return 'dark';
}
export function saveTheme(t) {try {localStorage.setItem(THEME_KEY, t);} catch { /* ignore */ }}

export const shuffle = list => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]];}
  return a;
};
