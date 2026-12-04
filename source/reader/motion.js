const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const fade = { duration: 240, easing: 'ease-out' };
const activeFades = new WeakMap();

export const reduceMotion = () => motionPreference.matches;

export function crossfade(element, update) {
  activeFades.get(element)?.();
  if (reduceMotion() || !element.getClientRects().length) {
    update();
    return;
  }

  const bounds = element.getBoundingClientRect();
  const previous = element.cloneNode(true);
  const previousRoot = document.createElement('div');
  previousRoot.className = 'motion-outgoing';
  previousRoot.inert = true;
  previousRoot.setAttribute('aria-hidden', 'true');
  previousRoot.style.cssText = `left:${bounds.left}px;top:${bounds.top}px;width:${bounds.width}px;height:${bounds.height}px`;
  const styledAttributes = new Set(['data-example-state', 'data-pending', 'data-has-more', 'data-has-next', 'data-index', 'data-read', 'data-step-state', 'data-output-hidden']);
  for (const node of [previous, ...previous.querySelectorAll('*')]) {
    for (const attr of node.getAttributeNames()) {
      if (attr === 'id' || (attr.startsWith('data-') && !styledAttributes.has(attr))) node.removeAttribute(attr);
    }
  }
  const parent = element.parentElement;
  update();
  previousRoot.append(previous);
  parent.append(previousRoot);

  const leaving = previousRoot.animate([{ opacity: 1 }, { opacity: 0 }], fade);
  const entering = element.animate([{ opacity: .55 }, { opacity: 1 }], fade);
  const clean = () => {
    leaving.cancel();
    entering.cancel();
    previousRoot.remove();
    activeFades.delete(element);
    motionPreference.removeEventListener('change', clean);
  };
  leaving.onfinish = clean;
  activeFades.set(element, clean);
  motionPreference.addEventListener('change', clean, { once: true });
}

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
