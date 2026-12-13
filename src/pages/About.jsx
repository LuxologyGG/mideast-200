import React, {useState} from 'react';
import {CANVAS_URL, COUNTS, FINAL_GUIDE, FINAL_ORDER} from '../content';
import {resetProgress} from '../lib/store';

export const LAST_UPDATE = 'Saturday, December 12, 2026';

export default function About() {
  const [sure, setSure] = useState(false);
  return <section className="about">
    <header className="mode-head"><div><p className="eyebrow">About</p><h1>An unofficial study aid.</h1>
      <p className="muted lede">Made by a student for MIDEAST 200 in Fall 2026. It is not reviewed by the instructors, and it is not a substitute for the readings, lectures or discussion sections. Course files, readings and grades are on <a href={CANVAS_URL} target="_blank" rel="noreferrer">Canvas</a>.</p></div></header>
    <div className="refs">
      <article className="panel card"><h3>What it is built from</h3><ul className="tips">
        <li>The class slides and roadmaps, paraphrased: no slide images and no slide text copied word for word.</li>
        <li>The Test 1, Test 2 and final exam study guides (the final guide as finalized on December 10).</li>
        <li>The Canvas class pages for titles, dates and reading lists. Readings appear as citations only.</li>
        <li>Basemap from Natural Earth. Pictures load from Wikipedia with a link to their page.</li>
        <li>Type set in Readex Pro and DM Sans (SIL Open Font License), served with the site. The star pattern is drawn from Kashan and Iznik star-and-cross tiles.</li>
      </ul><p className="muted small">{COUNTS.classes} classes, {COUNTS.beats} lesson parts, {COUNTS.questions} practice questions, {FINAL_ORDER.length} final terms. Last update: {LAST_UPDATE}.</p></article>
      <article className="panel card"><h3>Your progress</h3><p className="muted">Everything you answer stays in this browser’s storage. Nothing is sent anywhere, and another device starts fresh.</p>
        {!sure ? <button className="btn ghost small" onClick={() => setSure(true)}>Clear my progress</button>
          : <div className="row wrap"><button className="btn danger small" onClick={() => {resetProgress(); setSure(false);}}>Yes, clear everything</button><button className="btn ghost small" onClick={() => setSure(false)}>Keep it</button></div>}</article>
      <article className="panel card"><h3>The final</h3><dl className="glance-dl">{FINAL_GUIDE.logistics.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></article>
    </div>
  </section>;
}
