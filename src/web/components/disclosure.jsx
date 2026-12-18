import ChevronDown from 'lucide-react/dist/esm/icons/chevron-down.js';
import { useLayoutEffect, useRef, useState } from 'react';
import { Icon } from './ui.jsx';

export function InlineDisclosure({ id, label, closeLabel, relatedId, onOpenChange, children }) {
  return <details id={id} className="lesson-inline-disclosure"
    onToggle={(event) => onOpenChange?.(event.currentTarget.open)}
    onKeyDown={(event) => {
      const details = event.currentTarget;
      if (event.key !== 'Escape' || !details.open) return;
      event.preventDefault();
      event.stopPropagation();
      details.open = false;
      details.querySelector('summary').focus({ preventScroll: true });
    }}>
    <summary aria-controls={relatedId ? `${id}-content ${relatedId}` : `${id}-content`}>
      <span data-expand-label>{label}</span><span data-collapse-label>{closeLabel}</span>
      <Icon svg={ChevronDown} />
    </summary>
    <div className="lesson-inline-content" id={`${id}-content`}>{children}</div>
  </details>;
}

export function Disclosure({ id, label, title = label, why = false, className, children }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  const close = useRef(null);
  const hasOpened = useRef(false);

  useLayoutEffect(() => {
    if (open) hasOpened.current = true;
    if (hasOpened.current) (open ? close : trigger).current.focus({ preventScroll: true });
  }, [open]);

  const classes = ['lesson-disclosure', why && 'lesson-why', className].filter(Boolean).join(' ');
  return <div className={classes} onKeyDown={(event) => {
    if (event.key !== 'Escape' || !open) return;
    event.preventDefault();
    setOpen(false);
  }}>
    <button ref={trigger} className="lesson-disclosure-toggle" type="button"
      aria-expanded={open} aria-controls={id} aria-haspopup="dialog" onClick={() => setOpen(!open)}>
      {why && <span className="lesson-question" aria-hidden="true">?</span>}
      {label}<span className="lesson-caret" aria-hidden="true" />
    </button>
    <div className="lesson-dialog" id={id} role="dialog" aria-labelledby={`${id}-title`} hidden={!open}
      inert={why && !open}>
      <div className="lesson-dialog-head">
        <h5 id={`${id}-title`}>{title}</h5>
        <button ref={close} className="lesson-dialog-close" type="button"
          aria-label={`Close ${title}`} onClick={() => setOpen(false)}>×</button>
      </div>
      {children}
    </div>
  </div>;
}

export function DiagramDisclosure({ id, title, children }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  const dialog = useRef(null);
  const close = useRef(null);
  const backdropPressed = useRef(false);

  function show() {
    trigger.current.focus({ preventScroll: true });
    dialog.current.showModal();
    close.current.focus({ preventScroll: true });
    setOpen(true);
  }

  function dismiss() {
    dialog.current.close();
    setOpen(false);
    trigger.current.focus({ preventScroll: true });
  }

  function isBackdrop(event) {
    if (event.target !== dialog.current) return false;
    const { left, right, top, bottom } = dialog.current.getBoundingClientRect();
    return event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom;
  }

  return <div className="lesson-disclosure problem-diagram">
    <button ref={trigger} className="lesson-disclosure-toggle" type="button"
      aria-expanded={open} aria-controls={id} aria-haspopup="dialog" onClick={show}>
      Show diagram<span className="lesson-caret" aria-hidden="true" />
    </button>
    <dialog ref={dialog} className="lesson-dialog" id={id} aria-labelledby={`${id}-title`}
      onClose={(event) => { if (!event.currentTarget.open) setOpen(false); }}
      onCancel={(event) => { event.preventDefault(); dismiss(); }}
      onKeyDown={(event) => {
        // Close is the only interactive control in the illustrated example.
        if (event.key !== 'Tab') return;
        event.preventDefault();
        close.current.focus({ preventScroll: true });
      }}
      onPointerDown={(event) => { backdropPressed.current = isBackdrop(event); }}
      onClick={(event) => {
        if (backdropPressed.current && isBackdrop(event)) dismiss();
        backdropPressed.current = false;
      }}>
      <div className="lesson-dialog-head">
        <h5 id={`${id}-title`}>{title}</h5>
        <button ref={close} className="lesson-dialog-close" type="button"
          aria-label={`Close ${title}`} onClick={dismiss}>×</button>
      </div>
      {children}
    </dialog>
  </div>;
}
