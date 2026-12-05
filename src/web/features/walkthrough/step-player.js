import { motionPreference, reduceMotion } from '../../app/motion.js';
import { walkthroughs } from '../../../data/walkthroughs/walkthroughs.js';
import { pythonExamples } from '../../../data/python-examples.js';

const arrivalMotion = { duration: 240, easing: 'ease-out' };
const linger = 1050;

function showHashingFrame(passage, frame, position, last) {
  const complete = position === last;
  const counts = frame.items.map(({ key, value }) => `'${key}': ${value}`).join(', ');
  const value = `{${counts}}`;
  const hand = passage.querySelector('#hashing-panel-hand');
  const counterPanel = passage.querySelector('#hashing-panel-counter');
  const pending = '- - - - - -';
  for (const [panel, line, output] of [
    [hand, frame.trace, value],
    [counterPanel, complete ? 3 : position ? 1 : 0, pythonExamples['hashing-dojo'][0].output],
  ]) {
    panel.querySelectorAll('.lesson-code-lines li').forEach((row, index) => row.toggleAttribute('data-active-line', index === line));
    panel.querySelector('.lesson-live samp').textContent = `counts = ${value}`;
    panel.querySelector('.lesson-output').toggleAttribute('data-pending', !complete);
    panel.querySelector('.lesson-output samp').textContent = complete ? output : pending;
  }
  hand.querySelector('.hashing-see-counter').hidden = !complete;
}

function mountPlayer(player, onStep) {
  const config = walkthroughs[player.dataset.demo];
  const card = player.closest('[data-concept-id]');
  const passage = player.closest('.concept-passage');
  const panels = [...passage.querySelectorAll('.lesson-code-panel')];
  const stage = player.querySelector('.demo-stage');
  const visual = player.querySelector('.demo-visual');
  const destination = player.querySelector('[data-destination]');
  const caption = player.querySelector('.demo-caption');
  const sources = [...player.querySelectorAll('[data-source]')];
  const progress = player.querySelector('[data-progress]');
  const flight = player.querySelector('.demo-flight');
  const pending = player.querySelector('.demo-pending');
  const markers = [...player.querySelectorAll('[data-step]')];
  const back = player.querySelector('[data-step-back]');
  const next = player.querySelector('[data-step-next]');
  const play = player.querySelector('[data-step-play]');
  const status = player.querySelector('[data-step-status]');
  const last = config.values.length;
  const dictionary = player.dataset.demo === 'count';
  const sourceIndex = config.sourceIndex ?? ((index) => index);
  const stepNumber = player.querySelector('[data-step-number]');
  const stepName = player.querySelector('[data-step-name]');
  let position = 0;
  let goal = 0;
  let playing = false;
  let timer;
  let transit;
  let watchFrame;
  let feedback = [];
  let feedbackPending = false;

  function inView() {
    const bounds = visual.getBoundingClientRect();
    const visible = Math.min(innerHeight, bounds.bottom) - Math.max(0, bounds.top);
    return !document.hidden && bounds.height > 0 && visible >= bounds.height / 2;
  }

  function syncControls() {
    const cursor = transit?.to ?? position;
    back.setAttribute('aria-disabled', String(cursor === 0));
    next.setAttribute('aria-disabled', String(cursor === last));
    const playLabel = reduceMotion() ? 'Restart' : playing ? 'Pause' : position === last ? 'Replay' : 'Play';
    play.setAttribute('aria-label', playLabel);
    stepNumber.textContent = `Step ${position + 1} of ${last + 1}`;
    stepName.textContent = ` · ${config.labels[position]}`;
    play.setAttribute('aria-disabled', String(reduceMotion() && position === 0));
    markers.forEach((marker, index) => {
      marker.toggleAttribute('data-step-done', index < position);
      if (index === position) marker.setAttribute('aria-current', 'step');
      else marker.removeAttribute('aria-current');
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

  function showFrame(animated = false) {
    feedback.forEach((animation) => animation.cancel());
    feedback = [];
    const frame = config.frame(position);
    const existing = new Map([...destination.children].map((item) => [item.dataset.key, item]));
    for (const { key, value, slice } of frame.items) {
      let item = existing.get(key);
      if (!item) {
        item = document.createElement(dictionary ? 'div' : 'span');
        item.dataset.key = key;
        if (dictionary) {
          item.className = 'dc-row';
          const label = document.createElement('span');
          label.textContent = key;
          const tally = document.createElement('span');
          tally.className = 'demo-number';
          const digit = document.createElement('span');
          digit.className = 'dc-val';
          tally.append(digit);
          item.append(label, tally);
        }
        destination.append(item);
      }
      item.classList.toggle('demo-changed', key === frame.active);
      item.classList.toggle('demo-in-slice', Boolean(slice));
      if (dictionary) swapNumber(item.querySelector('.dc-val'), value, animated);
      else if (!item.textContent) item.textContent = value;
      if (config.ordered) destination.append(item);
      existing.delete(key);
    }
    for (const item of existing.values()) item.remove();

    swapNumber(progress, position, animated);
    const read = new Set(config.values.slice(0, position).map((_, index) => sourceIndex(index)));
    sources.forEach((source, index) => {
      source.toggleAttribute('data-read-letter', read.has(index));
      source.toggleAttribute('data-active-letter', position > 0 && index === sourceIndex(position - 1));
    });
    if (dictionary) {
      caption.textContent = position ? frame.caption : 'No entries yet. The first character creates the first key.';
      showHashingFrame(passage, frame, position, last);
    } else {
      caption.textContent = frame.caption;
      panels.forEach((panel, index) => {
        const active = frame.lines?.[index] ?? frame.line;
        panel.querySelectorAll('.lesson-code-lines li').forEach((line, number) => {
          line.toggleAttribute('data-active-line', active === number);
        });
        panel.querySelector('.lesson-live samp').textContent = frame.live;
        const output = panel.querySelector('.lesson-output');
        output.toggleAttribute('data-pending', position !== last);
        output.querySelector('samp').setAttribute('aria-hidden', String(position !== last));
      });
    }
    status.textContent = `Step ${position + 1} of ${last + 1}. ${frame.caption}`;
    syncControls();

    if (!animated) return;
    feedback.push(caption.animate([
      { opacity: 0, transform: 'translateY(.3rem)' },
      { opacity: 1, transform: 'translateY(0)' },
    ], arrivalMotion));
  }

  function slot(frame) {
    const bounds = destination.getBoundingClientRect();
    const origin = visual.getBoundingClientRect();
    const style = getComputedStyle(destination);
    const index = frame.items.findIndex(({ key }) => key === frame.active);
    if (index < 0) return null;
    const x = bounds.left - origin.left;
    const y = bounds.top - origin.top;
    const columns = style.gridTemplateColumns.split(' ');
    const width = parseFloat(columns[0]);
    const height = parseFloat(style.gridAutoRows);
    return {
      x: x + (index % columns.length) * (width + parseFloat(style.columnGap)),
      y: y + Math.floor(index / columns.length) * (height + parseFloat(style.rowGap)),
      width,
      height,
    };
  }

  function clearTransit() {
    if (transit) {
      transit.animation.onfinish = null;
      transit.animation.cancel();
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
    feedbackPending = true;
    reconcile();
  }

  function travel(to, mode) {
    const forward = to > position;
    const target = slot(config.frame(Math.max(to, position)));
    const visualBounds = visual.getBoundingClientRect();
    const source = sources[sourceIndex(Math.max(to, position) - 1)];
    const sourceBounds = source.getBoundingClientRect();
    const startX = sourceBounds.left - visualBounds.left;
    const startY = sourceBounds.top - visualBounds.top;
    const endX = target ? target.x + (target.width - sourceBounds.width) / 2 : startX;
    const endY = target ? target.y + (target.height - sourceBounds.height) / 2 : startY;
    const sourcePoint = `translate(${startX}px, ${startY}px)`;
    const targetPoint = `translate(${endX}px, ${endY}px)`;

    flight.textContent = source.textContent;
    flight.hidden = false;
    if (target) {
      pending.style.cssText = `left:${target.x}px;top:${target.y}px;width:${target.width}px;height:${target.height}px`;
      pending.hidden = false;
    }
    const start = forward ? sourcePoint : targetPoint;
    const end = forward ? targetPoint : sourcePoint;
    const animation = flight.animate([
      { transform: start, opacity: .42 },
      { transform: start, opacity: .76, offset: .18 },
      { transform: end, opacity: target ? 1 : .15 },
    ], { duration: 620, easing: 'cubic-bezier(.3, .65, .25, 1)', fill: 'both' });
    transit = { animation, to, mode, paused: false, arrived: false };
    animation.onfinish = () => {
      transit.arrived = true;
      finishTransit();
    };
    syncControls();
  }

  function reconcile() {
    clearTimeout(timer);
    const visible = inView();
    for (const animation of feedback) {
      if (animation.playState === 'finished') continue;
      if (visible) animation.play();
      else animation.pause();
    }
    if (transit) {
      if (!visible || transit.paused) transit.animation.pause();
      else if (transit.arrived) finishTransit();
      else transit.animation.play();
      return;
    }
    if (!visible || reduceMotion()) return;
    if (!playing && goal === position) return;
    const auto = playing && goal === position;
    const target = auto ? position + 1 : position + Math.sign(goal - position);
    const delay = auto ? linger : feedbackPending ? 300 : 0;
    timer = setTimeout(() => {
      if (!inView()) return;
      feedbackPending = false;
      travel(target, auto ? 'auto' : 'manual');
    }, delay);
  }

  function showStage() {
    if (!inView() && !document.hidden) visual.scrollIntoView({ block: 'center' });
  }

  function restore(frame) {
    clearTimeout(timer);
    clearTransit();
    playing = false;
    feedbackPending = false;
    position = Number.isSafeInteger(frame) ? Math.max(0, Math.min(last, frame - 1)) : 0;
    goal = position;
    showFrame();
  }

  function go(target) {
    if (target < 0 || target > last) return;
    if (target === position && !transit) return;
    playing = false;
    clearTransit();
    goal = target;
    showStage();
    if (reduceMotion()) {
      restore(target + 1);
      onStep(card.dataset.conceptId, target + 1, 'manual');
    } else {
      syncControls();
      reconcile();
    }
  }

  function move(direction) {
    go((transit?.to ?? position) + direction);
  }

  function togglePlayback() {
    if (reduceMotion()) {
      if (position) go(0);
      return;
    }
    if (playing) {
      playing = false;
      if (transit) transit.paused = true;
      goal = position;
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
    clearTimeout(timer);
    clearTransit();
    playing = false;
    goal = position;
    syncControls();
  }

  function onPreference() {
    if (reduceMotion()) {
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
  back.addEventListener('click', () => move(-1), listener);
  next.addEventListener('click', () => move(1), listener);
  play.addEventListener('click', togglePlayback, listener);
  markers.forEach((marker, index) => marker.addEventListener('click', () => go(index), listener));
  const observer = new IntersectionObserver(watchVisibility, { threshold: [.5] });
  observer.observe(visual);
  document.addEventListener('visibilitychange', reconcile);
  motionPreference.addEventListener('change', onPreference);
  showFrame();

  return {
    card, visual, stage, move, restore, stop,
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

  function onKey(event) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        !['ArrowLeft', 'ArrowRight'].includes(event.key) ||
        event.target.closest?.('input, textarea, select, [contenteditable], .lesson-dialog')) return;
    const lesson = event.target.closest?.('[data-concept-id]')?.dataset.conceptId;
    const focused = byLesson.get(lesson);
    const visible = players.find(({ visual }) => {
      const rect = visual.getBoundingClientRect();
      return rect.top >= 0 && rect.bottom <= innerHeight;
    });
    const selected = lesson ? focused : visible;
    if (!selected) return;
    event.preventDefault();
    selected.move(event.key === 'ArrowRight' ? 1 : -1);
  }

  window.addEventListener('keydown', onKey);
  return {
    pause,
    restore(lesson, step) {
      pause();
      byLesson.get(lesson)?.restore(step);
    },
    scrollTo(lesson) {
      const player = byLesson.get(lesson);
      if (player) player.stage.scrollIntoView({ block: 'center' });
      return Boolean(player);
    },
    destroy() {
      window.removeEventListener('keydown', onKey);
      players.forEach((player) => player.destroy());
    },
  };
}
