import { useContext, useLayoutEffect, useRef } from 'react';
import check from 'lucide-react/dist/esm/icons/check.js';
import { reduceMotion } from '../app/motion.js';
import { ReadCardsContext } from '../app/use-read-cards.js';
import { Icon } from './ui.jsx';

export function ReadCard({ as: Card = 'section', id, headingId = id, title, className, bodyClassName, children }) {
  const { readCards, toggleRead } = useContext(ReadCardsContext);
  const folded = readCards.has(id);
  const card = useRef(null);
  const mark = useRef(null);
  const undo = useRef(null);
  const startHeight = useRef(null);
  const animation = useRef(null);

  function changeRead() {
    startHeight.current = card.current.getBoundingClientRect().height;
    animation.current?.cancel();
    const frame = card.current.querySelector('[data-demo-frame]')?.dataset.demoFrame;
    toggleRead(id, frame ? Number(frame) : undefined);
  }

  useLayoutEffect(() => {
    if (startHeight.current === null) return;
    const from = startHeight.current;
    startHeight.current = null;
    const control = (folded ? undo : mark).current;
    control.focus({ preventScroll: true });
    if (folded || control.matches(':focus-visible')) control.scrollIntoView({ block: 'nearest' });
    if (reduceMotion()) return;

    const to = card.current.getBoundingClientRect().height;
    animation.current = card.current.animate([
      { height: `${from}px`, overflow: 'clip' },
      { height: `${to}px`, overflow: 'clip' },
    ], { duration: 200, easing: 'ease' });
  }, [folded]);

  const control = <button ref={mark} className="read-card-mark" type="button" onClick={changeRead}>Mark as read</button>;

  return <Card ref={card} className={`read-card ${className}`} aria-labelledby={folded ? `${id}-folded-title` : headingId}
    data-read-card={id} data-folded={folded ? '' : undefined} data-read-frame={folded ? readCards.get(id) ?? undefined : undefined}>
    <div className={bodyClassName} hidden={folded}>{children(control)}</div>
    {folded && <button ref={undo} className="read-card-bar" type="button" onClick={changeRead}>
      <span className="read-card-title" id={`${id}-folded-title`}>{title}</span>
      <span className="read-card-check"><Icon svg={check} /><span className="sr-only">Read</span></span>
      <span className="read-card-undo">Undo</span>
    </button>}
  </Card>;
}
