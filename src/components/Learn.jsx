// Lessons: one part at a time (full), or one screen per class (fast pass).
import React, {useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowLeft, ArrowRight, ChevronDown, Flame, ListChecks, Rows3} from 'lucide-react';
import {CLASSES, FINAL_ORDER, IDS, fmtDate} from '../content';
import {IdChips, IdModel} from './IdCard';
import {MiniMap, Stamp, Visual, WikiImg} from './Media';
import {POP, T, pane, useKeys} from './Fx';

export const finalIdsOf = n => FINAL_ORDER.filter(k => IDS[k].cls === n);

export function BeatView({b, i, n, children}) {
  const media = b.scene || b.img || b.map;
  const id = b.id && IDS[b.id];
  return <article className={`beat panel ${b.myth ? 'myth' : ''}`}>
    <div className="beat-tags">
      <span className="chip">{i + 1} / {n}</span>
      {id && <a className="chip id" href={`#/ids?k=${b.id}`}>Short ID: {id.name}</a>}
      {b.myth && <span className="chip myth"><Flame size={11}/> Myth-buster</span>}
      {children}
    </div>
    <h2>{b.h}</h2>
    <div className={`beat-body ${media ? 'has-media' : ''}`}>
      <ul className="points">{b.p.map(([ic, tx], j) => <motion.li key={j} initial={{opacity: 0, x: -10}} animate={{opacity: 1, x: 0}} transition={{delay: .1 * j + .08, duration: T.base}}>
        <motion.span className="ic" aria-hidden initial={{scale: 0, rotate: -25}} animate={{scale: 1, rotate: 0}} transition={{...POP, delay: .1 * j + .14}}>{ic}</motion.span>
        <span>{tx}</span>
      </motion.li>)}</ul>
      {media && <div className="beat-media">{b.scene && <Stamp s={b.scene}/>}{b.img && <WikiImg title={b.img}/>}{b.map && <MiniMap m={b.map}/>}</div>}
    </div>
    {b.visual && <Visual v={b.visual}/>}
    {id && !id.pending && <IdModel id={b.id}/>}
  </article>;
}

export function BeatFlow({cls, index, setIndex, onFinish, finishLabel = 'Check yourself', showTitle = true, renderReview}) {
  const c = CLASSES[cls];
  const beats = c.lesson?.beats || [];
  const i = Math.max(0, Math.min(index || 0, beats.length - 1));
  const top = useRef(null);
  const goTo = n => {setIndex(Math.max(0, n)); const el = top.current; if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({behavior: 'smooth', block: 'start'});};
  const last = i === beats.length - 1;
  useKeys(e => {
    if (e.key === 'ArrowRight') {e.preventDefault(); last ? onFinish() : goTo(i + 1);}
    if (e.key === 'ArrowLeft' && i > 0) {e.preventDefault(); goTo(i - 1);}
  }, [i, last]);
  if (!beats.length) return <article className="panel card"><h2>{c.title}</h2><p className="muted">No lesson for this class yet.</p><button className="btn primary" onClick={onFinish}>Next <ArrowRight size={15}/></button></article>;
  return <div className="learn" ref={top}>
    <div className="learn-top">
      {showTitle ? <p className="eyebrow">Class {cls} · {c.title}</p> : <p className="eyebrow">Part {i + 1} of {beats.length}</p>}
      <div className="beatbar" role="tablist" aria-label="Lesson parts">
        {beats.map((_, j) => <button key={j} role="tab" aria-selected={j === i} aria-label={`Part ${j + 1}`} className={j < i ? 'past' : j === i ? 'on' : ''} onClick={() => goTo(j)}/>)}
        <i className="check" title="Questions"/>
      </div>
    </div>
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={`${cls}-${i}`} {...pane}><BeatView b={beats[i]} i={i} n={beats.length}>{renderReview?.(cls, i)}</BeatView></motion.div>
    </AnimatePresence>
    <div className="learn-ctrl">
      <button className="btn ghost" onClick={() => goTo(i - 1)} disabled={i === 0}><ArrowLeft size={15}/> Previous</button>
      <span className="muted small keys-hint">← → to move</span>
      <button className="btn primary" onClick={() => last ? onFinish() : goTo(i + 1)}>{last ? <>{finishLabel} <ListChecks size={15}/></> : <>Next <ArrowRight size={15}/></>}</button>
    </div>
  </div>;
}

// One screen per class: the summary, every part as a line you can open, the final terms, then a short check.
export function Express({cls, onCheck, renderReview}) {
  const c = CLASSES[cls];
  const beats = c.lesson?.beats || [];
  const [open, setOpen] = useState({});
  const [all, setAll] = useState(false);
  const [term, setTerm] = useState(null);
  const ids = finalIdsOf(cls);
  return <motion.article className="xp panel" {...pane}>
    <header className="xp-head">
      <span className="cnum big">{cls}</span>
      <div>
        <p className="eyebrow">{fmtDate(c.date)}{c.unit ? ` · Unit ${c.unit}` : ''}</p>
        <h2>{c.title}</h2>
      </div>
    </header>
    {c.lesson?.summary && <p className="xp-sum">{c.lesson.summary}</p>}
    <div className="xp-bar">
      <span className="muted small">{beats.length} parts · tap a line to open it</span>
      <button className="btn ghost small" onClick={() => {setAll(a => !a); setOpen({});}}><Rows3 size={14}/> {all ? 'Close all' : 'Open all'}</button>
    </div>
    <ol className="xp-list">{beats.map((b, j) => {
      const on = all || open[j];
      const review = on && renderReview?.(cls, j);
      return <li key={j} className={on ? 'on' : ''}>
        <button className="xp-row" onClick={() => setOpen(o => ({...o, [j]: !o[j]}))} aria-expanded={!!on}>
          <span className="ic" aria-hidden>{b.p[0]?.[0]}</span>
          <span className="xp-h">{b.h}</span>
          {b.id && <span className="chip id tiny">ID</span>}
          {b.myth && <span className="chip myth tiny"><Flame size={10}/></span>}
          <ChevronDown size={15} className="chev"/>
        </button>
        <AnimatePresence initial={false}>
          {on && <motion.ul className="points small-points" initial={{height: 0, opacity: 0}} animate={{height: 'auto', opacity: 1}} exit={{height: 0, opacity: 0}} transition={{duration: T.base}}>
            {b.p.map(([ic, tx], k) => <li key={k}><span className="ic" aria-hidden>{ic}</span><span>{tx}</span></li>)}
            {review && <li>{review}</li>}
          </motion.ul>}
        </AnimatePresence>
      </li>;
    })}</ol>
    {ids.length > 0 && <section className="xp-ids">
      <h3>On the final from this class</h3>
      <IdChips ids={ids} onPick={k => setTerm(t => t === k ? null : k)}/>
      <AnimatePresence mode="wait">{term && <motion.div key={term} {...pane}><IdModel id={term} open label={IDS[term].name}/></motion.div>}</AnimatePresence>
    </section>}
    <div className="row end"><button className="btn primary" onClick={onCheck}>Quick check: 3 questions <ListChecks size={15}/></button></div>
  </motion.article>;
}
