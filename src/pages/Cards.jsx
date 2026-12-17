// Flashcards: terms and periods, flip with space, keep or repeat with 1 and 2, or swipe.
import React, {useMemo, useState} from 'react';
import {AnimatePresence, motion, useMotionValue, useTransform} from 'motion/react';
import {ArrowLeft, ArrowRight, Repeat, RotateCcw, ThumbsUp} from 'lucide-react';
import {CHRONO_FINAL, CLASSES, FINAL_NEW_SET, FINAL_ORDER, IDS} from '../content';
import {rateCard, shuffle, useProgress} from '../lib/store';
import {setQuery} from '../lib/router';
import {idTarget, periodTarget} from '../lib/focus';
import {span} from '../lib/chrono';
import {RUBRIC, oneLine} from '../components/IdCard';
import {ReviewAction} from '../components/ReviewAction';
import {Bar, SOFT, useKeys} from '../components/Fx';

const DECKS = [['terms', `Final terms (${FINAL_ORDER.length})`], ['new', `New terms (${FINAL_NEW_SET.size})`], ['periods', `Periods (${CHRONO_FINAL.length})`], ['due', 'Due now']];
const termCard = k => ({id: k, kind: 'term', front: IDS[k].name, cls: IDS[k].cls, isNew: FINAL_NEW_SET.has(k)});
const periodCard = p => ({id: p.id, kind: 'period', front: p.name, cls: p.cls, p});

export default function Cards({query}) {
  const prog = useProgress();
  const deck = DECKS.some(d => d[0] === query.deck) ? query.deck : 'terms';
  const source = useMemo(() => {
    const terms = FINAL_ORDER.filter(k => !IDS[k].pending).map(termCard);
    if (deck === 'new') return terms.filter(c => c.isNew);
    if (deck === 'periods') return CHRONO_FINAL.map(periodCard);
    if (deck === 'due') {const now = Date.now(); return [...terms, ...CHRONO_FINAL.map(periodCard)].filter(c => prog.cards[c.id] && prog.cards[c.id].due <= now);}
    return terms;
  }, [deck]); // eslint-disable-line react-hooks/exhaustive-deps
  const [order, setOrder] = useState(() => shuffle(source));
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const [sess, setSess] = useState({seen: 0, kept: 0});
  const [lastDeck, setLastDeck] = useState(deck);
  if (lastDeck !== deck) {setLastDeck(deck); setOrder(shuffle(source)); setI(0); setFlip(false);}
  const card = order.length ? order[i % order.length] : null;
  const move = d => {setFlip(false); setI(x => (x + d + order.length) % Math.max(1, order.length));};
  const rate = good => {if (!card) return; rateCard(card.id, good); setSess(s => ({seen: s.seen + 1, kept: s.kept + (good ? 1 : 0)})); if (!good) setOrder(o => [...o, card]); move(1);};
  useKeys(e => {
    if (e.key === ' ') {e.preventDefault(); setFlip(f => !f);}
    if (e.key === 'ArrowRight') move(1);
    if (e.key === 'ArrowLeft') move(-1);
    if (e.key === '1' && flip) rate(false);
    if (e.key === '2' && flip) rate(true);
  }, [card, flip, order]);
  return <section>
    <header className="mode-head">
      <div><p className="eyebrow">Recall</p><h1>Flashcards.</h1><p className="muted lede">Say the answer before you flip. Cards you keep come back in a few days; cards you repeat come back this session.</p></div>
      <div className="head-stat"><span className="big-num">{sess.kept}<small>/{sess.seen}</small></span><span>kept this session<small>Space flips · 1 repeat · 2 keep</small></span></div>
    </header>
    <div className="row wrap toolbar"><div className="seg" role="tablist">{DECKS.map(([k, l]) => <button key={k} role="tab" aria-selected={deck === k} className={deck === k ? 'on' : ''} onClick={() => setQuery({deck: k === 'terms' ? null : k})}>{l}</button>)}</div>
      <button className="btn ghost small" onClick={() => {setOrder(shuffle(source)); setI(0); setFlip(false);}}><RotateCcw size={14}/> Shuffle</button></div>
    {!card ? <p className="muted empty">{deck === 'due' ? 'Nothing is due. Cards you keep come back here when they are due.' : 'No cards.'}</p> : <>
      <div className="deck-meta"><Bar value={(i % order.length + 1) / order.length}/><span className="muted small">{(i % order.length) + 1} of {order.length}</span></div>
      <AnimatePresence mode="popLayout" initial={false}>
        <Flip key={card.id + i} card={card} flip={flip} setFlip={setFlip} onSwipe={good => rate(good)}/>
      </AnimatePresence>
      <div className="card-ctrl">
        <button className="btn ghost" onClick={() => move(-1)}><ArrowLeft size={15}/> Previous</button>
        {flip ? <div className="row"><button className="btn secondary" onClick={() => rate(false)}><Repeat size={14}/> Repeat <kbd>1</kbd></button><button className="btn primary" onClick={() => rate(true)}><ThumbsUp size={14}/> Keep <kbd>2</kbd></button></div>
          : <button className="btn primary" onClick={() => setFlip(true)}>Show answer <kbd>space</kbd></button>}
        <button className="btn ghost" onClick={() => move(1)}>Next <ArrowRight size={15}/></button>
      </div>
      {flip && <div className="row wrap center">
        <ReviewAction target={card.kind === 'term' ? idTarget(card.id) : periodTarget(card.id)} compact/>
      </div>}
      <p className="muted small center">On a phone, swipe right to keep and left to repeat.</p>
    </>}
  </section>;
}

function Flip({card, flip, setFlip, onSwipe}) {
  const x = useMotionValue(0);
  const rot = useTransform(x, [-220, 220], [-8, 8]);
  return <motion.div className="flash-wrap" style={{x, rotate: rot}} drag={flip ? 'x' : false} dragConstraints={{left: 0, right: 0}} dragElastic={0.7}
    onDragEnd={(e, info) => {if (info.offset.x > 120) onSwipe(true); else if (info.offset.x < -120) onSwipe(false);}}
    initial={{opacity: 0, y: 16, scale: .98}} animate={{opacity: 1, y: 0, scale: 1}} exit={{opacity: 0, x: -40}} transition={SOFT}>
    <motion.button className="flash" onClick={() => setFlip(f => !f)} animate={{rotateY: flip ? 180 : 0}} transition={{duration: .5, ease: [0.3, 0.7, 0.2, 1]}} aria-label={flip ? 'Show the front' : 'Show the answer'}>
      <span className="face front">
        <span className="flash-top"><span>{card.kind === 'term' ? (IDS[card.id].kind === 'concept' ? 'Concept' : 'Artifact / event') : 'Period'}</span>{card.isNew && <span className="chip new tiny">New</span>}</span>
        <b className="flash-title">{card.front}</b>
        <span className="muted">{card.kind === 'term' ? (IDS[card.id].kind === 'concept' ? 'Define it, two details, why it matters.' : 'When and where, two details, why it matters.') : 'Start and end, and what happened.'}</span>
        <span className="flash-foot"><span>Class {card.cls}</span><span>Tap or space to flip</span></span>
      </span>
      <span className="face back">
        {card.kind === 'term' ? <>
          <b className="flash-sub">{card.front}</b>
          <span className="flash-line">{oneLine(card.id)}</span>
          <span className="flash-grid">{RUBRIC.map(r => <span key={r.key}><i>{r.label(IDS[card.id])}</i>{IDS[card.id][r.key]}</span>)}</span>
        </> : <>
          <b className="flash-title">{span(card.p)}</b>
          <span className="flash-line">{card.p.hook}</span>
        </>}
        <span className="flash-foot"><span>Class {card.cls}: {CLASSES[card.cls].title}</span></span>
      </span>
    </motion.button>
  </motion.div>;
}
