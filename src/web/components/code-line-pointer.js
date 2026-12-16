export function showCodeStep(panel, index, live, complete) {
  panel.querySelector('.lesson-live samp').textContent = live;
  const output = panel.querySelector('.lesson-output');
  const reveal = output.closest('details');
  if (reveal) reveal.open = complete;
  else output.querySelector('samp').textContent = complete ? output.dataset.traceOutput : '';
  const previous = panel.querySelector('[data-active-line]');
  const next = panel.querySelectorAll('.lesson-code-lines li')[index];
  if (previous === next) return;
  previous?.removeAttribute('data-active-line');
  previous?.removeAttribute('aria-current');
  next?.setAttribute('data-active-line', '');
  next?.setAttribute('aria-current', 'step');
}
