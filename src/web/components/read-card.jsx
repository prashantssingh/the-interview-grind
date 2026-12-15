import { useContext, useLayoutEffect, useRef } from 'react';
import check from 'lucide-react/dist/esm/icons/check.js';
import { motionPreference, reduceMotion } from '../app/motion.js';
import { ReadCardsContext } from '../app/use-read-cards.js';
import { playReadBurst } from './read-burst.js';
import { unlockReadSounds } from './read-sounds.js';
import { Icon } from './ui.jsx';

function retractCard(card, body, bar, from, to, bodyHeight, sounds) {
  const duration = 410;
  const height = (value, offset, easing) => ({ height: `${value}px`, offset, easing, overflow: 'clip' });
  body.setAttribute('data-retracting', '');

  const collapse = card.animate([
    height(from, 0, 'cubic-bezier(.46, .04, .2, 1)'),
    height(to - 7, .69, 'ease-out'),
    height(to + 5, .84, 'ease-in-out'),
    height(to - 1, .94, 'ease-out'),
    height(to, 1),
  ], { duration });
  const lift = Math.min(82, bodyHeight * .22);
  const content = body.animate([
    { transform: 'none', opacity: 1, height: `${bodyHeight}px`, easing: 'ease-in' },
    { transform: `translateY(-${lift * .32}px) scaleY(.98)`, opacity: .82, offset: .25, easing: 'ease-out' },
    { transform: `translateY(-${lift}px) scaleY(.86)`, opacity: 0, offset: .58 },
    { transform: `translateY(-${lift}px) scaleY(.86)`, opacity: 0, height: `${bodyHeight}px` },
  ], { duration });
  const reveal = bar.animate([
    { opacity: 0, transform: 'translateY(5px)' },
    { opacity: 0, transform: 'translateY(5px)', offset: .56, easing: 'ease-out' },
    { opacity: 1, transform: 'none', offset: .81 },
    { opacity: 1, transform: 'none' },
  ], { duration });

  function cancel() {
    motionPreference.removeEventListener('change', onMotionChange);
    body.removeAttribute('data-retracting');
    collapse.cancel();
    content.cancel();
    reveal.cancel();
  }

  function onMotionChange() {
    if (reduceMotion()) cancel();
  }

  motionPreference.addEventListener('change', onMotionChange);
  sounds?.whoosh();
  collapse.onfinish = () => {
    cancel();
    sounds?.chime();
  };
  return { cancel };
}

export function ReadCard({ as: Card = 'section', id, headingId = id, title, className, bodyClassName, children }) {
  const { readCards, savedFrames, toggleRead, resetVersion } = useContext(ReadCardsContext);
  const folded = readCards.has(id);
  const card = useRef(null);
  const body = useRef(null);
  const mark = useRef(null);
  const undo = useRef(null);
  const transition = useRef(null);
  const animation = useRef(null);
  const pending = useRef(null);

  function changeRead({ frame, focus = true, sounds } = {}) {
    const from = card.current.getBoundingClientRect().height;
    const bodyHeight = body.current.getBoundingClientRect().height;
    transition.current = { from, bodyHeight, focus, sounds };
    animation.current?.cancel();
    toggleRead(id, frame, resetVersion);
  }

  function markRead(event) {
    if (pending.current) return;
    const step = card.current.querySelector('[data-demo-frame]')?.dataset.demoFrame;
    const frame = step ? Number(step) : undefined;
    const button = mark.current;
    if (reduceMotion() || !button.animate) {
      changeRead({ frame });
      return;
    }

    const focused = document.activeElement;
    const sounds = event.nativeEvent.isTrusted ? unlockReadSounds() : undefined;
    const stopBurst = playReadBurst(button, sounds?.pop, finish);
    button.setAttribute('aria-disabled', 'true');
    motionPreference.addEventListener('change', onMotionChange);
    pending.current = { cancel, finish };

    function onMotionChange() {
      if (reduceMotion()) finish();
    }

    function cancel() {
      pending.current = null;
      motionPreference.removeEventListener('change', onMotionChange);
      button.removeAttribute('aria-disabled');
      stopBurst();
    }

    function finish(onCard = true) {
      cancel();
      if (!onCard) {
        toggleRead(id, frame, resetVersion);
        return;
      }
      const active = document.activeElement;
      changeRead({ frame, focus: active === focused || active === button, sounds });
    }
  }

  useLayoutEffect(() => () => {
    // A click still marks the card if the reader leaves before the burst ends.
    pending.current?.finish(false);
    animation.current?.cancel();
  }, []);

  useLayoutEffect(() => {
    pending.current?.cancel();
    transition.current = null;
    animation.current?.cancel();
  }, [resetVersion]);

  useLayoutEffect(() => {
    if (!transition.current) return;
    const { from, bodyHeight, focus, sounds } = transition.current;
    transition.current = null;
    if (focus) {
      const control = (folded ? undo : mark).current;
      control.focus({ preventScroll: true });
      if (folded || control.matches(':focus-visible')) control.scrollIntoView({ block: 'nearest' });
    }
    if (reduceMotion() || !card.current.animate) return;

    const to = card.current.getBoundingClientRect().height;
    animation.current = folded
      ? retractCard(card.current, body.current, undo.current, from, to, bodyHeight, sounds)
      : card.current.animate([
        { height: `${from}px`, overflow: 'clip' },
        { height: `${to}px`, overflow: 'clip' },
      ], { duration: 200, easing: 'ease' });
  }, [folded]);

  const control = <button ref={mark} className="read-card-mark" type="button" onClick={markRead}>Mark as read</button>;

  return <Card ref={card} className={`read-card reader-card ${className}`} aria-labelledby={folded ? `${id}-folded-title` : headingId}
    data-read-card={id} data-folded={folded ? '' : undefined} data-read-frame={savedFrames.get(id)}>
    <div ref={body} className={bodyClassName} hidden={folded} inert={folded}>{children(control)}</div>
    {folded && <button ref={undo} className="read-card-bar" type="button" onClick={() => changeRead()}>
      <span className="read-card-title" id={`${id}-folded-title`}>{title}</span>
      <span className="read-card-check"><Icon svg={check} /><span className="sr-only">Read</span></span>
      <span className="read-card-undo">Undo</span>
    </button>}
  </Card>;
}
