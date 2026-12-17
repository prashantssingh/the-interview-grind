import { motionPreference, reduceMotion } from '../../app/motion.js';
import { walkthroughs } from '../../../data/walkthroughs/walkthroughs.js';
import { showCodeStep } from '../../components/code-line-pointer.js';
import { animateStepFlow, currentStepFill, stepFill, stepSeekDuration } from './step-flow.js';

const arrivalMotion = { duration: 240, easing: 'ease-out' };
const stepDuration = 620;
const playbackLead = 850;

function gridSlot(row, index, origin) {
  const bounds = row.getBoundingClientRect();
  const style = getComputedStyle(row);
  const columns = style.gridTemplateColumns.split(' ');
  const width = parseFloat(columns[0]);
  const height = parseFloat(style.gridAutoRows);
  return {
    x: bounds.left - origin.left + (index % columns.length) * (width + parseFloat(style.columnGap)),
    y: bounds.top - origin.top + Math.floor(index / columns.length) * (height + parseFloat(style.rowGap)),
    width, height,
  };
}

function mountPlayer(player, onStep) {
  const config = walkthroughs[player.dataset.demo];
  const card = player.closest('[data-concept-id]');
  const readCard = player.closest('[data-read-card]');
  const passage = player.closest('.concept-passage');
  const panels = [...passage.querySelectorAll('.lesson-code-panel:has([data-trace-output])')];
  const stage = player.querySelector('.demo-stage');
  const visual = player.querySelector('.demo-visual');
  const rows = [...player.querySelectorAll('[data-destination]')];
  const resultToken = player.querySelector('[data-result-token]');
  const queue = player.querySelector('[data-traversal-queue]');
  const handoff = passage.querySelector('.hashing-see-counter');
  const caption = player.querySelector('.demo-caption');
  const sources = [...player.querySelectorAll('[data-source]')];
  const progress = player.querySelector('[data-progress]');
  const flight = player.querySelector('.demo-flight');
  const flightValue = flight.querySelector('.demo-token-value');
  const pending = player.querySelector('.demo-pending');
  const steps = [...player.querySelectorAll('[data-step-index]')];
  const flow = player.querySelector('.step-flow');
  const play = player.querySelector('[data-step-play]');
  const playText = play.querySelector('[data-play-label]');
  const status = player.querySelector('[data-step-status]');
  const last = config.values.length;
  const sourceIndex = config.sourceIndex ?? ((index) => index);
  let position = 0;
  let goal = 0;
  let playing = false;
  let transit;
  let watchFrame;
  let feedback = [];
  let reducedPreview = false;

  function inView() {
    if (readCard.hasAttribute('data-folded')) return false;
    const bounds = visual.getBoundingClientRect();
    const visible = Math.min(innerHeight, bounds.bottom) - Math.max(0, bounds.top);
    return !document.hidden && bounds.height > 0 && visible >= bounds.height / 2;
  }

  function syncControls() {
    flow.style.setProperty('--step-fill', stepFill(position, last));
    const playLabel = reduceMotion() ? 'Restart' : playing ? 'Pause' : position === last ? 'Replay' : 'Play';
    play.setAttribute('aria-label', playLabel);
    playText.textContent = playLabel;
    play.setAttribute('aria-disabled', String(reduceMotion() && position === 0));
    steps.forEach((step, index) => {
      step.tabIndex = index === position ? 0 : -1;
      step.toggleAttribute('data-seeking', goal !== position && index === goal);
      if (index === position) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
      step.toggleAttribute('data-past', index < position);
    });
  }

  function swapNumber(element, number, animated) {
    const previous = element.textContent;
    if (previous === String(number)) return;
    element.textContent = number;
    if (!animated) return;
    if (previous) {
      const leaving = document.createElement('span');
      leaving.className = 'number-leaving';
      leaving.setAttribute('aria-hidden', 'true');
      leaving.textContent = previous;
      element.parentElement.append(leaving);
      const animation = leaving.animate([
        { opacity: 1, transform: 'translateY(0)' },
        { opacity: 0, transform: 'translateY(-.65em)' },
      ], arrivalMotion);
      animation.onfinish = animation.oncancel = () => leaving.remove();
      feedback.push(animation);
    }
    feedback.push(element.animate([
      { opacity: .2, transform: 'translateY(.55em)' },
      { opacity: 1, transform: 'translateY(0)' },
    ], arrivalMotion));
  }

  function showItems(row, items, active, animated) {
    const existing = new Map([...row.children].map(item => [item.dataset.key, item]));
    for (const [index, { key, value, slice }] of items.entries()) {
      let item = existing.get(key);
      if (!item) {
        item = resultToken.cloneNode(true);
        item.removeAttribute('data-result-token');
        item.dataset.key = key;
        if (config.pairs) item.querySelector('[data-token-key]').textContent = key;
      }
      item.classList.toggle('demo-changed', key === active);
      item.classList.toggle('demo-in-slice', Boolean(slice));
      if (config.pairs) {
        item.setAttribute('aria-label', `${key}: ${value}`);
        swapNumber(item.querySelector('[data-count]'), value, animated);
      } else {
        const label = item.firstElementChild;
        if (label.textContent !== String(value)) label.textContent = value;
        if (row.hasAttribute('data-indexed')) {
          item.setAttribute('role', 'img');
          item.setAttribute('aria-label', `Index ${key}: ${value}`);
        }
      }
      const sibling = row.children[index] ?? null;
      if (item !== sibling) row.insertBefore(item, sibling);
      existing.delete(key);
    }
    for (const item of existing.values()) item.remove();
  }

  function selectSource(index) {
    sources.forEach((source, position) => source.toggleAttribute('data-active-letter', position === index));
  }

  function showFrameSource(frame) {
    selectSource(frame.source ?? (position ? sourceIndex(position - 1) : -1));
  }

  function showFrame(animated = false) {
    feedback.forEach((animation) => animation.cancel());
    feedback = [];
    const frame = config.frame(position);
    player.dataset.demoFrame = String(position + 1);
    rows.forEach((row, index) => {
      const selected = index === (frame.inputIndex ?? 0);
      showItems(row, frame.maps?.[index] ?? frame.items, selected ? frame.active : undefined, animated);
    });
    if (queue) {
      showItems(queue, frame.queue.map(value => ({ key: value, value })), frame.queue[0], false);
      sources.forEach(node => node.toggleAttribute('data-pending', frame.queue.includes(node.textContent)));
    }

    if (progress) swapNumber(progress, frame.progress ?? position, animated);
    const read = new Set(config.values.slice(0, position).map((_, index) => sourceIndex(index)));
    sources.forEach((source, index) => source.toggleAttribute('data-read-letter', read.has(index)));
    showFrameSource(frame);
    caption.textContent = frame.caption;
    panels.forEach((panel, index) => {
      showCodeStep(panel, frame.lines?.[index] ?? frame.line, frame.live, position === last && !reducedPreview);
    });
    if (handoff) handoff.hidden = position !== last;
    status.textContent = `Step ${position + 1} of ${last + 1}. ${frame.caption}`;
    syncControls();

    if (!animated) return;
    feedback.push(caption.animate([
      { opacity: 0, transform: 'translateY(.3rem)' },
      { opacity: 1, transform: 'translateY(0)' },
    ], arrivalMotion));
  }

  function moveShelf(frame, origin, timing) {
    const row = rows[0];
    return [...row.children].map((tile, index) => {
      const key = tile.dataset.key;
      const next = frame.items.findIndex(item => item.key === key);
      const start = gridSlot(row, index, origin);
      const end = gridSlot(row, next < 0 ? index : next, origin);
      const lift = key === frame.active && index !== next ? -start.height * .75 : 0;
      const dx = end.x - start.x;
      const dy = end.y - start.y;
      return tile.animate([
        { transform: 'none', opacity: 1, offset: .24 },
        { transform: `translate(${dx / 2}px, ${dy / 2 + lift}px)`, opacity: next < 0 ? .4 : 1, offset: .60 },
        { transform: `translate(${dx}px, ${dy}px)`, opacity: next < 0 ? 0 : 1 },
      ], timing);
    });
  }

  function clearTransit() {
    if (transit) {
      transit.animation.onfinish = null;
      transit.animation.cancel();
      transit.motions.forEach(motion => motion.cancel());
      if (transit.previewSource) showFrameSource(config.frame(position));
      transit = undefined;
    }
    flight.hidden = true;
    pending.hidden = true;
  }

  function finishTransit() {
    if (!transit || !inView() || transit.paused) return;
    const { to, mode } = transit;
    clearTransit();
    position = to;
    if (mode === 'auto') goal = position;
    if (playing && position === last) playing = false;
    showFrame(true);
    if (mode === 'auto' || position === goal) onStep(card.dataset.conceptId, position + 1, mode);
    reconcile();
  }

  function moveStage(to, timing) {
    const forward = to > position;
    const frame = config.frame(Math.max(to, position));
    const visualBounds = visual.getBoundingClientRect();
    const row = rows[frame.inputIndex ?? 0];
    const items = frame.maps?.[frame.inputIndex] ?? frame.items;
    const slot = items.findIndex(item => item.key === (frame.target ?? frame.active));
    const target = slot >= 0 ? gridSlot(row, slot, visualBounds) : null;
    const targetSource = sources[frame.toSource];
    const input = sourceIndex(Math.max(to, position) - 1);
    const source = sources[input];
    const sourceBounds = source.getBoundingClientRect();
    const targetBounds = targetSource?.getBoundingClientRect();
    const shelf = config.reorder ? moveShelf(config.frame(to), visualBounds, timing) : [];
    const requestHit = config.reorder && config.frame(Math.min(to, position)).items.some(item => item.key === frame.active);
    const transfer = frame.transfer !== false && (targetSource || (target && !requestHit));
    if (forward && frame.transfer !== false) selectSource(input);

    // Only values that enter the result travel. A link moves the pointer, never the node.
    flight.hidden = !transfer;
    flight.toggleAttribute('data-pointer', Boolean(targetSource));
    flightValue.textContent = targetSource ? '' : frame.transferValue ?? source.textContent;
    const startX = sourceBounds.left - visualBounds.left;
    const startY = sourceBounds.top - visualBounds.top;
    const sourcePoint = `translate(${startX}px, ${startY}px)`;
    let targetPoint = sourcePoint;
    if (targetBounds) {
      targetPoint = `translate(${targetBounds.left - visualBounds.left}px, ${targetBounds.top - visualBounds.top}px)`;
    } else if (target && transfer) {
      const center = config.pairs ? target.width / 4 : target.width / 2;
      const x = target.x + center - sourceBounds.width / 2;
      const y = target.y + (target.height - sourceBounds.height) / 2;
      targetPoint = `translate(${x}px, ${y}px)`;
      if (!config.reorder && !row.children[slot]) {
        pending.style.cssText = `left:${target.x}px;top:${target.y}px;width:${target.width}px;height:${target.height}px`;
        pending.hidden = false;
      }
    }
    const origin = { transform: sourcePoint, width: `${sourceBounds.width}px` };
    const destination = { transform: targetPoint, width: `${targetBounds?.width ?? sourceBounds.width}px` };
    const start = forward ? origin : destination;
    const end = forward ? destination : origin;
    const keyframes = [
      { ...start, opacity: 0 },
      { ...start, opacity: 0, offset: .22 },
      { ...start, opacity: 1, offset: .24, easing: 'cubic-bezier(.3, .65, .25, 1)' },
      { ...end, opacity: 1 },
    ];
    if (transfer) shelf.push(flight.animate(keyframes, timing));
    return shelf;
  }

  function travel(to, mode, from = position) {
    const seeking = mode === 'manual';
    const delay = seeking ? 0 : playbackLead;
    const movement = seeking ? stepSeekDuration(from, to) : stepDuration;
    const adjacent = Math.abs(to - position) === 1;
    const fromCurrentStep = Math.abs(from - position) < .01;
    const movesValue = adjacent && fromCurrentStep;
    const motions = movesValue ? moveStage(to, { duration: movement, delay, fill: 'both' }) : [];
    const animation = animateStepFlow(player, from, to, last, delay + movement, seeking);
    transit = { animation, motions, to, mode, previewSource: movesValue && to > position, paused: false, arrived: false };
    animation.onfinish = () => {
      transit.arrived = true;
      finishTransit();
    };
    syncControls();
  }

  function reconcile() {
    const visible = inView();
    for (const animation of feedback) {
      if (animation.playState === 'finished') continue;
      if (visible) animation.play();
      else animation.pause();
    }
    if (transit) {
      if (visible && !transit.paused && transit.arrived) finishTransit();
      else {
        for (const motion of [transit.animation, ...transit.motions]) {
          if (!visible || transit.paused) motion.pause();
          else motion.play();
        }
      }
      return;
    }
    if (!visible || reduceMotion()) return;
    if (!playing && goal === position) return;
    const auto = playing && goal === position;
    travel(auto ? position + 1 : goal, auto ? 'auto' : 'manual');
  }

  function showStage() {
    if (!inView() && !document.hidden) visual.scrollIntoView({ block: 'center' });
  }

  function restore(frame = Number(readCard.dataset.readFrame)) {
    clearTransit();
    playing = false;
    const saved = Number.isSafeInteger(frame);
    reducedPreview = !saved && Boolean(config.completeWithReducedMotion) && reduceMotion();
    position = saved ? Math.max(0, Math.min(last, frame - 1)) : reducedPreview ? last : 0;
    goal = position;
    showFrame();
  }

  function go(target) {
    if (target < 0 || target > last) return;
    if (target === position && !transit) {
      stop();
      return;
    }
    const from = transit ? currentStepFill(player, last, position) : position;
    playing = false;
    clearTransit();
    goal = target;
    showStage();
    if (reduceMotion()) {
      restore(target + 1);
      onStep(card.dataset.conceptId, target + 1, 'manual');
    } else if (inView()) {
      travel(target, 'manual', from);
    } else {
      syncControls();
    }
  }

  function togglePlayback() {
    if (reduceMotion()) {
      if (position) go(0);
      return;
    }
    if (playing) {
      playing = false;
      if (transit) transit.paused = true;
    } else {
      if (position === last) {
        restore(1);
        onStep(card.dataset.conceptId, 1, 'manual');
      }
      playing = true;
      if (transit) transit.paused = false;
      showStage();
    }
    syncControls();
    reconcile();
  }

  function stop() {
    clearTransit();
    playing = false;
    goal = position;
    syncControls();
  }

  function onPreference() {
    if (reduceMotion()) {
      if (config.completeWithReducedMotion && position === 0 && goal === 0 && !transit && !playing) {
        restore();
        return;
      }
      const target = transit?.to ?? goal;
      const changed = target !== position;
      restore(target + 1);
      if (changed) onStep(card.dataset.conceptId, target + 1, 'manual');
    } else syncControls();
  }

  function watchVisibility() {
    if (watchFrame) return;
    watchFrame = requestAnimationFrame(() => {
      watchFrame = undefined;
      reconcile();
    });
  }

  const events = new AbortController();
  const listener = { signal: events.signal };
  steps.forEach((step, index) => step.addEventListener('click', () => go(index), listener));
  play.addEventListener('click', togglePlayback, listener);
  const observer = new IntersectionObserver(watchVisibility, { threshold: [.5] });
  observer.observe(visual);
  document.addEventListener('visibilitychange', reconcile);
  motionPreference.addEventListener('change', onPreference);
  restore();

  return {
    card, restore, stop,
    scrollTo() {
      if (readCard.hasAttribute('data-folded')) return false;
      stage.scrollIntoView({ block: 'center' });
      return true;
    },
    destroy() {
      events.abort();
      stop();
      feedback.forEach((animation) => animation.cancel());
      observer.disconnect();
      cancelAnimationFrame(watchFrame);
      document.removeEventListener('visibilitychange', reconcile);
      motionPreference.removeEventListener('change', onPreference);
    },
  };
}

export function mountStepPlayers(root, onStep) {
  const players = [...root.querySelectorAll('[data-demo]')].map((element) => mountPlayer(element, onStep));
  const byLesson = new Map(players.map((player) => [player.card.dataset.conceptId, player]));
  const pause = () => players.forEach((player) => player.stop());

  return {
    pause,
    restore(lesson, step) {
      pause();
      byLesson.get(lesson)?.restore(step);
    },
    scrollTo(lesson) {
      return byLesson.get(lesson)?.scrollTo() ?? false;
    },
    destroy() {
      players.forEach((player) => player.destroy());
    },
  };
}
