export function pointToCodeLine(panel, index) {
  const previous = panel.querySelector('[data-active-line]');
  const next = panel.querySelectorAll('.lesson-code-lines li')[index];
  if (previous === next) return;
  previous?.removeAttribute('data-active-line');
  previous?.removeAttribute('aria-current');
  next?.setAttribute('data-active-line', '');
  next?.setAttribute('aria-current', 'step');
}
