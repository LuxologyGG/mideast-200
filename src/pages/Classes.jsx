// Every class: a library list, and a page per class with its lesson, check and references.
import React, {useMemo, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowLeft, ArrowRight, BookOpen, Check, ListChecks, Rows3, SquareStack} from 'lucide-react';
import {CANVAS_URL, CLASSES, CLASS_LIST, QUESTIONS, UNITS, fmtDate} from '../content';
import {markRead, passCheck, setBeat, useProgress} from '../lib/store';
import {BeatFlow, BeatView, finalIdsOf} from '../components/Learn';
import {CheckSet} from '../components/Quiz';
import {IdChips, Src} from '../components/IdCard';
import {pane} from '../components/Fx';

export function ClassList() {
  const prog = useProgress();
  return <section>
    <header className="mode-head">
      <div><p className="eyebrow">Library</p><h1>Every class.</h1><p className="muted lede">All 27 lessons in course order, for when you want one class on its own. The final plan walks through the same lessons day by day.</p></div>
      <div className="head-stat"><span className="big-num">{Object.keys(prog.checks).length}</span><span>of 27 checks passed<small>Saved on this device</small></span></div>
    </header>
    {UNITS.map(u => <section key={u.n} className="unit-block">
      <h2 className="unit-h"><span>Unit {u.n}</span>{u.title}<small>{u.span}</small></h2>
      <div className="lib">{CLASS_LIST.filter(c => c.unit === u.n).map((c, i) => {
        const read = !!prog.read[c.n], chk = !!prog.checks[c.n];
        return <motion.a key={c.n} href={`#/class/${c.n}`} className={`lib-row panel ${chk ? 'ok' : ''}`} initial={{opacity: 0, y: 8}} animate={{opacity: 1, y: 0}} transition={{delay: i * .025}}>
          <span className="cnum">{chk ? <Check size={14}/> : c.n}</span>
          <span className="lib-t"><b>{c.title}</b><small>{fmtDate(c.date)} · {c.lesson?.beats.length || 0} parts · {finalIdsOf(c.n).length} final terms{read && !chk ? ' · read' : ''}</small></span>
          <ArrowRight size={16} className="go"/>
        </motion.a>;
      })}</div>
    </section>)}
  </section>;
}

export function ClassView({n}) {
  const num = Number(n);
  const c = CLASSES[num];
  const prog = useProgress();
  const [phase, setPhase] = useState('read');
  const [all, setAll] = useState(false);
  const [chk, setChk] = useState(null);
  const pool = useMemo(() => QUESTIONS.filter(q => q.cls === num), [num]);
  if (!c) return <section><h1>No such class.</h1><a className="btn ghost" href="#/classes">All classes</a></section>;
  const beats = c.lesson?.beats || [];
  const ids = finalIdsOf(num);
  const prev = CLASSES[num - 1], next = CLASSES[num + 1];
  return <section className="classview" key={num}>
    <a className="back" href="#/classes"><ArrowLeft size={14}/> All classes</a>
    <header className="mode-head">
      <div>
        <p className="eyebrow">Class {num} · Unit {c.unit} · {fmtDate(c.date)}</p>
        <h1>{c.title}</h1>
        {c.lesson?.summary && <p className="muted lede">{c.lesson.summary}</p>}
      </div>
      <div className="head-stat"><span className="big-num">{beats.length}</span><span>parts<small>{prog.checks[num] ? 'Check passed' : 'Then 5 questions'}</small></span></div>
    </header>
    <div className="row wrap toolbar">
      <div className="seg">
        <button className={phase === 'read' ? 'on' : ''} onClick={() => setPhase('read')}><BookOpen size={14}/> Lesson</button>
        <button className={phase === 'check' ? 'on' : ''} onClick={() => setPhase('check')}><ListChecks size={14}/> Check</button>
      </div>
      {phase === 'read' && <button className="btn ghost small" onClick={() => setAll(a => !a)}>{all ? <><SquareStack size={14}/> One part at a time</> : <><Rows3 size={14}/> All parts on one page</>}</button>}
    </div>
    <AnimatePresence mode="wait">
      <motion.div key={phase + all} {...pane}>
        {phase === 'read' && (all ? <div className="stack">{beats.map((b, i) => <BeatView key={i} b={b} i={i} n={beats.length}/>)}<div className="row end"><button className="btn primary" onClick={() => {markRead(num); setPhase('check');}}>Check yourself <ListChecks size={15}/></button></div></div>
          : <BeatFlow cls={num} showTitle={false} index={prog.beat[num] || 0} setIndex={i => setBeat(num, i)} onFinish={() => {markRead(num); setPhase('check'); document.querySelector('.toolbar')?.scrollIntoView({behavior: 'smooth', block: 'start'});}}/>)}
        {phase === 'check' && <CheckSet pool={pool} size={5} title={`Class ${num}: all must be right`} state={chk} save={setChk}
          onDone={() => {passCheck(num, chk?.total || 5); if (next) window.location.hash = `#/class/${num + 1}`;}} onReview={() => {setBeat(num, 0); setPhase('read');}}/>}
      </motion.div>
    </AnimatePresence>

    <div className="refs">
      {ids.length > 0 && <article className="panel card"><h3>On the final from this class</h3><IdChips ids={ids}/></article>}
      {c.questions?.length > 0 && <article className="panel card"><h3>Guiding questions</h3><ul className="tips">{c.questions.map(q => <li key={q}>{q}</li>)}</ul><p className="muted small">Paraphrased from the {c.qsrc === 'roadmap' ? 'class roadmap' : 'slides'}.</p></article>}
      {c.lesson?.terms?.length > 0 && <article className="panel card"><h3>Key terms</h3><dl className="terms">{c.lesson.terms.map(t => <div key={t.t}><dt>{t.t}{t.ar && <span className="ar" lang="ar" dir="rtl">{t.ar}</span>}{t.tr && <i>{t.tr}</i>}</dt><dd>{t.d}</dd></div>)}</dl></article>}
      {c.lesson?.sources?.length > 0 && <article className="panel card"><h3>Primary sources in class</h3><ul className="tips">{c.lesson.sources.map(s => <li key={s.name}><b>{s.name}</b>{s.when ? `, ${s.when}` : ''}{s.where ? `, ${s.where}` : ''}. <span className="muted">{s.note}</span></li>)}</ul></article>}
      {(c.readings?.length > 0 || c.primary?.length > 0) && <article className="panel card"><h3>Readings</h3><ul className="tips">{[...c.readings, ...c.primary].map(r => <li key={r}>{r}</li>)}</ul><p className="muted small">Citations only. Read them in full on <a href={CANVAS_URL} target="_blank" rel="noreferrer">Canvas</a>; this site does not summarize the readings.</p></article>}
      {c.lesson?.src && <p className="muted small">Lesson built from: <Src src={[].concat(c.lesson.src)}/></p>}
    </div>
    <nav className="prevnext">
      {prev ? <a className="panel" href={`#/class/${num - 1}`}><ArrowLeft size={15}/><span><small>Class {num - 1}</small>{prev.title}</span></a> : <span/>}
      {next ? <a className="panel right" href={`#/class/${num + 1}`}><span><small>Class {num + 1}</small>{next.title}</span><ArrowRight size={15}/></a> : <span/>}
    </nav>
  </section>;
}
