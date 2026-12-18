import React, {useState} from 'react';
import {CANVAS_URL} from '../content';
import {Editable} from '../cms';
import {resetProgress} from '../lib/store';

// Link to the author's personal site. Empty hides the link.
const PERSONAL_SITE = 'https://camr.one';

export default function About() {
  const [sure, setSure] = useState(false);
  return <section className="about">
    <header className="mode-head"><div><p className="eyebrow">About</p><h1>About this site</h1>
      <Editable k="about.p1" as="p" className="muted lede">Made by Camron Farjami to make studying for MIDEAST 200 easier. It follows the course guide and covers every class, organized by exam.</Editable>
      <Editable k="about.p2" as="p">Everything here is AI-generated, and all of it was checked against the course guide for accuracy.</Editable>
      <Editable k="about.p3" as="p">The unit videos come in two versions: I tried both ChatGPT 6.3 Astra and Claude Fable 5.2 to make them. Pick whichever you like better; your choice is remembered across the site. Claude doesn’t have a Unit 1 video because it didn’t finish it in time.</Editable>
      <Editable k="about.p4" as="p">Enjoy the site!</Editable>
      {PERSONAL_SITE && <p><a className="btn secondary" href={PERSONAL_SITE} target="_blank" rel="noreferrer">See my other projects</a></p>}</div></header>
    <div className="refs">
      <article className="panel card"><h3>Your progress</h3><p className="muted">Everything you answer stays in this browser’s storage. Nothing is sent anywhere, and another device starts fresh.</p>
        {!sure ? <button className="btn ghost small" onClick={() => setSure(true)}>Clear my progress</button>
          : <div className="row wrap"><button className="btn danger small" onClick={() => {resetProgress(); setSure(false);}}>Yes, clear everything</button><button className="btn ghost small" onClick={() => setSure(false)}>Keep it</button></div>}
        <p className="muted small">Course files, readings and grades are on <a href={CANVAS_URL} target="_blank" rel="noreferrer">Canvas</a>.</p></article>
    </div>
  </section>;
}
