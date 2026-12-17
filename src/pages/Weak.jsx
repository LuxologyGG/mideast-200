import React, {useMemo, useRef, useState} from 'react';
import {ArrowLeft, ArrowRight, Check, ChevronDown, ChevronRight, ListChecks, PenLine, Waypoints} from 'lucide-react';
import {CHRONO_FINAL, CLASSES, qById} from '../content';
import {focusFor, idTarget, periodTarget} from '../lib/focus';
import {getProgress, isWeak, markChrono, useProgress} from '../lib/store';
import {gradeRange, RULE, span} from '../lib/chrono';
import {StreakDrill} from '../components/Quiz';
import {IdWriter} from '../components/IdCard';
import {ReviewAction} from '../components/ReviewAction';
import './Weak.css';

const countLabel = (n, label) => `${n} ${label}${n === 1 ? '' : 's'}`;

function Concept({topic, start, first = false}) {
  const {cls, label, reason, questionIds, idKeys, periodIds} = topic;
  const Heading = first ? 'h2' : 'h3';
  return <article className={first ? 'weak-topic weak-first panel' : 'weak-topic'}>
    <p className="weak-source">
      {first && <span className="eyebrow">Start here</span>}
      <a href={`#/class/${cls}`}>Class {cls} <ChevronRight size={13}/></a>
    </p>
    <Heading>{label}</Heading>
    <p className="weak-reason">{reason}</p>
    <div className="row wrap weak-actions">
      <ReviewAction target={topic} primary={first} compact={!first}/>
      {!!questionIds.length && <button className="btn" onClick={() => start('questions', questionIds, label)}>
        <ListChecks size={15}/> {questionIds.length === 1 ? 'Retry question' : `Retry ${questionIds.length} questions`}
      </button>}
      {!!idKeys.length && <button className="btn" onClick={() => start('ids', idKeys, label)}><PenLine size={15}/> Rewrite ID</button>}
      {!!periodIds.length && <button className="btn" onClick={() => start('dates', periodIds, label)}><Waypoints size={15}/> Retry dates</button>}
    </div>
    {!!questionIds.length && <details className="weak-prompts">
      <summary><ChevronDown size={14}/> {questionIds.length === 1 ? 'Question you missed' : 'Questions you missed'}</summary>
      <ul>{questionIds.map(id => <li key={id}>{qById[id].prompt}</li>)}</ul>
    </details>}
  </article>;
}

function ClassRanks({classes, selected, choose}) {
  const [all, setAll] = useState(false);
  return <section className="panel weak-ranks">
    <h2>Weakest classes</h2>
    <p className="weak-hint">Choose a class to focus on its concepts.</p>
    {(all ? classes : classes.slice(0, 4)).map(({cls, reason}, i) => {
      const name = CLASSES[cls].title;
      return <button key={cls} className="weak-class" aria-pressed={selected === cls}
        onClick={() => choose(selected === cls ? null : cls)}>
        <span className="weak-position">{i + 1}</span>
        <span><b>Class {cls}</b>
          <span className="weak-class-name">{cls === 8 ? name.replace(/ \([^()]+\)$/, '') : name}</span>
          <small>{reason}</small>
        </span>
        {selected === cls ? <Check size={16}/> : <ChevronRight size={16}/>}
      </button>;
    })}
    {classes.length > 4 && <button className="weak-expand" onClick={() => setAll(!all)} aria-expanded={all}>
      {all ? 'Show fewer classes' : `Show all ${classes.length} classes`} <ChevronDown size={15}/>
    </button>}
  </section>;
}

function PracticeSets({topics, cls, start}) {
  const groups = [
    ['questions', topics.flatMap(t => t.questionIds), 'question', 'Missed questions', ListChecks],
    ['ids', topics.flatMap(t => t.idKeys), 'short ID', 'Short IDs under 4/5', PenLine],
    ['dates', topics.flatMap(t => t.periodIds), 'period', 'Missed periods', Waypoints]
  ];
  const sets = groups.filter(([, ids]) => ids.length);
  return <section className="panel weak-sets">
    <h2>{cls ? `Practice Class ${cls} by section` : 'Practice by section'}</h2>
    {sets.map(([kind, ids, singular, title, Icon]) => <button key={kind} className="weak-set" onClick={() => start(kind, ids, title)}>
      <Icon size={16}/><span>{title}</span><b>{countLabel(ids.length, singular)}</b><ArrowRight size={15}/>
    </button>)}
  </section>;
}

function DatePractice({ids, done}) {
  const [queue, setQueue] = useState(ids);
  const [answer, setAnswer] = useState('');
  const [grade, setGrade] = useState(null);
  const period = CHRONO_FINAL.find(p => p.id === queue[0]);
  const input = useRef(null);
  function submit(e) {
    e.preventDefault();
    if (!grade) {
      if (!answer.trim()) return;
      const result = gradeRange(period, answer);
      markChrono(period.id, result.ok);
      setGrade({...result, cleared: !isWeak(getProgress().chrono[period.id])});
    } else {
      const rest = queue.slice(1);
      if (!grade.cleared) rest.push(period.id);
      if (!rest.length) return done();
      setQueue(rest);
      setGrade(null);
      setAnswer('');
      input.current.focus();
    }
  }
  return <form className="panel card weak-dates" onSubmit={submit}>
    <p className="eyebrow">Chronology · {queue.length} left</p>
    <h2>{period.name}</h2>
    <label>Start and end dates
      <input ref={input} readOnly={!!grade} value={answer} onChange={e => setAnswer(e.target.value)}
        autoComplete="off" spellCheck={false} placeholder="Include BCE when needed"/>
    </label>
    <p className="muted small">{RULE}</p>
    {grade && <p role="status" className={`feedback ${grade.ok ? 'ok' : 'no'}`}>
      <span><b>{grade.cleared ? 'Cleared.' : grade.ok ? 'Right. One more to clear.' : 'Try again.'}</b>
      {span(period)} · {grade.pts}/2. {period.hook}</span>
    </p>}
    <div className="row wrap weak-actions">
      <button type="submit" disabled={!answer.trim()} className="btn primary">
        {!grade ? 'Check my dates' : queue.length > 1 ? 'Next period' : grade.cleared ? 'Finish review' : 'Try again'} <ArrowRight size={15}/>
      </button>
      {grade && !grade.ok && <ReviewAction target={periodTarget(period.id)} compact/>}
    </div>
  </form>;
}

function Practice({drill, done}) {
  const [index, setIndex] = useState(0);
  const {kind, ids, title} = drill;
  const more = index + 1 < ids.length;
  return <section className="weak-practice">
    <button className="back" onClick={done}><ArrowLeft size={15}/> Back to weak spots</button>
    {kind === 'questions' && <StreakDrill ids={ids} title={title} onDone={done}/>}
    {kind === 'dates' && <DatePractice ids={ids} done={done}/>}
    {kind === 'ids' && <>
      <p className="eyebrow">Short IDs · {index + 1} of {ids.length}</p>
      <IdWriter key={ids[index]} id={ids[index]} onNext={more ? () => setIndex(index + 1) : undefined}>
        <div className="row weak-actions"><ReviewAction target={idTarget(ids[index])} compact/></div>
      </IdWriter>
      <div className="row end"><button className="btn" onClick={done}>Return to review <ArrowRight size={15}/></button></div>
    </>}
  </section>;
}

export default function Weak() {
  const prog = useProgress();
  const {topics, classes, itemCount} = useMemo(() => focusFor(prog), [prog.q, prog.chrono, prog.ids]);
  const [drill, setDrill] = useState(null);
  const [filter, setFilter] = useState(null);
  const [all, setAll] = useState(false);
  const panel = useRef(null);
  const selected = classes.find(c => c.cls === filter);
  const visible = selected ? selected.topics : topics;
  const [first, ...rest] = visible;
  const tried = [prog.q, prog.ids, prog.chrono].some(entries => Object.keys(entries).length > 0);

  function focusPanel() {
    panel.current?.focus({preventScroll: true});
    panel.current?.scrollIntoView({block: 'start'});
  }
  function choose(cls) {
    setFilter(cls);
    setAll(false);
    focusPanel();
  }
  function start(kind, ids, title) {
    // Keep the set fixed while the live rankings shrink or change order.
    setDrill({kind, ids: [...ids], title});
    focusPanel();
  }
  function done() {
    setDrill(null);
    if (!selected) setFilter(null);
    focusPanel();
  }

  return <section className="weak-page">
    <header className="mode-head">
      <div><p className="eyebrow">Weak spots</p><h1>Your next focus.</h1>
        <p className="muted lede">{itemCount
          ? 'Get a missed question or date range right twice in a row to clear it. A short ID clears at 4/5.'
          : 'Your Final plan checks, practice exams and short ID scores shape your review here.'}</p>
      </div>
      <div className="head-stat"><span className="big-num">{itemCount}</span><span>{itemCount === 1 ? 'item' : 'items'} to review<small>Saved on this device</small></span></div>
    </header>
    <div ref={panel} tabIndex={-1} className="weak-body">
      {drill ? <Practice drill={drill} done={done}/> : !first ? <article className="panel card weak-empty">
        <h2>{tried ? 'All caught up.' : 'Start with a class check.'}</h2>
        <p className="muted">{tried ? 'Keep practicing to find out what still needs work.'
          : 'After your first miss, you’ll see the concept here with a short video or the relevant lesson notes.'}</p>
        <a className="btn primary" href="#/">Open Final plan <ArrowRight size={15}/></a>
      </article> : <>
        {selected && <button className="back" onClick={() => choose(null)}><ArrowLeft size={15}/> All classes</button>}
        <div className="weak-grid">
          <Concept key={first.key} topic={first} start={start} first/>
          <ClassRanks classes={classes} selected={selected?.cls} choose={choose}/>
          <div className="weak-follow stack">
            {rest.length > 0 && <section className="panel weak-more">
              <h2>{selected ? `More from Class ${selected.cls}` : 'More concepts'}</h2>
              {(all ? rest : rest.slice(0, 3)).map(t => <Concept key={t.key} topic={t} start={start}/>)}
              {rest.length > 3 && <button className="weak-expand" onClick={() => setAll(!all)} aria-expanded={all}>
                {all ? 'Show fewer concepts' : `Show all ${rest.length} remaining concepts`} <ChevronDown size={15}/>
              </button>}
            </section>}
            <PracticeSets topics={visible} cls={selected?.cls} start={start}/>
          </div>
        </div>
      </>}
    </div>
  </section>;
}
