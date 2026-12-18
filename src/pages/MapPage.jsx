// The Map section (#/map) and the Map quiz page in the Exams section (#/exams/map).
// Both use the same practice tool; the Map section adds every place pinned in the lessons.
import React from 'react';
import {Crosshair, GraduationCap, PenLine, Timer} from 'lucide-react';
import MapStudio, {knownCount} from '../components/MapStudio';
import {QUIZ, TESTS} from '../content';
import {useProgress} from '../lib/store';
import {setQuery} from '../lib/router';
import {Format, Logistics} from './Exams';

export const MAP_EXAM = {key: 'map', name: 'Map quiz', scope: 'Geography', test: TESTS['map-quiz']};

function Known({prog}) {
  const t = prog.tests?.['map-quiz'];
  return <div className="head-stat">
    <span className="big-num">{knownCount(prog)}<small>/{QUIZ.length}</small></span>
    <span>quiz locations known<small>{t ? `Best timed run: ${t.best}%` : 'No timed run yet'}</small></span>
  </div>;
}

export function MapSection({query}) {
  const prog = useProgress();
  return <section className="map-page">
    <header className="mode-head">
      <div><p className="eyebrow">Geography</p><h1>The map.</h1>
        <p className="muted lede">The {QUIZ.length} map quiz locations and every place pinned in the lessons. Learn them on the map, drill them both ways, then take a timed run like the real quiz.</p></div>
      <Known prog={prog}/>
    </header>
    <MapStudio modes={['learn', 'find', 'name', 'quiz', 'places']} query={query}/>
  </section>;
}

const STEPS = [
  ['learn', GraduationCap, 'Learn the 30', 'Go through every location by group: bodies of water, geographic features and areas.'],
  ['find', Crosshair, 'Find it', 'You get a name and click the right spot on the map.'],
  ['name', PenLine, 'Name it', 'One spot is marked and you type its name. The ones you miss come back first.'],
  ['quiz', Timer, 'Timed quiz', 'All 30 numbered on a blank map in 10 minutes, like the real quiz.']
];

export function MapQuizPage({query}) {
  const prog = useProgress();
  const open = k => {
    setQuery({mode: k === 'learn' ? null : k, loc: null, p: null});
    requestAnimationFrame(() => document.getElementById('practice')?.scrollIntoView({behavior: 'smooth', block: 'start'}));
  };
  return <section className="exam-view map-exam">
    <header className="mode-head">
      <div><p className="eyebrow">Geography · {QUIZ.length} locations</p><h1>Map quiz.</h1>
        <p className="muted lede">Label {QUIZ.length} locations from the course list on a blank map: rivers and seas, mountain ranges and plateaus, and the regions the course keeps coming back to.</p></div>
      <Known prog={prog}/>
    </header>
    <div className="plan-grid">
      <div className="stack"><Logistics e={MAP_EXAM}/><Format e={MAP_EXAM}/></div>
      <article className="panel card">
        <h3>How to practice</h3>
        <ol className="mq-steps">{STEPS.map(([k, Icon, title, text]) => <li key={k}>
          <button onClick={() => open(k)}><span className="ic"><Icon size={16}/></span><span><b>{title}</b><small>{text}</small></span></button>
        </li>)}</ol>
      </article>
    </div>
    <div className="mq-practice">
      <h2 id="practice">Practice</h2>
      <MapStudio modes={['learn', 'find', 'name', 'quiz']} query={query}/>
      <p className="muted small mq-more">Every place pinned in the lessons is on the <a href="#/map?mode=places">Map page</a>.</p>
    </div>
  </section>;
}
