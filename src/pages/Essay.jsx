// The thematic essay: draw two themes like the exam, pick one, write against the clock, check it.
import React, {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Check, ChevronDown, Clock3, PenLine, Shuffle} from 'lucide-react';
import {FINAL_GUIDE, THEMES, themeByKey} from '../content';
import {saveEssay, shuffle, useProgress} from '../lib/store';
import {setQuery} from '../lib/router';
import {EssayBox, SelfCheck, ThemeHelp, words} from '../components/EssayBits';
import {T, clock, pane, useTicker} from '../components/Fx';

export default function Essay({query}) {
  const prog = useProgress();
  const q = query.theme && themeByKey[query.theme] ? query.theme : null;
  const [pair, setPair] = useState(() => q ? [q, shuffle(THEMES.filter(t => t.key !== q))[0].key] : shuffle(THEMES).slice(0, 2).map(t => t.key));
  const [pick, setPick] = useState(q);
  const [text, setText] = useState(() => (q && prog.essays?.[q]?.text) || '');
  const [marks, setMarks] = useState({});
  const [shown, setShown] = useState(false);
  const [start, setStart] = useState(null);
  const [all, setAll] = useState(false);
  const now = useTicker(!!start);
  const left = start ? Math.max(0, 25 * 60 - Math.floor((now - start) / 1000)) : 25 * 60;
  const choose = k => {setPick(k); setText(prog.essays?.[k]?.text || ''); setShown(false); setMarks({}); setQuery({theme: k});};
  const draw = () => {setPair(shuffle(THEMES).slice(0, 2).map(t => t.key)); setPick(null); setText(''); setShown(false); setMarks({}); setStart(null); setQuery({theme: null});};
  const t = pick && themeByKey[pick];
  const drafts = Object.keys(prog.essays || {}).length;
  return <section>
    <header className="mode-head">
      <div><p className="eyebrow">Writing · 20 points</p><h1>The essay.</h1>
        <p className="muted lede">On the exam you get two of the ten themes and write on one: about three paragraphs, with at least two concrete examples from different moments in the course.</p></div>
      <div className="head-stat"><span className="big-num">{drafts}</span><span>of 10 themes drafted<small>Drafts save in this browser</small></span></div>
    </header>
    <div className="drill-top"><p className="eyebrow">Choose 1 of 2</p><button className="btn ghost small" onClick={draw}><Shuffle size={14}/> Draw two new themes</button></div>
    <div className="pick-grid two">{pair.map(k => <button key={k} className={`pick theme ${pick === k ? 'on' : ''}`} aria-pressed={pick === k} onClick={() => choose(k)}>
      <span className="pick-box">{pick === k ? <Check size={14}/> : '+'}</span>{themeByKey[k].name}{prog.essays?.[k] && <small className="muted"> draft saved</small>}
    </button>)}</div>
    <AnimatePresence mode="wait">{t ? <motion.div key={t.key} className="stack" {...pane}>
      <div className="row wrap"><span className={`timer ${start && left < 60 ? 'urgent' : ''}`}><Clock3 size={15}/>{clock(left)}</span>
        {!start ? <button className="btn secondary small" onClick={() => setStart(Date.now())}>Start a 25-minute clock</button> : <span className="muted small">About 25 minutes is a fair share of the exam’s time.</span>}</div>
      <EssayBox theme={t} value={text} onChange={v => {setText(v); saveEssay(t.key, v);}}/>
      <div className="row wrap"><span className="muted small">{words(text)} words</span>{!shown && <button className="btn primary" onClick={() => setShown(true)}><PenLine size={15}/> Done: check it</button>}</div>
      {shown ? <motion.div className="panel card stack" {...pane}><SelfCheck marks={marks} setMarks={setMarks}/><ThemeHelp t={t}/></motion.div>
        : <details className="ref panel"><summary><ChevronDown size={15}/> Stuck? Terms that fit this theme</summary><ThemeHelp t={t} pairs={false}/></details>}
    </motion.div> : <p className="muted empty">Pick one of the two themes to start.</p>}</AnimatePresence>
    <div className="refs">
      <article className="panel card"><h3>How to build it</h3><ul className="tips">{FINAL_GUIDE.essay.map(e => <li key={e}>{e}</li>)}</ul></article>
      <article className="panel card"><h3>All 10 themes</h3>
        <ul className="theme-list">{THEMES.map(x => <li key={x.key}><button className="linkish" onClick={() => {setPair([x.key, shuffle(THEMES.filter(y => y.key !== x.key))[0].key]); choose(x.key);}}>{x.name}</button>{prog.essays?.[x.key] && <Check size={13}/>}</li>)}</ul>
        <button className="btn ghost small" onClick={() => setAll(a => !a)}>{all ? 'Hide' : 'Show'} an angle for each</button>
        <AnimatePresence>{all && <motion.ul className="tips" initial={{height: 0, opacity: 0}} animate={{height: 'auto', opacity: 1}} exit={{height: 0, opacity: 0}} transition={{duration: T.base}}>{THEMES.map(x => <li key={x.key}><b>{x.name}.</b> {x.angle}</li>)}</motion.ul>}</AnimatePresence>
      </article>
    </div>
  </section>;
}
