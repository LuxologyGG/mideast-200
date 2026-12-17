// Which narrator's videos to show: 'chatgpt' | 'claude'. Saved on this device and
// shared by every player on the site, and by other open tabs.
import {useSyncExternalStore} from 'react';

const KEY = 'me200.videoSource';
const listeners = new Set();

function read() {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'claude' || v === 'chatgpt' ? v : null;
  } catch {
    return null;
  }
}
// Used when storage is blocked, so a choice still lasts for the session.
let memory = null;
const current = () => read() ?? memory;
const emit = () => listeners.forEach(l => l());

function subscribe(listener) {
  listeners.add(listener);
  const onStorage = e => {if (e.key === KEY || e.key === null) listener();};
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

export function setVideoSource(source) {
  if (source !== 'claude' && source !== 'chatgpt') return;
  memory = source;
  try {localStorage.setItem(KEY, source);} catch { /* storage blocked */ }
  emit();
}

export function useVideoSource() {
  const stored = useSyncExternalStore(subscribe, current, () => null);
  return {source: stored ?? 'chatgpt', setSource: setVideoSource, chosen: stored !== null};
}
