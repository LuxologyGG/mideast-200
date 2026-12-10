import React, {useMemo, useState} from 'react';
import {motion} from 'motion/react';
import {ArrowRight, Check, Shuffle} from 'lucide-react';
import {PageHead} from '../components/Layout';
import PracticeTest from '../components/PracticeTest';
import MapQuiz from '../components/MapQuiz';
import {ChronoDrill, PeriodLadder, ruleText} from '../components/Chrono';
import {IdPractice, SrcTags} from '../components/ShortId';
import {EssayPractice, FinalBrief, TermMap} from '../components/Final';
import {CHRONO_FINAL, CHRONO_SRC, CHRONO_U1, CHRONO_U2, FINAL_GROUPS, FINAL_NEW_SET, ID_IMAGES, ID_ORDER, IDS, TESTS, fmtDate} from '../content';
import {setQuery} from '../lib/router';
import {shuffle, useProgress} from '../lib/store';

function IdBank({keys: all, groups = [], newSet}) {
  const prog = useProgress();
  const [onlyNew, setOnlyNew] = useState(false);
  const keys = onlyNew ? all.filter(k => newSet.has(k)) : all;
  const [cur, setCur] = useState(all[0]);
  const at = keys.includes(cur) ? cur : keys[0];
  const i = keys.indexOf(at);
  const heads = onlyNew ? {} : Object.fromEntries(groups);
  return <div className="idbank">
    <div className="idbank-side">
      {newSet && <div className="seg small" role="group" aria-label="Which terms">
        <button className={!onlyNew ? 'on' : ''} onClick={() => setOnlyNew(false)}>All {all.length}</button>
        <button className={onlyNew ? 'on' : ''} onClick={() => setOnlyNew(true)}>New {newSet.size}</button>
      </div>}
      <ul className="idbank-list" aria-label="Study guide terms">{keys.map((k, j) => {
        const b = prog.ids[k]?.best;
        return <React.Fragment key={k}>
          {heads[j] && <li className="idbank-h">{heads[j]}</li>}
          <li><button className={k === at ? 'on' : ''} onClick={() => setCur(k)}>
            <span className="n">{j + 1}</span><span className="nm">{IDS[k].name}</span>
            {newSet?.has(k) && <span className="chip new">New</span>}
            {IDS[k].pending ? <span className="chip pend">Pending</span> : b !== undefined ? <span className={`chip score s${b}`}>{b}/5</span> : null}
          </button></li>
        </React.Fragment>;
      })}</ul>
    </div>
    <div className="idbank-main">
      <IdPractice key={at} id={at}/>
      <div className="row">
        <button className="btn ghost" onClick={() => setCur(keys[(i + 1) % keys.length])}>Next term <ArrowRight size={15}/></button>
        <button className="btn ghost" onClick={() => {const open = keys.filter(k => !IDS[k].pending && k !== at); setCur(open[Math.floor(Math.random() * open.length)]);}}><Shuffle size={14}/> Random</button>
      </div>
    </div>
  </div>;
}

function Pictures() {
  const keys = Object.keys(ID_IMAGES);
  const [order, setOrder] = useState(() => shuffle(keys));
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null);
  const [right, setRight] = useState(0);
  const k = order[i];
  const opts = useMemo(() => k ? shuffle([k, ...shuffle(keys.filter(x => x !== k)).slice(0, 3)]) : [], [k]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!k) return <div className="check done"><Check size={22}/><div><h3>{right} of {order.length} named.</h3></div><button className="btn ghost" onClick={() => {setOrder(shuffle(keys)); setI(0); setRight(0);}}>Again</button></div>;
  const im = ID_IMAGES[k];
  return <div className="pics">
    <p className="eyebrow">Which study-guide item is this? · {i + 1} of {order.length} · {right} right</p>
    <div className="pics-body">
      <figure className="photo big"><img src={im.url} alt="An artifact from the Test 1 list" loading="lazy"/>
        <figcaption>{im.credit} · {im.license} · <a href={im.source} target="_blank" rel="noreferrer">Wikimedia Commons</a></figcaption></figure>
      <div className="opts mc">{opts.map((o, j) => <button key={o} className={`opt ${picked ? (o === k ? 'right' : o === picked ? 'wrong' : 'fade') : ''}`} disabled={!!picked}
        onClick={() => {setPicked(o); if (o === k) setRight(r => r + 1);}}><kbd>{j + 1}</kbd><span>{IDS[o].name}</span></button>)}
        {picked && <motion.div className={`feedback ${picked === k ? 'ok' : 'no'}`} initial={{opacity: 0, y: 6}} animate={{opacity: 1, y: 0}}>
          <p><b>{picked === k ? 'Right.' : `It is ${IDS[k].name}.`}</b> {IDS[k].intro}</p>
          <button className="btn primary" onClick={() => {setPicked(null); setI(n => n + 1);}}>Next <ArrowRight size={15}/></button>
        </motion.div>}
      </div>
    </div>
    <p className="small muted">Extra practice, not a section of the test. Photos are Wikimedia Commons images, not slide images. {24 - keys.length} list items have no suitable public photo and are left out.</p>
  </div>;
}

export default function TestPage({k, query}) {
  const t = TESTS[k];
  if (!t) return <PageHead title="Test not found" sub={<a href="#/">Back to the course map</a>}/>;
  const crumbs = [['#/', 'Course map'], [null, t.name]];
  const head = <PageHead crumbs={crumbs} eyebrow={`${fmtDate(t.date)} · ${t.where} · ${t.weight}`} title={t.name}>
    {k === 'final' ? <p className="small muted">Built from <SrcTags src={t.src}/></p> : <div className="format">
      <h2 className="mini-h">Format</h2>
      <ul>{t.format.map(f => <li key={f}>{f}</li>)}</ul>
      {t.note && <p className="small muted">{t.note}</p>}
      <p className="small muted">Source: <SrcTags src={t.src}/></p>
    </div>}
  </PageHead>;
  if (k === 'map-quiz') return <div className="test-page">{head}<MapQuiz/></div>;

  const fin = k === 'final';
  const tabs = fin ? [['practice', 'Practice exam'], ['ids', 'Short IDs'], ['chrono', 'Chronology'], ['essay', 'Thematic essay'], ['terms', 'Terms by class']]
    : [['practice', 'Practice test'], ['ids', 'Short IDs'], ['chrono', 'Chronology']];
  if (k === 'unit-1') tabs.push(['pictures', 'Artifact pictures']);
  const tab = tabs.some(([x]) => x === query.tab) ? query.tab : 'practice';
  const idKeys = ID_ORDER[k];
  const periods = k === 'unit-1' ? CHRONO_U1 : k === 'unit-2' ? CHRONO_U2 : CHRONO_FINAL;
  return <div className="test-page">
    {head}
    {fin && <FinalBrief key={tab === 'practice' ? 'full' : 'compact'} compact={tab !== 'practice'}/>}
    <div className="tabs" role="tablist">{tabs.map(([x, l]) => <button key={x} role="tab" aria-selected={tab === x} className={tab === x ? 'on' : ''} onClick={() => setQuery({tab: x === 'practice' ? null : x, theme: null})}>{l}</button>)}</div>
    {tab === 'practice' && <PracticeTest key={k} testKey={k}/>}
    {tab === 'ids' && <>
      <p className="muted small">{fin ? `All ${idKeys.length} terms on the finalized guide, in its order: ${FINAL_NEW_SET.size} are new, marked New.` : `All ${idKeys.length} terms from the study guide, in the guide’s order.`} Write each one, then score it against the model on the 2/2/1 rubric.</p>
      <IdBank keys={idKeys} groups={fin ? FINAL_GROUPS : []} newSet={fin ? FINAL_NEW_SET : null}/>
    </>}
    {tab === 'chrono' && <>
      <p className="muted small">{k === 'unit-1' ? CHRONO_SRC.u1 : k === 'unit-2' ? CHRONO_SRC.u2 : `Final exam study guide, all ${periods.length} periods. ${ruleText(periods)}`}</p>
      <ChronoDrill key={k} periods={periods} title="Give the dates"/>
      <details className="ref"><summary>Show the study guide list</summary><PeriodLadder periods={periods}/></details>
    </>}
    {tab === 'essay' && <EssayPractice query={query}/>}
    {tab === 'terms' && <TermMap/>}
    {tab === 'pictures' && <Pictures/>}
  </div>;
}

