// Every class: a library list, and a page per class with its lesson, check and references.
import React, {useMemo, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ArrowLeft, ArrowRight, BookOpen, Check, Columns2, ListChecks, Play, Rows3, SquareStack} from 'lucide-react';
import {CANVAS_URL, CHRONO_FINAL, CLASSES, CLASS_LIST, QUESTIONS, UNITS, fmtDate, fmtSpan} from '../content';
import {classClips, classClipsFor, films} from '../content/films';
import {useVideoSource} from '../lib/videoSource';
import {VideoSourcePicker} from '../components/VideoSourcePicker';
import {markRead, passCheck, setBeat, useProgress} from '../lib/store';
import {BeatFlow, BeatView, finalIdsOf} from '../components/Learn';
import {CheckSet} from '../components/Quiz';
import {IdChips, Src} from '../components/IdCard';
import {pane} from '../components/Fx';
import {StudyPlayer} from '../components/StudyPlayer';

const FIELD_NOTES = 'https://mideast200-field-notes-2026.vercel.app/';
const ASSYRIAN_FINAL_PERIOD = CHRONO_FINAL.find(period => period.id === 'f-neo-assyrian');
const MODE_KEY = 'me200.class-mode';
const STUDY_MODES = [
  ['notes', 'Notes', BookOpen],
  ['guided', 'Guided', Columns2],
  ['video', 'Video', Play]
];
let sessionMode = 'notes';

function classTitle(c) {
  return c.n === ASSYRIAN_FINAL_PERIOD.cls ? c.title.replace(/ \([^()]+\)$/, '') : c.title;
}

function useClassStudyMode() {
  const [mode, setMode] = useState(() => {
    try {
      const saved = localStorage.getItem(MODE_KEY);
      if (STUDY_MODES.some(([value]) => value === saved)) return saved;
    } catch { /* Use the session preference when storage is unavailable. */ }
    return sessionMode;
  });

  function chooseMode(value, persist = true) {
    setMode(value);
    if (persist) {
      sessionMode = value;
      try {localStorage.setItem(MODE_KEY, value);} catch { /* The selection still works in this session. */ }
    }
  }

  return [mode, chooseMode];
}

function StudyModeChoice({mode, onChange, label}) {
  return <div className="seg class-mode-choice" role="group" aria-label={label}>
    {STUDY_MODES.map(([value, title, Icon]) => <button key={value} type="button" className={mode === value ? 'on' : ''}
      aria-pressed={mode === value} onClick={() => onChange(value)}><Icon size={14} aria-hidden="true"/> {title}</button>)}
  </div>;
}

function CheckButton({onClick}) {
  return <div className="row end class-check-action">
    <button type="button" className="btn primary" onClick={onClick}>Check yourself <ListChecks size={15} aria-hidden="true"/></button>
  </div>;
}

function GuidedNotes({classNumber, beats, scenePart, savedPart, onPartChange}) {
  const [selectedPart, setSelectedPart] = useState(null);
  const partPicker = useRef(null);
  const part = Math.max(0, Math.min(selectedPart ?? scenePart ?? savedPart, beats.length - 1));

  function choosePart(value) {
    setSelectedPart(value);
    onPartChange(value);
  }

  return <section className="class-paired-notes" aria-label="Lesson notes">
    <div className="class-part-picker">
      <label htmlFor={`class-part-${classNumber}`}>Lesson part</label>
      <select ref={partPicker} id={`class-part-${classNumber}`} value={part} onChange={event => choosePart(Number(event.target.value))}>
        {beats.map((beat, i) => <option key={i} value={i}>{i + 1}. {beat.h}</option>)}
      </select>
      {scenePart != null && selectedPart !== null && <button type="button" className="btn ghost small" onClick={() => {
        partPicker.current?.focus();
        setSelectedPart(null);
      }}>Follow video</button>}
    </div>
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={part} {...pane}><BeatView b={beats[part]} i={part} n={beats.length}/></motion.div>
    </AnimatePresence>
  </section>;
}

function ClassFilm({classInfo, beats, guided, savedPart, onPartChange, onCheck}) {
  const {n, unit} = classInfo;
  const clips = classClips[n] || [];
  const hasClips = clips.length > 0;
  const [chapter, setChapter] = useState(clips[0]);

  return <div className={`class-film-study${guided ? '' : ' class-film-only'}`}>
    <div className={guided ? 'class-guided' : undefined}>
      <div>
        {!hasClips && <div className="class-film-overview">
          <h2>Unit {unit} overview</h2>
          <p className="muted">This class has no video chapters. You can watch the full unit film here.</p>
        </div>}
        <StudyPlayer unit={unit} classNumber={hasClips ? n : undefined} guided={guided && hasClips} onChapter={hasClips ? setChapter : undefined}/>
      </div>
      {guided && beats.length > 0 && <GuidedNotes classNumber={n} beats={beats} savedPart={savedPart}
        scenePart={chapter?.beat} onPartChange={onPartChange}/>}
    </div>
    <CheckButton onClick={onCheck}/>
  </div>;
}

export function ClassList() {
  const prog = useProgress();
  const {source} = useVideoSource();
  const [mode, chooseMode] = useClassStudyMode();
  const [openUnit, setOpenUnit] = useState(null);
  return <section>
    <header className="mode-head">
      <div><p className="eyebrow">Library</p><h1>Every class.</h1><p className="muted lede">All 27 lessons in course order. Guided pairs each clip with its notes and pauses between clips so you can read.</p></div>
      <div className="head-stat"><span className="big-num">{Object.keys(prog.checks).length}</span><span>of 27 checks passed<small>Saved on this device</small></span></div>
    </header>
    <div className="row wrap class-library-mode">
      <span className="muted small">Open classes in</span>
      <StudyModeChoice mode={mode} onChange={chooseMode} label="Open classes in"/>
    </div>
    {UNITS.map(u => <section key={u.n} className="unit-block">
      <h2 className="unit-h"><span>Unit {u.n}</span>{u.title}<small>{u.span}</small></h2>
      <div className="row wrap field-notes-actions">
        <VideoSourcePicker compact/>
        {films[u.n] && <button type="button" className={`btn field-notes-link${openUnit === u.n ? '' : ' primary'}`}
          aria-expanded={openUnit === u.n} aria-controls={`unit-film-${u.n}`} onClick={() => setOpenUnit(current => current === u.n ? null : u.n)}>
          <Play size={14} aria-hidden="true"/> {openUnit === u.n ? 'Close' : 'Watch'} Unit {u.n} film
        </button>}
        <a className="btn field-notes-link" href={`${FIELD_NOTES}test${u.n}.html`}><ListChecks size={14} aria-hidden="true"/> Unit {u.n} practice test</a>
      </div>
      <div className="unit-study-player" id={`unit-film-${u.n}`} hidden={openUnit !== u.n}>
        {openUnit === u.n && <StudyPlayer unit={u.n} picker={false}/>}
      </div>
      <div className="lib">{CLASS_LIST.filter(c => c.unit === u.n).map((c, i) => {
        const read = !!prog.read[c.n], chk = !!prog.checks[c.n];
        const clips = (classClipsFor(source)[c.n]?.length || classClips[c.n]?.length) || 0;
        const videoSummary = clips ? `${clips} video ${clips === 1 ? 'chapter' : 'chapters'}` : 'Unit film';
        return <motion.a key={c.n} href={`#/class/${c.n}`} className={`lib-row panel ${chk ? 'ok' : ''}`} initial={{opacity: 0, y: 8}} animate={{opacity: 1, y: 0}} transition={{delay: i * .025}}>
          <span className="cnum">{chk ? <Check size={14}/> : c.n}</span>
          <span className="lib-t"><b>{classTitle(c)}</b><small>{fmtDate(c.date)}{mode !== 'video' && ` · ${c.lesson?.beats.length || 0} parts`}{mode !== 'notes' && ` · ${videoSummary}`} · {finalIdsOf(c.n).length} final terms{read && !chk ? ' · read' : ''}</small></span>
          <ArrowRight size={16} className="go"/>
        </motion.a>;
      })}</div>
    </section>)}
  </section>;
}

export function ClassView({n}) {
  const num = Number(n);
  const c = CLASSES[num];
  const prog = useProgress();
  const [mode, chooseMode] = useClassStudyMode();
  const [checking, setChecking] = useState(false);
  const [all, setAll] = useState(false);
  const [chk, setChk] = useState(null);
  const toolbar = useRef(null);
  const pool = useMemo(() => QUESTIONS.filter(q => q.cls === num), [num]);
  if (!c) return <section><h1>No such class.</h1><a className="btn ghost" href="#/classes">All classes</a></section>;
  const beats = c.lesson?.beats || [];
  const ids = finalIdsOf(num);
  const prev = CLASSES[num - 1], next = CLASSES[num + 1];

  function openCheck(markLessonRead) {
    if (markLessonRead) markRead(num);
    setChecking(true);
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    toolbar.current?.scrollIntoView({behavior, block: 'start'});
  }

  const showNotes = !checking && mode === 'notes';
  const activePanel = checking ? 'check' : showNotes ? (all ? 'all-notes' : 'notes') : 'film';

  return <section className="classview" key={num}>
    <a className="back" href="#/classes"><ArrowLeft size={14}/> All classes</a>
    <header className="mode-head">
      <div>
        <p className="eyebrow">Class {num} · Unit {c.unit} · {fmtDate(c.date)}</p>
        <h1>{classTitle(c)}</h1>
        {c.lesson?.summary && <p className="muted lede">{c.lesson.summary}</p>}
        {num === ASSYRIAN_FINAL_PERIOD.cls && <p className="muted lede"><strong>For the final,</strong> use {fmtSpan(ASSYRIAN_FINAL_PERIOD)} for the {ASSYRIAN_FINAL_PERIOD.name}.</p>}
      </div>
      <div className="head-stat"><span className="big-num">{beats.length}</span><span>parts<small>{prog.checks[num] ? 'Check passed' : 'Then 5 questions'}</small></span></div>
    </header>
    <div className="row wrap toolbar class-study-toolbar" ref={toolbar}>
      <StudyModeChoice mode={checking ? null : mode} label="Study mode" onChange={value => {chooseMode(value); setChecking(false);}}/>
      <div className="row wrap class-study-tools">
        {showNotes && <button type="button" className="btn ghost small" onClick={() => setAll(a => !a)}>
          {all ? <><SquareStack size={14} aria-hidden="true"/> One part at a time</> : <><Rows3 size={14} aria-hidden="true"/> All parts on one page</>}
        </button>}
        <button type="button" className={`btn${checking ? ' primary' : ''}`} aria-pressed={checking} onClick={() => setChecking(true)}>
          <ListChecks size={14} aria-hidden="true"/> Check
        </button>
      </div>
    </div>
    <AnimatePresence mode="wait">
      <motion.div key={activePanel} {...pane}>
        {checking && <CheckSet pool={pool} size={5} title={`Class ${num}: all must be right`} state={chk} save={setChk}
          onDone={() => {passCheck(num, chk?.total || 5); if (next) window.location.hash = `#/class/${num + 1}`;}}
          onReview={() => {setBeat(num, 0); chooseMode('notes', false); setChecking(false);}}/>}
        {showNotes && (all ? <div className="stack">{beats.map((b, i) => <BeatView key={i} b={b} i={i} n={beats.length}/>)}
          <CheckButton onClick={() => openCheck(true)}/></div>
          : <BeatFlow cls={num} showTitle={false} index={prog.beat[num] || 0} setIndex={i => setBeat(num, i)} onFinish={() => openCheck(true)}/>)}
        {!checking && !showNotes && <ClassFilm classInfo={c} beats={beats} guided={mode === 'guided'} savedPart={prog.beat[num] || 0}
          onPartChange={i => setBeat(num, i)} onCheck={() => openCheck(mode === 'guided')}/>}
      </motion.div>
    </AnimatePresence>

    <div className="refs">
      {ids.length > 0 && <article className="panel card"><h3>On the final from this class</h3><IdChips ids={ids}/></article>}
      {c.questions?.length > 0 && <article className="panel card"><h3>Guiding questions</h3><ul className="tips">{c.questions.map(q => <li key={q}>{q}</li>)}</ul><p className="muted small">Paraphrased from the {c.qsrc === 'roadmap' ? 'class roadmap' : 'slides'}.</p></article>}
      {c.lesson?.terms?.length > 0 && <article className="panel card"><h3>Key terms</h3><dl className="terms">{c.lesson.terms.map(t => <div key={t.t}><dt>{t.t}{t.ar && <span className="ar" lang="ar" dir="rtl">{t.ar}</span>}{t.tr && <i>{t.tr}</i>}</dt><dd>{t.d}</dd></div>)}</dl></article>}
      {c.lesson?.sources?.length > 0 && <article className="panel card"><h3>Primary sources in class</h3><ul className="tips">{c.lesson.sources.map(s => <li key={s.name}><b>{s.name}</b>{s.when ? `, ${s.when}` : ''}{s.where ? `, ${s.where}` : ''}. <span className="muted">{s.note}</span></li>)}</ul></article>}
      {(c.readings?.length > 0 || c.primary?.length > 0) && <article className="panel card"><h3>Readings</h3><ul className="tips">{[...c.readings, ...c.primary].map(r => <li key={r}>{r}</li>)}</ul><p className="muted small">Citations only. Read them in full on <a href={CANVAS_URL} target="_blank" rel="noreferrer">Canvas</a>; this site does not summarize the readings.</p></article>}
      {c.lesson?.src && <p className="muted small">Lesson built from: <Src src={[].concat(c.lesson.src)}/></p>}
    </div>
    <nav className="prevnext">
      {prev ? <a className="panel" href={`#/class/${num - 1}`}><ArrowLeft size={15}/><span><small>Class {num - 1}</small>{classTitle(prev)}</span></a> : <span/>}
      {next ? <a className="panel right" href={`#/class/${num + 1}`}><span><small>Class {num + 1}</small>{classTitle(next)}</span><ArrowRight size={15}/></a> : <span/>}
    </nav>
  </section>;
}
