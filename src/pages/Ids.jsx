// The 66 short IDs on the final: learn them by class, or practice writing them.
import React, {useEffect, useMemo, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {BookOpen, ChevronDown, PenLine, Shuffle} from 'lucide-react';
import {CLASSES, FINAL_NEW_SET, FINAL_ORDER, IDS} from '../content';
import {shuffle, useProgress} from '../lib/store';
import {setQuery} from '../lib/router';
import {idTarget} from '../lib/focus';
import {IdWriter, RUBRIC, Src, oneLine} from '../components/IdCard';
import {ReviewAction} from '../components/ReviewAction';
import {T, pane} from '../components/Fx';

const FILTERS = [['all', `All ${FINAL_ORDER.length}`], ['new', `New ${FINAL_NEW_SET.size}`], ['todo', 'To practice'], ['u1', 'Unit 1'], ['u2', 'Unit 2'], ['u3', 'Unit 3']];

export default function Ids({query}) {
  const prog = useProgress();
  const filter = FILTERS.some(f => f[0] === query.f) ? query.f : 'all';
  const mode = query.mode === 'practice' ? 'practice' : 'learn';
  const list = useMemo(() => FINAL_ORDER.filter(k => !IDS[k].pending).filter(k => {
    if (filter === 'new') return FINAL_NEW_SET.has(k);
    if (filter === 'todo') return (prog.ids[k]?.best ?? -1) < 4;
    if (filter.startsWith('u')) return CLASSES[IDS[k].cls].unit === Number(filter[1]);
    return true;
  }), [filter, prog.ids]);
  const strong = FINAL_ORDER.filter(k => (prog.ids[k]?.best ?? 0) >= 4).length;
  return <section>
    <header className="mode-head">
      <div><p className="eyebrow">Practice · short identification</p><h1>Short IDs.</h1>
        <p className="muted lede">Every term on the final guide. On the exam you write 4 of 6, five points each: when and where (or a definition) for 2, two details for 1 each, and why it matters for 1.</p></div>
      <div className="head-stat"><span className="big-num">{strong}</span><span>of {FINAL_ORDER.length} scored 4 or 5<small>Saved on this device</small></span></div>
    </header>
    <div className="row wrap toolbar">
      <div className="seg" role="tablist" aria-label="Filter">{FILTERS.map(([k, label]) => <button key={k} role="tab" aria-selected={filter === k} className={filter === k ? 'on' : ''} onClick={() => setQuery({f: k === 'all' ? null : k})}>{label}</button>)}</div>
      <div className="seg" role="tablist" aria-label="Mode">
        <button role="tab" aria-selected={mode === 'learn'} className={mode === 'learn' ? 'on' : ''} onClick={() => setQuery({mode: null})}><BookOpen size={14}/> Learn</button>
        <button role="tab" aria-selected={mode === 'practice'} className={mode === 'practice' ? 'on' : ''} onClick={() => setQuery({mode: 'practice', k: null})}><PenLine size={14}/> Practice</button>
      </div>
    </div>
    <AnimatePresence mode="wait">
      <motion.div key={mode} {...pane}>
        {mode === 'learn' ? <Learn list={list} open={query.k}/> : <Practice list={list}/>}
      </motion.div>
    </AnimatePresence>
  </section>;
}

function Learn({list, open}) {
  const prog = useProgress();
  const [on, setOn] = useState(open || null);
  const ref = useRef(null);
  useEffect(() => {if (open) {setOn(open); setTimeout(() => document.getElementById(`id-${open}`)?.scrollIntoView({behavior: 'smooth', block: 'center'}), 250);}}, [open]);
  const groups = useMemo(() => {
    const m = new Map();
    for (const k of list) {const c = IDS[k].cls; if (!m.has(c)) m.set(c, []); m.get(c).push(k);}
    return [...m.entries()].sort((a, b) => a[0] - b[0]);
  }, [list]);
  if (!list.length) return <p className="muted empty">Nothing here. Every term in this filter is scored 4 or 5.</p>;
  return <div className="idgroups" ref={ref}>{groups.map(([cls, keys]) => <section key={cls} className="idgroup">
    <a className="idgroup-h" href={`#/class/${cls}`}><span className="cnum">{cls}</span>{CLASSES[cls].title}</a>
    <div className="idlist">{keys.map(k => {
      const t = IDS[k], b = prog.ids[k]?.best, isOn = on === k;
      return <div key={k} id={`id-${k}`} className={`idrow panel ${isOn ? 'on' : ''}`}>
        <button className="idrow-h" onClick={() => setOn(isOn ? null : k)} aria-expanded={isOn}>
          <b>{t.name}{FINAL_NEW_SET.has(k) && <span className="chip new tiny">New</span>}</b>
          <span className="muted">{oneLine(k)}</span>
          {b !== undefined && <span className={`chip sc s${b}`}>{b}/5</span>}
          <ChevronDown size={15} className="chev"/>
        </button>
        <AnimatePresence initial={false}>{isOn && <motion.div className="idmodel-grid" initial={{height: 0, opacity: 0}} animate={{height: 'auto', opacity: 1}} exit={{height: 0, opacity: 0}} transition={{duration: T.base}}>
          {RUBRIC.map(r => <p key={r.key}><b>{r.label(t)}<small>{r.pts} {r.pts === 1 ? 'pt' : 'pts'}</small></b>{t[r.key]}</p>)}
          <div className="row wrap">
            <Src src={t.src}/>
            <ReviewAction target={idTarget(k)} compact/>
            <button className="btn ghost small" onClick={() => setQuery({mode: 'practice', k})}><PenLine size={13}/> Write this one</button>
          </div>
        </motion.div>}</AnimatePresence>
      </div>;
    })}</div>
  </section>)}</div>;
}

function Practice({list}) {
  const start = () => {
    const k = new URLSearchParams(window.location.hash.split('?')[1] || '').get('k');
    const rest = shuffle(list.filter(x => x !== k));
    return k && IDS[k] ? [k, ...rest] : rest;
  };
  const [order, setOrder] = useState(start);
  const [i, setI] = useState(0);
  const [done, setDone] = useState(0);
  useEffect(() => {setOrder(start()); setI(0);}, [list.length]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!order.length) return <p className="muted empty">Nothing to practice in this filter.</p>;
  const id = order[i % order.length];
  return <div className="stack">
    <div className="drill-top"><p className="eyebrow">Term {(i % order.length) + 1} of {order.length} · {done} scored this session</p>
      <button className="btn ghost small" onClick={() => {setOrder(shuffle(list)); setI(0);}}><Shuffle size={14}/> Shuffle</button></div>
    <AnimatePresence mode="wait"><motion.div key={id + i} {...pane}>
      <IdWriter id={id} onScored={() => setDone(d => d + 1)} onNext={() => setI(x => x + 1)}>
        <ReviewAction target={idTarget(id)} compact/>
      </IdWriter>
    </motion.div></AnimatePresence>
    <div className="row end"><button className="btn ghost" onClick={() => setI(x => x + 1)}>Skip</button></div>
  </div>;
}
