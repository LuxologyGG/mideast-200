// The map tool: learn the 30 map quiz locations, find them, name them, take a timed run like the
// real quiz, and see every place pinned in class. The Map section and the Map quiz page both use it.
import React, {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight, Check, Eye, RotateCcw, Timer, X} from 'lucide-react';
import GeoMap, {GEO, fitBox} from './GeoMap';
import {CLASSES, PLACE_CLASSES, QUIZ, SAME_AS, UNITS} from '../content';
import {getProgress, isWeak, markMap, saveTest, shuffle, useProgress} from '../lib/store';
import {setQuery} from '../lib/router';
import {GROUPS, KIND, grade, quizById, shapeOf} from '../lib/mapquiz';
import {burst, celebrate, pane} from './Fx';
import './MapStudio.css';

export const MODE_LABEL = {learn: 'Learn the 30', find: 'Find it', name: 'Name it', quiz: 'Timed quiz', places: 'Places from class'};
export const QUIZ_BOX = fitBox(Object.values(GEO.quiz), {padX: 36, padY: 28, ratio: 1.45});
const placeXY = name => GEO.places[name] || GEO.places[SAME_AS[name]];
const PLACE_NAMES = Object.keys(PLACE_CLASSES).filter(placeXY).sort((a, b) => a.localeCompare(b));
const PLACES_BOX = fitBox(PLACE_NAMES.map(placeXY), {padX: 30, padY: 26, ratio: 1.6});
const OTHER_NAMES = {};
for (const [alt, main] of Object.entries(SAME_AS)) (OTHER_NAMES[main] ||= []).push(alt);
const ALL_IDS = QUIZ.map(q => q.id);
const QUIZ_MINUTES = 10;
const nameOf = id => quizById[id].name;
const idsOf = group => group === 'all' ? ALL_IDS : GROUPS.find(g => g.key === group).ids;
// Shaky ones first, then the rest, each part shuffled.
const order = ids => {
  const map = getProgress().map || {};
  return [...shuffle(ids.filter(id => isWeak(map[id]))), ...shuffle(ids.filter(id => !isWeak(map[id])))];
};
export const knownCount = prog => QUIZ.filter(q => {const r = prog.map?.[q.id]; return r && r.r > 0 && !isWeak(r);}).length;

export default function MapStudio({modes, query}) {
  const mode = modes.includes(query.mode) ? query.mode : modes[0];
  const pick = k => setQuery({mode: k === modes[0] ? null : k, loc: null, p: null});
  return <div className="mq">
    <div className="row wrap toolbar"><div className="seg" role="tablist" aria-label="Map practice">{modes.map(k =>
      <button key={k} role="tab" aria-selected={mode === k} className={mode === k ? 'on' : ''} onClick={() => pick(k)}>{MODE_LABEL[k]}</button>)}</div></div>
    <AnimatePresence mode="wait"><motion.div key={mode} {...pane}>
      {mode === 'learn' && <Learn want={query.loc}/>}
      {mode === 'find' && <Drill kind="find"/>}
      {mode === 'name' && <Drill kind="name"/>}
      {mode === 'quiz' && <TimedQuiz/>}
      {mode === 'places' && <Places want={query.p}/>}
    </motion.div></AnimatePresence>
  </div>;
}

export function Shape({kind}) {
  const k = shapeOf(kind);
  return <svg className={`mq-shape k-${k}`} viewBox="0 0 12 12" aria-hidden>
    {k === 'feature' ? <path d="M6 1.2L11 10.2H1Z"/> : k === 'area' ? <rect x="2.4" y="2.4" width="7.2" height="7.2" transform="rotate(45 6 6)"/> : <circle cx="6" cy="6" r="4.4"/>}
  </svg>;
}

function MapFrame({children, legend = true}) {
  return <figure className="panel mq-map">
    {children}
    <figcaption className="mq-legend">
      {legend && <><span><Shape kind="water"/> Body of water</span><span><Shape kind="feature"/> Geographic feature</span><span><Shape kind="area"/> Area</span></>}
      <span className="mq-credit">Basemap: Natural Earth</span>
    </figcaption>
  </figure>;
}

function GroupPick({value, onChange}) {
  return <div className="mq-groups" role="group" aria-label="Which locations">
    {[['all', `All ${QUIZ.length}`], ...GROUPS.map(g => [g.key, `${g.label} (${g.ids.length})`])].map(([k, l]) =>
      <button key={k} className={`chip ${value === k ? 'on' : ''}`} aria-pressed={value === k} onClick={() => onChange(k)}>{l}</button>)}
  </div>;
}

const statusOf = rec => !rec ? '' : isWeak(rec) ? 'no' : 'ok';
function Record({rec}) {
  if (!rec) return <p className="muted small">Not practiced yet.</p>;
  return <p className={`small mq-rec ${statusOf(rec)}`}>{isWeak(rec) ? 'Still shaky' : 'Known'} · right {rec.r}, missed {rec.w}</p>;
}

// ---------- Learn the 30 ----------
function Learn({want}) {
  const prog = useProgress();
  const [group, setGroup] = useState('all');
  const [sel, setSel] = useState(quizById[want] ? want : null);
  useEffect(() => {if (quizById[want]) {setSel(want); setGroup('all');}}, [want]);
  const toggle = id => setSel(s => s === id ? null : id);
  const ids = idsOf(group);
  const markers = ids.map(id => {
    const q = quizById[id];
    return {key: id, xy: GEO.quiz[id], kind: q.kind, label: q.short || q.name, state: sel === id ? 'active' : '', onClick: () => toggle(id), aria: q.name};
  });
  const q = sel && quizById[sel];
  return <>
    <GroupPick value={group} onChange={g => {setGroup(g); if (sel && !idsOf(g).includes(sel)) setSel(null);}}/>
    <div className="mq-layout">
      <MapFrame><GeoMap box={QUIZ_BOX} markers={markers} quizRivers labelFit label="Map of the map quiz locations"/></MapFrame>
      <aside className="panel mq-side">
        <AnimatePresence mode="wait" initial={false}>{q
          ? <motion.div key={q.id} className="mq-info" initial={{opacity: 0, y: 6}} animate={{opacity: 1, y: 0}} exit={{opacity: 0}}>
            <p className="eyebrow">{KIND[q.kind]}</p>
            <h3>{q.name}</h3>
            {q.kind === 'river' && <p className="muted small">Rivers count as bodies of water on the course list.</p>}
            <Record rec={prog.map?.[q.id]}/>
          </motion.div>
          : <motion.p key="hint" className="muted small mq-hint" initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}>Click a marker or a name to find it on the map. Names that would overlap are hidden until you pick them.</motion.p>}
        </AnimatePresence>
        {GROUPS.filter(g => group === 'all' || g.key === group).map(g => <div key={g.key} className="mq-list">
          <h4>{g.label}</h4>
          <ul>{g.ids.map(id => <li key={id}><button className={`mq-li ${sel === id ? 'on' : ''}`} aria-pressed={sel === id} onClick={() => toggle(id)}>
            <Shape kind={quizById[id].kind}/><span>{nameOf(id)}</span><i className={`mq-st ${statusOf(prog.map?.[id])}`} aria-hidden/>
          </button></li>)}</ul>
        </div>)}
      </aside>
    </div>
  </>;
}

// ---------- Find it / Name it ----------
const fresh = ids => ({queue: order(ids), i: 0, right: 0, missed: [], answer: null});

function Drill({kind}) {
  const [group, setGroup] = useState('all');
  const [run, setRun] = useState(() => fresh(ALL_IDS));
  const [text, setText] = useState('');
  const timer = useRef(null);
  const input = useRef(null);
  const winRef = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const restart = ids => {clearTimeout(timer.current); setText(''); setRun(fresh(ids));};
  const target = run.queue[run.i];
  const done = run.i >= run.queue.length;
  const next = () => {clearTimeout(timer.current); setText(''); setRun(r => ({...r, i: r.i + 1, answer: null}));};
  useEffect(() => {if (kind === 'name' && !done) input.current?.focus();}, [run.i, done, kind]);
  useEffect(() => {if (done && run.queue.length && !run.missed.length && winRef.current) burst(winRef.current);}, [done]); // eslint-disable-line react-hooks/exhaustive-deps

  const answer = (ok, extra) => {
    if (run.answer || done) return;
    markMap(target, ok);
    setRun(r => ({...r, right: r.right + (ok ? 1 : 0), missed: ok ? r.missed : [...r.missed, target], answer: {ok, ...extra}}));
    if (ok && kind === 'find') timer.current = setTimeout(next, 750);
  };
  const submit = e => {
    e.preventDefault();
    if (run.answer) {next(); return;}
    if (!text.trim()) return;
    const g = grade(target, text);
    answer(g.ok, {text, exact: g.exact});
  };

  if (done) return <>
    <GroupPick value={group} onChange={g => {setGroup(g); restart(idsOf(g));}}/>
    <div className="panel win" ref={winRef}>
      <span className="win-ic"><Check size={24}/></span>
      <h2>{run.right} of {run.queue.length}</h2>
      <p className="muted">{run.missed.length ? <>Missed: {run.missed.map(nameOf).join(', ')}.</> : 'Every one right.'}</p>
      <div className="row wrap">
        {run.missed.length > 0 && <button className="btn primary" onClick={() => restart(run.missed)}>Practice the {run.missed.length} you missed</button>}
        <button className="btn secondary" onClick={() => restart(idsOf(group))}><RotateCcw size={15}/> Go again</button>
      </div>
    </div>
  </>;

  const a = run.answer;
  const markers = [...new Set([...idsOf(group), ...run.queue])].map(id => {
      const q = quizById[id];
      const isT = id === target, picked = a && a.picked === id;
      let state = '';
      if (kind === 'name') state = isT ? (a ? (a.ok ? 'ok' : 'no') : 'active') : 'dim';
      else if (a) state = isT ? (a.ok ? 'ok' : 'answer') : picked ? 'no' : '';
      const show = a && (isT || picked);
      return {key: id, xy: GEO.quiz[id], kind: q.kind, state, active: show, label: show ? (q.short || q.name) : undefined,
        onClick: kind === 'find' && !a ? () => answer(id === target, {picked: id}) : undefined, aria: kind === 'find' ? 'A location on the map' : undefined};
    });
  return <>
    <GroupPick value={group} onChange={g => {setGroup(g); restart(idsOf(g));}}/>
    <div className="mq-layout">
      <MapFrame><GeoMap box={QUIZ_BOX} markers={markers} quizRivers labelFit label={kind === 'find' ? `Find ${nameOf(target)} on the map` : 'Map with one location marked'}/></MapFrame>
      <div className="mq-drill">
        <div className="panel mq-ask">
          <div className="mq-ask-top">
            <p className="eyebrow">{kind === 'find' ? 'Click it on the map' : 'Name the marked location'}</p>
            <span className="mq-count">{run.i + 1} of {run.queue.length} · {run.right} right</span>
          </div>
          {kind === 'find' ? <h2>{nameOf(target)}</h2> : <form className="mq-name" onSubmit={submit}>
            <input ref={input} value={text} onChange={e => setText(e.target.value)} readOnly={!!a} placeholder="Type its name" aria-label="Name of the marked location" autoComplete="off" spellCheck={false}/>
            {!a && <><button className="btn primary" type="submit" disabled={!text.trim()}>Check</button>
              <button className="btn ghost" type="button" onClick={() => answer(false, {text: '', shown: true})}><Eye size={15}/> Show me</button></>}
          </form>}
        </div>
        <AnimatePresence>{a && <motion.div className={`feedback ${a.ok ? 'ok' : 'no'} mq-fb`} initial={{opacity: 0, y: 6}} animate={{opacity: 1, y: 0}} exit={{opacity: 0}}>
          <span>{a.ok ? <><b>Right.</b>{kind === 'name' && !a.exact && <> On the quiz it is spelled <b>{nameOf(target)}</b>.</>}{kind === 'name' && a.exact && nameOf(target) !== a.text.trim() && <> {nameOf(target)}.</>}</>
            : kind === 'find' ? <><b>Not quite.</b> You picked {nameOf(a.picked)}. {nameOf(target)} is the pulsing marker.</>
              : <><b>{a.shown ? 'Here it is:' : 'Not quite.'}</b> It is the <b>{nameOf(target)}</b>.{a.text && <> You wrote “{a.text.trim()}”.</>}</>}</span>
          {!(a.ok && kind === 'find') && <button className="btn primary small" autoFocus={kind === 'find'} onClick={next}>Next <ArrowRight size={14}/></button>}
        </motion.div>}</AnimatePresence>
      </div>
    </div>
  </>;
}

// ---------- Timed quiz ----------
const clock = ms => {const s = Math.ceil(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;};

function TimedQuiz() {
  const prog = useProgress();
  const [run, setRun] = useState(null);
  const [now, setNow] = useState(() => Date.now());
  const [focus, setFocus] = useState(null);
  const inputs = useRef({});
  const runRef = useRef(run);
  runRef.current = run;
  const live = run && !run.done;
  useEffect(() => {
    if (!live) return undefined;
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, [live]);
  const left = live ? Math.max(0, run.ends - now) : 0;
  const start = () => {setFocus(null); setNow(Date.now()); setRun({order: shuffle(ALL_IDS), vals: {}, ends: Date.now() + QUIZ_MINUTES * 60000, done: false});};
  const handIn = () => {
    const r = runRef.current;
    if (!r || r.done) return;
    const res = Object.fromEntries(r.order.map(id => [id, grade(id, r.vals[id])]));
    const right = r.order.filter(id => res[id].ok).length;
    r.order.forEach(id => markMap(id, res[id].ok));
    const pct = Math.round(right / r.order.length * 100);
    saveTest('map-quiz', {pct, right, total: r.order.length, at: Date.now()});
    setRun({...r, done: true, res, right, pct});
    setFocus(null);
    if (right === r.order.length) celebrate();
    window.scrollTo({top: 0, behavior: 'smooth'});
  };
  useEffect(() => {if (live && left <= 0) handIn();}, [live, left]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!run) {
    const best = prog.tests?.['map-quiz']?.best, n = prog.tests?.['map-quiz']?.n || 0;
    return <div className="panel card mq-intro">
      <span className="mq-intro-ic"><Timer size={22}/></span>
      <div>
        <h3>All 30, in {QUIZ_MINUTES} minutes</h3>
        <p className="muted">Like the real quiz: every location is numbered on a blank map. Type a name for each number, then hand it in. Spelling slips are forgiven, but the review shows the spelling to learn.</p>
        {best !== undefined && <p className="small mq-rec ok">Best so far: {best}% · {n} {n === 1 ? 'run' : 'runs'}</p>}
        <button className="btn primary" onClick={start}><Timer size={15}/> Start the timed quiz</button>
      </div>
    </div>;
  }
  const num = Object.fromEntries(run.order.map((id, i) => [id, i + 1]));
  const goTo = id => {const el = inputs.current[id]; if (el) {el.focus(); el.scrollIntoView({block: 'nearest', behavior: 'smooth'});}};
  const markers = run.order.map(id => {
    const q = quizById[id];
    const state = run.done ? (run.res[id].ok ? 'ok' : 'no') : focus === id ? 'active' : run.vals[id]?.trim() ? 'filled' : '';
    return {key: id, xy: GEO.quiz[id], kind: q.kind, num: num[id], state, active: !run.done && focus === id,
      label: run.done && !run.res[id].ok ? (q.short || q.name) : undefined, onClick: run.done ? undefined : () => goTo(id), aria: `Location ${num[id]}`};
  });
  const blanks = run.order.filter(id => !run.vals[id]?.trim()).length;
  return <>
    <div className="panel mq-prompt">
      {run.done ? <div><p className="eyebrow">Handed in</p><h2>{run.right} of {run.order.length} · {run.pct}%</h2></div>
        : <div><p className="eyebrow">Timed quiz</p><h2 className="mq-sub">Type a name for each number</h2></div>}
      <div className="row wrap">
        {run.done ? <button className="btn primary" onClick={start}><RotateCcw size={15}/> Try again</button>
          : <><span className={`timer ${left < 60000 ? 'urgent' : ''}`} role="timer" aria-live="off"><Timer size={15}/> {clock(left)}</span>
            <button className="btn primary" onClick={handIn}>Hand in{blanks ? ` (${blanks} blank)` : ''}</button></>}
        {run.done && run.right < run.order.length && <button className="btn secondary" onClick={() => setQuery({mode: 'name'})}>Drill the misses in Name it</button>}
      </div>
    </div>
    <div className="mq-layout quiz">
      <MapFrame><GeoMap box={QUIZ_BOX} markers={markers} quizRivers labelFit label="Blank map with numbered locations"/></MapFrame>
      <ol className="panel mq-answers">{run.order.map((id, i) => {
        const r = run.done && run.res[id];
        return <li key={id} className={`mq-ans ${r ? (r.ok ? 'ok' : 'no') : ''} ${focus === id ? 'on' : ''}`}>
          <label htmlFor={`mq-${id}`}>{i + 1}</label>
          <div>
            <input id={`mq-${id}`} ref={el => {inputs.current[id] = el;}} value={run.vals[id] || ''} readOnly={run.done} autoComplete="off" spellCheck={false}
              onFocus={() => setFocus(id)} onChange={e => setRun(x => ({...x, vals: {...x.vals, [id]: e.target.value}}))}
              onKeyDown={e => {if (e.key === 'Enter' && !run.done) {e.preventDefault(); const nx = run.order[i + 1]; if (nx) goTo(nx); else e.currentTarget.blur();}}}/>
            {r && (!r.ok || !r.exact) && <small>{r.ok ? <Check size={12}/> : <X size={12}/>} {nameOf(id)}</small>}
          </div>
        </li>;
      })}</ol>
    </div>
  </>;
}

// ---------- Places from class ----------
function Places({want}) {
  const [unit, setUnit] = useState('all');
  const [sel, setSel] = useState(PLACE_CLASSES[want] ? want : null);
  useEffect(() => {if (PLACE_CLASSES[want]) {setSel(want); setUnit('all');}}, [want]);
  const names = PLACE_NAMES.filter(n => unit === 'all' || PLACE_CLASSES[n].some(c => CLASSES[c].unit === unit));
  const toggle = n => setSel(s => s === n ? null : n);
  const pins = names.map(n => ({key: n, xy: placeXY(n), label: n, pulse: sel === n, active: sel === n, color: sel === n ? 'var(--gold)' : undefined, onClick: () => toggle(n)}));
  return <>
    <div className="mq-groups" role="group" aria-label="Which classes">
      {[['all', 'All classes'], ...UNITS.map(u => [u.n, `Unit ${u.n}`])].map(([k, l]) =>
        <button key={k} className={`chip ${unit === k ? 'on' : ''}`} aria-pressed={unit === k} onClick={() => {setUnit(k); if (sel && k !== 'all' && !PLACE_CLASSES[sel].some(c => CLASSES[c].unit === k)) setSel(null);}}>{l}</button>)}
    </div>
    <div className="mq-layout">
      <MapFrame legend={false}><GeoMap box={PLACES_BOX} pins={pins} labelFit label="Map of places pinned in class"/></MapFrame>
      <aside className="panel mq-side">
        <AnimatePresence mode="wait" initial={false}>{sel
          ? <motion.div key={sel} className="mq-info" initial={{opacity: 0, y: 6}} animate={{opacity: 1, y: 0}} exit={{opacity: 0}}>
            <p className="eyebrow">Place</p>
            <h3>{sel}</h3>
            {OTHER_NAMES[sel] && <p className="muted small">Also named in class as {OTHER_NAMES[sel].join(', ')}.</p>}
            <p className="small mq-pinned">Pinned in</p>
            <div className="mq-classes">{PLACE_CLASSES[sel].map(c => <a key={c} className="chip link" href={`#/class/${c}`}>Class {c}: {CLASSES[c].title}</a>)}</div>
          </motion.div>
          : <motion.p key="hint" className="muted small mq-hint" initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}>{names.length} places from the lesson maps. Pick one to see which classes it comes up in. Pins mark modern locations.</motion.p>}
        </AnimatePresence>
        <div className="mq-chips">{names.map(n => <button key={n} className={`chip ${sel === n ? 'on' : ''}`} aria-pressed={sel === n} onClick={() => toggle(n)}>{n}</button>)}</div>
      </aside>
    </div>
  </>;
}
