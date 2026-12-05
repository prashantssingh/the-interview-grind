export const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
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
