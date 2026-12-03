import { crossfade, reduceMotion } from './motion.js';
import { setActivePythonLine } from './python-editor.js';
import { demoFrames, showDemoFrame } from './village-demos.js';

export function stepPlayer(panels) {
  return `<div class="step-player" data-step-player>
    <div class="step-navigation">
      <button type="button" class="demo-secondary" data-step-back aria-disabled="true">Back</button>
      <ol class="step-timeline" aria-label="Steps" role="list"></ol>
      <button type="button" class="demo-button" data-step-next>Next</button>
      ${panels.some((panel) => panel.includes('data-demo=')) ? '<button type="button" class="demo-secondary step-playback" data-step-play hidden>Play</button>' : ''}
    </div>
    <p class="sr-only" data-step-status role="status" aria-atomic="true"></p>
    <div class="step-content">${panels.join('')}</div>
  </div>`;
}

function collectSteps(content) {
  return [...content.children].flatMap((panel) => {
    const demo = panel.querySelector('[data-demo]');
    const python = panel.querySelector('[data-python-example]');
    const lines = [...panel.querySelectorAll('[data-output-line]')];
    const result = panel.querySelector('[data-example-result]');
    if (demo) {
      return Array.from({ length: demoFrames(demo) }, (_, frame) => ({
        panel, demo, python, lines, frame,
      }));
    }
    if (python) return lines.map((_, line) => ({ panel, python, lines, line }));
    if (result) return [false, true].map((reveal) => ({ panel, result, reveal }));
    return [{ panel }];
  });
}

function showStep(step) {
  const { panel, demo, frame, python, lines, line, result, reveal } = step;
  panel.hidden = false;
  if (demo) showDemoFrame(demo, frame);
  if (python) {
    const final = demo && frame === demoFrames(demo) - 1;
    const currentLine = demo ? (final ? lines.length - 1 : -1) : line;
    lines.forEach((output, index) => {
      const pending = index > currentLine;
      output.toggleAttribute('data-output-hidden', pending);
      output.setAttribute('aria-hidden', String(pending));
    });
    panel.querySelector('.python-output').toggleAttribute('data-pending', currentLine < 0);
    panel.querySelector('.python-output').toggleAttribute('data-has-more', !demo && line < lines.length - 1);
    setActivePythonLine(python, currentLine, Boolean(demo));
  }
  if (result) {
    result.hidden = !reveal;
    panel.querySelector('[data-example-preview]').hidden = reveal;
    panel.dataset.exampleState = reveal ? 'output' : 'input';
  }
}

function mountPlayer(player) {
  const content = player.querySelector('.step-content');
  const back = player.querySelector('[data-step-back]');
  const next = player.querySelector('[data-step-next]');
  const timeline = player.querySelector('.step-timeline');
  const status = player.querySelector('[data-step-status]');
  const play = player.querySelector('[data-step-play]');
  const revealHint = player.closest('.lesson-card').querySelector('[data-reveal-hint]');
  const steps = collectSteps(content);
  const firstHint = steps.findIndex(({ panel }) => panel.hasAttribute('data-hint-step'));
  let lastAvailable = firstHint < 0 ? steps.length - 1 : firstHint - 1;
  const markers = steps.map((_, index) => {
    const marker = document.createElement('li');
    marker.textContent = index + 1;
    timeline.append(marker);
    return marker;
  });
  let position = 0;
  let playing = false;
  let visible = false;
  let timer;

  function syncPlayback() {
    if (!play) return;
    const { demo } = steps[position];
    play.hidden = !demo;
    if (!demo) return;
    const atLastFrame = steps[position + 1]?.demo !== demo;
    play.textContent = reduceMotion() ? 'Restart' : playing ? 'Pause' : atLastFrame ? 'Replay' : 'Play';
    play.setAttribute('aria-disabled', String(reduceMotion() && steps[position].frame === 0));
  }

  function syncControls() {
    back.setAttribute('aria-disabled', String(position === 0));
    next.setAttribute('aria-disabled', String(position === lastAvailable));
    markers.forEach((marker, index) => {
      const state = index < position ? 'Done' : index === position ? 'Current' : 'Upcoming';
      marker.hidden = index > lastAvailable;
      marker.dataset.stepState = state;
      marker.setAttribute('aria-label', `Step ${index + 1}, ${state.toLowerCase()}`);
      if (index === position) marker.setAttribute('aria-current', 'step');
      else marker.removeAttribute('aria-current');
    });
    const step = steps[position];
    const detail = step.demo?.querySelector('.demo-caption').textContent ??
      step.panel.querySelector('h4, .problem-hints li')?.textContent;
    status.textContent = `Step ${position + 1} of ${lastAvailable + 1}${detail ? `. ${detail}` : ''}`;
    syncPlayback();
  }

  function change(index) {
    if (index < 0 || index > lastAvailable || index === position) return;
    const previous = steps[position];
    const forward = index > position;
    position = index;
    crossfade(content, () => {
      const active = steps[position];
      if (previous.panel !== active.panel) {
        if (previous.panel.contains(document.activeElement)) {
          (forward ? next : back).focus({ preventScroll: true });
        }
        previous.panel.hidden = true;
      }
      showStep(active);
    });
    syncControls();
  }

  function schedule() {
    clearTimeout(timer);
    if (!playing || !visible || document.hidden || reduceMotion()) return;
    timer = setTimeout(() => {
      const demo = steps[position].demo;
      if (steps[position + 2]?.demo !== demo) playing = false;
      change(position + 1);
      schedule();
    }, 1050);
  }

  function stopPlayback() {
    playing = false;
    clearTimeout(timer);
    syncPlayback();
  }

  function move(direction) {
    const target = position + direction;
    if (target < 0 || target > lastAvailable) return;
    stopPlayback();
    change(target);
  }

  back.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  revealHint?.addEventListener('click', () => {
    if (lastAvailable === steps.length - 1) return;
    lastAvailable += 1;
    change(lastAvailable);
    revealHint.textContent = ['Reveal the idea', 'Reveal the approach', 'All hints revealed'][lastAvailable - firstHint];
    revealHint.setAttribute('aria-disabled', String(lastAvailable === steps.length - 1));
  });
  play?.addEventListener('click', () => {
    if (play.getAttribute('aria-disabled') === 'true') return;
    if (playing) {
      stopPlayback();
      return;
    }
    const { demo } = steps[position];
    if (reduceMotion() || steps[position + 1]?.demo !== demo) change(steps.findIndex((step) => step.demo === demo));
    playing = !reduceMotion();
    syncPlayback();
    schedule();
  });

  let observer;
  if (play) {
    observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .5;
      schedule();
    }, { threshold: .5 });
    observer.observe(content.querySelector('.demo-visual'));
    document.addEventListener('visibilitychange', schedule);
  }

  steps.forEach(({ panel }) => { panel.hidden = true; });
  showStep(steps[0]);
  syncControls();
  return { player, move, destroy() {
    stopPlayback();
    observer?.disconnect();
    document.removeEventListener('visibilitychange', schedule);
  } };
}

export function mountStepPlayers(root) {
  const players = [...root.querySelectorAll('[data-step-player]')].map(mountPlayer);
  const byCard = new Map(players.map((entry) => [entry.player.closest('.lesson-card'), entry]));

  function onKey(event) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
        !['ArrowLeft', 'ArrowRight'].includes(event.key) ||
        event.target.closest?.('input, textarea, select, [role="textbox"]:not([aria-readonly="true"])') || event.target.isContentEditable) return;

    const focused = byCard.get(event.target.closest?.('.lesson-card'));
    const candidates = focused ? [focused] : players;
    let selected;
    let best = 0;
    for (const entry of candidates) {
      const rect = entry.player.getBoundingClientRect();
      const visible = Math.min(innerHeight, rect.bottom) - Math.max(0, rect.top);
      if (visible > best) {
        best = visible;
        selected = entry;
      }
    }
    selected ??= focused ?? candidates.find(({ player }) => player.getClientRects().length > 0);
    if (!selected) return;
    event.preventDefault();
    selected.move(event.key === 'ArrowRight' ? 1 : -1);
  }

  window.addEventListener('keydown', onKey);
  return () => {
    window.removeEventListener('keydown', onKey);
    players.forEach((player) => player.destroy());
  };
}
