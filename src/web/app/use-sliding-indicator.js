import { useLayoutEffect, useRef } from 'react';
import { motionPreference, reduceMotion } from './motion.js';

const desktop = matchMedia('(min-width: 1024px)');
const duration = 160;

// Each choice keeps its indicator in place so a new selection can start
// from the previous indicator's current visual bounds, even mid-slide.
export function useSlidingIndicator(container, selected, selector, group, animateLabels) {
  const previous = useRef(null);
  const animations = useRef([]);

  function cancel() {
    animations.current.forEach(animation => animation.cancel());
    animations.current = [];
  }

  useLayoutEffect(() => {
    const indicator = container.current?.querySelector(selector);
    const old = previous.current;
    const from = old && old.group === group && old.indicator?.isConnected
      ? old.indicator.getBoundingClientRect() : null;
    previous.current = { indicator, group };
    cancel();

    if (!indicator || !from || old.indicator === indicator || !indicator.animate ||
        reduceMotion() || !desktop.matches) return;
    const to = indicator.getBoundingClientRect();
    if (!from.width || !from.height || !to.width || !to.height) return;

    const movement = `translate(${from.left - to.left}px, ${from.top - to.top}px) ` +
      `scale(${from.width / to.width}, ${from.height / to.height})`;
    animations.current = [indicator.animate([{ transform: movement }, { transform: 'none' }],
      { duration, easing: 'ease' })];
    if (animateLabels) animations.current.push(...animateLabels(old.indicator, indicator, from, to));
  }, [container, selected, selector, group, animateLabels]);

  useLayoutEffect(() => {
    if (!container.current) return;
    motionPreference.addEventListener('change', cancel);
    desktop.addEventListener('change', cancel);
    return () => {
      motionPreference.removeEventListener('change', cancel);
      desktop.removeEventListener('change', cancel);
      cancel();
    };
  }, [container]);
}
