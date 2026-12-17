export function stepFill(position, last) {
  return `${100 * position / Math.max(1, last)}%`;
}

export function currentStepFill(player, last, fallback) {
  const fill = player.querySelector('.step-flow');
  const width = fill.parentElement.getBoundingClientRect().width;
  return width ? last * fill.getBoundingClientRect().width / width : fallback;
}

export function stepSeekDuration(from, to) {
  return Math.min(820, 320 + 125 * Math.abs(to - from));
}

export function animateStepFlow(player, from, to, last, duration, seeking) {
  return player.querySelector('.step-flow').animate([
    { inlineSize: stepFill(from, last) },
    { inlineSize: stepFill(to, last) },
  ], {
    duration, fill: 'both',
    easing: seeking ? 'cubic-bezier(.26, .55, .28, 1)' : 'cubic-bezier(.3, .26, .62, .84)',
  });
}
