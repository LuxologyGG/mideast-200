import React, {useEffect, useMemo, useState} from 'react';
import {motion} from 'motion/react';
import {Check, Clock3, FileCheck2, RotateCcw, X} from 'lucide-react';
import {FINAL_NEW_SET, IDS, TESTS, qById, testPools, themeByKey} from '../content';
import {markChrono, markQuestion, saveTest, scoreId, shuffle, useProgress} from '../lib/store';
import {Question, isRight} from './Quiz';
import {ChronoInput, gradeRange, ruleText} from './Chrono';
import {RUBRIC} from './ShortId';
import {EssayWriter, SelfCheck, ThemeHelp} from './Final';

// Unit tests: shortened sets in each guide's section order. Final: the full format of the finalized guide.
const PLAN = {
  'unit-1': {tf: 8, chrono: 4, mc: 8, sid: 4, write: 2},
  'unit-2': {tf: 6, mc: 8, chrono: 4, sid: 4, write: 2},
  'final': {tf: 20, mc: 20, chrono: 10, sid: 6, write: 4, essay: 2, chronoPts: 2}
};
const HEAD = {tf: 'True / false', mc: 'Multiple choice', chrono: 'Chronology', sid: 'Short IDs', essay: 'Thematic essay'};

function build(key) {
  const pools = testPools(key), plan = PLAN[key];
  return {
    tf: shuffle(pools.questions.filter(q => q.type === 'tf')).slice(0, plan.tf).map(q => q.id),
    mc: shuffle(pools.questions.filter(q => q.type === 'mc')).slice(0, plan.mc).map(q => q.id),
    chrono: shuffle(pools.chrono).slice(0, plan.chrono),
    sid: shuffle(pools.ids).slice(0, plan.sid),
    essay: plan.essay ? shuffle(pools.themes).slice(0, plan.essay).map(t => t.key) : []
  };
}

export default function PracticeTest({testKey}) {
  const t = TESTS[testKey];
  const plan = PLAN[testKey];
  const order = t.order;
  const [seed, setSeed] = useState(0);
  const set = useMemo(() => build(testKey), [testKey, seed]); // eslint-disable-line react-hooks/exhaustive-deps
  const [ans, setAns] = useState({});
  const [chr, setChr] = useState({});
  const [pick, setPick] = useState([]);
  const [txt, setTxt] = useState({});
  const [marks, setMarks] = useState({});
  const [phase, setPhase] = useState('take');
  const [essayPick, setEssayPick] = useState(null);
  const [essayText, setEssayText] = useState('');
  const [essayMarks, setEssayMarks] = useState({});
  const [timed, setTimed] = useState(false);
  const [left, setLeft] = useState(t.minutes * 60 || 1800);
  const [saved, setSaved] = useState(false);
  const prog = useProgress();
  const best = prog.tests[testKey]?.best;

  useEffect(() => {
    if (!timed || phase !== 'take') return undefined;
    const id = setInterval(() => setLeft(s => {if (s <= 1) {clearInterval(id); setPhase('review'); return 0;} return s - 1;}), 1000);
    return () => clearInterval(id);
  }, [timed, phase]);

  const reset = () => {setSeed(s => s + 1); setAns({}); setChr({}); setPick([]); setTxt({}); setMarks({}); setEssayPick(null); setEssayText(''); setEssayMarks({}); setPhase('take'); setLeft(t.minutes * 60 || 1800); setSaved(false); window.scrollTo({top: 0, behavior: 'smooth'});};
  const objIds = [...set.tf, ...set.mc];
  const submit = () => {
    for (const id of objIds) markQuestion(id, isRight(qLookup(id), ans[id]));
    for (const p of set.chrono) {const r = gradeRange(p, chr[p.id] || ''); markChrono(p.id, r.ok);}
    setPhase('review');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };
  const objRight = objIds.filter(id => isRight(qLookup(id), ans[id])).length;
  const tfRight = set.tf.filter(id => isRight(qLookup(id), ans[id])).length, mcRight = set.mc.filter(id => isRight(qLookup(id), ans[id])).length;
  const chrPts = set.chrono.reduce((a, p) => {const r = gradeRange(p, chr[p.id] || ''); return a + (plan.chronoPts ? (r.sOk ? 1 : 0) + (r.eOk ? 1 : 0) : (r.ok ? 1 : 0));}, 0);
  const chrMax = set.chrono.length * (plan.chronoPts || 1);
  const idPts = pick.reduce((a, k) => a + RUBRIC.reduce((b, r) => b + (marks[k]?.[r.key] ? r.pts : 0), 0), 0);
  const idMax = plan.write * 5;
  const total = objIds.length + chrMax + idMax;
  const got = objRight + chrPts + idPts;
  const pct = Math.round(got / total * 100);
  const finish = () => {for (const k of pick) scoreId(k, RUBRIC.reduce((b, r) => b + (marks[k]?.[r.key] ? r.pts : 0), 0)); saveTest(testKey, {pct, got, total, at: Date.now()}); setSaved(true);};

  let sec = 0;
  return <div className="ptest">
    <div className="ptest-top">
      <div>
        <p className="eyebrow">Practice {t.name} · {plan.essay ? 'full exam format from the finalized guide' : 'same sections as the study guide'}</p>
        <p className="small muted">{plan.essay ? `${set.tf.length} true/false, ${set.mc.length} multiple choice, ${set.chrono.length} periods, ${plan.write} of ${plan.sid} short IDs and 1 of ${plan.essay} essay themes.` : `${objIds.length + set.chrono.length} quick questions and ${plan.write} short IDs.`} {best !== undefined && <>Best so far: <b>{best}%</b>.</>}</p>
      </div>
      <div className="row">
        {phase === 'take' && <label className="toggle"><input type="checkbox" checked={timed} onChange={e => setTimed(e.target.checked)}/> Time me ({t.minutes || 30} min{plan.essay ? ', the guide’s estimate' : ''})</label>}
        {timed && phase === 'take' && <span className="timer"><Clock3 size={14}/> {String(Math.floor(left / 60)).padStart(2, '0')}:{String(left % 60).padStart(2, '0')}</span>}
        <button className="btn ghost small" onClick={reset}><RotateCcw size={14}/> New test</button>
      </div>
    </div>

    {phase === 'review' && <motion.div className="ptest-score" initial={{opacity: 0, y: 8}} animate={{opacity: 1, y: 0}}>
      <FileCheck2 size={22}/>
      <div>{plan.essay ? <><b>{tfRight}/{set.tf.length}</b> true-false · <b>{mcRight}/{set.mc.length}</b> multiple choice</> : <><b>{objRight}/{objIds.length}</b> true-false and multiple choice</>} · <b>{chrPts}/{chrMax}</b> chronology · <b>{idPts}/{idMax}</b> short IDs (scored by you below){plan.essay && <> · essay not scored here</>}</div>
      <b className="pct">{pct}%</b>
    </motion.div>}

    {order.map(part => {
      if (part === 'tf' || part === 'mc') {
        sec++;
        return <section key={part} className="ptest-sec">
          <h3 className="sec-h"><span>Section {sec}</span>{HEAD[part]}</h3>
          {set[part].map((id, i) => {
            const q = qLookup(id);
            return <div key={id} className={`ptest-q ${phase === 'review' ? (isRight(q, ans[id]) ? 'ok' : 'no') : ''}`}>
              <Question q={q} num={i + 1} picked={ans[id] ?? null} onPick={v => phase === 'take' && setAns(a => ({...a, [id]: v}))} reveal={phase === 'review'}/>
              {phase === 'review' && <p className="why small">{ans[id] === undefined && <b>Left blank. </b>}{q.why}</p>}
            </div>;
          })}
        </section>;
      }
      if (part === 'chrono') {
        sec++;
        return <section key={part} className="ptest-sec">
          <h3 className="sec-h"><span>Section {sec}</span>Chronology</h3>
          <p className="small muted">Give the start and end dates of each period. {testKey === 'unit-1' ? 'Write BCE or CE.' : ruleText(set.chrono)}{plan.chronoPts ? ' One point for each date.' : ''}</p>
          {set.chrono.map((p, i) => <ChronoInput key={p.id} p={p} num={i + 1} value={chr[p.id]} onChange={v => setChr(c => ({...c, [p.id]: v}))} result={phase === 'review' ? gradeRange(p, chr[p.id] || '') : null}/>)}
        </section>;
      }
      if (part === 'essay') {
        sec++;
        const et = essayPick && themeByKey[essayPick];
        return <section key={part} className="ptest-sec">
          <h3 className="sec-h"><span>Section {sec}</span>Thematic essay: choose 1 of these 2</h3>
          {phase === 'take' && <p className="small muted">About three paragraphs on how the theme figured across the semester, with at least two concrete examples from different historical moments.</p>}
          <div className="theme-pick">{set.essay.map(k => <button key={k} className={`theme-opt ${essayPick === k ? 'on' : ''}`} disabled={phase === 'review'} onClick={() => setEssayPick(k)}>{essayPick === k && <Check size={15}/>}<b>{themeByKey[k].name}</b></button>)}</div>
          {et && <EssayWriter theme={et} value={essayText} onChange={setEssayText} disabled={phase === 'review'} rows={9}/>}
          {phase === 'review' && (et ? <div className="essay-review"><SelfCheck marks={essayMarks} setMarks={setEssayMarks}/><ThemeHelp t={et}/></div> : <p className="small muted">No theme chosen. Practice essays any time on the Thematic essay tab.</p>)}
        </section>;
      }
      sec++;
      return <section key={part} className="ptest-sec">
        <h3 className="sec-h"><span>Section {sec}</span>Short IDs: write {plan.write} of these {plan.sid}</h3>
        {phase === 'take' && <p className="small muted">Pick {plan.write === 2 ? 'two' : plan.write}, then write 3–4 sentences each. Rubric: when and where, or a definition (2 pts), two details (2 pts), significance for the class (1 pt).</p>}
        <div className="sid-pick">{set.sid.map(k => <button key={k} className={`sid-opt ${pick.includes(k) ? 'on' : ''}`} disabled={phase === 'review'}
          onClick={() => setPick(p => p.includes(k) ? p.filter(x => x !== k) : p.length < plan.write ? [...p, k] : [...p.slice(1), k])}>{pick.includes(k) && <Check size={14}/>}{IDS[k].name}{FINAL_NEW_SET.has(k) && testKey === 'final' && <small className="new-tag">New</small>}</button>)}</div>
        {pick.map(k => <div key={k} className="sid-write">
          <label htmlFor={`sid-${k}`}><b>{IDS[k].name}</b></label>
          <textarea id={`sid-${k}`} rows={4} value={txt[k] || ''} onChange={e => setTxt(x => ({...x, [k]: e.target.value}))} disabled={phase === 'review'} placeholder="3–4 sentences"/>
          {phase === 'review' && <div className="grade">
            <p className="small muted">Compare with the model and tick what your answer covered.</p>
            {RUBRIC.map(r => <label key={r.key} className={`rub ${marks[k]?.[r.key] ? 'on' : ''}`}>
              <input type="checkbox" checked={!!marks[k]?.[r.key]} disabled={saved} onChange={e => setMarks(m => ({...m, [k]: {...m[k], [r.key]: e.target.checked}}))}/>
              <span className="rub-h">{r.label(IDS[k])} <small>{r.pts} {r.pts === 1 ? 'pt' : 'pts'}</small></span>
              <span className="rub-model">{IDS[k][r.key]}</span>
            </label>)}
          </div>}
        </div>)}
      </section>;
    })}

    <div className="ptest-foot">
      {phase === 'take' ? <button className="btn primary big" onClick={submit}>Submit and check</button>
        : saved ? <p className="ok-note"><Check size={16}/> Saved: {pct}%. <button className="btn ghost small" onClick={reset}><RotateCcw size={14}/> Take a new one</button></p>
          : <button className="btn primary big" onClick={finish}>{pick.length < plan.write ? 'Save score (some short IDs left blank)' : 'Save my score'}</button>}
      {phase === 'review' && !saved && <span className="small muted"><X size={13}/> Short IDs count only after you tick the rubric.</span>}
    </div>
  </div>;
}

const qLookup = id => qById[id];
