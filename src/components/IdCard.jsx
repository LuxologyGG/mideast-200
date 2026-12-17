// Short IDs: the four-part model answer, and a writer that self-scores against it.
import React, {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Check, ChevronDown, Eye, PenLine, RotateCcw} from 'lucide-react';
import {FINAL_NEW_SET, IDS} from '../content';
import {scoreId, useProgress} from '../lib/store';
import {T} from './Fx';

export const RUBRIC = [
  {key: 'intro', pts: 2, label: t => t.kind === 'concept' ? 'Definition' : 'When + where'},
  {key: 'd1', pts: 1, label: () => 'Detail 1'},
  {key: 'd2', pts: 1, label: () => 'Detail 2'},
  {key: 'sig', pts: 1, label: () => 'Significance'}
];

const firstSentence = s => {const m = String(s || '').match(/^.*?[.!?](\s|$)/); return (m ? m[0] : s || '').trim();};
export const oneLine = k => {const t = IDS[k]; return t.hook || firstSentence(t.intro);};

export function Src({src = []}) {
  if (!src.length) return null;
  return <span className="src-tags">{src.map(s => <span key={s} className="src">{s}</span>)}</span>;
}

export function IdModel({id, open: startOpen = false, label}) {
  const t = IDS[id];
  const [open, setOpen] = useState(startOpen);
  if (!t || t.pending) return null;
  return <div className={`idmodel ${open ? 'open' : ''}`}>
    <button className="idmodel-h" onClick={() => setOpen(o => !o)} aria-expanded={open}>
      <PenLine size={14}/><b>{label || `How to write it: ${t.name}`}</b><ChevronDown size={15} className="chev"/>
    </button>
    <AnimatePresence initial={false}>
      {open && <motion.div className="idmodel-grid" initial={{height: 0, opacity: 0}} animate={{height: 'auto', opacity: 1}} exit={{height: 0, opacity: 0}} transition={{duration: T.base}}>
        {RUBRIC.map(r => <p key={r.key}><b>{r.label(t)}<small>{r.pts} {r.pts === 1 ? 'pt' : 'pts'}</small></b>{t[r.key]}</p>)}
        <Src src={t.src}/>
      </motion.div>}
    </AnimatePresence>
  </div>;
}

export function IdChips({ids, onPick}) {
  const prog = useProgress();
  return <div className="chips">{ids.map(k => {
    const b = prog.ids[k]?.best;
    const inner = <>{IDS[k].name}{FINAL_NEW_SET.has(k) && <i className="dot-new" title="New on the final"/>}{b !== undefined && <small className={`sc s${b}`}>{b}/5</small>}</>;
    return onPick ? <button key={k} className="chip id" onClick={() => onPick(k)}>{inner}</button> : <a key={k} className="chip id" href={`#/ids?k=${k}`}>{inner}</a>;
  })}</div>;
}

export function IdWriter({id, onScored, onNext, compact = false, children}) {
  const t = IDS[id];
  const prog = useProgress();
  const [txt, setTxt] = useState('');
  const [shown, setShown] = useState(false);
  const [marks, setMarks] = useState({});
  const [saved, setSaved] = useState(false);
  if (!t) return null;
  const best = prog.ids[id]?.best;
  const score = RUBRIC.reduce((a, r) => a + (marks[r.key] ? r.pts : 0), 0);
  const reset = () => {setTxt(''); setShown(false); setMarks({}); setSaved(false);};
  return <article className="idwriter panel">
    <header>
      <h3>{t.name}</h3>
      <div className="chips">
        <span className="chip">{t.kind === 'concept' ? 'Concept' : 'Artifact / event'}</span>
        <a className="chip link" href={`#/class/${t.cls}`}>Class {t.cls}</a>
        {FINAL_NEW_SET.has(id) && <span className="chip new">New on the final</span>}
        {best !== undefined && <span className={`chip sc s${best}`}>Best {best}/5</span>}
      </div>
    </header>
    {!compact && <p className="muted small">3–4 sentences: {t.kind === 'concept' ? 'define it' : 'when and where'}, two details, why it matters for the class.</p>}
    <textarea value={txt} onChange={e => setTxt(e.target.value)} rows={compact ? 4 : 5} placeholder={t.kind === 'concept' ? 'Definition. Detail. Detail. Why it matters.' : 'When and where. Detail. Detail. Why it matters.'} aria-label={`Your short ID for ${t.name}`}/>
    {!shown ? <div className="row"><button className="btn primary" onClick={() => setShown(true)}><Eye size={15}/> Show the model</button></div>
      : <motion.div className="grade" initial={{opacity: 0, y: 6}} animate={{opacity: 1, y: 0}}>
        <p className="small muted">Tick each part your answer covered.</p>
        {RUBRIC.map(r => <label key={r.key} className={`rub ${marks[r.key] ? 'on' : ''}`}>
          <input type="checkbox" checked={!!marks[r.key]} onChange={e => {setMarks(m => ({...m, [r.key]: e.target.checked})); setSaved(false);}}/>
          <span className="rub-h">{r.label(t)} <small>{r.pts} {r.pts === 1 ? 'pt' : 'pts'}</small></span>
          <span className="rub-model">{t[r.key]}</span>
        </label>)}
        <div className="row wrap grade-foot">
          <b className={`score-big s${score}`}>{score}/5</b>
          <button className="btn primary" onClick={() => {scoreId(id, score); setSaved(true); onScored?.(score);}} disabled={saved}>{saved ? <><Check size={15}/> Saved</> : 'Save score'}</button>
          {saved && onNext && <button className="btn secondary" onClick={onNext}>Next term</button>}
          <button className="btn ghost" onClick={reset}><RotateCcw size={14}/> Try again</button>
          {children}
        </div>
        <Src src={t.src}/>
      </motion.div>}
  </article>;
}
