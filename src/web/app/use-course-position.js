import { useEffect, useLayoutEffect, useState } from 'react';

export function useCoursePosition(sidebar, route) {
  const [visible, setVisible] = useState(null);
  const current = visible?.route === route ? visible.id : route.indexSection;

  useEffect(() => {
    const index = sidebar.current;
    const reader = index.nextElementSibling;
    const markers = [...reader.querySelectorAll('.lesson-section, [data-concept-id]')];
    let lastScroll = window.scrollY;
    let frame;

    function update() {
      if (window.scrollY === lastScroll) return;
      lastScroll = window.scrollY;

      const stickyTop = parseFloat(getComputedStyle(index).top);
      const heading = reader.querySelector('.section-heading');
      const readingLine = stickyTop + (heading ? heading.offsetHeight + parseFloat(getComputedStyle(heading).marginBlockEnd) : 0);
      const first = markers[0];
      let id = reader.querySelector('[data-concept-id]:not([data-optional-entry])')?.dataset.conceptId ??
        first?.getAttribute('aria-labelledby') ?? route.indexSection;
      for (const marker of markers) {
        if (marker.getBoundingClientRect().top > readingLine) break;
        id = marker.dataset.conceptId ?? marker.getAttribute('aria-labelledby');
      }
      setVisible((previous) => previous?.route === route && previous.id === id ? previous : { route, id });
    }

    function scheduleUpdate() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
    };
  }, [sidebar, route]);

  useLayoutEffect(() => {
    const index = sidebar.current;
    const link = index.querySelector('a[aria-current="location"]');
    const list = link?.closest('.index-stops, .index-quest .index-branches');
    if (!list) return;

    function revealCurrent() {
      if (link.closest('[inert]')) return;
      const { top, bottom } = link.getBoundingClientRect();
      const bounds = list.getBoundingClientRect();
      if (top < bounds.top) list.scrollTop += top - bounds.top;
      else if (bottom > bounds.bottom) list.scrollTop += bottom - bounds.bottom;
    }

    revealCurrent();
    const observer = new ResizeObserver(revealCurrent);
    observer.observe(list);
    const reveal = link.closest('.index-reveal');
    reveal?.addEventListener('transitionend', revealCurrent);
    return () => {
      observer.disconnect();
      reveal?.removeEventListener('transitionend', revealCurrent);
    };
  }, [sidebar, current, route]);

  return current;
}
