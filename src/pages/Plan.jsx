// The final, one day at a time: learn or review each class, lock it in, retest, then a test in the real format.
import React, {useEffect, useMemo, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowLeft, ArrowRight, CalendarClock, Check, Clock3, RotateCcw, Sparkles} from 'lucide-react';
import {CHRONO_FINAL, CLASSES, COMMON_MISTAKES, FINAL_GUIDE, FINAL_NEW_SET, FINAL_ORDER, IDS, QUESTIONS, THEMES, fmtDate, qById, themeByKey} from '../content';
import {DAYS, dayByN, currentDay, stepsFor} from '../content/plan';
import {classClips} from '../content/films';
import {blankDay, getProgress, isWeak, markChrono, markQuestion, markRead, passCheck, resetDay, setPlanDay, shuffle, updateDay, useProgress} from '../lib/store';
import {RULE, gradeRange, span} from '../lib/chrono';
import {focusFor, idTarget, periodTarget, questionTarget} from '../lib/focus';
import {BeatFlow, Express, finalIdsOf} from '../components/Learn';
import {CheckSet, Feedback, Question, StreakDrill, answerText, isRight, weakIds} from '../components/Quiz';
import {ReviewAction} from '../components/ReviewAction';
import {IdChips, IdWriter, oneLine} from '../components/IdCard';
import {TestIntro, TestResults, TestRun, buildTest, finishTest} from '../components/Exam';
import {EssayBox, ThemeHelp, words} from '../components/EssayBits';
import {POP, Ticker, burst, celebrate, clock, pane, useTicker} from '../components/Fx';
import {DayTiles} from '../components/Motif';

const periodsOf = classes => CHRONO_FINAL.filter(p => classes.includes(p.cls));
const sortedPeriods = [...CHRONO_FINAL].sort((a, b) => a.start - b.start);
const latestIdScore = rec => rec?.score ?? rec?.best;
const lowIds = ids => FINAL_ORDER.filter(k => latestIdScore(ids[k]) < 4)
  .sort((a, b) => latestIdScore(ids[a]) - latestIdScore(ids[b]));

function stepDone(cur, ds) {
  switch (cur.kind) {
    case 'plan': return ds.step > 0;
    case 'learn': case 'express': {const c = ds.check?.[cur.cls]; return !!c?.set?.length && !c.queue.length;}
    case 'retest': return !!ds.retest && ds.retest.i >= ds.retest.ids.length;
    case 'test': case 'full': return !!ds.test?.finished;
    case 'end': case 'skim': return !!ds.done;
    default: return ds.extra?.[cur.kind] === 'done';
  }
}
export function dayProgress(day, ds) {
  const steps = stepsFor(day).filter(s => s.kind !== 'plan' && s.kind !== 'end');
  if (!ds) return 0;
  return steps.filter(s => stepDone(s, ds)).length / Math.max(1, steps.length);
}

export default function Plan() {
  const prog = useProgress();
  const dayN = prog.plan?.day || currentDay();
  const day = dayByN[dayN];
  const ds = {...blankDay(), ...(prog.plan?.days?.[dayN] || {})};
  const steps = useMemo(() => stepsFor(day), [day]);
  const step = Math.min(ds.step, steps.length - 1);
  const cur = steps[step];
  const stepsRef = useRef(null);
  const setDS = fn => updateDay(dayN, fn);
  const go = n => {
    setDS(d => ({...d, step: Math.max(0, Math.min(steps.length - 1, n))}));
    const el = stepsRef.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({behavior: 'smooth', block: 'start'});
  };
  const next = () => go(step + 1);
  const today = currentDay();
  const doneDays = DAYS.filter(d => prog.plan?.days?.[d.n]?.done).length;
  const ctx = {day, ds, setDS, next, go, step, steps, dayN};

  const started = DAYS.some(d => prog.plan?.days?.[d.n]?.started);
  return <section className={`plan ${started ? 'started' : ''}`}>
    <header className="mode-head">
      <div>
        <p className="eyebrow">Final exam · all 27 classes</p>
        <h1>One day at a time.</h1>
        <p className="muted lede">Seven short days from the new Unit 3 material to the exam. Learn each class, lock it in with a few questions, retest what you missed, then rehearse the real format. Final: {FINAL_GUIDE.logistics[0][1]}, {FINAL_GUIDE.logistics[1][1].split(',')[0]}.</p>
      </div>
      <div className="head-stat stars">
        <DayTiles days={DAYS} doneOf={n => !!prog.plan?.days?.[n]?.done} current={dayN}/>
        <span>{doneDays} of 7 days done<small>Saved on this device</small></span>
      </div>
    </header>

    <nav className="days" aria-label="Study days">{DAYS.map(d => {
      const s = prog.plan?.days?.[d.n];
      const p = dayProgress(d, s);
      return <button key={d.n} className={`day ${d.n === dayN ? 'on' : ''} ${s?.done ? 'done' : ''}`} onClick={() => setPlanDay(d.n)} aria-current={d.n === dayN ? 'step' : undefined}>
        <span className="day-n">{s?.done ? <Check size={14}/> : `0${d.n}`}</span>
        <span className="day-t"><b>{d.label}</b><small>{d.title}</small></span>
        {d.n === today && <i className="today">Today</i>}
        <span className="day-bar"><motion.i initial={false} animate={{width: `${(s?.done ? 1 : p) * 100}%`}}/></span>
      </button>;
    })}</nav>

    <div className="steps" ref={stepsRef} role="list">{steps.map((s, i) => {
      const done = stepDone(s, ds);
      return <button role="listitem" key={i} className={`step ${i === step ? 'on' : ''} ${done ? 'done' : ''}`} onClick={() => go(i)} aria-current={i === step ? 'step' : undefined}>
        <span>{done ? <Check size={11}/> : i + 1}</span>{s.kind === 'express' ? `Class ${s.label}` : s.label}
      </button>;
    })}</div>

    <AnimatePresence mode="wait">
      <motion.div key={`${dayN}-${step}`} {...pane}>
        {cur.kind === 'plan' && <PlanStep ctx={ctx}/>}
        {cur.kind === 'learn' && <LearnStep key={cur.cls} ctx={ctx} cls={cur.cls}/>}
        {cur.kind === 'express' && <ExpressStep key={cur.cls} ctx={ctx} cls={cur.cls}/>}
        {cur.kind === 'retest' && <RetestStep ctx={ctx}/>}
        {(cur.kind === 'test' || cur.kind === 'full') && <TestStep ctx={ctx} full={cur.kind === 'full'}/>}
        {cur.kind === 'weakq' && <StreakDrill ids={weakIds()} title="Missed questions" onDone={() => {setDS(d => ({...d, extra: {...d.extra, weakq: 'done'}})); next();}}
          emptyLine="No question is waiting to be cleared. Answer a few more in the class checks and they show up here."/>}
        {cur.kind === 'weakid' && <WeakIdStep ctx={ctx}/>}
        {cur.kind === 'weakchrono' && <WeakChronoStep ctx={ctx}/>}
        {cur.kind === 'outline' && <OutlineStep ctx={ctx}/>}
        {cur.kind === 'end' && <EndStep ctx={ctx}/>}
        {cur.kind === 'skim' && <SkimStep ctx={ctx}/>}
      </motion.div>
    </AnimatePresence>

    {steps.length > 1 && <div className="plan-nav">
      <button className="btn ghost" onClick={() => go(step - 1)} disabled={step === 0}><ArrowLeft size={15}/> Back</button>
      <span className="muted small">Step {step + 1} of {steps.length}</span>
      <button className="btn secondary" onClick={next} disabled={step === steps.length - 1}>Skip ahead <ArrowRight size={15}/></button>
    </div>}
  </section>;
}

/* ---------- Plan ---------- */
function SuggestedReview({showLink = true}) {
  const prog = useProgress();
  const topic = focusFor(prog).topics[0];
  if (!topic) return null;
  return <section className="glance" aria-label="Suggested review">
    <p className="eyebrow">Suggested review · Class {topic.cls}</p>
    <b>{topic.label}</b>
    <p className="muted small">{topic.reason}</p>
    <div className="row wrap">
      <ReviewAction target={topic} compact/>
      {showLink && <a className="btn ghost small" href="#/weak">See weak spots <ArrowRight size={14}/></a>}
    </div>
  </section>;
}

function PlanStep({ctx}) {
  const {day, next, ds, dayN} = ctx;
  const classes = day.classes || [];
  const ids = classes.flatMap(finalIdsOf);
  const periods = periodsOf(classes);
  const prog = useProgress();
  return <div className="plan-grid">
    <article className="panel card">
      <p className="eyebrow">{day.label} · about {day.mins} minutes</p>
      <h2>{day.title}</h2>
      <p className="muted">{day.intro}</p>
      {classes.length > 0 && <div className="classlist">{classes.map(c => {
        const chk = ds.check?.[c];
        const ok = !!chk?.set?.length && !chk.queue.length;
        return <a key={c} className={`classrow ${ok ? 'ok' : ''}`} href={`#/class/${c}`}>
          <span className="cnum">{ok ? <Check size={14}/> : c}</span>
          <span><b>{CLASSES[c].title}</b><small>{fmtDate(CLASSES[c].date)} · {CLASSES[c].lesson?.beats.length || 0} parts · {finalIdsOf(c).length} final terms</small></span>
        </a>;
      })}</div>}
      {day.kind === 'full' && <FormatTable/>}
      {day.kind === 'weak' && <ul className="tips">
        <li>{weakIds().length} missed questions waiting to be cleared</li>
        <li>{FINAL_ORDER.filter(k => (latestIdScore(prog.ids[k]) ?? -1) < 4).length} short IDs untried or last scored below 4/5</li>
        <li>{CHRONO_FINAL.filter(p => !prog.chrono[p.id] || isWeak(prog.chrono[p.id])).length} periods you have missed or not tried</li>
      </ul>}
      <div className="row wrap">
        <button className="btn primary" onClick={next} autoFocus>{ds.step > 0 ? 'Continue' : 'Start'} <ArrowRight size={15}/></button>
        {ds.started && <button className="btn ghost" onClick={() => resetDay(dayN)}><RotateCcw size={14}/> Reset this day</button>}
      </div>
    </article>
    <article className="panel card">
      <SuggestedReview/>
      {dayN === 1 && <div className="glance">
        <p className="eyebrow"><CalendarClock size={12}/> The final at a glance</p>
        <dl>{FINAL_GUIDE.logistics.slice(0, 4).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>}
      {ids.length > 0 && <><h3>Short IDs from today</h3><IdChips ids={ids}/><p className="muted small"><i className="dot-new"/> new on the final guide</p></>}
      {periods.length > 0 && <><h3>Periods from today</h3><div className="chips">{periods.map(p => <span key={p.id} className="chip">{p.name} · {span(p)}</span>)}</div></>}
      {day.kind === 'learn' && <><h3>Guiding questions</h3><ul className="guiding">{classes.flatMap(c => CLASSES[c].questions.map((g, i) => <li key={c + '-' + i}><span>{c}</span>{g}</li>))}</ul>
        <p className="muted small">True/false and multiple choice come from these questions and the myth-buster slides, so the checks lean on them.</p></>}
      {day.kind === 'express' && <><h3>How a fast pass works</h3><ul className="tips"><li>Read the one-paragraph summary.</li><li>Open any part you do not remember. The rest you skip.</li><li>Tap a term to see how to write its short ID.</li><li>Three questions per class. Misses come back in the retest.</li></ul></>}
      {(day.kind === 'full' || day.kind === 'weak') && <><h3>From the study guide</h3><ul className="tips">{FINAL_GUIDE.howToStudy.slice(0, 4).map(t => <li key={t}>{t}</li>)}</ul></>}
    </article>
  </div>;
}

function FormatTable() {
  return <table className="fmt"><tbody>{FINAL_GUIDE.format.map(([part, what, pts]) => <tr key={part}><th>{part}</th><td>{what}</td><td>{pts} pts</td></tr>)}</tbody></table>;
}

/* ---------- Learn (full lesson) ---------- */
function lessonClips(cls, index) {
  const clips = classClips[cls]?.filter(c => c.beat === index);
  if (!clips?.length) return null;
  if (clips.length === 1) return <ReviewAction target={idTarget(clips[0].key)} compact/>;
  return <div className="stack">{clips.map(c => <div key={c.key} className="row wrap" role="group" aria-label={c.title}>
    <span className="small muted">{c.title}</span>
    <ReviewAction target={idTarget(c.key)} compact/>
  </div>)}</div>;
}

function LearnStep({ctx, cls}) {
  const {ds, setDS, next} = ctx;
  const beats = CLASSES[cls].lesson?.beats || [];
  const bi = ds.beat?.[cls] ?? 0;
  const setBi = n => setDS(d => ({...d, beat: {...d.beat, [cls]: n}}));
  const pool = useMemo(() => QUESTIONS.filter(q => q.cls === cls), [cls]);
  if (bi < beats.length) return <BeatFlow cls={cls} index={bi} setIndex={setBi} renderReview={lessonClips} onFinish={() => {markRead(cls); setBi(beats.length);}}/>;
  return <CheckSet pool={pool} size={5} title={`Class ${cls}: ${pool.some(q => q.hard) ? '3 easier + 2 hard, ' : ''}all must be right`}
    state={ds.check?.[cls]} save={v => setDS(d => ({...d, check: {...d.check, [cls]: v}}))}
    onDone={() => {const c = getProgress().plan.days?.[ctx.dayN]?.check?.[cls]; passCheck(cls, c?.total || 5); next();}} onReview={() => setBi(0)}/>;
}

/* ---------- Express (fast pass) ---------- */
function ExpressStep({ctx, cls}) {
  const {ds, setDS, next} = ctx;
  const phase = ds.extra?.[`x${cls}`];
  const setPhase = v => setDS(d => ({...d, extra: {...d.extra, [`x${cls}`]: v}}));
  const pool = useMemo(() => QUESTIONS.filter(q => q.cls === cls), [cls]);
  if (phase !== 'check') return <Express cls={cls} renderReview={lessonClips} onCheck={() => {markRead(cls); setPhase('check'); document.querySelector('.steps')?.scrollIntoView({behavior: 'smooth', block: 'start'});}}/>;
  return <CheckSet pool={pool} size={3} title={`Class ${cls}: 3 questions, all must be right`} doneLine="All 3 right"
    state={ds.check?.[cls]} save={v => setDS(d => ({...d, check: {...d.check, [cls]: v}}))}
    onDone={() => {passCheck(cls, 3); next();}} onReview={() => setPhase(null)}/>;
}

/* ---------- Retest ---------- */
function RetestStep({ctx}) {
  const {day, ds, setDS, next} = ctx;
  const earlier = DAYS.filter(d => d.n < day.n && d.classes).flatMap(d => d.classes);
  const coldStart = !earlier.length;
  const list = useMemo(() => {
    if (ds.retest?.ids) return ds.retest.ids;
    if (coldStart) return shuffle(QUESTIONS.filter(q => q.cls <= 21 && CLASSES[q.cls].posted)).slice(0, 6).map(q => q.id);
    let ids = weakIds(earlier);
    if (ids.length < 6) ids = [...ids, ...shuffle(QUESTIONS.filter(q => earlier.includes(q.cls) && !ids.includes(q.id))).slice(0, 6 - ids.length).map(q => q.id)];
    return shuffle(ids).slice(0, 10);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const r = ds.retest || {ids: list, i: 0, picked: null, right: 0};
  useEffect(() => {if (!ds.retest) setDS(d => ({...d, retest: r}));}, []); // eslint-disable-line react-hooks/exhaustive-deps
  const save = v => setDS(d => ({...d, retest: v}));
  const winRef = useRef(null);
  const finished = r.i >= r.ids.length;
  useEffect(() => {if (finished && winRef.current) burst(winRef.current);}, [finished]);
  if (finished) return <article className="panel card win" ref={winRef}>
    <motion.span className="win-ic" initial={{scale: 0}} animate={{scale: 1}} transition={POP}><Sparkles size={22}/></motion.span>
    <h2>Retest done: <Ticker value={r.right}/> / {r.ids.length}</h2>
    <p className="muted">{coldStart ? 'A cold start on Units 1 and 2, so the old material is warm before the fast passes.' : 'Pulling these back after a gap is what makes them stick.'}</p>
    <button className="btn primary" onClick={next} autoFocus>Mini test <ArrowRight size={15}/></button>
  </article>;
  const q = qById[r.ids[r.i]];
  const answered = r.picked !== null && r.picked !== undefined;
  return <div className="drill">
    <div className="drill-top"><p className="eyebrow">Retest · {r.i + 1} of {r.ids.length}</p><span className="muted small">{coldStart ? 'Six questions from the unit tests, cold.' : 'Your misses from earlier days, plus a few at random.'}</span></div>
    <AnimatePresence mode="wait" initial={false}><motion.div key={r.i} {...pane}>
      <Question q={q} picked={answered ? r.picked : null} onPick={v => {if (answered) return; const ok = v === q.answer; markQuestion(q.id, ok); save({...r, picked: v, right: r.right + (ok ? 1 : 0)});}}/>
      {answered && <Feedback q={q} ok={isRight(q, r.picked)} missLine="Missed." label="Next"
        onNext={() => save({...r, i: r.i + 1, picked: null})}/>}
    </motion.div></AnimatePresence>
  </div>;
}

/* ---------- Tests ---------- */
function TestStep({ctx, full}) {
  const {day, ds, setDS, next} = ctx;
  const t = ds.test;
  const save = v => setDS(d => ({...d, test: v}));
  const key = full ? 'final' : `day-${day.n}`;
  if (!t) return <TestIntro full={full} onStart={() => save(buildTest({classes: day.classes, full}))}/>;
  if (!t.finished) return <TestRun t={t} save={save} onFinish={() => save(finishTest(t, key))}/>;
  return <TestResults t={t} save={save} onNext={next} nextLabel="Finish the day" onAgain={() => save(buildTest({classes: day.classes, full}))}/>;
}

/* ---------- Weak spots ---------- */
function WeakIdStep({ctx}) {
  const {ds, setDS, next} = ctx;
  const prog = useProgress();
  const list = useMemo(() => {
    const live = FINAL_ORDER.filter(k => !IDS[k].pending);
    const scored = lowIds(prog.ids).filter(k => !IDS[k].pending);
    const fresh = shuffle(live.filter(k => !prog.ids[k])).sort((a, b) => (FINAL_NEW_SET.has(b) ? 1 : 0) - (FINAL_NEW_SET.has(a) ? 1 : 0));
    return [...scored, ...fresh].slice(0, 4);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const i = Math.min(ds.extra?.idi || 0, list.length);
  const setI = n => setDS(d => ({...d, extra: {...d.extra, idi: n, ...(n >= list.length ? {weakid: 'done'} : {})}}));
  if (!list.length || i >= list.length) return <article className="panel card win"><span className="win-ic"><Sparkles size={22}/></span><h2>{list.length ? 'Four terms written.' : 'Every term scored 4 or 5.'}</h2><p className="muted">Scores save to the Short IDs page, where you can keep going.</p><button className="btn primary" onClick={next}>Periods <ArrowRight size={15}/></button></article>;
  return <div className="stack">
    <div className="drill-top"><p className="eyebrow">Your weakest short IDs · {i + 1} of {list.length}</p><span className="muted small">Lowest scores first, then terms you have not tried, new ones first.</span></div>
    <IdWriter key={list[i]} id={list[i]} onNext={() => setI(i + 1)}>
      <ReviewAction target={idTarget(list[i])} compact/>
    </IdWriter>
    <div className="row end"><button className="btn ghost" onClick={() => setI(i + 1)}>Skip this term <ArrowRight size={14}/></button></div>
  </div>;
}

function WeakChronoStep({ctx}) {
  const {setDS, next} = ctx;
  const prog = useProgress();
  const list = useMemo(() => {
    const weak = CHRONO_FINAL.filter(p => !prog.chrono[p.id] || isWeak(prog.chrono[p.id]));
    return (weak.length ? weak : shuffle(CHRONO_FINAL).slice(0, 6)).slice(0, 8);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const [vals, setVals] = useState({});
  const [checked, setChecked] = useState(false);
  const res = Object.fromEntries(list.map(p => [p.id, gradeRange(p, vals[p.id])]));
  const right = list.filter(p => res[p.id].ok).length;
  const check = () => {
    for (const p of list) {
      if (vals[p.id]?.trim()) markChrono(p.id, res[p.id].ok);
    }
    setChecked(true);
    if (right === list.length) celebrate();
  };
  return <div className="stack">
    <div className="drill-top"><p className="eyebrow">Periods you missed or have not tried · {list.length}</p><span className="muted small">{RULE}</span></div>
    <div className="panel chrono-list">{list.map(p => <div key={p.id} className={`chrono-row ${checked ? (res[p.id].ok ? 'ok' : 'no') : ''}`}>
      <label htmlFor={`review-date-${p.id}`}><b>{p.name}</b></label>
      <input id={`review-date-${p.id}`} value={vals[p.id] || ''} onChange={e => setVals(v => ({...v, [p.id]: e.target.value}))} disabled={checked} placeholder={p.start < 0 ? 'e.g. 2600–2100 BCE' : 'e.g. 1500–1750'} autoComplete="off" spellCheck={false}/>
      {checked && <div className="chrono-ans"><b>{span(p)}</b> {p.hook}
        {!res[p.id].ok && <div className="row wrap"><ReviewAction target={periodTarget(p.id)} compact/></div>}
      </div>}
    </div>)}</div>
    <div className="row wrap">
      {!checked ? <button className="btn primary" onClick={check}>Check my dates</button>
        : <><b className="score-inline">{right}/{list.length} right</b><button className="btn primary" onClick={() => {setDS(d => ({...d, extra: {...d.extra, weakchrono: 'done'}})); next();}}>Essay plan <ArrowRight size={15}/></button>
          <button className="btn ghost" onClick={() => {setVals({}); setChecked(false);}}><RotateCcw size={14}/> Again</button></>}
    </div>
  </div>;
}

function OutlineStep({ctx}) {
  const {ds, setDS, next} = ctx;
  const pair = ds.extra?.pair || null;
  useEffect(() => {if (!pair) setDS(d => ({...d, extra: {...d.extra, pair: shuffle(THEMES).slice(0, 2).map(t => t.key)}}));}, []); // eslint-disable-line react-hooks/exhaustive-deps
  const pick = ds.extra?.pick;
  const text = ds.extra?.outlineText || '';
  const [start, setStart] = useState(null);
  const now = useTicker(!!start);
  const left = start ? Math.max(0, 300 - Math.floor((now - start) / 1000)) : 300;
  if (!pair) return null;
  const t = pick && themeByKey[pick];
  return <div className="stack">
    <div className="drill-top"><p className="eyebrow">Essay plan · 5 minutes</p><span className="muted small">On the exam you choose 1 of 2 themes. Plan it before you write it.</span></div>
    <div className="pick-grid two">{pair.map(k => <button key={k} className={`pick theme ${pick === k ? 'on' : ''}`} onClick={() => setDS(d => ({...d, extra: {...d.extra, pick: k}}))}><span className="pick-box">{pick === k ? <Check size={14}/> : '+'}</span>{themeByKey[k].name}</button>)}</div>
    {t && <motion.div className="stack" {...pane}>
      <div className="row"><span className={`timer ${left < 30 && start ? 'urgent' : ''}`}><Clock3 size={15}/>{clock(left)}</span>{!start && <button className="btn secondary" onClick={() => setStart(Date.now())}>Start 5 minutes</button>}</div>
      <EssayBox theme={t} rows={8} value={text} onChange={v => setDS(d => ({...d, extra: {...d.extra, outlineText: v}}))}/>
      <p className="muted small">{words(text)} words. Thesis, two examples at least 100 years apart, how they compare.</p>
      <ThemeHelp t={t}/>
      <div className="row"><button className="btn primary" onClick={() => {setDS(d => ({...d, extra: {...d.extra, outline: 'done'}})); next();}}>Done <ArrowRight size={15}/></button></div>
    </motion.div>}
  </div>;
}

/* ---------- Done ---------- */
function EndStep({ctx}) {
  const {day, ds, setDS, dayN} = ctx;
  useEffect(() => {
    if (!ds.done) setDS(d => ({...d, done: true, finished: Date.now()}));
    celebrate();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const checks = Object.values(ds.check || {}).filter(c => c?.set?.length);
  const answers = checks.reduce((a, c) => a + c.total, 0) + (ds.retest?.i || 0);
  const misses = checks.reduce((a, c) => a + c.wrong, 0);
  const t = ds.test?.finished ? ds.test : null;
  const tRight = t ? [...t.tf, ...t.mc].filter(id => isRight(qById[id], t.answers[id])).length : null;
  const nextDay = dayByN[dayN + 1];
  return <article className="panel card win big">
    <motion.span className="win-ic" initial={{scale: 0, rotate: -40}} animate={{scale: 1, rotate: 0}} transition={POP}><Sparkles size={26}/></motion.span>
    <h2>Day {dayN} done.</h2>
    <p className="muted">{day.title}{day.classes ? `: ${day.classes.length} classes` : ''}.</p>
    <div className="scores">
      {day.classes && <div><strong><Ticker value={checks.length}/></strong><span>classes locked in</span></div>}
      <div><strong><Ticker value={answers}/></strong><span>answers today</span></div>
      <div><strong><Ticker value={misses}/></strong><span>misses, now in your retest</span></div>
      {t && <div><strong><Ticker value={tRight}/><small>/{t.tf.length + t.mc.length}</small></strong><span>test questions right</span></div>}
    </div>
    <SuggestedReview showLink={false}/>
    <div className="row wrap center">
      {nextDay && <button className="btn primary" onClick={() => setPlanDay(nextDay.n)}>Day {nextDay.n}: {nextDay.title} <ArrowRight size={15}/></button>}
      <a className="btn ghost" href="#/weak">See weak spots</a>
    </div>
  </article>;
}

/* ---------- Skim (exam day) ---------- */
function SkimStep({ctx}) {
  const {ds, setDS} = ctx;
  const prog = useProgress();
  useEffect(() => {if (!ds.done) setDS(d => ({...d, done: true, finished: Date.now()}));}, []); // eslint-disable-line react-hooks/exhaustive-deps
  const weakQ = weakIds().map(id => qById[id]).slice(0, 6);
  const weakId = lowIds(prog.ids);
  const weakP = CHRONO_FINAL.filter(p => isWeak(prog.chrono[p.id]));
  return <div className="stack">
    <article className="panel card">
      <p className="eyebrow">10 minutes, then walk over</p>
      <h2>The chain</h2>
      <div className="chain">{sortedPeriods.map((p, i) => <motion.div key={p.id} className="chain-row" initial={{opacity: 0, x: -8}} animate={{opacity: 1, x: 0}} transition={{delay: i * .03}}>
        <b>{span(p)}</b><span>{p.name}</span><small>{p.hook}</small>
      </motion.div>)}</div>
      <p className="muted small">{RULE}</p>
    </article>
    <article className="panel card">
      <h2>Your weak spots</h2>
      {!weakQ.length && !weakId.length && !weakP.length ? <p className="muted">None logged.</p> : <>
        {weakP.length > 0 && <div className="chips">{weakP.map(p => <span key={p.id} className="chip no">{p.name} · {span(p)}</span>)}</div>}
        {weakId.length > 0 && <IdChips ids={weakId}/>}
        {weakQ.map(q => <div key={q.id} className="miss"><b>{q.prompt}</b><span>{answerText(q)}. {q.why}</span>
          <div className="row wrap"><ReviewAction target={questionTarget(q.id)} compact/></div>
        </div>)}
        <a className="btn ghost small" href="#/weak">See weak spots <ArrowRight size={14}/></a>
      </>}
    </article>
    <article className="panel card">
      <h2>All {FINAL_ORDER.length} IDs, one line each</h2>
      <div className="oneliners">{FINAL_ORDER.map(k => <a key={k} href={`#/ids?k=${k}`} className="oneliner">
        <b>{IDS[k].name}{FINAL_NEW_SET.has(k) && <i className="dot-new"/>}</b><span>{oneLine(k)}</span><small>Class {IDS[k].cls}</small>
      </a>)}</div>
    </article>
    <article className="panel card">
      <h2>Before you go</h2>
      <dl className="glance-dl">{FINAL_GUIDE.logistics.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <p className="muted small">{FINAL_GUIDE.extraCredit}</p>
      <h3>Common mistakes from Unit Test 2</h3>
      <ul className="tips">{COMMON_MISTAKES.map(m => <li key={m.text}>{m.text}</li>)}</ul>
    </article>
  </div>;
}

