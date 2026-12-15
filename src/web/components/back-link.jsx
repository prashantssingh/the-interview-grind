import { useEffect, useRef } from 'react';
import { motionPreference } from '../app/motion.js';

// The pen path runs from the foot of the B through the loose end of the k.
const lettering = [
  'M 10 28 C 12 21 13 9 18 5 C 22 2 26 5 24 10 C 23 13 20 15 18 16 C 24 14 30 17 29 22 C 28 27 20 30 14 27 C 19 24 26 28 32 27',
  'C 36 26 37 23 41 20 C 45 16 49 16 50 19 C 47 15 43 17 40 21 C 34 32 46 32 50 20 C 47 27 49 31 54 27',
  'C 58 24 57 20 61 17 C 64 14 67 15 68 17 C 64 14 59 20 58 24 C 57 29 62 30 67 27 C 71 25 73 28 76 27',
  'C 81 27 81 14 85 7 C 87 2 89 4 88 9 C 87 16 83 24 81 28 C 84 23 87 17 91 17 C 95 17 92 22 88 22 C 89 23 91 30 95 27 C 100 23 104 25 108 28',
].join(' ');
const unwindEnd = .86;
const lerp = (start, end, ratio) => start + (end - start) * ratio;

function pulledThread(tipX, tipY, joinX, joinY, arrowSize, phase, strength) {
  const span = joinX - tipX;
  const amplitude = Math.min(2.8, span / 20);
  const segments = Math.max(8, Math.ceil(span / 5));
  const shaft = [`M ${tipX} ${tipY}`];
  for (let segment = 1; segment < segments; segment++) {
    const position = segment / segments;
    const distance = span * position;
    // Taper the traveling ripples toward both fixed ends.
    const taper = Math.sin(Math.PI * position);
    const rest = .6 * Math.sin(2 * Math.PI * position);
    const ripple = Math.sin(phase - 2 * Math.PI * distance / 56);
    const y = lerp(tipY, joinY, position) + amplitude * taper * lerp(rest, ripple, strength);
    shaft.push(`L ${(tipX + distance).toFixed(2)} ${y.toFixed(2)}`);
  }
  const arrowX = tipX + 10 * arrowSize;
  const arrowY = 5.5 * arrowSize;
  shaft.push(
    `L ${joinX} ${joinY}`,
    `M ${arrowX} ${tipY - arrowY} L ${tipX} ${tipY} L ${arrowX} ${tipY + arrowY}`,
  );
  return shaft.join(' ');
}

export function BackLink() {
  const linkRef = useRef(null);
  const letteringRef = useRef(null);
  const threadRef = useRef(null);

  useEffect(() => {
    const link = linkRef.current;
    const word = letteringRef.current;
    const thread = threadRef.current;
    const svg = word.ownerSVGElement;
    const length = word.getTotalLength();
    const start = word.getPointAtLength(0);
    const end = word.getPointAtLength(length);
    let tipLimit;
    let progress = 0;
    let wavePhase = 0;
    let waveStrength = 0;
    let frame;
    let active = false;
    let hovered = matchMedia('(hover: hover)').matches && link.matches(':hover');

    function draw(value) {
      const pulled = Math.min(value / unwindEnd, 1);
      const cut = length * pulled;
      const join = pulled === 1 ? end : word.getPointAtLength(cut);
      // Once the k and tail are drawn out, straighten the last bend toward the pill's center.
      const settle = Math.max(0, (value - unwindEnd) / (1 - unwindEnd));
      if (progress !== value) {
        word.setAttribute('stroke-dashoffset', -cut);
        word.setAttribute('visibility', pulled === 1 ? 'hidden' : 'visible');
        progress = value;
      }
      thread.setAttribute('d', value === 0 ? '' : pulledThread(
        lerp(start.x, tipLimit, value),
        lerp(start.y, 16, Math.min(1, value / .3)),
        lerp(join.x, 56, settle),
        lerp(join.y, 20, settle),
        Math.min(1, value * 8),
        wavePhase,
        waveStrength,
      ));
    }

    function resize() {
      const bounds = svg.getBoundingClientRect();
      const rowLeft = link.parentElement.getBoundingClientRect().left;
      const strokeInset = parseFloat(getComputedStyle(thread).strokeWidth) / 2;
      tipLimit = (rowLeft - bounds.left) * svg.viewBox.baseVal.width / bounds.width + strokeInset;
      if (progress) draw(progress);
    }

    function animate(force = false) {
      const next = hovered || link.matches(':focus-visible');
      if (!force && next === active) return;
      active = next;
      link.toggleAttribute('data-thread-active', active);
      cancelAnimationFrame(frame);
      const target = active ? 1 : 0;
      if (motionPreference.matches || (!active && progress === 0)) {
        waveStrength = 0;
        draw(target);
        return;
      }
      const from = progress;
      const fromPhase = wavePhase;
      const fromStrength = waveStrength;
      const duration = (active ? 620 : 550) * Math.abs(target - from);
      // Let the pill finish its background transition before rethreading the letters.
      const startTime = performance.now() + (active ? 0 : 160);
      const rippleStart = startTime + .85 * duration;
      function tick(now) {
        const elapsed = duration ? Math.max(0, Math.min(1, (now - startTime) / duration)) : 1;
        const eased = (1 - Math.cos(Math.PI * elapsed)) / 2;
        if (active) {
          const rippleTime = Math.max(0, now - rippleStart);
          wavePhase = fromPhase + rippleTime / 36;
          waveStrength = lerp(fromStrength, 1, Math.min(1, rippleTime / 160));
        } else {
          waveStrength = fromStrength * (1 - eased);
        }
        draw(lerp(from, target, eased));
        if (active || elapsed < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    }

    function enter(event) {
      if (event.pointerType === 'touch') return;
      hovered = true;
      animate();
    }
    function leave() {
      hovered = false;
      animate();
    }
    const focus = () => animate();
    const preferenceChanged = () => animate(true);

    word.setAttribute('stroke-dasharray', `${length} ${length}`);
    resize();
    animate();
    link.addEventListener('pointerenter', enter);
    link.addEventListener('pointerleave', leave);
    link.addEventListener('focus', focus);
    link.addEventListener('blur', focus);
    window.addEventListener('resize', resize);
    motionPreference.addEventListener('change', preferenceChanged);
    return () => {
      cancelAnimationFrame(frame);
      link.removeEventListener('pointerenter', enter);
      link.removeEventListener('pointerleave', leave);
      link.removeEventListener('focus', focus);
      link.removeEventListener('blur', focus);
      window.removeEventListener('resize', resize);
      motionPreference.removeEventListener('change', preferenceChanged);
    };
  }, []);

  return <a className="back-link" href="#/" aria-label="Back to track" ref={linkRef}>
    <svg className="back-thread" viewBox="0 0 112 34" aria-hidden="true" focusable="false">
      <path ref={letteringRef} d={lettering} />
      <path ref={threadRef} />
    </svg>
  </a>;
}
