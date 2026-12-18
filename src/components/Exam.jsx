// Tests in the final's format: the full dress rehearsal on the practice exam page. buildTest can also
// make a shorter mini test for a set of classes.
import React, {useMemo, useRef, useEffect} from 'react';
import {motion} from 'motion/react';
import {Check, Clock3, Flag, RotateCcw} from 'lucide-react';
import {CHRONO_FINAL, CLASSES, FINAL_ORDER, IDS, QUESTIONS, THEMES, qById, themeByKey} from '../content';
import {markChrono, markQuestion, saveTest, scoreId, shuffle} from '../lib/store';
import {RULE, gradeRange, span} from '../lib/chrono';
import {idTarget, periodTarget, questionTarget} from '../lib/focus';
import {Question, answerText, isRight} from './Quiz';
import {ReviewAction} from './ReviewAction';
import {IdModel, RUBRIC} from './IdCard';
import {EssayBox, SelfCheck, ThemeHelp, words} from './EssayBits';
import {Bar, Ticker, celebrate, clock, pane, useTicker} from './Fx';

const posted = q => CLASSES[q.cls]?.posted;

export function buildTest({classes, full}) {
  const inDay = q => !classes || classes.includes(q.cls);
  const pool = QUESTIONS.filter(q => posted(q) && inDay(q));
  const tf = shuffle(pool.filter(q => q.type === 'tf')).slice(0, full ? 20 : 5).map(q => q.id);
  const mc = shuffle(pool.filter(q => q.type === 'mc')).slice(0, full ? 20 : 5).map(q => q.id);
  let chrono;
  if (full) chrono = shuffle(CHRONO_FINAL).slice(0, 10).map(p => p.id);
  else {
    const mine = shuffle(CHRONO_FINAL.filter(p => classes.includes(p.cls))).slice(0, 6);
    const extra = shuffle(CHRONO_FINAL.filter(p => !mine.includes(p))).slice(0, Math.max(0, 3 - mine.length));
    chrono = [...mine, ...extra].map(p => p.id);
  }
  const live = FINAL_ORDER.filter(k => !IDS[k].pending);
  let idPool = full ? live : live.filter(k => classes.includes(IDS[k].cls));
  if (idPool.length < 4) idPool = [...idPool, ...shuffle(live.filter(k => !idPool.includes(k))).slice(0, 4 - idPool.length)];
  const ids = shuffle(idPool).slice(0, full ? 6 : 4);
  const themes = full ? shuffle(THEMES).slice(0, 2).map(t => t.key) : [];
  return {full: !!full, tf, mc, chrono, ids, need: full ? 4 : 2, themes, answers: {}, dates: {}, picked: [], drafts: {}, scores: {}, essayPick: null, essay: '', essayMarks: {}, started: Date.now(), finished: false};
}

export function TestIntro({full, onStart}) {
  return <motion.article className="panel card intro" {...pane}>
    <p className="eyebrow">{full ? 'Full practice exam · 80 minutes' : 'Mini test · 15 minutes'}</p>
    <h2>{full ? 'Dress rehearsal.' : 'Same format as the final.'}</h2>
    {full ? <table className="fmt"><tbody>
      <tr><th>True / false</th><td>20 questions</td><td>20 pts</td></tr>
      <tr><th>Multiple choice</th><td>20 questions</td><td>20 pts</td></tr>
      <tr><th>Chronology</th><td>10 periods, start and end</td><td>20 pts</td></tr>
      <tr><th>Short IDs</th><td>write 4 of 6</td><td>20 pts</td></tr>
      <tr><th>Essay</th><td>1 of 2 themes, about 3 paragraphs</td><td>20 pts</td></tr>
    </tbody></table>
      : <p>5 true/false, 5 multiple choice, chronology for today’s periods, then 2 of 4 short IDs. Closed notes.</p>}
    <p className="muted small">{RULE} The real exam is handwritten, with about 80 minutes of work and the full two hours allowed.</p>
    <button className="btn primary" onClick={onStart}>Start the clock</button>
  </motion.article>;
}

export function TestRun({t, save, onFinish}) {
  const limit = t.full ? 80 * 60 : 15 * 60;
  const now = useTicker(!t.finished);
  const left = Math.max(0, limit - Math.floor((now - t.started) / 1000));
  const set = fn => save(fn(t));
  const answered = [...t.tf, ...t.mc].filter(id => t.answers[id] !== undefined).length;
  const total = t.tf.length + t.mc.length;
  let num = 0;
  return <div className="test">
    <div className="testbar panel">
      <span className={`timer ${left < 60 ? 'urgent' : ''}`}><Clock3 size={15}/>{clock(left)}</span>
      <span>{answered}/{total} answered</span>
      <span>{t.picked.length}/{t.need} IDs</span>
      {t.full && <span>{t.essayPick ? 'Essay picked' : 'No essay yet'}</span>}
      <Bar value={answered / total}/>
      {left === 0 && <span className="chip warn">Time. Finish up.</span>}
    </div>
    <h3 className="sec-h">1 · True or false</h3>
    {t.tf.map(id => <Question key={id} n={++num} q={qById[id]} picked={t.answers[id]} lockReveal onPick={v => set(x => ({...x, answers: {...x.answers, [id]: v}}))}/>)}
    <h3 className="sec-h">2 · Multiple choice</h3>
    {t.mc.map(id => <Question key={id} n={++num} q={qById[id]} picked={t.answers[id]} lockReveal onPick={v => set(x => ({...x, answers: {...x.answers, [id]: v}}))}/>)}
    <h3 className="sec-h">3 · Chronology <small>start and end of each period · {RULE}</small></h3>
    <div className="panel chrono-list">{t.chrono.map(pid => {
      const p = CHRONO_FINAL.find(x => x.id === pid);
      return <label key={pid} className="chrono-row"><b>{p.name}</b>
        <input value={t.dates[pid] || ''} onChange={e => set(x => ({...x, dates: {...x.dates, [pid]: e.target.value}}))} placeholder={p.start < 0 ? 'e.g. 2600–2100 BCE' : 'e.g. 1500–1750'} autoComplete="off" spellCheck={false}/>
      </label>;
    })}</div>
    <h3 className="sec-h">4 · Short IDs <small>pick {t.need} of {t.ids.length} · 3–4 sentences each</small></h3>
    <div className="pick-grid">{t.ids.map(id => {
      const on = t.picked.includes(id);
      return <button key={id} className={`pick ${on ? 'on' : ''}`} aria-pressed={on} onClick={() => set(x => ({...x, picked: on ? x.picked.filter(p => p !== id) : x.picked.length < x.need ? [...x.picked, id] : x.picked}))}>
        <span className="pick-box">{on ? <Check size={14}/> : '+'}</span>{IDS[id].name}
      </button>;
    })}</div>
    {t.picked.map(id => <label key={id} className="idwrite"><b>{IDS[id].name}</b>
      <textarea rows={5} value={t.drafts[id] || ''} onChange={e => set(x => ({...x, drafts: {...x.drafts, [id]: e.target.value}}))} placeholder="When and where, or a definition. Two details. Why it matters for the class."/>
    </label>)}
    {t.full && <>
      <h3 className="sec-h">5 · Thematic essay <small>pick 1 of 2 · about 3 paragraphs</small></h3>
      <div className="pick-grid two">{t.themes.map(k => <button key={k} className={`pick theme ${t.essayPick === k ? 'on' : ''}`} aria-pressed={t.essayPick === k} onClick={() => set(x => ({...x, essayPick: k}))}>
        <span className="pick-box">{t.essayPick === k ? <Check size={14}/> : '+'}</span>{themeByKey[k].name}
      </button>)}</div>
      {t.essayPick && <><EssayBox theme={themeByKey[t.essayPick]} value={t.essay} onChange={v => set(x => ({...x, essay: v}))}/><p className="muted small">{words(t.essay)} words</p></>}
    </>}
    <div className="row submit"><button className="btn primary big" onClick={onFinish}><Flag size={15}/> Finish and grade</button><span className="muted small">Answers save on this device as you go.</span></div>
  </div>;
}

function scoreOf(t) {
  const tf = t.tf.filter(id => isRight(qById[id], t.answers[id])).length;
  const mc = t.mc.filter(id => isRight(qById[id], t.answers[id])).length;
  const ch = t.chrono.map(pid => gradeRange(CHRONO_FINAL.find(p => p.id === pid), t.dates[pid]));
  const chPts = ch.reduce((a, r) => a + r.pts, 0);
  const idPts = t.picked.reduce((a, id) => a + RUBRIC.reduce((x, r) => x + (t.scores[id]?.[r.key] || 0), 0), 0);
  return {tf, mc, chPts, chMax: t.chrono.length * 2, idPts, idMax: t.need * 5};
}

// A blank earns no exam credit, but gives us no evidence about mastery.
const attempted = (t, id) => t.answers[id] != null;
const enteredDate = (t, pid) => !!t.dates[pid]?.trim();

export function finishTest(t, key) {
  for (const id of [...t.tf, ...t.mc]) {
    if (attempted(t, id)) markQuestion(id, isRight(qById[id], t.answers[id]));
  }
  for (const pid of t.chrono) {
    if (enteredDate(t, pid)) markChrono(pid, gradeRange(CHRONO_FINAL.find(p => p.id === pid), t.dates[pid]).ok);
  }
  const s = scoreOf(t);
  const auto = s.tf + s.mc + s.chPts, max = t.tf.length + t.mc.length + s.chMax;
  saveTest(key, {pct: Math.round(auto / Math.max(1, max) * 100), tf: s.tf, mc: s.mc, ch: s.chPts, at: Date.now()});
  return {...t, finished: true, endedAt: Date.now()};
}

export function TestResults({t, save, onNext, onAgain, nextLabel = 'Next'}) {
  const s = scoreOf(t);
  const ref = useRef(null);
  useEffect(() => {
    const auto = s.tf + s.mc + s.chPts, max = t.tf.length + t.mc.length + s.chMax;
    if (auto / Math.max(1, max) >= 0.7) celebrate();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const byClass = useMemo(() => {
    const m = {};
    for (const id of [...t.tf, ...t.mc]) {
      if (!attempted(t, id)) continue;
      const q = qById[id];
      const row = m[q.cls] ||= {r: 0, n: 0};
      row.n++;
      if (isRight(q, t.answers[id])) row.r++;
    }
    return Object.entries(m).filter(([, v]) => v.r < v.n).sort((a, b) => a[1].r / a[1].n - b[1].r / b[1].n).slice(0, 6);
  }, [t]);
  const missQ = [...t.tf, ...t.mc].filter(id => !isRight(qById[id], t.answers[id]));
  const missC = t.chrono.filter(pid => !gradeRange(CHRONO_FINAL.find(p => p.id === pid), t.dates[pid]).ok);
  const skipped = missQ.some(id => !attempted(t, id)) || missC.some(pid => !enteredDate(t, pid));
  const setScore = (id, k, v) => save({...t, scores: {...t.scores, [id]: {...(t.scores[id] || {}), [k]: v}}});
  const mins = t.endedAt ? Math.round((t.endedAt - t.started) / 60000) : null;
  return <motion.div className="stack" ref={ref} {...pane}>
    <article className="panel card results">
      <p className="eyebrow">Results{mins !== null ? ` · ${mins} min` : ''}</p>
      <div className="scores">
        <div><strong><Ticker value={s.tf}/><small>/{t.tf.length}</small></strong><span>True / false</span></div>
        <div><strong><Ticker value={s.mc}/><small>/{t.mc.length}</small></strong><span>Multiple choice</span></div>
        <div><strong><Ticker value={s.chPts}/><small>/{s.chMax}</small></strong><span>Chronology points</span></div>
        <div><strong>{s.idPts}<small>/{s.idMax}</small></strong><span>Short IDs, scored below</span></div>
      </div>
      {byClass.length > 0 && <><h3>Weakest classes in this test</h3><div className="rank">{byClass.map(([c, v]) => <a key={c} href={`#/class/${c}`}><span>Class {c}</span><Bar value={v.r / v.n}/><b>{v.r}/{v.n}</b></a>)}</div></>}
    </article>
    <article className="panel card">
      <h3>Every miss</h3>
      {!missQ.length && !missC.length && <p className="muted">No misses on the parts graded automatically.</p>}
      {skipped && <p className="muted small">Skipped items earn zero points and stay out of your weak spots.</p>}
      {missQ.map(id => {
        const q = qById[id], ans = answerText(q);
        return <div key={id} className="miss">
          <b>{!attempted(t, id) && 'Skipped · '}{q.prompt}</b>
          <span>{q.why?.startsWith(ans) ? q.why : `Answer: ${ans}. ${q.why || ''}`} <a href={`#/class/${q.cls}`}>Class {q.cls}</a></span>
          <div className="row wrap"><ReviewAction target={questionTarget(id)} compact/></div>
        </div>;
      })}
      {missC.map(pid => {
        const p = CHRONO_FINAL.find(x => x.id === pid);
        return <div key={pid} className="miss">
          <b>{!enteredDate(t, pid) && 'Skipped · '}{p.name} · {span(p)}</b>
          <span>{enteredDate(t, pid) && `You wrote ${t.dates[pid]}. `}{p.hook}</span>
          <div className="row wrap"><ReviewAction target={periodTarget(pid)} compact/></div>
        </div>;
      })}
    </article>
    {t.picked.length > 0 && <article className="panel card">
      <h3>Score your short IDs</h3>
      <p className="muted small">Be strict: {RUBRIC.map(r => `${r.pts} for ${r.label(IDS[t.picked[0]]).toLowerCase()}`).join(', ')}.</p>
      {t.picked.map(id => <div key={id} className="idscore">
        <h4>{IDS[id].name}</h4>
        <p className="yours">{t.drafts[id] || '(nothing written)'}</p>
        <IdModel id={id} open label="The model answer"/>
        <div className="rubric">{RUBRIC.map(r => <div key={r.key}><span>{r.label(IDS[id])}</span><div className="seg">{Array.from({length: r.pts + 1}).map((_, n) => <button key={n} className={t.scores[id]?.[r.key] === n ? 'on' : ''} onClick={() => setScore(id, r.key, n)}>{n}</button>)}</div></div>)}
          <b>{RUBRIC.reduce((a, r) => a + (t.scores[id]?.[r.key] || 0), 0)}/5</b>
          <button className="btn ghost small" onClick={() => scoreId(id, RUBRIC.reduce((a, r) => a + (t.scores[id]?.[r.key] || 0), 0))}>Save to my ID scores</button>
          <ReviewAction target={idTarget(id)} compact/>
        </div>
      </div>)}
    </article>}
    {t.full && t.essayPick && <article className="panel card">
      <h3>Your essay: {themeByKey[t.essayPick].name}</h3>
      <p className="yours">{t.essay || '(nothing written)'}</p>
      <SelfCheck marks={t.essayMarks || {}} setMarks={fn => save({...t, essayMarks: typeof fn === 'function' ? fn(t.essayMarks || {}) : fn})}/>
      <ThemeHelp t={themeByKey[t.essayPick]}/>
    </article>}
    <div className="row wrap"><button className="btn primary" onClick={onNext}>{nextLabel}</button><button className="btn ghost" onClick={onAgain}><RotateCcw size={14}/> New test</button></div>
  </motion.div>;
}
