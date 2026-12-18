// The eight-point star (khatam) from Islamic tilework, used for the brand and wins.
import React from 'react';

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

