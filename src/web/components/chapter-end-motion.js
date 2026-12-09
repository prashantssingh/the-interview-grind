import { motionPreference } from '../app/motion.js';

const hold = 3000;
const walkSpeed = 90;
const frameTime = 230;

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
    const walkStart = 1150;
    const arrival = walkStart + walking;
    const hidden = arrival + 240;
    const peek = hidden + 1000;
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
      [0, place(0, 0, 1)], [walkStart, place(0, 0, 1)],
      [arrival, place(dx, dy, 1)], [hidden, place(dx + 10, dy, 0)],
      [hidden + 1, place(0, 0, 0)], [done - 1, place(0, 0, 0)], [done, place(0, 0, 1)],
      [duration, place(0, 0, 1)],
    ]);

    const steps = [...runner.querySelectorAll('[data-stride]')];
    animate(runner.querySelector('[data-standing]'), holdFrames([
      [0, 1], [walkStart, 0], [arrival, 1], [duration, 1],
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
        [0, { opacity: .16 }], [step - 100, { opacity: .16 }], [step, { opacity: .75 }],
        [arrival + 200, { opacity: .75 }], [done, { opacity: .16 }], [duration, { opacity: .16 }],
      ]);
    }

    // The button and the hand gripping its edge move together through the press and rebound.
    const buttonMotion = [
      [press - 85, 0], [press + 50, 4], [press + 180, 0],
      [press + 320, -5], [press + 435, 0], [press + 535, -3], [press + 665, 0],
    ];
    const peeker = scene.querySelector('.chapter-peeker');
    animate(peeker, [
      [0, place(0, 0, 0)], [peek - 90, place(0, 0, 0)], [peek, place(0, 0, 1)],
      ...buttonMotion.map(([at, y]) => [at, place(0, y, 1)]),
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
    animate(scene.querySelector('.chapter-greeting'), [
      [0, { opacity: 0, transform: 'translateY(3px) scale(.85)' }],
      [peek + 420, { opacity: 0, transform: 'translateY(3px) scale(.85)' }],
      [peek + 570, { opacity: 1, transform: 'none' }],
      [peek + 1130, { opacity: 1, transform: 'none' }],
      [peek + 1360, { opacity: 0, transform: 'translateY(2px)' }],
      [duration, { opacity: 0, transform: 'translateY(2px)' }],
    ]);

    animate(scene.querySelector('.chapter-gate'), [
      [0, { transform: 'none' }],
      ...buttonMotion.map(([at, y]) => [at, { transform: y ? `translateY(${y}px)` : 'none' }]),
      [duration, { transform: 'none' }],
    ]);

    const macPoses = [[0, 0, 7], [320, 0, 7], [550, -9, 13, 1.065], [900, -4, 9]];
    for (let ms = 1600; ms < arrival; ms += 1000) {
      macPoses.push([ms, macPoses.length % 2 ? -3 : -8, 9]);
    }
    macPoses.push([arrival + 450, 0, 7], [duration, 0, 7]);
    animate(scene.querySelector('.chapter-machine'), macPoses.map(([at, lift, turn, scale = 1]) => [at, {
      transform: `perspective(15rem) translateY(${lift}px) rotateY(${turn}deg) scale(${scale})`,
      easing: 'ease-in-out',
    }]));
    animate(scene.querySelector('.chapter-computer-shadow'), macPoses.map(([at, lift]) => [at, {
      transform: `scaleX(${1 + lift * .02})`,
      opacity: 1 + lift * .044,
      easing: 'ease-in-out',
    }]));

    const letters = [...scene.querySelectorAll('.eof-letters span')];
    const packets = [...scene.querySelectorAll('.eof-packet')];
    for (const [index, letter] of letters.entries()) {
      const delay = index * 130;
      animate(packets[index], [
        [0, { opacity: 0, transform: 'translateX(-.15em)' }],
        [delay, { opacity: 0, transform: 'translateX(-.15em)' }],
        [delay + 70, { opacity: 1 }],
        [delay + 245, { opacity: 1 }],
        [delay + 290, { opacity: 0, transform: 'translateX(1.75em)' }],
        [duration, { opacity: 0, transform: 'translateX(1.75em)' }],
      ]);
      animate(letter, [
        [0, { opacity: 0, transform: 'translateY(4px) scale(.65)' }],
        [200 + delay, { opacity: 0, transform: 'translateY(4px) scale(.65)' }],
        [400 + delay, { opacity: 1, transform: 'translateY(-1px) scale(1.2)' }],
        [570 + delay, { opacity: 1, transform: 'none' }],
        [1550 + delay, { opacity: 1, transform: 'none' }],
        [1810 + delay, { opacity: 0, transform: 'translateY(-4px) scale(.7)' }],
        [2110 + delay, { opacity: 1, transform: 'translateY(-3px) rotate(-12deg) scale(1.14)' }],
        [2370 + delay, { opacity: 1, transform: 'none' }],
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
