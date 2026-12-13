// Essay helpers shared by the essay page, the practice exam and the weak-spots outline.
import React from 'react';
import {FINAL_NEW_SET, IDS} from '../content';

export const SELF_CHECK = [
  'Opens by defining the theme and how it changes over time or across settings',
  'Uses at least two concrete examples from different historical moments',
  'The examples are far apart in time, ideally 100 years or more',
  'Compares and contrasts the examples instead of only listing them',
  'Brings in specific short-ID terms, with details',
  'Ends with a concluding sentence'
];

export const words = s => (String(s || '').trim().match(/\S+/g) || []).length;

export function ThemeHelp({t, pairs = true}) {
  return <div className="theme-help">
    <p><b>One angle:</b> {t.angle}</p>
    <p className="mini-h">Terms you could use</p>
    <div className="chips">{t.use.map(k => <a key={k} className="chip id" href={`#/ids?k=${k}`}>{IDS[k].name}{FINAL_NEW_SET.has(k) && <i className="dot-new"/>}<small>C{IDS[k].cls}</small></a>)}</div>
    {pairs && <>
      <p className="mini-h">Pairings far apart in time</p>
      <ul className="pairs">{t.pairs.map(([a, b, why]) => <li key={a + b}><b>{IDS[a].name}</b> + <b>{IDS[b].name}</b><span>{why}</span></li>)}</ul>
    </>}
    <p className="small muted">Suggestions from this study site, not from the instructors. Check every example against the slides and lectures.</p>
  </div>;
}

export function SelfCheck({marks, setMarks}) {
  return <div className="selfcheck">
    <p className="small muted">Check it against the guide’s instructions. This is not the official grading rubric, which has not been posted.</p>
    {SELF_CHECK.map((c, i) => <label key={c} className={`rub ${marks[i] ? 'on' : ''}`}>
      <input type="checkbox" checked={!!marks[i]} onChange={e => setMarks(m => ({...m, [i]: e.target.checked}))}/>
      <span className="rub-h">{c}</span>
    </label>)}
  </div>;
}

export function EssayBox({theme, value, onChange, disabled, rows = 11}) {
  return <textarea className="essay-box" value={value} onChange={e => onChange(e.target.value)} disabled={disabled} rows={rows}
    aria-label={`Your essay on ${theme.name}`}
    placeholder={'Paragraph 1: define the theme and say how it changes.\n\nParagraph 2: a first example, with details and dates.\n\nParagraph 3: a second example from a different period, compared with the first.\n\nOne concluding sentence.'}/>;
}
