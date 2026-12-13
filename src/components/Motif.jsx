// The eight-point star (khatam) from Islamic tilework, used for the brand, day progress and wins.
import React from 'react';
import {motion} from 'motion/react';
import {Check} from 'lucide-react';
import {EASE} from './Fx';

export const STAR = 'M12 1L15.22 4.22L19.78 4.22L19.78 8.78L23 12L19.78 15.22L19.78 19.78L15.22 19.78L12 23L8.78 19.78L4.22 19.78L4.22 15.22L1 12L4.22 8.78L4.22 4.22L8.78 4.22Z';
const INNER = 'M12 7.4L13.35 8.75L15.25 8.75L15.25 10.65L16.6 12L15.25 13.35L15.25 15.25L13.35 15.25L12 16.6L10.65 15.25L8.75 15.25L8.75 13.35L7.4 12L8.75 10.65L8.75 8.75L10.65 8.75Z';

export function Khatam({size = 24, filled = false, inner = true, className = '', children}) {
  return <span className={`khatam ${filled ? 'filled' : ''} ${className}`} style={{width: size, height: size}} aria-hidden>
    <svg viewBox="0 0 24 24" width={size} height={size}>
      <path d={STAR} className="k-outer"/>
      {inner && <path d={INNER} className="k-inner"/>}
    </svg>
    {children !== undefined && <span className="k-in">{children}</span>}
  </span>;
}

// Seven stars, one per study day: gold once the day is done, outlined in turquoise for the open day.
export function DayTiles({days, doneOf, current}) {
  const n = days.filter(d => doneOf(d.n)).length;
  return <div className="day-tiles" role="img" aria-label={`${n} of ${days.length} study days done`}>
    {days.map((d, i) => {
      const done = doneOf(d.n), on = d.n === current;
      return <React.Fragment key={d.n}>
        {i > 0 && <i className={`dt-link ${doneOf(days[i - 1].n) && done ? 'lit' : ''}`}/>}
        <motion.span className={`dt ${done ? 'done' : ''} ${on ? 'on' : ''}`}
          initial={false} animate={done ? {rotate: [0, 45, 0], scale: [1, 1.2, 1]} : {rotate: 0, scale: 1}} transition={{duration: .7, ease: EASE}}>
          <svg viewBox="0 0 24 24"><path d={STAR}/></svg>
          <span>{done ? <Check size={13} strokeWidth={3}/> : d.n}</span>
        </motion.span>
      </React.Fragment>;
    })}
  </div>;
}
