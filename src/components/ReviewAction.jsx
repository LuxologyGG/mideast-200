import React, {useId, useLayoutEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {BookOpen, Play, X} from 'lucide-react';
import {CHRONO_FINAL, CLASSES, fmtSpan} from '../content';
import {classClips, classClipsFor} from '../content/films';
import {useVideoSource} from '../lib/videoSource';
import {StudyPlayer} from './StudyPlayer';
import {BeatView} from './Learn';
import './ReviewAction.css';

function ReviewDialog({title, cls, unit, beat, beats, clip, period, trigger, autoPlay, close}) {
  const ref = useRef(null);
  const heading = useId();

  useLayoutEffect(() => {
    const popup = ref.current;
    const opener = trigger.current;
    popup.showModal();
    // Start within the original click. A browser that disallows this still
    // leaves a normal play button and all the notes available.
    const video = popup.querySelector('video');
    if (autoPlay && video) video.play().catch(() => {});
    return () => {
      video?.pause();
      popup.close();
      opener?.focus({preventScroll: true});
    };
  }, []);

  const paired = clip && (period || beats[beat]);
  return createPortal(
    <dialog className={`review-dialog${paired ? ' paired' : ''}`} ref={ref} aria-labelledby={heading}
      onCancel={e => {e.preventDefault(); close();}}
      onKeyDown={e => e.stopPropagation()}
      onClick={e => {e.stopPropagation(); if (e.target === ref.current) close();}}>
      <header className="review-head">
        <div>
          <p className="eyebrow">Unit {unit} · Class {cls}{beats[beat] && ` · Part ${beat + 1}`}</p>
          <h2 id={heading}>{title}</h2>
        </div>
        <button type="button" className="icon-btn" aria-label="Close review" onClick={close}><X size={20}/></button>
      </header>
      <div className="review-body">
        {clip && <StudyPlayer unit={unit} clip={clip}/>}
        {(period || beats[beat]) && <div className="review-notes">
          {period && <div className="review-period">
            <strong>{fmtSpan(period)}</strong>
            <p>{period.hook}</p>
          </div>}
          {beats[beat] && <BeatView i={beat} n={beats.length} b={beats[beat]}/>}
        </div>}
      </div>
    </dialog>, document.body
  );
}

// All entry points open in place so a review never discards a partially
// answered check. Resolve against the catalog rather than accepting media URLs.
export function ReviewAction({target, primary = false, compact = false, autoPlay = true}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  const {source} = useVideoSource();
  const lesson = CLASSES[target?.cls];
  if (!lesson?.n || !target.label) return null;
  const beats = lesson.lesson?.beats || [];
  const beat = Number.isInteger(target.beat) ? target.beat : null;
  const clip = classClipsFor(source)[lesson.n]?.find(c => c.key === target.clip?.key)
    ?? classClips[lesson.n]?.find(c => c.key === target.clip?.key);
  const period = target.period && CHRONO_FINAL.find(p => p.id === target.period.id);
  if (!clip && !period && !beats[beat]) return null;
  const seconds = clip && Math.round(clip.end - clip.start);
  const label = clip
    ? `Watch clip · ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
    : 'Review notes';
  const Icon = clip ? Play : BookOpen;

  return <>
    <button type="button" ref={trigger} aria-haspopup="dialog"
      className={`btn review-action${primary ? ' primary' : ''}${compact ? ' small' : ''}`}
      title={`${target.label} · Class ${lesson.n}`}
      onKeyDown={e => e.stopPropagation()} onClick={e => {e.stopPropagation(); setOpen(true);}}>
      <Icon size={14} aria-hidden="true"/><span className="review-trigger-copy">{label}</span>
    </button>
    {open && <ReviewDialog title={target.label} cls={lesson.n} unit={lesson.unit} beat={beat}
      beats={beats} clip={clip} period={period} trigger={trigger} autoPlay={autoPlay} close={() => setOpen(false)}/>}
  </>;
}
