// Questions: one at a time, keys 1–4 to answer, Enter to move on. Misses come back.
import React, {useEffect, useMemo, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight, Flame, RotateCcw, Sparkles} from 'lucide-react';
import {qById} from '../content';
import {getProgress, isWeak, markQuestion, shuffle} from '../lib/store';
import {questionTarget} from '../lib/focus';
import {POP, burst, pane, useKeys} from './Fx';
import {ReviewAction} from './ReviewAction';

export const isRight = (q, a) => a !== undefined && a !== null && a === q.answer;
export const answerText = q => q.type === 'tf' ? (q.answer ? 'True' : 'False') : q.options[q.answer];

// Up to two hard questions, the rest easier ones, in random order.
export function pickSet(pool, n = 5) {
  const hard = shuffle(pool.filter(q => q.hard)).slice(0, Math.min(2, Math.max(0, n - 3)));
  const easy = shuffle(pool.filter(q => !q.hard && !hard.includes(q))).slice(0, n - hard.length);
  let set = [...hard, ...easy];
  if (set.length < n) set = [...set, ...shuffle(pool.filter(q => !set.includes(q))).slice(0, n - set.length)];
  return shuffle(set).map(q => q.id);
}

export function Question({q, picked, onPick, lockReveal = false, n}) {
  const answered = picked !== null && picked !== undefined;
  const reveal = answered && !lockReveal;
  const opts = q.type === 'tf' ? [true, false] : q.options.map((_, i) => i);
  const label = v => q.type === 'tf' ? (v ? 'True' : 'False') : q.options[v];
  return <article className="q panel">
    <div className="q-tags">
      {n !== undefined && <span className="chip">{n}</span>}
      <span className="chip">{q.type === 'tf' ? 'True / false' : 'Multiple choice'}</span>
      <a className="chip link" href={`#/class/${q.cls}`}>Class {q.cls}</a>
      {q.hard && <span className="chip hard"><Flame size={11}/> Hard</span>}
    </div>
    <h3>{q.prompt}</h3>
    <div className={`opts ${q.type}`}>{opts.map((v, i) => {
      const st = reveal ? (v === q.answer ? 'right' : v === picked ? 'wrong' : 'fade') : v === picked ? 'picked' : '';
      return <button key={String(v)} className={`opt ${st}`} onClick={() => onPick(v)} disabled={reveal} aria-pressed={v === picked}>
        <kbd>{i + 1}</kbd><span>{label(v)}</span>
      </button>;
    })}</div>
  </article>;
}

function keyPick(e, q, pick) {
  const k = Number(e.key);
  if (!k) return false;
  if (q.type === 'tf' && (k === 1 || k === 2)) {pick(k === 1); return true;}
  if (q.type === 'mc' && k <= q.options.length) {pick(k - 1); return true;}
  return false;
}

export function Feedback({ok, q, missLine, onNext, label = 'Next question'}) {
  const ref = useRef(null);
  useEffect(() => {ref.current?.focus({preventScroll: true});}, []);
  const ans = answerText(q);
  const why = q.why?.startsWith(ans) ? q.why : `Answer: ${ans}. ${q.why || ''}`;
  return <motion.div className={`feedback ${ok ? 'ok' : 'no'}`} initial={{opacity: 0, y: 6}} animate={{opacity: 1, y: 0}}>
    <div>
      <b>{ok ? 'Right.' : missLine}</b> <span>{ok ? q.why : why}</span>
      {!ok && <div className="row wrap"><ReviewAction target={questionTarget(q.id)} compact/></div>}
    </div>
    <button ref={ref} className="btn primary" onClick={onNext}>{label} <ArrowRight size={15}/></button>
  </motion.div>;
}

// A fixed set where every miss returns at the end until all are right.
export function CheckSet({pool, size = 5, title, state, save, onDone, onReview, doneLine}) {
  const fresh = () => {const set = pickSet(pool, size); return {set, queue: [...set], cleared: [], picked: null, total: 0, wrong: 0};};
  const s = state?.set?.length ? state : null;
  useEffect(() => {if (!s && pool.length) save(fresh());}); // eslint-disable-line react-hooks/exhaustive-deps
  const q = s && s.queue.length ? qById[s.queue[0]] : null;
  const answered = !!s && s.picked !== null && s.picked !== undefined;
  const ok = answered && q && isRight(q, s.picked);
  const done = !!s && !s.queue.length;
  const winRef = useRef(null);
  useEffect(() => {if (done && winRef.current) burst(winRef.current);}, [done]);
  function pick(v) {if (answered || !q) return; const right = v === q.answer; markQuestion(q.id, right); save({...s, picked: v, total: s.total + 1, wrong: s.wrong + (right ? 0 : 1)});}
  function advance() {const [head, ...rest] = s.queue; const right = isRight(q, s.picked); save({...s, queue: right ? rest : [...rest, head], cleared: right ? [...s.cleared, head] : s.cleared, picked: null});}
  useKeys(e => {if (!q) return; if (!answered) {if (keyPick(e, q, pick)) e.preventDefault();} else if (e.key === 'Enter' || e.key === 'ArrowRight') {e.preventDefault(); advance();}}, [q, answered, s]);
  if (!pool.length) return <article className="panel card"><h2>No questions for this class yet.</h2><button className="btn primary" onClick={onDone}>Next <ArrowRight size={15}/></button></article>;
  if (!s) return null;
  if (done) return <motion.article className="panel card win" ref={winRef} {...pane}>
    <motion.span className="win-ic" initial={{scale: 0, rotate: -30}} animate={{scale: 1, rotate: 0}} transition={POP}><Sparkles size={22}/></motion.span>
    <h2>Locked in.</h2>
    <p className="muted">{doneLine || `All ${s.set.length} right`} ({s.total} tries, {s.wrong} missed). Misses come back in the retest and on weak-spots day.</p>
    <div className="row wrap">
      <button className="btn primary" onClick={onDone} autoFocus>Next <ArrowRight size={15}/></button>
      <button className="btn ghost" onClick={() => save(fresh())}><RotateCcw size={14}/> New set</button>
      {onReview && <button className="btn ghost" onClick={onReview}>Reread the lesson</button>}
    </div>
  </motion.article>;
  return <div className="drill">
    <div className="drill-top">
      <p className="eyebrow">{title}</p>
      <div className="dots" aria-label={`${s.cleared.length} of ${s.set.length} right`}>{s.set.map(id => <motion.i key={id}
        className={`${qById[id]?.hard ? 'h' : ''} ${s.cleared.includes(id) ? 'on' : ''} ${id === q?.id ? 'cur' : ''}`}
        animate={s.cleared.includes(id) ? {scale: [1, 1.4, 1]} : {scale: 1}} transition={{duration: .35}}/>)}</div>
    </div>
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={`${q.id}-${s.total}`} {...pane}>
        <Question q={q} picked={s.picked} onPick={pick}/>
        {answered && <Feedback ok={ok} q={q} missLine="Not quite. This one comes back at the end." onNext={advance}/>}
      </motion.div>
    </AnimatePresence>
  </div>;
}

// Drill a list until each item is right twice in a row (tracked across visits).
export function StreakDrill({ids, title, onDone, emptyTitle = 'Nothing missed right now.', emptyLine}) {
  const [queue, setQueue] = useState(() => shuffle(ids));
  const [picked, setPicked] = useState(null);
  const [n, setN] = useState(0);
  const q = queue.length ? qById[queue[0]] : null;
  const answered = picked !== null;
  const winRef = useRef(null);
  const empty = !queue.length;
  useEffect(() => {if (empty && ids.length && winRef.current) burst(winRef.current);}, [empty, ids.length]);
  function pick(v) {if (answered || !q) return; setPicked(v); markQuestion(q.id, v === q.answer); setN(x => x + 1);}
  function advance() {
    const rec = getProgress().q[q.id];
    setQueue(list => {const [h, ...rest] = list; return isWeak(rec) ? [...rest, h] : rest;});
    setPicked(null);
  }
  useKeys(e => {if (!q) return; if (!answered) {if (keyPick(e, q, pick)) e.preventDefault();} else if (e.key === 'Enter' || e.key === 'ArrowRight') {e.preventDefault(); advance();}}, [q, answered]);
  if (empty) return <motion.article className="panel card win" ref={winRef} {...pane}>
    <span className="win-ic"><Sparkles size={22}/></span>
    <h2>{ids.length ? 'All cleared.' : emptyTitle}</h2>
    <p className="muted">{ids.length ? `Every miss has now been answered right twice in a row. ${n} answers.` : emptyLine}</p>
    {onDone && <button className="btn primary" onClick={onDone}>Next <ArrowRight size={15}/></button>}
  </motion.article>;
  const ok = answered && isRight(q, picked);
  return <div className="drill">
    <div className="drill-top"><p className="eyebrow">{title} · {queue.length} left</p><span className="muted small">Right twice in a row clears it. A miss sends it to the back.</span></div>
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={`${q.id}-${n}`} {...pane}>
        <Question q={q} picked={picked} onPick={pick}/>
        {answered && <Feedback ok={ok} q={q} missLine="Missed. It stays in the drill." onNext={advance}/>}
      </motion.div>
    </AnimatePresence>
  </div>;
}

// Weak question ids from a set of classes (all classes when none given).
export function weakIds(classes) {
  const p = getProgress().q;
  return Object.keys(p).filter(id => qById[id] && isWeak(p[id]) && (!classes || classes.includes(qById[id].cls)));
}

export function useWeakCount() {
  return useMemo(() => weakIds().length, []);
}
