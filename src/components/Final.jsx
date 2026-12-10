import React, {useMemo, useState} from 'react';
import {motion} from 'motion/react';
import {AlertTriangle, ArrowRight, CalendarClock, Check, Lightbulb, Link2, ListChecks, PenLine, Shuffle, Sparkles} from 'lucide-react';
import {CLASSES, COMMON_MISTAKES, CONNECTIONS, FINAL_GUIDE, FINAL_NEW_SET, FINAL_ORDER, IDS, THEMES, fmtDate, themeByKey} from '../content';
import {saveEssay, shuffle, useProgress} from '../lib/store';
import {setQuery} from '../lib/router';

const idLink = k => `#/class/${IDS[k].cls}?id=${k}`;
const UNIT_VAR = {1: 'var(--coral)', 2: 'var(--cobalt)', 3: 'var(--turq)'};

export function FinalBrief({compact}) {
  const [open, setOpen] = useState(false);
  if (compact && !open) return <div className="fb-strip">
    <CalendarClock size={16}/>
    {FINAL_GUIDE.logistics.slice(0, 4).map(([k, v]) => <span key={k}><b>{k}:</b> {v.split(':')[0]}</span>)}
    <button className="linkish" onClick={() => setOpen(true)}>All exam details</button>
  </div>;
  return <div className="final-brief">
    <section className="fb-card fb-when">
      <h2 className="mini-h"><CalendarClock size={15}/> Before you go</h2>
      <dl className="fb-grid">{FINAL_GUIDE.logistics.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <p className="small muted">{FINAL_GUIDE.status} First posted {fmtDate(FINAL_GUIDE.firstPosted)}, finalized {fmtDate(FINAL_GUIDE.posted)}.</p>
    </section>
    <section className="fb-card">
      <h2 className="mini-h"><ListChecks size={15}/> Format: 100 points</h2>
      <table className="fb-format"><tbody>{FINAL_GUIDE.format.map(([part, what, pts]) => <tr key={part}><th>{part}</th><td>{what}</td><td className="pts">{pts}</td></tr>)}</tbody></table>
      <p className="small muted">Same sections as the unit tests, plus the essay. Chronology: before 1750, answers within 50 years count.</p>
    </section>
    <section className="fb-card">
      <h2 className="mini-h"><Sparkles size={15}/> What changed on Dec 10</h2>
      <ul className="tips">{FINAL_GUIDE.changes.map(c => <li key={c}>{c}</li>)}</ul>
      <p className="small muted">The guide combines the Test 1 and Test 2 terms with {FINAL_NEW_SET.size} new ones (marked New below). The Hebrew Bible, ancient Christianity, ancient Judaism and Zoroastrianism were dropped.</p>
    </section>
    <details className="fb-more">
      <summary><Lightbulb size={15}/> How to study, from the guide and the slides</summary>
      <div className="fb-cols">
        <div><h3 className="mini-h">The guide’s strategy</h3><ol className="tips">{FINAL_GUIDE.howToStudy.map(t => <li key={t}>{t}</li>)}</ol></div>
        <div><h3 className="mini-h">Struggling with significance? (Class 26 slides)</h3><ol className="tips">{FINAL_GUIDE.significance.map(t => <li key={t}>{t}</li>)}</ol></div>
      </div>
      <h3 className="mini-h"><AlertTriangle size={14}/> Common mistakes on Unit Test 2 (Class 24 slides)</h3>
      <ul className="tips">{COMMON_MISTAKES.map(m => <li key={m.text}>{m.text} <a className="chip link" href={`#/class/${m.cls}`}>Class {m.cls}</a></li>)}</ul>
      <p className="small muted">{FINAL_GUIDE.extraCredit}</p>
    </details>
  </div>;
}

export const SELF_CHECK = [
  'Opens by defining the theme and how it changes over time or across settings',
  'Uses at least two concrete examples from different historical moments',
  'The examples are far apart in time, ideally 100 years or more',
  'Compares and contrasts the examples instead of only listing them',
  'Brings in specific short-ID terms, with details',
  'Ends with a concluding sentence'
];

export function ThemeHelp({t, open = true}) {
  return <div className="theme-help">
    <p><b>One angle:</b> {t.angle}</p>
    <p className="mini-h">Terms you could use</p>
    <div className="chips">{t.use.map(k => <a key={k} className={`chip link ${FINAL_NEW_SET.has(k) ? 'new' : ''}`} href={idLink(k)}>{IDS[k].name} <small>C{IDS[k].cls}</small></a>)}</div>
    {open && <>
      <p className="mini-h">Sample pairings, far apart in time</p>
      <ul className="pairs">{t.pairs.map(([a, b, why]) => <li key={a + b}><b>{IDS[a].name}</b> + <b>{IDS[b].name}</b><span>{why}</span></li>)}</ul>
    </>}
    <p className="small muted">Suggestions from this study site, not from the instructors. Check every example against the slides and lectures.</p>
  </div>;
}

export function EssayWriter({theme, value, onChange, disabled, rows = 10}) {
  return <textarea className="essay-box" value={value} onChange={e => onChange(e.target.value)} disabled={disabled} rows={rows}
    aria-label={`Your essay on ${theme.name}`}
    placeholder={'Paragraph 1: define the theme and say how it changes.\n\nParagraph 2: first example, with details and dates.\n\nParagraph 3: a second example from a different period, compared with the first.\n\nA concluding sentence.'}/>;
}

export function SelfCheck({marks, setMarks}) {
  return <div className="selfcheck">
    <p className="small muted">Self-check against the guide’s instructions. This is not the official grading rubric, which has not been posted.</p>
    {SELF_CHECK.map((c, i) => <label key={c} className={`rub ${marks[i] ? 'on' : ''}`}><input type="checkbox" checked={!!marks[i]} onChange={e => setMarks(m => ({...m, [i]: e.target.checked}))}/><span className="rub-h">{c}</span></label>)}
  </div>;
}

const words = s => (s.trim().match(/\S+/g) || []).length;

export function EssayPractice({query}) {
  const prog = useProgress();
  const [pair, setPair] = useState(() => {
    const q = query.theme && themeByKey[query.theme];
    return q ? [q.key, shuffle(THEMES.filter(t => t.key !== q.key))[0].key] : shuffle(THEMES).slice(0, 2).map(t => t.key);
  });
  const [pick, setPick] = useState(query.theme && themeByKey[query.theme] ? query.theme : null);
  const [text, setText] = useState(() => (pick && prog.essays?.[pick]?.text) || '');
  const [marks, setMarks] = useState({});
  const [shown, setShown] = useState(false);
  const draw = () => {setPair(shuffle(THEMES).slice(0, 2).map(t => t.key)); setPick(null); setText(''); setShown(false); setMarks({}); setQuery({theme: null});};
  const choose = k => {setPick(k); setText(prog.essays?.[k]?.text || ''); setShown(false); setMarks({}); setQuery({theme: k});};
  const t = pick && themeByKey[pick];
  return <div className="essay-practice">
    <div className="essay-top">
      <div>
        <p className="eyebrow">Thematic essay · choose 1 of 2 · about 3 paragraphs · 20 points</p>
        <p className="small muted">Write on how the theme figured across the semester, with at least two concrete examples from different historical moments.</p>
      </div>
      <button className="btn ghost small" onClick={draw}><Shuffle size={14}/> Draw two new themes</button>
    </div>
    <div className="theme-pick" role="radiogroup" aria-label="Choose a theme">
      {pair.map(k => <button key={k} role="radio" aria-checked={pick === k} className={`theme-opt ${pick === k ? 'on' : ''}`} onClick={() => choose(k)}>
        {pick === k && <Check size={15}/>}<b>{themeByKey[k].name}</b>{prog.essays?.[k] && <small>draft saved</small>}
      </button>)}
    </div>
    {t ? <motion.div key={t.key} initial={{opacity: 0, y: 6}} animate={{opacity: 1, y: 0}}>
      <EssayWriter theme={t} value={text} onChange={v => {setText(v); saveEssay(t.key, v);}}/>
      <div className="row essay-foot">
        <span className="small muted">{words(text)} words · drafts save in this browser</span>
        {!shown && <button className="btn primary" onClick={() => setShown(true)}><PenLine size={15}/> Done: check it</button>}
      </div>
      {shown && <motion.div className="essay-review" initial={{opacity: 0, y: 6}} animate={{opacity: 1, y: 0}}>
        <SelfCheck marks={marks} setMarks={setMarks}/>
        <ThemeHelp t={t}/>
      </motion.div>}
      {!shown && <details className="ref"><summary>Stuck? Show suggestions for this theme</summary><ThemeHelp t={t} open={false}/></details>}
    </motion.div> : <p className="muted">Pick one of the two themes to start writing.</p>}
    <details className="ref">
      <summary>All 10 themes on the guide</summary>
      <ul className="theme-list">{THEMES.map(x => <li key={x.key}><button className="linkish" onClick={() => {setPair([x.key, pair.find(k => k !== x.key) || shuffle(THEMES.filter(y => y.key !== x.key))[0].key]); choose(x.key);}}>{x.name}</button></li>)}</ul>
    </details>
    <details className="ref" open>
      <summary>How to structure it (guide and Class 26 slides)</summary>
      <ul className="tips">{FINAL_GUIDE.essay.map(e => <li key={e}>{e}</li>)}</ul>
    </details>
  </div>;
}

export function TermMap() {
  const prog = useProgress();
  const byClass = useMemo(() => {
    const m = new Map();
    for (const k of FINAL_ORDER) {const c = IDS[k].cls; if (!m.has(c)) m.set(c, []); m.get(c).push(k);}
    return [...m.entries()].sort((a, b) => a[0] - b[0]);
  }, []);
  return <div className="termmap">
    <p className="muted small">The guide’s first tip: match each term to its class, then review that class. Here are all {FINAL_ORDER.length} terms by the class that covers them, then links between terms.</p>
    <ol className="tm-classes">{byClass.map(([n, keys]) => <li key={n} style={{'--u': UNIT_VAR[CLASSES[n].unit]}}>
      <a className="tm-cls" href={`#/class/${n}`}><span className="num">{n}</span><span>{CLASSES[n].title}</span></a>
      <div className="chips">{keys.map(k => {
        const b = prog.ids[k]?.best;
        return <a key={k} className={`chip link ${FINAL_NEW_SET.has(k) ? 'new' : ''}`} href={idLink(k)}>{IDS[k].name}{b !== undefined && <small className={`s${b}`}> {b}/5</small>}</a>;
      })}</div>
    </li>)}</ol>
    <h3 className="mini-h"><Link2 size={14}/> Connections</h3>
    <ul className="pairs">{CONNECTIONS.map(([a, b, why]) => <li key={a + b}><a href={idLink(a)}>{IDS[a].name}</a> + <a href={idLink(b)}>{IDS[b].name}</a><span>{why}</span></li>)}</ul>
    <p className="small muted">Links after the first two are this site’s suggestions from the slides, not the instructors’.</p>
    <a className="btn ghost small" href="#/flashcards?deck=final">Study these as flashcards <ArrowRight size={14}/></a>
  </div>;
}
