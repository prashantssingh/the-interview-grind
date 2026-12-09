import { motionPreference } from '../app/motion.js';

const hold = 3000;
const walkSpeed = 125;
const frameTime = 140;
const eofStart = 1000;
const yawn = eofStart + 720;
const stretch = yawn + 720;
const standUp = stretch + 780;
const upright = standUp + 250;
const walkStart = upright + 220;

// Coordinates on the cropped illustration, from the chair through the doorway to the stone.
const trail = [
  [550, 548], [582, 580], [651, 596], [732, 599], [841, 652], [975, 640],
  [1107, 602], [1230, 550], [1408, 548], [1600, 534], [1840, 532],
  [2050, 542], [2270, 527], [2472, 505],
];

function trailLayout(picture) {
  const { width, height } = picture.getBoundingClientRect();
  const points = [];
  for (const [x, y] of trail) {
    const point = { x: x * width / 2986, y: y * height / 790, distance: 0 };
    const previous = points.at(-1);
    if (previous) point.distance = previous.distance + Math.hypot(point.x - previous.x, point.y - previous.y);
    points.push(point);
  }
  return points;
}

function pointAlongTrail(points, distance) {
  const nextIndex = points.findIndex(point => point.distance >= distance);
  const next = points[nextIndex];
  const previous = points[nextIndex - 1];
  const progress = (distance - previous.distance) / (next.distance - previous.distance);
  return {
    x: previous.x + (next.x - previous.x) * progress,
    y: previous.y + (next.y - previous.y) * progress,
  };
}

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
    const picture = scene.querySelector('.chapter-picture');
    const points = trailLayout(picture);
    const start = points[0];
    const end = points.at(-1);
    if (!end.distance) return;

    const position = (target, point) => {
      target.style.left = `${point.x}px`;
      target.style.top = `${point.y}px`;
    };
    position(scene.querySelector('.chapter-walk-start'), start);
    const printStart = points[4].distance;
    const prints = [...scene.querySelectorAll('.chapter-print')];
    const printDistances = prints.map((print, index) => {
      const distance = printStart + (end.distance - printStart) * (index + .5) / (prints.length + 1);
      position(print, pointAlongTrail(points, distance));
      return distance;
    });
    if (motionPreference.matches) return;

    const runner = scene.querySelector('.chapter-walker');
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const walking = Math.max(1400, end.distance / walkSpeed * 1000);
    const arrival = walkStart + walking;
    const hidden = arrival + 240;
    const peek = hidden + 130;
    const greeting = peek + 420;
    const point = greeting + 900;
    const press = point + 420;
    const retreat = press + 710;
    const done = retreat + 420;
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
      [standUp, place(0, 0, 1)], [walkStart, place(0, 0, 1)],
      ...points.slice(1).map(point => [
        walkStart + walking * point.distance / end.distance,
        place(point.x - start.x, point.y - start.y, 1),
      ]),
      [hidden, place(dx + 10, dy, 0)],
      [duration, place(dx + 10, dy, 0)],
    ]);

    const workstationPoses = [[0, 'seated'], [yawn, 'yawn'], [stretch, 'stretch'], [standUp, 'idle'], [duration, 'idle']];
    for (const pose of scene.querySelectorAll('[data-workstation]')) {
      animate(pose, holdFrames(workstationPoses.map(([at, name]) => [at, Number(pose.dataset.workstation === name)])));
    }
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

    for (const [index, print] of prints.entries()) {
      const step = walkStart + walking * printDistances[index] / end.distance + 140;
      animate(print, [
        [0, { opacity: 0 }], [step - 100, { opacity: 0 }], [step, { opacity: .63 }],
        [arrival + 200, { opacity: .63 }], [done, { opacity: .25 }], [duration, { opacity: .25 }],
      ]);
    }

    const peeker = scene.querySelector('.chapter-peeker');
    animate(peeker, [
      [0, place(0, 0, 0)], [peek - 90, place(0, 0, 0)], [peek, place(0, 0, 1)],
      [done - 100, place(0, 0, 1)],
      [done, place(0, 0, 0)], [duration, place(0, 0, 0)],
    ]);
    const gestures = [
      [0, ''], [peek, 'low'], [peek + 130, 'rise'], [peek + 260, 'lean'],
      [greeting, 'wave-in'], [greeting + 190, 'wave-out'], [greeting + 380, 'wave-in'],
      [greeting + 570, 'wave-out'], [point - 120, 'lean'], [point, 'point'],
      [press - 130, 'press'], [press + 270, 'point'], [retreat, 'duck'],
      [retreat + 185, 'low'], [done, ''], [duration, ''],
    ];
    for (const pose of peeker.querySelectorAll('[data-gesture]')) {
      animate(pose, holdFrames(gestures.map(([at, name]) => [at, Number(pose.dataset.gesture === name)])));
    }
    animate(scene.querySelector('.chapter-greeting'), [
      [0, { opacity: 0 }], [greeting, { opacity: 0 }], [greeting + 105, { opacity: 1 }],
      [point - 150, { opacity: 1 }], [point, { opacity: 0 }], [duration, { opacity: 0 }],
    ]);

    // Lift the rock and its label together when the developer taps it.
    const rebound = [[press, 1], [press + 125, 1.115], [press + 285, 1], [press + 405, 1.054], [press + 565, 1]];
    animate(scene.querySelector('.chapter-stone-pop'), [
      [0, { opacity: 0, transform: 'none' }], [press - 1, { opacity: 0, transform: 'none' }],
      ...rebound.map(([at, scale]) => [at, { opacity: 1, transform: `scale(${scale})`, easing: 'ease-in-out' }]),
      [press + 650, { opacity: 0, transform: 'none' }], [duration, { opacity: 0, transform: 'none' }],
    ]);
    animate(scene.querySelector('.chapter-gate'), [
      [0, { transform: 'none' }],
      ...rebound.map(([at, scale]) => [at, {
        transform: `translateY(${(1 - scale) * 34}px) scale(${scale})`,
        easing: 'ease-in-out',
      }]),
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
