import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useWalkthroughs } from '../features/walkthrough/use-walkthroughs.js';
import { crossfade, reduceMotion } from './motion.js';
import { readRoute } from '../../data/route.js';

const trackTitle = 'The Interview Grind';

function focusDestination(root, route, players, previous) {
  const { stop, section, page, hasStep } = route;
  if (!stop) {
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
  const pageHeading = page && document.getElementById(page);
  document.title = [pageHeading?.textContent, stop.name, trackTitle].filter(Boolean).join(' · ');
  destination.focus({ preventScroll: true });
  if (hasStep && players.scrollTo(section)) return;
  if (destination.id === 'lesson-title' || destination === pageHeading) window.scrollTo(0, 0);
  else (destination.closest('.lesson-card, .problem-card') ?? destination).scrollIntoView({ block: 'start' });
}

export function useReaderNavigation(rootRef) {
  const [navigation, setNavigation] = useState(() => ({ route: readRoute(location.hash) }));
  const { route, stepOnly, fromPlayer } = navigation;
  const renderedRoute = useRef(route);
  const players = useWalkthroughs(rootRef, route.stop, route.page, (lessonId, frame, mode) => {
    const hash = `#/${route.stop.id}/${lessonId}/step/${frame}`;
    if (location.hash !== hash) history[mode === 'auto' ? 'replaceState' : 'pushState'](null, '', hash);
    const next = readRoute(hash);
    renderedRoute.current = next;
    setNavigation({ route: next, fromPlayer: true });
  });

  useLayoutEffect(() => {
    const previous = renderedRoute.current.stop;
    renderedRoute.current = route;
    if (fromPlayer) return;
    players.current?.restore(route.section, route.step);
    if (!stepOnly) focusDestination(rootRef.current, route, players.current, previous);
  }, [rootRef, route, players, stepOnly, fromPlayer]);

  useEffect(() => {
    const root = rootRef.current;
    let routeVersion = 0;
    let routeTransition;

    function navigate() {
      const next = readRoute(location.hash);
      const version = ++routeVersion;
      routeTransition?.skipTransition();
      const previous = renderedRoute.current;
      const sameStop = previous.stop === next.stop;
      const withinTrace = sameStop && previous.section === next.section && (next.hasStep || previous.hasStep);
      const update = () => {
        // The view transition takes its new snapshot after React commits the route.
        if (version === routeVersion) flushSync(() => setNavigation({ route: next, stepOnly: withinTrace }));
      };

      if (withinTrace || reduceMotion()) {
        update();
        return;
      }
      players.current?.pause();
      if (!document.startViewTransition) {
        crossfade(sameStop ? root.querySelector('.reader') ?? root : root, update);
        return;
      }

      document.documentElement.toggleAttribute('data-reader-transition', sameStop && Boolean(next.stop));
      const transition = document.startViewTransition(update);
      routeTransition = transition;
      transition.ready.catch(() => {});
      transition.finished.then(() => {
        if (routeTransition !== transition) return;
        document.documentElement.removeAttribute('data-reader-transition');
        routeTransition = undefined;
      });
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
      ++routeVersion;
      routeTransition?.skipTransition();
      routeTransition = undefined;
      document.documentElement.removeAttribute('data-reader-transition');
      root.removeEventListener('click', onLinkClick);
      window.removeEventListener('hashchange', navigate);
    };
  }, [rootRef, players]);

  return route;
}
