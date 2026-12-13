// Small motion pieces shared by every page.
// Number ticker: technique from Magic UI's NumberTicker (MIT), rebuilt on Motion's animate().
// Confetti: canvas-confetti (ISC).
import React, {useEffect, useRef, useState} from 'react';
import {animate, motion} from 'motion/react';
import confetti from 'canvas-confetti';
import {FINAL_AT, FINAL_END} from '../content/plan';

export const T = {fast: 0.18, base: 0.24, slow: 0.42};
export const EASE = [0.2, 0.7, 0.2, 1];
export const POP = {type: 'spring', stiffness: 320, damping: 14};
export const SOFT = {type: 'spring', stiffness: 260, damping: 24};
export const pane = {initial: {opacity: 0, y: 12}, animate: {opacity: 1, y: 0}, exit: {opacity: 0, y: -8}, transition: {duration: T.base, ease: EASE}};

const calm = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
// Iznik tile colors: turquoise, saffron, cobalt, coral, slip white.
const IZNIK = ['#3fd0bf', '#f3c057', '#7fa3ff', '#ff7b5f', '#f3eee4'];
const SHAPES = ['square', 'circle'];

export function burst(el) {
  if (calm()) return;
  let origin = {x: 0.5, y: 0.6};
  if (el?.getBoundingClientRect) {
    const r = el.getBoundingClientRect();
    origin = {x: (r.left + r.width / 2) / window.innerWidth, y: (r.top + r.height / 2) / window.innerHeight};
  }
  confetti({particleCount: 36, spread: 62, startVelocity: 28, gravity: 0.9, scalar: 0.8, ticks: 140, origin, colors: IZNIK, shapes: SHAPES, disableForReducedMotion: true});
}

export function celebrate() {
  if (calm()) return;
  const end = Date.now() + 900;
  (function frame() {
    confetti({particleCount: 5, angle: 60, spread: 58, origin: {x: 0, y: 0.7}, colors: IZNIK, shapes: SHAPES, disableForReducedMotion: true});
    confetti({particleCount: 5, angle: 120, spread: 58, origin: {x: 1, y: 0.7}, colors: IZNIK, shapes: SHAPES, disableForReducedMotion: true});
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

export function Ticker({value, duration = 0.9, suffix = ''}) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (calm()) {el.textContent = `${value}${suffix}`; return undefined;}
    const c = animate(0, value, {duration, ease: EASE, onUpdate: v => {el.textContent = `${Math.round(v)}${suffix}`;}});
    return () => c.stop();
  }, [value, duration, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

export function Ring({value, size = 34, stroke = 3, children}) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value || 0));
  return <span className="ring" style={{width: size, height: size}}>
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden>
      <circle cx={size / 2} cy={size / 2} r={r} className="ring-track" strokeWidth={stroke}/>
      <motion.circle cx={size / 2} cy={size / 2} r={r} className="ring-fill" strokeWidth={stroke} strokeDasharray={c}
        initial={false} animate={{strokeDashoffset: c * (1 - v)}} transition={{duration: T.slow, ease: EASE}} transform={`rotate(-90 ${size / 2} ${size / 2})`}/>
    </svg>
    {children !== undefined && <span className="ring-in">{children}</span>}
  </span>;
}

export function Bar({value}) {
  return <span className="bar"><motion.i initial={false} animate={{width: `${Math.max(0, Math.min(1, value || 0)) * 100}%`}} transition={{duration: T.slow, ease: EASE}}/></span>;
}

function untilText(now) {
  const start = Date.parse(FINAL_AT), end = Date.parse(FINAL_END);
  if (now >= end) return 'Exam is over';
  if (now >= start) return 'In progress';
  const m = Math.floor((start - now) / 60000);
  const d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60;
  if (d > 0) return `in ${d}d ${h}h`;
  if (h > 0) return `in ${h}h ${mm}m`;
  return `in ${mm}m`;
}
export function useUntil() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {const t = setInterval(() => setNow(Date.now()), 30000); return () => clearInterval(t);}, []);
  return untilText(now);
}

export function useTicker(on) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {if (!on) return undefined; const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t);}, [on]);
  return now;
}
export const clock = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

// Keys for answering and moving on. Ignored while typing.
export function useKeys(handler, deps) {
  useEffect(() => {
    const h = e => {
      const t = e.target;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (t && (t.tagName === 'TEXTAREA' || t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.isContentEditable)) return;
      handler(e);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
}
