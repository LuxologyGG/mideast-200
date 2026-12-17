import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Captions, ChevronDown, ChevronLeft, ChevronRight, Expand, Pause, Play, RotateCcw, Shrink, Volume2, VolumeX} from 'lucide-react';
import {classClipsFor, filmFor} from '../content/films';
import {useVideoSource} from '../lib/videoSource';
import {VideoSourcePicker} from './VideoSourcePicker';
import {FollowAlong} from './FollowAlong';
import './StudyPlayer.css';

const clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const frame = 1 / 30;

export function StudyPlayer({unit, classNumber, clip, guided = false, picker = true, onChapter, onFinish}) {
  const {source} = useVideoSource();
  // Prefer the chosen narrator; otherwise fall back to ChatGPT for the same scope.
  const pick = src => {
    const film = filmFor(src, unit);
    if (!film) return null;
    if (clip) {
      const found = film.chapters.find(c => c.key && c.key === clip.key);
      return found ? {film, chapters: [found]} : null;
    }
    if (classNumber) {
      const list = classClipsFor(src)[classNumber];
      return list?.length ? {film, chapters: list} : null;
    }
    return {film, chapters: film.chapters, whole: true};
  };
  const own = pick(source), chosen = own || pick('chatgpt');
  const fellBack = source === 'claude' && !own;
  if (!chosen) return null;
  const {film, chapters, whole} = chosen;
  const scoped = !whole;
  return <div className="sp-wrap">
    {picker && <VideoSourcePicker/>}
    {fellBack && <p className="sp-fallback" role="status">Claude didn't make this one, so this is ChatGPT’s video.</p>}
    <Player key={film.source + (clip?.key ?? unit + '-' + classNumber)} film={film} chapters={chapters}
      scope={clip ? 'clip' : whole ? 'unit' : 'class'} guided={guided && scoped} onChapter={onChapter} onFinish={onFinish}/>
  </div>;
}

function Player({film, chapters, scope, guided, onChapter, onFinish}) {
  const root = useRef(null), media = useRef(null);
  const [index, setIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [stop, setStop] = useState('');
  const [cc, setCC] = useState(false), [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState(1), [full, setFull] = useState(false);
  const [error, setError] = useState(''), [captionError, setCaptionError] = useState(false);
  const active = useRef(0), held = useRef(''), pending = useRef(chapters[0].start);
  const notify = useRef(onChapter);
  notify.current = onChapter;

  // A class can skip several chapters in the middle of a film. The scrubber,
  // clock and navigation all use the same continuous, class-relative offsets.
  const offsets = useMemo(() => {
    const result = [0];
    for (const c of chapters) result.push(result.at(-1) + (c.end - c.start));
    return result;
  }, [chapters]);
  const duration = offsets.at(-1), chapter = chapters[index];
  useEffect(() => {notify.current?.(chapter);}, [chapter, guided]);
  useEffect(() => {
    const video = media.current;
    const changed = () => setFull(document.fullscreenElement === root.current);
    document.addEventListener('fullscreenchange', changed);
    return () => {
      document.removeEventListener('fullscreenchange', changed);
      video.pause();
    };
  }, []);

  function hold(reason) {
    held.current = reason;
    setStop(reason);
  }
  function select(i) {
    active.current = i;
    setIndex(i);
  }
  function position(absolute) {
    pending.current = absolute;
    if (media.current.readyState >= 1) media.current.currentTime = absolute;
  }
  function jump(i, within = 0) {
    hold('');
    select(i);
    setElapsed(offsets[i] + within);
    position(chapters[i].start + within);
  }
  function seek(t) {
    const seconds = Math.max(0, Math.min(t, duration - frame));
    const i = offsets.findIndex(s => s > seconds) - 1;
    jump(i, seconds - offsets[i]);
  }
  function toggle() {
    const video = media.current;
    if (!video.paused) return video.pause();
    if (held.current) jump(held.current === 'more' ? active.current + 1 : 0);
    setError('');
    video.play().catch(e => {
      if (e.name !== 'AbortError') setError('Playback could not start.');
    });
  }

  function sync() {
    const video = media.current;
    if (!video || video.seeking || video.readyState < 1 || held.current) return;
    const i = active.current, clip = chapters[i], next = chapters[i + 1];
    const now = video.currentTime;
    if (now >= clip.end - .001 || video.ended) {
      if (next && !guided) {
        if (next.start !== clip.end) jump(i + 1);
        else select(i + 1);
      } else {
        hold(next ? 'more' : 'end');
        video.pause();
        setElapsed(offsets[i + 1]);
        if (!video.ended) position(clip.end - frame);
        if (!next) onFinish?.();
      }
    } else if (now < clip.start - frame) {
      // Native fullscreen controls on mobile may seek outside this class.
      position(clip.start);
    } else {
      // Round on the scrubber's own grid so fractional clip starts don't
      // consume an ArrowRight step when converting back to class time.
      setElapsed(Math.max(offsets[i], Math.round((offsets[i] + now - clip.start) * 10) / 10));
    }
  }

  // timeupdate alone can lag by a quarter second at a chapter boundary.
  // Keep it as the fallback when the browser throttles animation frames.
  useEffect(() => {
    if (!playing) return;
    let id;
    const tick = () => {sync(); id = requestAnimationFrame(tick);};
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing, guided, onFinish]);

  function captions() {
    const track = media.current.textTracks[0];
    if (!track) return;
    track.mode = cc ? 'disabled' : 'showing';
    setCC(!cc);
  }
  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (root.current.requestFullscreen) await root.current.requestFullscreen();
      else media.current.webkitEnterFullscreen();
    } catch {
      setError('Fullscreen is unavailable here.');
    }
  }
  const label = playing ? 'Pause video' : stop === 'end' ? 'Replay video'
    : stop === 'more' ? 'Continue to next clip' : 'Play video';
  const PlayIcon = playing ? Pause : stop === 'end' ? RotateCcw : Play;
  const link = 'https://mideast200-field-notes-2026.vercel.app/#u' + film.unit + '/' + chapter.key;

  return <div className="sp-layout"><section className="study-player" ref={root} aria-label={film.title + ' · AI narration'}>
    <div className="sp-screen">
      <video ref={media} playsInline crossOrigin="anonymous" preload="metadata" src={film.src}
        poster={film.poster} muted={muted} aria-label={chapter.title}
        onLoadedMetadata={e => {
          const video = e.currentTarget;
          if (pending.current) video.currentTime = pending.current;
          video.playbackRate = speed;
        }}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onTimeUpdate={sync} onEnded={sync}
        onError={() => setError('The video could not load.')}>
        <track kind="captions" src={film.track} srcLang="en" label="English" onError={() => setCaptionError(true)}/>
      </video>
      <button type="button" className="sp-overlay" onClick={toggle} tabIndex={-1} aria-hidden="true">
        {!playing && (stop || !elapsed) && <span><PlayIcon size={21} fill={stop === 'end' ? 'none' : 'currentColor'}/>{stop && label}</span>}
      </button>
    </div>
    <div className="sp-controls">
      <div className="sp-time">
        <input type="range" min="0" max={duration} step="0.1" value={elapsed} aria-label="Seek video"
          aria-valuetext={clock(elapsed) + ' of ' + clock(Math.round(duration))}
          onChange={e => seek(Number(e.target.value))}/>
        <span>{clock(stop === 'end' ? Math.round(duration) : elapsed)} / {clock(Math.round(duration))}</span>
      </div>
      <div className="sp-actions">
        <button type="button" aria-label={label} title={label} onClick={toggle}><PlayIcon size={19}/></button>
        <button type="button" aria-label={muted ? 'Unmute' : 'Mute'} title={muted ? 'Unmute' : 'Mute'} onClick={() => setMuted(!muted)}>
          {muted ? <VolumeX size={19}/> : <Volume2 size={19}/>}
        </button>
        <select aria-label="Playback speed" value={speed} onChange={e => {
          const rate = Number(e.target.value);
          setSpeed(rate);
          media.current.playbackRate = rate;
        }}>
          {[.75, 1, 1.25, 1.5, 1.75, 2].map(x => <option value={x} key={x}>{x}×</option>)}
        </select>
        <button type="button" aria-label="English captions" title="English captions" aria-pressed={cc} onClick={captions}>
          <Captions size={21}/>
        </button>
        <button type="button" aria-label={full ? 'Exit fullscreen' : 'Fullscreen'} title={full ? 'Exit fullscreen' : 'Fullscreen'} onClick={fullscreen}>
          {full ? <Shrink size={18}/> : <Expand size={18}/>}
        </button>
      </div>
    </div>
    <div className="sp-chapters">
      {chapters.length > 1 && <button type="button" aria-label="Previous chapter" disabled={!index} onClick={() => jump(index - 1)}><ChevronLeft size={20}/></button>}
      <div className="sp-choice">
        <div aria-live="polite">
          <small>{chapters.length > 1
            ? <><span className="sp-name">Chapter </span>{index + 1} of {chapters.length}</>
            : 'Class ' + chapter.class} · AI narration</small>
          <b>{chapter.title}</b>
        </div>
        {chapters.length > 1 && <>
          <ChevronDown size={16} aria-hidden="true"/>
          <select aria-label="Choose chapter" value={index} onChange={e => jump(Number(e.target.value))}>
            {chapters.map((c, i) => <option key={c.key} value={i}>{i + 1}. {c.title}</option>)}
          </select>
        </>}
      </div>
      {chapters.length > 1 && <button type="button" aria-label="Next chapter" disabled={index === chapters.length - 1} onClick={() => jump(index + 1)}><ChevronRight size={20}/></button>}
    </div>
    {(error || captionError) && <p className="sp-error" role="status">{error || 'Captions could not load.'} {film.source !== 'claude' && <a href={link}>Open in Field Notes</a>}</p>}
  </section>
  <FollowAlong film={film} chapters={chapters} offsets={offsets} index={index} scope={scope} onJump={jump}/>
  </div>;
}
