// Weak spots: everything you have missed, ranked, with one button to drill it.
import React, {useMemo, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowRight, Focus, PenLine, Waypoints} from 'lucide-react';
import {CHRONO_FINAL, CLASSES, FINAL_ORDER, IDS, qById} from '../content';
import {isWeak, useProgress} from '../lib/store';
import {span} from '../lib/chrono';
import {StreakDrill, weakIds} from '../components/Quiz';
import {IdChips} from '../components/IdCard';
import {Bar, Ticker, pane} from '../components/Fx';

export default function Weak() {
  const prog = useProgress();
  const [drill, setDrill] = useState(false);
  const wq = useMemo(() => weakIds(), [prog.q]); // eslint-disable-line react-hooks/exhaustive-deps
  const wid = FINAL_ORDER.filter(k => prog.ids[k] && prog.ids[k].best < 4).sort((a, b) => prog.ids[a].best - prog.ids[b].best);
  const unseenIds = FINAL_ORDER.filter(k => !IDS[k].pending && !prog.ids[k]).length;
  const wp = CHRONO_FINAL.filter(p => isWeak(prog.chrono[p.id]));
  const byClass = useMemo(() => {
    const m = {};
    for (const [id, r] of Object.entries(prog.q)) {const q = qById[id]; if (!q) continue; const c = m[q.cls] ||= {r: 0, w: 0}; c.r += r.r; c.w += r.w;}
    return Object.entries(m).map(([c, v]) => ({c: Number(c), ...v, n: v.r + v.w, acc: v.r / Math.max(1, v.r + v.w)})).filter(x => x.n).sort((a, b) => a.acc - b.acc).slice(0, 10);
  }, [prog.q]);
  const answered = Object.values(prog.q).reduce((a, r) => a + r.r + r.w, 0);
  return <section>
    <header className="mode-head">
      <div><p className="eyebrow">Make the next session count</p><h1>Your next focus.</h1>
        <p className="muted lede">Every answer you give on this site lands here. A missed question clears once you get it right twice in a row.</p></div>
      <div className="head-stat"><span className="big-num"><Ticker value={answered}/></span><span>answers so far<small>Saved on this device</small></span></div>
    </header>
    <div className="stat-tiles">
      <button className="panel tile" onClick={() => setDrill(true)} disabled={!wq.length}><span className="muted">Missed questions</span><strong>{String(wq.length).padStart(2, '0')}</strong><small>{wq.length ? <>Drill them <ArrowRight size={12}/></> : 'Nothing waiting'}</small></button>
      <a className="panel tile" href="#/ids?f=todo&mode=practice"><span className="muted">Short IDs under 4/5</span><strong>{String(wid.length).padStart(2, '0')}</strong><small>{unseenIds} not tried yet <ArrowRight size={12}/></small></a>
      <a className="panel tile" href="#/timeline?mode=type"><span className="muted">Periods missed</span><strong>{String(wp.length).padStart(2, '0')}</strong><small>Type the dates <ArrowRight size={12}/></small></a>
    </div>
    <AnimatePresence mode="wait">{drill ? <motion.div key="drill" {...pane}>
      <StreakDrill ids={wq} title="Missed questions" onDone={() => setDrill(false)}/>
      <div className="row end"><button className="btn ghost" onClick={() => setDrill(false)}>Stop drilling</button></div>
    </motion.div> : <motion.div key="lists" className="stack" {...pane}>
      <article className="panel card">
        <h3><Focus size={15}/> Weakest classes</h3>
        {!byClass.length ? <p className="muted">Answer some questions in the final plan and your weakest classes show up here.</p>
          : <div className="rank">{byClass.map(x => <a key={x.c} href={`#/class/${x.c}`}><span>Class {x.c} <small className="muted">{CLASSES[x.c].title}</small></span><Bar value={x.acc}/><b>{Math.round(x.acc * 100)}%</b></a>)}</div>}
      </article>
      {wid.length > 0 && <article className="panel card"><h3><PenLine size={15}/> Short IDs to rewrite</h3><IdChips ids={wid}/></article>}
      {wp.length > 0 && <article className="panel card"><h3><Waypoints size={15}/> Periods to fix</h3><div className="chips">{wp.map(p => <a key={p.id} className="chip no" href={`#/timeline?p=${p.id}`}>{p.name} · {span(p)}</a>)}</div></article>}
      {wq.length > 0 && <article className="panel card"><h3>Missed questions</h3>{wq.slice(0, 8).map(id => <div key={id} className="miss"><b>{qById[id].prompt}</b><span>Class {qById[id].cls}</span></div>)}
        <button className="btn primary" onClick={() => setDrill(true)}>Drill all {wq.length} <ArrowRight size={15}/></button></article>}
    </motion.div>}</AnimatePresence>
  </section>;
}
