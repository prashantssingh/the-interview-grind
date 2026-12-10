import { motionPreference } from '../app/motion.js';

const walkSpeed = 125;
const frameTime = 140;
const eofStart = 1000;
const yawn = eofStart + 720;
const stretch = yawn + 720;
const standUp = stretch + 780;
const upright = standUp + 250;
const walkStart = upright + 220;

// Coordinates on the cropped illustration, split where the flexible trail starts and ends.
const roomTrail = [
  [550, 548], [582, 580], [651, 596], [732, 599], [841, 652], [975, 640],
  [1107, 602], [1200, 562],
];
const middleTrail = [
  [1200, 562], [1230, 550], [1408, 548], [1600, 534], [1840, 532],
  [2050, 542], [2270, 527], [2320, 522],
];

function trailLayout(picture) {
  const { width, height } = picture.getBoundingClientRect();
  const artWidth = picture.querySelector('.chapter-background').getBoundingClientRect().width;
  const strips = [...picture.querySelectorAll('.chapter-trail-strip')].filter(strip => strip.offsetWidth);
  const points = [];

  function addPoint(x, y) {
    const point = { x, y: y * height / 790, distance: 0 };
    const previous = points.at(-1);
    if (previous) point.distance = previous.distance + Math.hypot(point.x - previous.x, point.y - previous.y);
    points.push(point);
  }

  for (const [x, y] of roomTrail) addPoint(x * artWidth / 2986, y);
  let offset = points.at(-1).x;
  for (const [index, strip] of strips.entries()) {
    const stripWidth = strip.getBoundingClientRect().width;
    const mirrored = index % 2 === 1;
    const trail = mirrored ? middleTrail.slice().reverse() : middleTrail;
    for (const [x, y] of trail.slice(1)) {
      const progress = (mirrored ? 2320 - x : x - 1200) / 1120;
      addPoint(offset + progress * stripWidth, y);
    }
    offset += stripWidth;
  }
  addPoint(width - (2986 - 2368) * artWidth / 2986, 515);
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

export function chapterEndMotion(scene, onFinished) {
  let effects = [];
  let playing = false;
  let finished = false;

  function setPlaying(value) {
    playing = value;
    if (finished) return;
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
    position(scene.querySelector('.chapter-walk-start'), motionPreference.matches ? end : start);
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
    const greeting = arrival + 180;
    const point = greeting + 900;
    const press = point + 190;
    const duration = press + 850;

    const resumeAt = finished ? duration : Math.min(time, duration);
    function animate(target, frames) {
      const effect = target.animate(frames.map(([ms, frame]) => ({ ...frame, offset: ms / duration })), {
        duration, fill: 'both',
      });
      effect.pause();
      effect.currentTime = resumeAt;
      effects.push(effect);
      return effect;
    }

    const place = (x, y, opacity) => ({ transform: `translate(${x}px, ${y}px)`, opacity });
    const route = animate(runner, [
      [0, place(0, 0, 0)], [standUp - 1, place(0, 0, 0)],
      [standUp, place(0, 0, 1)], [walkStart, place(0, 0, 1)],
      ...points.slice(1, -1).map(point => [
        walkStart + walking * point.distance / end.distance,
        place(point.x - start.x, point.y - start.y, 1),
      ]),
      [arrival, place(dx, dy, 1)], [duration, place(dx, dy, 1)],
    ]);
    route.onfinish = () => {
      finished = true;
      onFinished(true);
    };

    const workstationPoses = [[0, 'seated'], [yawn, 'yawn'], [stretch, 'stretch'], [standUp, 'idle'], [duration, 'idle']];
    for (const pose of scene.querySelectorAll('[data-workstation]')) {
      animate(pose, holdFrames(workstationPoses.map(([at, name]) => [at, Number(pose.dataset.workstation === name)])));
    }
    animate(runner.querySelector('[data-rising]'), holdFrames([[0, 0], [standUp, 1], [upright, 0], [duration, 0]]));
    const steps = [...runner.querySelectorAll('[data-stride]')];
    animate(runner.querySelector('[data-standing]'), holdFrames([
      [0, 0], [upright, 1], [walkStart, 0], [arrival, 1], [greeting, 0], [duration, 0],
    ]));
    animate(runner.querySelector('[data-finale="wave"]'), holdFrames([
      [0, 0], [greeting, 1], [point, 0], [duration, 0],
    ]));
    animate(runner.querySelector('[data-finale="point"]'), holdFrames([
      [0, 0], [point, 1], [duration, 1],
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
        [arrival + 200, { opacity: .63 }], [duration, { opacity: .25 }],
      ]);
    }

    animate(runner.querySelector('[data-dialogue="greeting"]'), [
      [0, { opacity: 0 }], [greeting, { opacity: 0 }], [greeting + 105, { opacity: 1 }],
      [point - 150, { opacity: 1 }], [point, { opacity: 0 }], [duration, { opacity: 0 }],
    ]);
    animate(runner.querySelector('[data-dialogue="prompt"]'), [
      [0, { opacity: 0 }], [point, { opacity: 0 }], [point + 105, { opacity: 1 }], [duration, { opacity: 1 }],
    ]);

    // Lift the rock and its label together as the developer points it out.
    const rebound = [[press, 1], [press + 125, 1.115], [press + 285, 1], [press + 405, 1.054], [press + 565, 1]];
    animate(scene.querySelector('.chapter-stone-pop'), [
      [0, { transform: 'none' }],
      ...rebound.map(([at, scale]) => [at, { transform: `scale(${scale})`, easing: 'ease-in-out' }]),
      [duration, { transform: 'none' }],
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

    if (playing && !finished) effects.forEach(effect => {
      effect.startTime = document.timeline.currentTime - resumeAt;
    });
  }

  function updateMotionPreference() {
    finished = false;
    onFinished(false);
    update();
  }

  const resize = new ResizeObserver(update);
  resize.observe(scene);
  motionPreference.addEventListener('change', updateMotionPreference);
  update();

  return {
    setPlaying,
    replay() {
      finished = false;
      onFinished(false);
      for (const effect of effects) effect.currentTime = 0;
      setPlaying(playing);
    },
    destroy() {
      resize.disconnect();
      motionPreference.removeEventListener('change', updateMotionPreference);
      effects.forEach(effect => effect.cancel());
    },
  };
}
