// The full practice exam on its own page. The run in progress is kept until you finish or start over.
import React from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {FINAL_GUIDE} from '../content';
import {update, useProgress} from '../lib/store';
import {TestIntro, TestResults, TestRun, buildTest, finishTest} from '../components/Exam';
import {pane} from '../components/Fx';

const save = v => update(s => ({...s, examRun: v}));

export default function ExamPage() {
  const prog = useProgress();
  const t = prog.examRun;
  const best = prog.tests?.final?.best;
  const runs = prog.tests?.final?.n || 0;
  return <section>
    <header className="mode-head">
      <div><p className="eyebrow">Final format · 100 points</p><h1>Practice exam.</h1>
        <p className="muted lede">All five sections, timed, from every class. The real one: {FINAL_GUIDE.logistics[0][1]}, {FINAL_GUIDE.logistics[1][1].split(',')[0]}. Handwritten, so bring pens.</p></div>
      <div className="head-stat"><span className="big-num">{best ?? '–'}{best !== undefined && <small>%</small>}</span><span>best on the auto-graded parts<small>{runs} {runs === 1 ? 'run' : 'runs'} so far</small></span></div>
    </header>
    <AnimatePresence mode="wait"><motion.div key={!t ? 'intro' : t.finished ? 'done' : 'run'} {...pane}>
      {!t ? <TestIntro full onStart={() => save(buildTest({full: true}))}/>
        : !t.finished ? <TestRun t={t} save={save} onFinish={() => {save(finishTest(t, 'final')); window.scrollTo({top: 0, behavior: 'smooth'});}}/>
          : <TestResults t={t} save={save} nextLabel="Back to the final plan" onNext={() => {window.location.hash = '#/';}} onAgain={() => {save(buildTest({full: true})); window.scrollTo({top: 0});}}/>}
    </motion.div></AnimatePresence>
  </section>;
}
