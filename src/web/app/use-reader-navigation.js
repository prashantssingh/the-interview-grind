import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useWalkthroughs } from '../features/walkthrough/use-walkthroughs.js';
import { readRoute } from '../../data/route.js';

const trackTitle = 'The Interview Grind';

function focusDestination(root, route, players, previous) {
  const { stop, quest, section, villageSection, hasStep } = route;
  const entry = stop ?? quest;
  if (!entry) {
    document.title = trackTitle;
    if (previous) {
      const tile = document.getElementById(`tile-${previous.id}`);
      tile.focus({ preventScroll: true });
      window.scrollTo(0, 0);
      tile.scrollIntoView({ block: 'nearest' });
    }
    return;
  }

  const heading = section ? document.getElementById(section) : null;
  const destination = heading?.matches('h2[id], h3[id]') ? heading : root.querySelector('#lesson-title');
  const villageHeading = villageSection && document.getElementById(villageSection);
  document.title = [villageHeading?.textContent, entry.name, trackTitle].filter(Boolean).join(' · ');
  const foldedBar = destination.closest('[data-folded]')?.querySelector('.read-card-bar');
  (foldedBar ?? destination).focus({ preventScroll: true });
  if (hasStep && players?.scrollTo(section)) return;
  if (destination.id === 'lesson-title' || section === 'foundations') {
    window.scrollTo(0, 0);
    return;
  }
  const target = destination.closest('.lesson-card, .problem-card, .lesson-section') ?? destination;
  const sectionHeading = target.parentElement.closest('.lesson-section')?.querySelector(':scope > .section-heading');
  if (sectionHeading) {
    const headingStyle = getComputedStyle(sectionHeading);
    const readingTop = parseFloat(headingStyle.insetBlockStart) + sectionHeading.offsetHeight + parseFloat(headingStyle.marginBlockEnd);
    window.scrollTo(0, window.scrollY + target.getBoundingClientRect().top - readingTop);
  } else {
    target.scrollIntoView({ block: 'start' });
  }
}

export function useReaderNavigation(rootRef) {
  const [navigation, setNavigation] = useState(() => ({ route: readRoute(location.hash) }));
  const { route, stepOnly, fromPlayer } = navigation;
  const renderedRoute = useRef(route);
  const players = useWalkthroughs(rootRef, route.stop, (lessonId, frame, mode) => {
    const hash = `#/${route.stop.id}/${lessonId}/step/${frame}`;
    if (location.hash !== hash) history[mode === 'auto' ? 'replaceState' : 'pushState'](null, '', hash);
    const next = readRoute(hash);
    renderedRoute.current = next;
    setNavigation({ route: next, fromPlayer: true });
  });

  useLayoutEffect(() => {
    const previous = renderedRoute.current.stop ?? renderedRoute.current.quest;
    renderedRoute.current = route;
    if (fromPlayer) return;
    players.current?.restore(route.section, route.hasStep ? route.step : undefined);
    if (!stepOnly) focusDestination(rootRef.current, route, players.current, previous);
  }, [rootRef, route, players, stepOnly, fromPlayer]);

  useEffect(() => {
    const root = rootRef.current;

    function navigate() {
      const next = readRoute(location.hash);
      const previous = renderedRoute.current;
      const withinTrace = next.stop && previous.stop === next.stop && previous.section === next.section && (next.hasStep || previous.hasStep);
      if (!withinTrace) players.current?.pause();
      flushSync(() => setNavigation({ route: next, stepOnly: withinTrace }));
    }

    function onLinkClick(event) {
      const link = event.target.closest('a[href^="#/"]');
      if (!link || link.hash !== location.hash || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigate();
    }

    root.addEventListener('click', onLinkClick);
    window.addEventListener('hashchange', navigate);
    return () => {
      root.removeEventListener('click', onLinkClick);
      window.removeEventListener('hashchange', navigate);
    };
  }, [rootRef, players]);

  return route;
}
