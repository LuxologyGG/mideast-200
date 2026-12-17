import React, {useId, useState} from 'react';
import {Info} from 'lucide-react';
import {useVideoSource} from '../lib/videoSource';
import './VideoSourcePicker.css';

export const DISCLAIMER = `I tried both ChatGPT 6.3 Astra and Claude Fable 5.2 to make the videos for this site. Pick whichever you like better — your choice is remembered across the site. Claude doesn't have a Unit 1 video because it didn't finish it in time.`;

export function VideoSourcePicker({compact = false}) {
  const {source, setSource, chosen} = useVideoSource();
  const [open, setOpen] = useState(false);
  const id = useId();
  const show = open || (!chosen && !compact);
  return <div className={'vsp' + (compact ? ' compact' : '')}>
    <div className="vsp-row">
      <div className="vsp-seg" role="radiogroup" aria-label="Video narrator">
        {[['chatgpt', 'ChatGPT'], ['claude', 'Claude']].map(([k, label]) =>
          <button key={k} type="button" role="radio" aria-checked={chosen && source === k} className={chosen && source === k ? 'on' : ''}
            onClick={() => setSource(k)}>{label}</button>)}
      </div>
      {(chosen || compact) && <button type="button" className="vsp-info" aria-expanded={open} aria-controls={id}
        aria-label="About the two sets of videos" title="About the two sets of videos" onClick={() => setOpen(!open)}><Info size={17}/></button>}
    </div>
    {show && <div className={'vsp-note' + (chosen ? '' : ' first')} id={id}>
      <p>{DISCLAIMER}</p>
      {!chosen && !compact && <div className="vsp-pick">
        <button type="button" className="btn small primary" onClick={() => setSource('chatgpt')}>Watch ChatGPT’s videos</button>
        <button type="button" className="btn small primary" onClick={() => setSource('claude')}>Watch Claude’s videos</button>
      </div>}
    </div>}
  </div>;
}
