import { useEffect, useLayoutEffect, useState } from 'react';
import { motionPreference, reduceMotion } from '../app/motion.js';
import './site-header.css';

function ResetBook({ complete }) {
  return <svg className="reset-book" viewBox="0 0 36 36" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {complete ? <>
      <circle cx="18" cy="18" r="15" />
      <path className="reset-check" pathLength="1" d="m11 18 5 5 9-10" />
    </> : <>
      <path className="reset-arrow" d="M4.2 12.1A15 15 0 1 1 3.1 20M3.5 5.6l.7 6.5 6.2-1.8" />
      <g strokeWidth="1.7">
        <path d="M18 15Q14 12 10 13V23Q14 22 18 25Q22 22 26 23V13Q22 12 18 15V25" />
        <path className="reset-page" d="M18 15Q14 12 10 13V23Q14 22 18 25Z" />
      </g>
    </>}
  </svg>;
}

export function SiteHeader({ hasReadCards, resetRead }) {
  const [complete, setComplete] = useState(false);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const range = Number(getComputedStyle(root).getPropertyValue('--masthead-scroll-range'));
    let frame;
    let previous;

    function update() {
      frame = undefined;
      const scroll = Math.max(0, window.scrollY);
      const fraction = Math.min(1, scroll / range);
      const progress = reduceMotion() ? Number(scroll > 0) : fraction ** 2 * (3 - 2 * fraction);
      if (progress === previous) return;
      previous = progress;
      root.style.setProperty('--masthead-progress', progress);
    }

    function schedule() {
      if (frame === undefined) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('pageshow', schedule);
    motionPreference.addEventListener('change', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('pageshow', schedule);
      motionPreference.removeEventListener('change', schedule);
      root.style.removeProperty('--masthead-progress');
    };
  }, []);

  useEffect(() => {
    if (!complete) return;
    if (hasReadCards) {
      setComplete(false);
      return;
    }
    const timeout = setTimeout(() => setComplete(false), 1800);
    return () => clearTimeout(timeout);
  }, [complete, hasReadCards]);

  function reset() {
    if (!hasReadCards) return;
    resetRead();
    setComplete(true);
  }

  return <header className="topbar">
    <div className="topbar-inner">
      <span className="brand">
        <span className="brand-the">The</span>{' '}
        <span className="brand-interview">Interview</span>{' '}
        <span className="brand-grind">Grind</span>
      </span>
      <button className="reset-read" type="button" onClick={reset} aria-label="Reset read progress"
        aria-disabled={!hasReadCards} data-complete={complete || undefined}>
        <ResetBook complete={complete} />
        <span className="reset-label">
          <span>Reset<span className="reset-detail"> read progress</span></span>
          {complete && <span className="reset-result">Done</span>}
        </span>
      </button>
      <span className="sr-only" role="status">{complete && 'Read progress reset.'}</span>
    </div>
  </header>;
}
