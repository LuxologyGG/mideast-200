import {useSyncExternalStore} from 'react';
import {rpc} from './api';

// Site edits are public and cached here so pages show them right away on the next visit.
const CONTENT_KEY = 'me200.cms.content.v1';
const SESSION_KEY = 'me200.cms.session.v1';
const EDITING_KEY = 'me200.cms.editing';

const read = (k, fallback) => {try {const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback;} catch {return fallback;}};
const write = (k, v) => {try {v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v));} catch { /* storage full or blocked */ }};
const session0 = read(SESSION_KEY, null);

let state = {
  overrides: read(CONTENT_KEY, {}),
  session: session0?.token ? session0 : null,
  editing: (() => {try {return !!session0 && sessionStorage.getItem(EDITING_KEY) === '1';} catch {return false;}})()
};
const subs = new Set();
const set = patch => {state = {...state, ...patch}; subs.forEach(f => f());};
const subscribe = f => {subs.add(f); return () => subs.delete(f);};
export const getCms = () => state;
export const useCms = () => useSyncExternalStore(subscribe, getCms, getCms);

function setOverrides(next) {write(CONTENT_KEY, next); set({overrides: next});}
function setSession(s) {
  write(SESSION_KEY, s);
  set({session: s, editing: s ? state.editing : false});
  if (!s) try {sessionStorage.removeItem(EDITING_KEY);} catch { /* ignore */ }
}

export async function loadContent() {
  try {
    const data = await rpc('m200_content');
    if (data && typeof data === 'object' && !Array.isArray(data)) setOverrides(data);
  } catch { /* offline: keep the cached copy */ }
}

export function setEditing(on) {
  const v = !!on && !!state.session;
  try {v ? sessionStorage.setItem(EDITING_KEY, '1') : sessionStorage.removeItem(EDITING_KEY);} catch { /* ignore */ }
  set({editing: v});
}

export async function checkSession() {
  const s = state.session;
  if (!s) return;
  try {
    const r = await rpc('m200_me', {p_token: s.token});
    setSession(r.ok ? {token: s.token, user: r.user} : null);
  } catch { /* offline: keep it until the server says otherwise */ }
}

export async function signIn(login, password) {
  const r = await rpc('m200_login', {p_login: login, p_password: password});
  if (r.ok) setSession({token: r.token, user: r.user});
  return r;
}

export async function finishSetup(token, email, password) {
  const r = await rpc('m200_setup_complete', {p_token: token, p_email: email, p_password: password});
  if (r.ok) setSession({token: r.token, user: r.user});
  return r;
}

export async function signOut() {
  const t = state.session?.token;
  setSession(null);
  if (t) try {await rpc('m200_logout', {p_token: t});} catch { /* already signed out here */ }
}

// Calls a function that needs a session. When the server says the session is over, sign out here too.
export async function authed(fn, args = {}) {
  const t = state.session?.token;
  if (!t) return {ok: false, error: 'auth'};
  const r = await rpc(fn, {p_token: t, ...args});
  if (r && r.ok === false && r.error === 'auth') setSession(null);
  return r;
}

export async function saveEdit(key, value) {
  const r = await authed('m200_save', {p_key: key, p_value: value});
  if (r.ok) {
    const next = {...state.overrides};
    if (value == null) delete next[key]; else next[key] = value;
    setOverrides(next);
  }
  return r;
}

export async function undoEdit(id) {
  const r = await authed('m200_revert', {p_edit: id});
  if (r.ok) {
    const next = {...state.overrides};
    if (r.value == null) delete next[r.key]; else next[r.key] = r.value;
    setOverrides(next);
  }
  return r;
}
