import React, {useEffect, useRef} from 'react';
import {ArrowRight, Check, ListChecks, Play} from 'lucide-react';
import {IDS} from '../content';
import {missingClaude} from '../content/films';
import {Note} from '../cms';
import {setVideoSource} from '../lib/videoSource';

const clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

// Rubric for a short ID: date + place (2), two details (2), significance (1).
function Rubric({term}) {
  const parts = [
    ['When & where / definition', '2 pts', [term.intro]],
    ['Details', '2 pts', [term.d1, term.d2]],
    ['Why it matters', '1 pt', [term.sig]]
  ];
  return <div className="fa-rubric">{parts.map(([label, pts, texts]) => {
    const body = texts.filter(Boolean);
    if (!body.length) return null;
    return <section key={label}>
      <h4><span>{label}</span><small>{pts}</small></h4>
      {body.map((t, i) => <p key={i}>{t}</p>)}
    </section>;
  })}</div>;
}

function Current({chapter}) {
  const term = chapter.key ? IDS[chapter.key] : null;
  if (!term) {
    return <article className="fa-card" key={chapter.start}>
      <p className="fa-eyebrow">{chapter.kind === 'alert' ? 'Common-mistake alert' : chapter.kind === 'finale' ? 'Finale' : 'Now playing'}{chapter.class ? ' · Class ' + chapter.class : ''}</p>
      <h3>{chapter.heading || chapter.title}</h3>
      <p className="fa-line">{chapter.kind === 'alert' ? 'Common-mistake alert: listen for the exact year and place.' : 'Intro and recap.'}</p>
    </article>;
  }
  const where = [chapter.when, chapter.place].filter(Boolean).join(' · ');
  return <article className="fa-card" key={chapter.key}>
    <p className="fa-eyebrow">Class {chapter.class ?? term.cls}</p>
    <h3>{term.name}</h3>
    <p className="fa-line">{where || term.intro}</p>
    <Rubric term={term}/>
    <a className="btn small fa-practice" href={'#/ids?k=' + chapter.key}><ListChecks size={14} aria-hidden="true"/> Practice this short ID <ArrowRight size={14} aria-hidden="true"/></a>
    <Note id={'term:' + chapter.key}/>
  </article>;
}

export function FollowAlong({film, chapters, offsets, index, scope, onJump}) {
  const box = useRef(null), list = useRef(null), first = useRef(true);
  const chapter = chapters[index];

  // Runs only when the chapter changes, never on every video frame.
  useEffect(() => {
    const smooth = first.current || reduced() ? 'auto' : 'smooth';
    const item = list.current?.querySelector('[aria-current=true]');
    if (item && list.current) {
      const l = list.current;
      const top = item.offsetTop - l.offsetTop - (l.clientHeight - item.offsetHeight) / 2;
      l.scrollTo({top: Math.max(0, top), behavior: smooth});
    }
    if (!first.current) box.current?.scrollTo({top: 0, behavior: smooth});
    first.current = false;
  }, [index]);

  let missing = [];
  if (film.source === 'claude' && scope !== 'clip') {
    const classes = new Set(chapters.map(c => c.class));
    missing = missingClaude(film.unit).filter(k => IDS[k] && (scope === 'unit' || classes.has(IDS[k].cls)));
  }

  return <aside className="fa" aria-label="Follow along">
    <div className="fa-scroll" ref={box}>
      <div aria-live="polite"><Current chapter={chapter}/></div>
      {chapters.length > 1 && <div className="fa-chapters">
        <h4>Chapters</h4>
        <ol ref={list}>{chapters.map((c, i) => <li key={c.start + (c.key || c.kind)}>
          <button type="button" aria-current={i === index} onClick={() => onJump(i)}>
            <time>{clock(offsets[i])}</time>
            <span>{c.heading && !c.key ? c.heading : c.title}</span>
            {i === index && <Play size={12} fill="currentColor" aria-hidden="true"/>}
          </button>
        </li>)}</ol>
      </div>}
      {missing.length > 0 && <div className="fa-missing">
        <h4>Not in Claude’s video</h4>
        <ul>{missing.map(k => <li key={k}>
          <b>{IDS[k].name}</b>
          <span>{IDS[k].intro}</span>
        </li>)}</ul>
        <button type="button" className="btn small" onClick={() => setVideoSource('chatgpt')}><Check size={14} aria-hidden="true"/> Watch ChatGPT’s clip</button>
      </div>}
    </div>
  </aside>;
}
