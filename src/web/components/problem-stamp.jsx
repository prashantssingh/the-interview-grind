import { useMemo } from 'react';

export function createProblemStamp() {
  const date = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
  }).format(new Date()).toUpperCase();
  return {
    date,
    angle: (Math.random() < .5 ? -1 : 1) * (5 + Math.round(Math.random() * 12)),
    ink: .60 + Math.random() * .38,
    seed: Math.floor(Math.random() * 0xffffffff),
  };
}

// Read marks made before stamps stored their dates have no historical date.
export const unrecordedStamp = Object.freeze({
  date: 'DATE NOT SAVED', angle: -8, ink: .76, seed: 2713,
});

function inkWear(seed) {
  // Generate a repeatable one-path speckle mask, even after reload.
  let state = seed >>> 0;
  const random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 0x100000000;
  };
  const round = (value) => value.toFixed(1);
  return Array.from({ length: 220 }, () => {
    const x = round(random() * 128);
    const y = round(random() * 128);
    const width = round(.35 + random() * 1.25);
    const height = round(.25 + random() * .95);
    return `M${x} ${y}h${width}v${height}h-${width}z`;
  }).join('');
}

export function ProblemStamp({ id, impression, stampRef }) {
  const { date, angle, ink, seed } = impression;
  const wear = useMemo(() => inkWear(seed), [seed]);
  const prefix = `${id}-stamp`;
  return <div className="problem-done-stamp" ref={stampRef} aria-hidden="true">
    <svg viewBox="0 0 128 128" style={{ '--stamp-angle': `${angle}deg` }}>
      <defs>
        <path id={`${prefix}-words`} d="M22 64 A42 42 0 0 1 106 64" />
        <path id={`${prefix}-date`} d="M19 64 A45 45 0 0 0 109 64" />
        <mask id={`${prefix}-wear`}>
          <rect width="128" height="128" fill="white" />
          <path d={wear} fill="black" opacity={.42 + (1 - ink) * .8} />
        </mask>
      </defs>
      <g opacity={ink} mask={`url(#${prefix}-wear)`}>
        <g fill="none" stroke="currentColor">
          <circle cx="64" cy="64" r="60" strokeWidth={1.8 + ink * 1.6} />
          <circle cx="64" cy="64" r="55" strokeWidth="1" />
          <path d="M34 45 H94 M34 83 H94" strokeWidth="1.1" />
        </g>
        <g fill="currentColor" textAnchor="middle" fontSize="11" fontWeight="750" letterSpacing=".7">
          <text><textPath href={`#${prefix}-words`} startOffset="50%">SOLVED ON</textPath></text>
          <text x="64" y="73" fontSize="26" fontWeight={Math.round(680 + ink * 320)} letterSpacing="1.2">DONE</text>
          <text><textPath href={`#${prefix}-date`} startOffset="50%">{date}</textPath></text>
        </g>
        <circle cx="18" cy="64" r="1.7" fill="currentColor" />
        <circle cx="110" cy="64" r="1.7" fill="currentColor" />
      </g>
    </svg>
  </div>;
}
