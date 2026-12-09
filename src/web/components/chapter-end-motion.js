import { motionPreference } from '../app/motion.js';

const hold = 3000;
const walkSpeed = 125;
const frameTime = 140;
const eofStart = 1000;
const standUp = eofStart + 720;
const upright = standUp + 250;
const walkStart = upright + 220;

function holdFrames(changes) {
  return changes.map(([time, value]) => [time, { opacity: value, easing: 'step-end' }]);
}

export function chapterEndMotion(scene) {
  let effects = [];
  let playing = false;

  function setPlaying(value) {
    playing = value;
    for (const effect of effects) {
      if (playing) effect.play();
      else effect.pause();
    }
  }

  function update() {
    const time = Number(effects[0]?.currentTime ?? 0);
    effects.forEach(effect => effect.cancel());
    effects = [];
    if (motionPreference.matches) return;

    const runner = scene.querySelector('.chapter-walker');
    const start = scene.querySelector('.chapter-walk-start').getBoundingClientRect();
    const end = scene.querySelector('.chapter-walk-end').getBoundingClientRect();
    const dx = end.left - start.left;
    const dy = end.top - start.top;
    const walking = Math.max(1400, Math.hypot(dx, dy) / walkSpeed * 1000);
    const arrival = walkStart + walking;
    const hidden = arrival + 240;
    const peek = hidden + 130;
    const press = peek + 1780;
    const retreat = press + 620;
    const done = retreat + 480;
    const duration = done + hold;

    function animate(target, frames) {
      const effect = target.animate(frames.map(([ms, frame]) => ({ ...frame, offset: ms / duration })), {
        duration, iterations: Infinity, fill: 'both',
      });
      effect.pause();
      effect.currentTime = time % duration;
      effects.push(effect);
    }

    const place = (x, y, opacity) => ({ transform: `translate(${x}px, ${y}px)`, opacity });
    animate(runner, [
      [0, place(0, 0, 0)], [standUp - 1, place(0, 0, 0)],
      [standUp, place(5, 0, 1)], [upright, place(14, 0, 1)], [walkStart, place(14, 0, 1)],
      [arrival, place(dx, dy, 1)], [hidden, place(dx + 10, dy, 0)],
      [duration, place(dx + 10, dy, 0)],
    ]);

    animate(scene.querySelector('[data-seated]'), holdFrames([[0, 1], [standUp, 0], [duration, 0]]));
    animate(scene.querySelector('[data-idle]'), holdFrames([[0, 0], [standUp, 1], [duration, 1]]));
    animate(runner.querySelector('[data-rising]'), holdFrames([[0, 0], [standUp, 1], [upright, 0], [duration, 0]]));
    const steps = [...runner.querySelectorAll('[data-stride]')];
    animate(runner.querySelector('[data-standing]'), holdFrames([
      [0, 0], [upright, 1], [walkStart, 0], [arrival, 1], [duration, 1],
    ]));
    for (const step of steps) {
      const changes = [[0, 0]];
      for (let ms = walkStart, index = 0; ms < arrival; ms += frameTime, index++) {
        changes.push([ms, steps[index % steps.length] === step ? 1 : 0]);
      }
      changes.push([arrival, 0], [duration, 0]);
      animate(step, holdFrames(changes));
    }

    const prints = [...scene.querySelectorAll('.chapter-print')].filter(print => print.offsetWidth);
    for (const print of prints) {
      const bounds = print.getBoundingClientRect();
      const distance = bounds.left + bounds.width / 2 - start.left;
      const progress = Math.max(0, Math.min(1, distance / (dx || 1)));
      const step = walkStart + walking * progress + 140;
      animate(print, [
        [0, { opacity: 0 }], [step - 100, { opacity: 0 }], [step, { opacity: .63 }],
        [arrival + 200, { opacity: .63 }], [done, { opacity: .25 }], [duration, { opacity: .25 }],
      ]);
    }

    // Move the link and the hand gripping its edge together through the press and rebound.
    const linkMotion = [
      [press - 85, 0], [press + 50, 4], [press + 180, 0],
      [press + 320, -5], [press + 435, 0], [press + 535, -3], [press + 665, 0],
    ];
    const peeker = scene.querySelector('.chapter-peeker');
    animate(peeker, [
      [0, place(0, 0, 0)], [peek - 90, place(0, 0, 0)], [peek, place(0, 0, 1)],
      ...linkMotion.map(([at, y]) => [at, place(0, y, 1)]),
      [done - 100, place(0, 0, 1)],
      [done, place(0, 0, 0)], [duration, place(0, 0, 0)],
    ]);
    const gestures = [
      [0, ''], [peek, 'low'], [peek + 130, 'rise'], [peek + 260, 'lean'],
      [peek + 430, 'wave-in'], [peek + 620, 'wave-out'], [peek + 810, 'wave-in'],
      [peek + 1010, 'wave-out'], [peek + 1240, 'lean'], [peek + 1420, 'point'],
      [press - 130, 'press'], [press + 270, 'point'], [retreat, 'duck'],
      [retreat + 185, 'low'], [done, ''], [duration, ''],
    ];
    for (const pose of peeker.querySelectorAll('[data-gesture]')) {
      animate(pose, holdFrames(gestures.map(([at, name]) => [at, Number(pose.dataset.gesture === name)])));
    }
    animate(scene.querySelector('.chapter-gate'), [
      [0, { transform: 'none' }],
      ...linkMotion.map(([at, y]) => [at, { transform: y ? `translateY(${y}px)` : 'none' }]),
      [duration, { transform: 'none' }],
    ]);

    animate(scene.querySelector('.chapter-mac-glow'), [
      [0, { opacity: 0 }],
      [eofStart, { opacity: 0 }],
      [eofStart + 230, { opacity: .18 }],
      [standUp, { opacity: .05 }],
      [duration, { opacity: 0 }],
    ]);

    const letters = [...scene.querySelectorAll('.eof-letters span')];
    const packets = [...scene.querySelectorAll('.eof-packet')];
    for (const [index, line] of [...scene.querySelectorAll('.chapter-screen-code > span')].entries()) {
      animate(line, holdFrames([
        [0, 0], [30 + index * 260, 1], [eofStart, 0], [duration, 0],
      ]));
    }
    for (const [index, letter] of letters.entries()) {
      const packet = eofStart + index * 115;
      animate(packets[index], [
        [0, { opacity: 0, transform: 'translateX(-.15em)' }],
        [packet, { opacity: 0, transform: 'translateX(-.15em)' }],
        [packet + 65, { opacity: 1 }],
        [packet + 175, { opacity: 1 }],
        [packet + 215, { opacity: 0, transform: 'translateX(1.75em)' }],
        [duration, { opacity: 0, transform: 'translateX(1.75em)' }],
      ]);
      animate(letter, [
        [0, { opacity: 0, transform: 'translateY(4px) scale(.65)' }],
        [packet + 155, { opacity: 0, transform: 'translateY(4px) scale(.65)' }],
        [packet + 250, { opacity: 1, transform: 'translateY(-1px) scale(1.15)' }],
        [packet + 385, { opacity: 1, transform: 'none' }],
        [duration, { opacity: 1, transform: 'none' }],
      ]);
    }

    const resizeTime = time % duration;
    if (playing) effects.forEach(effect => {
      effect.startTime = document.timeline.currentTime - resizeTime;
    });
  }

  const resize = new ResizeObserver(update);
  resize.observe(scene);
  motionPreference.addEventListener('change', update);
  update();

  return {
    setPlaying,
    destroy() {
      resize.disconnect();
      motionPreference.removeEventListener('change', update);
      effects.forEach(effect => effect.cancel());
    },
  };
}
