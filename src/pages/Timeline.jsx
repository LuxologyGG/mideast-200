// The 19 periods on the final: see them, type their dates, put them in order.
import React, {useEffect, useMemo, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Check, RotateCcw, Shuffle, X} from 'lucide-react';
import {CHRONO_FINAL, CLASSES, FINAL_NEW_SET, FINAL_ORDER, IDS} from '../content';
import {REGION_COLS, REGION_ERAS, REGION_OF} from '../content/regions';
import {isWeak, markChrono, shuffle, useProgress} from '../lib/store';
import {setQuery} from '../lib/router';
import {periodTarget} from '../lib/focus';
import {RULE, gradeRange, span} from '../lib/chrono';
import {EASE, POP, burst, celebrate, pane} from '../components/Fx';
import {ReviewAction} from '../components/ReviewAction';

const sorted = [...CHRONO_FINAL].sort((a, b) => a.start - b.start || a.end - b.end);
// More room for the crowded CE side: BCE takes 40% of the axis, CE 60%.
const xOf = y => y < 0 ? 0.4 * (y + 4000) / 4000 : 0.4 + 0.6 * Math.min(y, 2000) / 2000;
const TICKS = [[-4000, '4000 BCE'], [-3000, '3000'], [-2000, '2000'], [-1000, '1000'], [0, 'BCE | CE'], [500, '500'], [1000, '1000'], [1500, '1500'], [2000, '2000']];
const MODES = [['explore', 'Explore'], ['regions', 'By region'], ['type', 'Type the dates'], ['order', 'Put in order']];

export default function Timeline({query}) {
  const mode = MODES.some(m => m[0] === query.mode) ? query.mode : 'explore';
  return <section>
    <header className="mode-head">
      <div><p className="eyebrow">Chronology</p><h1>A sense of time.</h1>
        <p className="muted lede">The final lists 19 periods and asks for the start and end of 10. {RULE}</p></div>
      <div className="head-stat"><span className="big-num">19</span><span>periods to know<small>10 on the exam, 2 points each</small></span></div>
    </header>
    <div className="row wrap toolbar"><div className="seg" role="tablist">{MODES.map(([k, l]) => <button key={k} role="tab" aria-selected={mode === k} className={mode === k ? 'on' : ''} onClick={() => setQuery({mode: k === 'explore' ? null : k, p: null})}>{l}</button>)}</div></div>
    <AnimatePresence mode="wait"><motion.div key={mode} {...pane}>
      {mode === 'explore' && <Explore focus={query.p}/>}
      {mode === 'regions' && <Regions/>}
      {mode === 'type' && <TypeDates/>}
      {mode === 'order' && <Order/>}
    </motion.div></AnimatePresence>
  </section>;
}

function Explore({focus}) {
  const prog = useProgress();
  const [on, setOn] = useState(focus || null);
  useEffect(() => {if (focus) setTimeout(() => document.getElementById(`p-${focus}`)?.scrollIntoView({behavior: 'smooth', block: 'center'}), 250);}, [focus]);
  return <div className="panel tl">
    <div className="tl-axis" aria-hidden>{TICKS.map(([y, l]) => <span key={y} style={{left: `${xOf(y) * 100}%`}} className={y === 0 ? 'zero' : ''}>{l}</span>)}</div>
    <ol className="tl-rows">{sorted.map((p, i) => {
      const rec = prog.chrono[p.id], isOn = on === p.id;
      return <li key={p.id} id={`p-${p.id}`} className={`tl-row ${isOn ? 'on' : ''} ${rec ? (isWeak(rec) ? 'no' : 'ok') : ''}`}>
        <button className="tl-btn" onClick={() => setOn(isOn ? null : p.id)} aria-expanded={isOn}>
          <span className="tl-name"><b>{p.name}</b><small>{span(p)}</small></span>
          <span className="tl-track">
            {TICKS.map(([y]) => <i key={y} style={{left: `${xOf(y) * 100}%`}} className={y === 0 ? 'zero' : ''}/>)}
            <motion.span className={`tl-bar ${p.start < 0 ? 'bce' : ''}`} style={{left: `${xOf(p.start) * 100}%`, width: `${Math.max(0.8, (xOf(p.end) - xOf(p.start)) * 100)}%`, originX: 0}}
              initial={{scaleX: 0}} animate={{scaleX: 1}} transition={{delay: .05 + i * .04, duration: .5, ease: EASE}}/>
          </span>
        </button>
        <AnimatePresence initial={false}>{isOn && <motion.div className="tl-more" initial={{height: 0, opacity: 0}} animate={{height: 'auto', opacity: 1}} exit={{height: 0, opacity: 0}}>
          <p>{p.hook}</p>
          <ReviewAction target={periodTarget(p.id)} compact/>
          <a className="chip link" href={`#/class/${p.cls}`}>Class {p.cls}: {CLASSES[p.cls].title}</a>
        </motion.div>}</AnimatePresence>
      </li>;
    })}</ol>
  </div>;
}

function TypeDates() {
  const [set, setSet] = useState(() => shuffle(CHRONO_FINAL).slice(0, 10));
  const [vals, setVals] = useState({});
  const [checked, setChecked] = useState(false);
  const res = Object.fromEntries(set.map(p => [p.id, gradeRange(p, vals[p.id])]));
  const pts = set.reduce((a, p) => a + res[p.id].pts, 0);
  const check = () => {
    // Blanks cost points but say nothing about which periods need review.
    for (const p of set) if (vals[p.id]?.trim()) markChrono(p.id, res[p.id].ok);
    setChecked(true);
    if (pts === set.length * 2) celebrate();
  };
  const again = all => {setSet(all ? sorted : shuffle(CHRONO_FINAL).slice(0, 10)); setVals({}); setChecked(false);};
  return <div className="stack">
    <div className="drill-top"><p className="eyebrow">{set.length === 10 ? '10 periods, like the exam' : 'All 19 periods'} · 2 points each</p>
      <div className="row"><button className="btn ghost small" onClick={() => again(false)}><Shuffle size={14}/> 10 random</button><button className="btn ghost small" onClick={() => again(true)}>All 19</button></div></div>
    <div className="panel chrono-list">{set.map(p => <div key={p.id} className={`chrono-row ${checked ? (res[p.id].ok ? 'ok' : 'no') : ''}`}>
      <label htmlFor={`dates-${p.id}`}><b>{p.name}</b></label>
      <input id={`dates-${p.id}`} value={vals[p.id] || ''} onChange={e => setVals(v => ({...v, [p.id]: e.target.value}))} disabled={checked} placeholder={p.start < 0 ? 'e.g. 2600–2100 BCE' : 'e.g. 1500–1750'} autoComplete="off" spellCheck={false}/>
      {checked && <div className="chrono-ans row wrap">
        <span><b>{span(p)}</b> {res[p.id].pts}/2 · {p.hook}</span>
        {!res[p.id].ok && vals[p.id]?.trim() && <ReviewAction target={periodTarget(p.id)} compact/>}
      </div>}
    </div>)}</div>
    <div className="row wrap">{!checked ? <button className="btn primary" onClick={check}>Check my dates</button>
      : <><b className="score-inline">{pts}/{set.length * 2} points</b><button className="btn primary" onClick={() => again(set.length !== 10)}><RotateCcw size={14}/> New set</button></>}</div>
  </div>;
}

function Order() {
  const fresh = () => {const s = shuffle(CHRONO_FINAL).slice(0, 6); return {items: shuffle(s), placed: [], misses: 0, wrong: null};};
  const [st, setSt] = useState(fresh);
  const target = useMemo(() => [...st.items].sort((a, b) => a.start - b.start || a.end - b.end), [st.items]);
  const done = st.placed.length === target.length;
  function tap(p, el) {
    if (done || st.placed.includes(p.id)) return;
    const want = target[st.placed.length];
    if (p.id === want.id || p.start === want.start) {
      const placed = [...st.placed, p.id];
      setSt(s => ({...s, placed, wrong: null}));
      if (placed.length === target.length) {if (!st.misses) celebrate(); else burst(el);}
    } else setSt(s => ({...s, misses: s.misses + 1, wrong: p.id}));
  }
  return <div className="stack">
    <div className="drill-top"><p className="eyebrow">Tap the six periods from earliest to latest</p><button className="btn ghost small" onClick={() => setSt(fresh())}><Shuffle size={14}/> New six</button></div>
    <div className="order-lane panel" aria-label="Your order">{target.map((_, i) => {
      const p = st.placed[i] && CHRONO_FINAL.find(x => x.id === st.placed[i]);
      return <div key={i} className={`slot ${p ? 'full' : ''}`}><span className="slot-n">{i + 1}</span>
        <AnimatePresence>{p && <motion.span className="slot-p" initial={{opacity: 0, y: 12, scale: .9}} animate={{opacity: 1, y: 0, scale: 1}} transition={POP}><b>{p.name}</b><small>{span(p)}</small></motion.span>}</AnimatePresence>
      </div>;
    })}</div>
    <div className="order-pool">{st.items.map(p => {
      const used = st.placed.includes(p.id);
      return <motion.button key={p.id} className={`order-card ${used ? 'used' : ''} ${st.wrong === p.id ? 'wrong' : ''}`} disabled={used} onClick={e => tap(p, e.currentTarget)}
        animate={st.wrong === p.id ? {x: [0, -8, 8, -5, 5, 0]} : {x: 0}} transition={{duration: .35}}>
        {used ? <Check size={14}/> : null}{p.name}
      </motion.button>;
    })}</div>
    {done && <motion.div className="feedback ok" initial={{opacity: 0, y: 6}} animate={{opacity: 1, y: 0}}>
      <div><b>{st.misses ? `In order, with ${st.misses} wrong tap${st.misses > 1 ? 's' : ''}.` : 'Perfect order.'}</b> <span>Spans are shown in each slot.</span></div>
      <button className="btn primary" onClick={() => setSt(fresh())}>Next six</button>
    </motion.div>}
    {st.wrong && !done && <p className="muted small"><X size={12}/> Not that one yet. Look for the earliest start among the rest.</p>}
  </div>;
}

const PERIOD = Object.fromEntries(CHRONO_FINAL.map(p => [p.id, p]));

// All 66 short IDs on one grid: rows are the final's periods, columns are regions.
function Regions() {
  const [hide, setHide] = useState(false);
  return <div className="stack">
    <div className="row wrap between">
      <p className="muted small rg-note">Every short ID on the final, placed by where and when. Dot = new on the final. Tap a term for its card. Hide the terms and recall what sits in each cell.</p>
      <button className="btn ghost small" onClick={() => setHide(h => !h)}>{hide ? 'Show terms' : 'Hide terms'}</button>
    </div>
    <div className="panel rg-wrap"><table className="rg">
      <thead><tr><th scope="col">Period</th>{REGION_COLS.map(c => <th key={c} scope="col">{c}</th>)}</tr></thead>
      <tbody>{REGION_ERAS.map((e, ei) => <tr key={e.label}>
        <th scope="row"><b>{e.label}</b>{e.periods.map(id => <small key={id}>{PERIOD[id].name} <span>{span(PERIOD[id])}</span></small>)}</th>
        {REGION_COLS.map((c, ci) => {
          const ks = FINAL_ORDER.filter(k => REGION_OF[k]?.[0] === ei && REGION_OF[k]?.[1] === ci);
          return <td key={c}>{hide ? (ks.length ? <span className="rg-count">{ks.length} term{ks.length > 1 ? 's' : ''}</span> : null)
            : ks.map(k => <a key={k} className="rg-term" href={`#/ids?k=${k}`}><b>{IDS[k].name}</b>{FINAL_NEW_SET.has(k) && <i className="dot-new" aria-label="new on the final"/>}<small>C{IDS[k].cls} · {REGION_OF[k][2]}</small></a>)}</td>;
        })}
      </tr>)}</tbody>
    </table></div>
  </div>;
}
