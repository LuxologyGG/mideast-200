// The Exams hub (home) and one page per exam: Exam 1, Exam 2, Exam 3, the cumulative final
// and the map quiz (its page lives in MapPage.jsx).
// Each exam page holds that exam's teaching sections. Exam logistics are instructor-editable.
import React from 'react';
import {ArrowRight, BookOpen, Layers, PenLine, Timer, Waypoints} from 'lucide-react';
import {CHRONO_FINAL, CLASSES, FINAL_GUIDE, FINAL_NEW_SET, FINAL_ORDER, IDS, QUIZ, TESTS, UNITS, fmtSpan} from '../content';
import {Editable} from '../cms';
import GeoMap, {GEO, fitBox} from '../components/GeoMap';
import {knownCount} from '../components/MapStudio';
import {useProgress} from '../lib/store';

const FINAL_COUNTS = {terms: FINAL_ORDER.length, fresh: FINAL_NEW_SET.size};
const range = ([a, b]) => Array.from({length: b - a + 1}, (_, i) => a + i);

export const EXAMS = [
  ...UNITS.map(u => ({key: String(u.n), unit: u.n, name: `Exam ${u.n}`, scope: `Unit ${u.n}`, title: u.title, span: u.span, blurb: u.blurb, classes: range(u.classes), test: TESTS[`unit-${u.n}`]})),
  {key: 'final', name: 'Final exam', scope: 'Cumulative', title: 'Everything in the course', blurb: `All 27 classes, ${FINAL_COUNTS.terms} short-ID terms (${FINAL_COUNTS.fresh} of them new since the unit exams), 19 periods and a thematic essay.`, classes: range([1, 27])}
];
export const examByKey = Object.fromEntries(EXAMS.map(e => [e.key, e]));
const termsOf = e => FINAL_ORDER.filter(k => !IDS[k].pending && (e.unit ? CLASSES[IDS[k].cls].unit === e.unit : true));
const periodsOf = e => CHRONO_FINAL.filter(p => !e.unit || CLASSES[p.cls].unit === e.unit);
const partsOf = n => CLASSES[n].lesson?.beats.length || 0;
const classLabel = e => e.unit ? `Classes ${e.classes[0]}–${e.classes.at(-1)}` : 'All 27 classes';

const DEFAULTS = {
  '1': {when: 'Exam 1 date and time: see Canvas', where: 'Exam 1 room: see Canvas'},
  '2': {when: 'Exam 2 date and time: see Canvas', where: 'Exam 2 room: see Canvas'},
  '3': {when: 'Exam 3 date and time: see Canvas', where: 'Exam 3 room: see Canvas'},
  final: {when: 'Final exam date and time: see Canvas', where: 'Final exam room: see Canvas'},
  map: {when: 'Map quiz date and time: see Canvas', where: 'Map quiz room: see Canvas'}
};
const THUMB = QUIZ.map(q => ({key: q.id, xy: GEO.quiz[q.id], kind: q.kind}));
const THUMB_BOX = fitBox(THUMB.map(m => m.xy), {padX: 24, padY: 16, ratio: 1.75});

export function ExamHub() {
  return <section className="exams-hub">
    <header className="mode-head">
      <div><p className="eyebrow">MIDEAST 200 · University of Michigan</p><h1>Pick your exam.</h1>
        <p className="muted lede">Each exam has its own page: what is on it, the classes in order, the short IDs and periods to know, and practice. The final covers everything, and the map quiz has a practice map of its own.</p></div>
    </header>
    <div className="exam-cards">{EXAMS.map(e => <a key={e.key} className="panel card exam-card" href={`#/exams/${e.key}`}>
      <p className="eyebrow">{e.scope} · {classLabel(e)}</p>
      <h2>{e.name}</h2>
      <p className="muted">{e.unit ? e.title : e.blurb}</p>
      <p className="muted small">{e.unit ? `${termsOf(e).length} short IDs · ${periodsOf(e).length} periods` : `${FINAL_COUNTS.terms} terms, ${FINAL_COUNTS.fresh} of them new`}</p>
      <span className="exam-go">Open <ArrowRight size={14}/></span>
    </a>)}
    <MapCard/>
    </div>
  </section>;
}

function MapCard() {
  const prog = useProgress();
  const best = prog.tests?.['map-quiz']?.best;
  return <a className="panel card exam-card map-card" href="#/exams/map">
    <div className="map-card-text">
      <p className="eyebrow">Geography · {QUIZ.length} locations</p>
      <h2>Map quiz</h2>
      <p className="muted">Label {QUIZ.length} rivers, seas, mountain ranges and regions on a blank map in 10 minutes. Learn them, drill them both ways, then take a timed run.</p>
      <p className="muted small">{knownCount(prog)}/{QUIZ.length} known{best !== undefined ? ` · best timed run ${best}%` : ''}</p>
      <span className="exam-go">Open <ArrowRight size={14}/></span>
    </div>
    <div className="map-thumb" aria-hidden="true"><GeoMap box={THUMB_BOX} markers={THUMB} quizRivers scaleTo={420} label="Map quiz locations"/></div>
  </a>;
}

export function Logistics({e}) {
  const d = DEFAULTS[e.key];
  return <article className="panel card">
    <h3>When and where</h3>
    <dl className="glance-dl">
      <div><dt>When</dt><dd><Editable k={`exam.${e.key}.when`}>{d.when}</Editable></dd></div>
      <div><dt>Where</dt><dd><Editable k={`exam.${e.key}.where`}>{d.where}</Editable></dd></div>
      {e.key === 'final' && FINAL_GUIDE.logistics.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
    </dl>
  </article>;
}

function ClassesCard({e}) {
  return <article className="panel card">
    <h3>The classes, in order</h3>
    <div className="classlist">{e.classes.map(n => <a key={n} className="classrow" href={`#/class/${n}`}>
      <span className="cnum">{n}</span>
      <span><b>{CLASSES[n].title}</b><small>{partsOf(n)} lesson {partsOf(n) === 1 ? 'part' : 'parts'}</small></span>
    </a>)}</div>
  </article>;
}

function TermsCard({e}) {
  const terms = termsOf(e);
  return <article className="panel card">
    <h3>Short IDs ({terms.length})</h3>
    <div className="chips">{terms.map(k => <a key={k} className="chip id" href={`#/ids?k=${k}`}>{IDS[k].name}{FINAL_NEW_SET.has(k) && <i className="dot-new"/>}<small>Class {IDS[k].cls}</small></a>)}</div>
    {terms.some(k => FINAL_NEW_SET.has(k)) && <p className="muted small"><i className="dot-new"/> new since the unit exams</p>}
  </article>;
}

function PeriodsCard({e}) {
  const ps = periodsOf(e);
  return <article className="panel card">
    <h3>Timeline periods ({ps.length})</h3>
    <div className="chips">{ps.map(p => <a key={p.id} className="chip" href={`#/timeline?p=${p.id}`}>{p.name} · {fmtSpan(p)}</a>)}</div>
  </article>;
}

function PracticeCard({e}) {
  const f = e.unit ? `&f=u${e.unit}` : '';
  const f1 = e.unit ? `?f=u${e.unit}` : '';
  return <article className="panel card">
    <h3>Practice</h3>
    <div className="row wrap">
      <a className="btn secondary" href={`#/ids${f1}`}><BookOpen size={15}/> Learn the short IDs</a>
      <a className="btn secondary" href={`#/ids?mode=practice${f}`}><PenLine size={15}/> Write short IDs</a>
      <a className="btn secondary" href="#/timeline?mode=type"><Waypoints size={15}/> Type the dates</a>
      <a className="btn secondary" href="#/cards"><Layers size={15}/> Flashcards</a>
      <a className="btn primary" href="#/exam"><Timer size={15}/> Practice exam</a>
    </div>
    <p className="muted small">The practice exam draws on every class, so it works as a check for this exam too. Each class page ends with a five-question check.</p>
  </article>;
}

export function Format({e}) {
  if (e.key === 'final') return <article className="panel card">
    <h3>Format</h3>
    <table className="fmt"><tbody>{FINAL_GUIDE.format.map(([part, what, pts]) => <tr key={part}><th>{part}</th><td>{what}</td><td>{pts} pts</td></tr>)}</tbody></table>
    <a className="btn primary" href="#/exam"><Timer size={15}/> Take the practice exam</a>
  </article>;
  return <article className="panel card">
    <h3>Format</h3>
    {e.test ? <ul className="tips">{e.test.format.map(f => <li key={f}>{f}</li>)}</ul>
      : <p className="muted"><Editable k={`exam.${e.key}.format`}>Exam 3 format: see Canvas</Editable></p>}
  </article>;
}

export function ExamView({k}) {
  const e = examByKey[k];
  if (!e) return <section><h1>No such exam.</h1><a className="btn primary" href="#/">All exams</a></section>;
  return <section className="exam-view">
    <header className="mode-head">
      <div><p className="eyebrow">{e.scope} · {classLabel(e)}</p><h1>{e.name}.</h1>
        <p className="muted lede">{e.unit ? <><b>{e.title}</b> ({e.span}). {e.blurb}</> : e.blurb}</p></div>
      <div className="head-stat"><span className="big-num">{termsOf(e).length}</span><span>short IDs<small>{periodsOf(e).length} periods · {e.classes.length} classes</small></span></div>
    </header>
    <div className="plan-grid">
      <div className="stack"><Logistics e={e}/><Format e={e}/><PracticeCard e={e}/></div>
      <ClassesCard e={e}/>
    </div>
    <div className="plan-grid exam-rest"><TermsCard e={e}/><PeriodsCard e={e}/></div>
  </section>;
}
