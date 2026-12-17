import {useEffect, useState} from 'react';

// Links from earlier versions of the site keep working.
const OLD_HASH = {
  '#unit2': '#/', '#timeline': '#/timeline', '#images': '#/cards', '#cards': '#/cards',
  '#short': '#/ids', '#exam': '#/exam', '#weak': '#/weak', '#map': '#/'
};
const TEST_TAB = {essay: '#/essay', ids: '#/ids', chrono: '#/timeline', terms: '#/ids', practice: '#/exam'};

function legacy(path, query) {
  const [a, b] = path;
  if (a === 'plan') return '#/exams/final';
  if (a === 'unit' || a === 'section' || a === 'map') return '#/';
  if (a === 'test') {
    if (b !== 'final') return '#/';
    if (query.tab === 'essay') return query.theme ? `#/essay?theme=${encodeURIComponent(query.theme)}` : '#/essay';
    return TEST_TAB[query.tab] || '#/exam';
  }
  if (a === 'chronology') return '#/timeline';
  if (a === 'flashcards') return '#/cards';
  if (a === 'review') return '#/weak';
  if (a === 'glossary') return '#/classes';
  if (a === 'class' && query.id) return `#/ids?k=${encodeURIComponent(query.id)}`;
  return null;
}

export function parseHash(hash = window.location.hash) {
  if (OLD_HASH[hash]) return {redirect: OLD_HASH[hash]};
  const raw = hash.replace(/^#\/?/, '');
  const [pathPart, queryPart = ''] = raw.split('?');
  const path = pathPart.split('/').filter(Boolean).map(decodeURIComponent);
  const query = Object.fromEntries(new URLSearchParams(queryPart));
  const to = legacy(path, query);
  if (to) return {redirect: to};
  return {path, query};
}

export function useRoute() {
  const [route, setRoute] = useState(() => {const r = parseHash(); return r.redirect ? {path: [], query: {}} : r;});
  useEffect(() => {
    const on = () => {
      const r = parseHash();
      if (r.redirect) {window.location.replace(r.redirect); return;}
      setRoute(r);
    };
    on();
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export function go(href) {window.location.hash = href.replace(/^#/, '');}
export function setQuery(patch) {
  const {path = [], query = {}} = parseHash();
  const q = new URLSearchParams({...query, ...patch});
  for (const [k, v] of Object.entries(patch)) if (v === null || v === undefined || v === '') q.delete(k);
  const s = q.toString();
  window.history.replaceState(null, '', `#/${path.map(encodeURIComponent).join('/')}${s ? `?${s}` : ''}`);
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}
