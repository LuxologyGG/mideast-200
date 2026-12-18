import React, {useEffect, useMemo, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {AnimatePresence, MotionConfig, motion} from 'motion/react';
import {BookOpen, CalendarDays, ChevronRight, CornerDownLeft, Feather, GraduationCap, Info, Layers, Map as MapIcon, Moon, PenLine, Search, Sun, Target, Timer, Waypoints, X} from 'lucide-react';
import {CHRONO_FINAL, FINAL_ORDER, QUIZ, search} from './content';
import {useRoute} from './lib/router';
import {initialTheme, isWeak, saveTheme, useProgress} from './lib/store';
import {focusFor} from './lib/focus';
import {pane} from './components/Fx';
import {Khatam} from './components/Motif';
import {ExamHub, ExamView, examByKey} from './pages/Exams';
import {ClassList, ClassView} from './pages/Classes';
import Ids from './pages/Ids';
import Timeline from './pages/Timeline';
import Cards from './pages/Cards';
import Essay from './pages/Essay';
import ExamPage from './pages/ExamPage';
import Weak from './pages/Weak';
import About from './pages/About';
import {MapQuizPage, MapSection} from './pages/MapPage';
import {knownCount} from './components/MapStudio';
import {EditLayer, InstructorPage, Note} from './cms';
import '@fontsource-variable/readex-pro';
import '@fontsource-variable/dm-sans';
import './styles.css';

const NAV = [
  {id: '', label: 'Exams', icon: CalendarDays},
  {id: 'classes', label: 'Classes', icon: BookOpen},
  {id: 'ids', label: 'Short IDs', icon: PenLine},
  {id: 'timeline', label: 'Timeline', icon: Waypoints},
  {id: 'map', label: 'Map', icon: MapIcon},
  {id: 'cards', label: 'Flashcards', icon: Layers},
  {id: 'essay', label: 'Essay', icon: Feather},
  {id: 'exam', label: 'Practice exam', icon: Timer},
  {id: 'weak', label: 'Weak spots', icon: Target}
];
const sectionOf = a => a === 'class' ? 'classes' : a === 'exams' ? '' : (a || '');
const TITLES = {about: 'About this site', instructor: 'Instructors'};
const pageName = (path, active) => {
  const [a, b] = path;
  if (a === 'class') return `Class ${b}`;
  if (a === 'exams') return b === 'map' ? 'Map quiz' : examByKey[b]?.name || 'Exams';
  return active?.label || TITLES[a] || 'Exams';
};

function navMeta(id, prog, weakCount) {
  const now = Date.now();
  switch (id) {
    case '': return '';
    case 'classes': return `${Object.keys(prog.checks).length}/27`;
    case 'ids': return `${FINAL_ORDER.filter(k => (prog.ids[k]?.best ?? 0) >= 4).length}/${FINAL_ORDER.length}`;
    case 'timeline': return `${CHRONO_FINAL.filter(p => prog.chrono[p.id] && !isWeak(prog.chrono[p.id])).length}/19`;
    case 'map': return `${knownCount(prog)}/${QUIZ.length}`;
    case 'cards': {const due = Object.values(prog.cards).filter(c => c.due <= now).length; return due ? `${due} due` : '';}
    case 'essay': return `${Object.keys(prog.essays || {}).length}/10`;
    case 'exam': return prog.tests?.final?.best !== undefined ? `${prog.tests.final.best}%` : '';
    case 'weak': return weakCount ? String(weakCount) : '';
    default: return '';
  }
}

function Page({route}) {
  const [a, b] = route.path;
  const q = route.query;
  switch (a) {
    case undefined: return <ExamHub/>;
    case 'exams': return b === 'map' ? <MapQuizPage query={q}/> : b ? <ExamView k={b}/> : <ExamHub/>;
    case 'classes': return <ClassList/>;
    case 'class': return <ClassView n={b}/>;
    case 'ids': return <Ids query={q}/>;
    case 'timeline': return <Timeline query={q}/>;
    case 'map': return <MapSection query={q}/>;
    case 'cards': return <Cards query={q}/>;
    case 'essay': return <Essay query={q}/>;
    case 'exam': return <ExamPage/>;
    case 'weak': return <Weak/>;
    case 'about': return <About/>;
    case 'instructor': return <InstructorPage path={route.path.slice(1)} query={q}/>;
    default: return <section><h1>Page not found.</h1><a className="btn primary" href="#/">Go to the exams</a></section>;
  }
}

function SearchDialog({onClose}) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const results = useMemo(() => search(q, 30), [q]);
  const list = useRef(null);
  useEffect(() => setSel(0), [q]);
  const open = r => {window.location.hash = r.href; onClose();};
  const onKey = e => {
    if (e.key === 'ArrowDown') {e.preventDefault(); setSel(s => Math.min(results.length - 1, s + 1));}
    if (e.key === 'ArrowUp') {e.preventDefault(); setSel(s => Math.max(0, s - 1));}
    if (e.key === 'Enter' && results[sel]) open(results[sel]);
  };
  useEffect(() => {list.current?.querySelector('[aria-selected=true]')?.scrollIntoView({block: 'nearest'});}, [sel]);
  return <motion.div className="search-overlay" initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}} onClick={onClose}>
    <motion.div className="search-dialog" role="dialog" aria-modal="true" aria-label="Search" initial={{y: -14, scale: .98}} animate={{y: 0, scale: 1}} exit={{y: -8, opacity: 0}} onClick={e => e.stopPropagation()}>
      <div className="search-field"><Search size={19}/><input autoFocus placeholder="A class, a term, a period, a place…" value={q} onChange={e => setQ(e.target.value)} onKeyDown={onKey} aria-label="Search"/><button className="icon-btn" aria-label="Close search" onClick={onClose}><X size={17}/></button></div>
      <div className="search-results" ref={list} role="listbox">
        {results.length ? results.map((r, i) => <button key={r.type + r.title + i} role="option" aria-selected={i === sel} className={i === sel ? 'sel' : ''} onMouseEnter={() => setSel(i)} onClick={() => open(r)}>
          <span className="chip tiny">{r.type}</span><span className="sr-t"><b>{r.title}</b>{r.cls && <small>Class {r.cls}</small>}</span>{i === sel && <CornerDownLeft size={14}/>}
        </button>) : <p>{q ? 'Nothing matches. Try another word.' : `27 classes, ${FINAL_ORDER.length} terms, 19 periods and every lesson part.`}</p>}
      </div>
      <div className="search-foot"><span>↑ ↓ to move · Enter to open</span><kbd>Esc</kbd></div>
    </motion.div>
  </motion.div>;
}

function App() {
  const route = useRoute();
  const prog = useProgress();
  const weakCount = useMemo(() => focusFor(prog).itemCount, [prog.q, prog.ids, prog.chrono]);
  const [theme, setTheme] = useState(initialTheme);
  const [searching, setSearching] = useState(false);
  const sec = sectionOf(route.path[0]);
  const active = NAV.find(n => n.id === sec);
  useEffect(() => {document.documentElement.dataset.theme = theme; saveTheme(theme);}, [theme]);
  useEffect(() => {
    const h = e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {e.preventDefault(); setSearching(s => !s);}
      else if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) {e.preventDefault(); setSearching(true);}
      else if (e.key === 'Escape') setSearching(false);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);
  useEffect(() => {setSearching(false); window.scrollTo({top: 0});}, [route.path.join('/')]);
  useEffect(() => {
    document.title = `${pageName(route.path, active)} · MIDEAST 200 study space`;
  }, [route, active]);
  useEffect(() => {
    const nav = document.querySelector('.nav'), item = nav?.querySelector('[aria-current=page]');
    if (nav && item && nav.scrollWidth > nav.clientWidth) nav.scrollTo({left: item.offsetLeft - nav.offsetLeft - (nav.clientWidth - item.clientWidth) / 2, behavior: 'smooth'});
  }, [sec]);
  return <MotionConfig reducedMotion="user"><div className="app">
    <aside className="side">
      <a className="brand" href="#/" aria-label="MIDEAST 200 study space, home"><Khatam size={34} className="brand-star"/><span className="brand-name">MIDEAST 200<span>Study space</span></span></a>
      <div className="side-course"><span className="eyebrow">University of Michigan</span><p>27 classes <span>/</span> a map quiz <span>/</span> three exams <span>/</span> one final</p></div>
      <nav className="nav" aria-label="Study modes">{NAV.map(({id, label, icon: Icon}) => {
        const on = sec === id;
        const meta = navMeta(id, prog, weakCount);
        return <a key={id || 'plan'} href={`#/${id}`} className={on ? 'on' : ''} aria-current={on ? 'page' : undefined}>
          <Icon size={17}/><span>{label}</span>{meta && <small>{meta}</small>}
          {on && <motion.i className="nav-ind" layoutId="nav-ind" transition={{type: 'spring', stiffness: 350, damping: 35}}/>}
        </a>;
      })}</nav>
      <div className="side-bottom">
        <div className="side-foot">
          <div className="row"><a className="icon-btn" href="#/about" aria-label="About this site" title="About this site"><Info size={15}/></a>
            <a className="icon-btn" href="#/instructor" aria-label="Instructor sign in" title="Instructor sign in"><GraduationCap size={15}/></a></div>
          <div className="row"><button className="icon-btn" aria-label={theme === 'dark' ? 'Light theme' : 'Dark theme'} onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun size={15}/> : <Moon size={15}/>}</button>
            <button className="icon-btn" aria-label="Search" onClick={() => setSearching(true)}><Search size={15}/></button></div></div>
      </div>
    </aside>
    <div className="work">
      <header className="top">
        <div className="crumb"><a href="#/">Study space</a><ChevronRight size={12}/><span>{pageName(route.path, active)}</span></div>
        <div className="top-actions">
          <button className="search-btn" onClick={() => setSearching(true)} aria-label="Search everything"><Search size={15}/><span>Search everything</span><kbd>⌘ K</kbd></button>
          <button className="icon-btn theme-mobile" aria-label={theme === 'dark' ? 'Light theme' : 'Dark theme'} onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun size={15}/> : <Moon size={15}/>}</button>
        </div>
      </header>
      <main className="main" id="main">
        <AnimatePresence mode="wait"><motion.div key={route.path.join('/') || 'plan'} {...pane}>{route.path[0] !== 'instructor' && <Note id={'page:' + (route.path.join('/') || 'home')}/>}<Page route={route}/></motion.div></AnimatePresence>
        <footer className="foot">
          <span>Study aid <span>·</span> not a substitute for the readings, lectures or sections</span>
          <span><a href="#/about">About this site</a> <span>·</span> <a href="#/instructor">Instructor sign in</a> <span>·</span> Progress stays in this browser</span>
        </footer>
      </main>
    </div>
    <AnimatePresence>{searching && <SearchDialog onClose={() => setSearching(false)}/>}</AnimatePresence>
    <EditLayer/>
  </div></MotionConfig>;
}

createRoot(document.getElementById('root')).render(<App/>);
