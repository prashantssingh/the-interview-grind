import { motionPreference, reduceMotion } from '../app/motion.js';

export function mountCourseTrail(index) {
  const rail = index.querySelector('.chapter-lessons');
  const stops = [...index.querySelectorAll('[data-trail-stop]')];
  const svg = index.querySelector('.course-trail');
  const [track, highlight] = svg.querySelectorAll('path');
  const visited = new Set();
  let current;
  let travel;

  function geometry() {
    const bounds = index.getBoundingClientRect();
    const x = rail.getBoundingClientRect().left - bounds.left - index.clientLeft - 3;
    const y = (link) => {
      const rect = link.getBoundingClientRect();
      return rect.top + rect.height / 2 - bounds.top - index.clientTop + index.scrollTop;
    };
    const start = y(stops[0]);
    const end = y(stops.at(-1));
    const path = `M ${x} ${start - 6} V ${end + 6}`;
    svg.setAttribute('width', index.clientWidth);
    svg.setAttribute('height', index.scrollHeight);
    track.setAttribute('d', path);
    highlight.setAttribute('d', path);
    highlight.style.strokeDasharray = `12 ${end - start + 24}`;
    return (link) => `${-(y(link) - start)}px`;
  }

  function settle() {
    travel?.cancel();
    const offset = geometry();
    if (current) highlight.style.strokeDashoffset = offset(current);
  }

  const resize = new ResizeObserver(settle);
  resize.observe(index);
  resize.observe(rail);
  motionPreference.addEventListener('change', settle);

  return {
    select(link) {
      if (link === current) return;
      const previous = current;
      current = link;
      if (previous) visited.add(previous);
      for (const stop of stops) {
        stop.toggleAttribute('data-trail-visited', stop !== current && visited.has(stop));
      }
      highlight.classList.toggle('is-current', Boolean(link));
      if (!link) {
        travel?.cancel();
        return;
      }
      const offset = geometry();
      const start = previous && getComputedStyle(highlight).strokeDashoffset;
      travel?.cancel();
      highlight.style.strokeDashoffset = offset(link);
      if (previous && !reduceMotion()) {
        travel = highlight.animate(
          [{ strokeDashoffset: start }, { strokeDashoffset: offset(link) }],
          { duration: 700, easing: 'ease-in-out' },
        );
      }
    },
    destroy() {
      travel?.cancel();
      resize.disconnect();
      motionPreference.removeEventListener('change', settle);
    },
  };
}
