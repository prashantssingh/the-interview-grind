import { motionPreference } from '../app/motion.js';

const scooterSpeed = 320;
const parkingPoint = 5;
const eofStart = 1000;
const yawn = eofStart + 720;
const stretch = yawn + 720;
const standUp = stretch + 850;
const bagInHand = standUp + 460;
const walkStart = bagInHand + 150;
const bagTransferTime = 920;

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
    if (!points.at(-1).distance) return;
    const walker = scene.querySelector('.chapter-avatar');
    const parking = scene.querySelector('.chapter-parking');
    const bag = scene.querySelector('.chapter-bag-anchor');
    const laptopBag = bag.querySelector('.chapter-bag');
    const peeker = scene.querySelector('.chapter-peek');
    const stone = scene.querySelector('.chapter-stone');
    const avatarHeight = walker.querySelector('.chapter-peek-foot').offsetHeight;
    const scooterHeight = parking.querySelector('.chapter-scooter').offsetHeight;
    const mount = points[parkingPoint];
    const pointingX = stone.offsetLeft - avatarHeight * .48;
    const stopX = pointingX - avatarHeight * .8;
    const stopIndex = points.findIndex(point => point.x >= stopX);
    const [beforeStop, afterStop] = points.slice(stopIndex - 1, stopIndex + 1);
    const stopY = beforeStop.y + (afterStop.y - beforeStop.y) * (stopX - beforeStop.x) / (afterStop.x - beforeStop.x);
    const stop = { x: stopX, y: stopY, distance: beforeStop.distance + Math.hypot(stopX - beforeStop.x, stopY - beforeStop.y) };
    const end = { x: pointingX, y: stop.y + avatarHeight * .045 };
    const behindStone = { x: stone.offsetLeft + avatarHeight * .27, y: end.y - avatarHeight * .025 };
    const besideScooter = point => ({ x: point.x - avatarHeight * .55, y: point.y + avatarHeight * .025 });
    const loadSide = besideScooter(mount);
    const unloadSide = besideScooter(stop);
    const roomBag = { x: start.x + avatarHeight * .25, y: start.y + avatarHeight * .065 };

    const position = (target, point) => {
      target.style.left = `${point.x}px`;
      target.style.top = `${point.y}px`;
    };
    position(scene.querySelector('.chapter-avatar-start'), motionPreference.matches ? end : start);
    position(parking, motionPreference.matches ? stop : mount);
    position(bag, roomBag);
    position(scene.querySelector('.chapter-dialogue-anchor'), {
      x: end.x + avatarHeight * .38, y: end.y - avatarHeight * .76,
    });
    // Measure the grip up from the planted foot so the torso sits at the rider's height.
    position(peeker, { x: stone.offsetLeft + stone.offsetWidth * .044, y: behindStone.y - avatarHeight * .69 });
    if (motionPreference.matches) return;

    const approachPoints = points.slice(1, parkingPoint).filter(point => point.x < loadSide.x);
    const lastApproachPoint = approachPoints.at(-1) ?? start;
    const approachDistance = lastApproachPoint.distance + Math.hypot(loadSide.x - lastApproachPoint.x, loadSide.y - lastApproachPoint.y);
    const approach = Math.max(360, approachDistance / 155 * 1000);
    const atScooter = walkStart + approach;
    const openBeforeRide = atScooter + 140;
    const stow = openBeforeRide + 220;
    const stowed = stow + bagTransferTime;
    const closeBeforeRide = stowed + 220;
    const mounted = closeBeforeRide + 285;
    const byScooter = mounted + 205;
    const rideDistance = stop.distance - mount.distance;
    const rideTime = Math.max(710, rideDistance / scooterSpeed * 1000);
    const arrival = byScooter + rideTime;
    const hop = arrival + 90;
    const onFoot = hop + 270;
    const atStorage = onFoot + 240;
    const openAfterRide = atStorage + 100;
    const retrieve = openAfterRide + 220;
    const retrieved = retrieve + bagTransferTime;
    const closeAfterRide = retrieved + 220;
    const leaveScooter = closeAfterRide + 130;
    const behindSign = leaveScooter + Math.max(480, (behindStone.x - unloadSide.x) / 185 * 1000);
    const peek = behindSign + 225;
    const wave = peek + 390;
    const point = wave + 850;
    const tuck = point + 980;
    const stepBack = tuck + 330;
    const besideSign = stepBack + 475;
    const duration = besideSign + 460;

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

    const translate = (from, to) => `translate(${to.x - from.x}px, ${to.y - from.y}px)`;
    const place = (point, opacity = 1, easing = 'linear') => ({ transform: translate(start, point), opacity, easing });
    const route = animate(walker, [
      [0, place(start, 0)], [standUp - 1, place(start, 0)],
      [standUp, place(start)], [walkStart, place(start)],
      ...approachPoints.map(point => [
        walkStart + approach * point.distance / approachDistance, place(point),
      ]),
      [atScooter, place(loadSide)], [closeBeforeRide, place(loadSide, 1, 'ease-in-out')],
      [mounted, place(mount)],
      [byScooter, place(mount, 1, 'ease-in')],
      ...points.slice(parkingPoint + 1, stopIndex).map((point, index, ride) => [
        byScooter + rideTime * (point.distance - mount.distance) / rideDistance,
        place(point, 1, index === ride.length - 1 ? 'ease-out' : 'linear'),
      ]),
      [arrival, place(stop)], [onFoot, place(stop, 1, 'ease-in-out')],
      [atStorage, place(unloadSide)], [leaveScooter, place(unloadSide, 1, 'ease-in-out')],
      [behindSign, place(behindStone)], [stepBack, place(behindStone, 1, 'ease-in-out')],
      [besideSign, place(end)], [duration, place(end)],
    ]);
    route.onfinish = () => {
      finished = true;
      onFinished(true);
    };

    const workstationPoses = [[0, 'seated'], [yawn, 'yawn'], [stretch, 'stretch'], [standUp, 'idle'], [duration, 'idle']];
    for (const pose of scene.querySelectorAll('[data-workstation]')) {
      animate(pose, holdFrames(workstationPoses.map(([at, name]) => [at, Number(pose.dataset.workstation === name)])));
    }
    animate(walker.querySelector('.chapter-peek-foot'), holdFrames([
      [0, 0], [behindSign, 1], [stepBack, 0], [duration, 0],
    ]));
    const gait = ['walk-a', 'walk-pass', 'walk-b', 'walk-pass'];
    const carryingSteps = (start, finish, left = false) => Array.from({ length: Math.ceil((finish - start) / 105) },
      (_, index) => [start + index * 105, gait[index % gait.length], left]);
    const bagPoses = [
      [0, ''], [standUp, 'pick-up'], [bagInHand, 'carry'],
      ...carryingSteps(walkStart, atScooter), [atScooter, 'carry'],
      [stow, 'reach'], [stow + 330, 'reach-high'], [stow + 690, 'reach'], [mounted, ''],
      [onFoot, 'reach'], [retrieve + 250, 'reach-high'], [retrieve + 590, 'reach'], [retrieved, 'carry'],
      ...carryingSteps(leaveScooter, behindSign), [behindSign, ''],
      ...carryingSteps(stepBack, besideSign, true), [besideSign, ''], [duration, ''],
    ];
    for (const pose of walker.querySelectorAll('[data-bag-pose]')) {
      animate(pose, bagPoses.map(([at, name, left]) => [at, {
        opacity: Number(pose.dataset.bagPose === name),
        transform: `translateX(-50%) scaleX(${left ? -1 : 1})`,
        easing: 'step-end',
      }]));
    }
    animate(walker.querySelector('[data-scooter="ride"]'), holdFrames([
      [0, 0], [byScooter, 1], [hop, 0], [duration, 0],
    ]));
    animate(walker.querySelector('[data-scooter="dismount"]'), holdFrames([
      [0, 0], [mounted, 1], [byScooter, 0], [hop, 1], [onFoot, 0], [duration, 0],
    ]));
    animate(parking, [
      [0, { opacity: 1, transform: 'none', easing: 'step-end' }],
      [mounted, { opacity: 0, transform: 'none', easing: 'step-end' }],
      [onFoot, { opacity: 1, transform: translate(mount, stop) }],
      [duration, { opacity: 1, transform: translate(mount, stop) }],
    ]);
    const storage = [[0, 'parked'], [openBeforeRide, 'open'], [closeBeforeRide, 'parked'],
      [openAfterRide, 'open'], [closeAfterRide, 'parked'], [duration, 'parked']];
    for (const seat of parking.querySelectorAll('[data-storage]')) {
      animate(seat, holdFrames(storage.map(([at, name]) => [at, Number(seat.dataset.storage === name)])));
    }
    const carried = point => ({ x: point.x - avatarHeight * .07, y: point.y - avatarHeight * .15 });
    const moveBag = (point, opacity, width = 1, easing = 'ease-in-out') =>
      ({ transform: `${translate(roomBag, point)} scaleX(${width})`, opacity, easing });
    function transfer(scooter, side, startTime, loading) {
      // Locate the storage lip on the open-saddle sprite. As the bag lowers,
      // reveal only the part of it that is still above this edge.
      const rim = { x: scooter.x - scooterHeight * .215, y: scooter.y - scooterHeight * .412 };
      const raised = { x: rim.x, y: rim.y - avatarHeight * .06 };
      const lifting = { x: side.x + avatarHeight * .22, y: side.y - avatarHeight * .26 };
      const inside = { x: rim.x, y: rim.y + laptopBag.offsetHeight };
      const frames = [
        [0, carried(side), 1, 0], [210, lifting, .91, 0], [470, raised, .76, 0],
        [610, rim, .65, 0], [bagTransferTime, inside, .63, 100],
      ];
      if (!loading) frames.reverse();
      return frames.map(([time, point, width, clip]) => ({
        time: startTime + (loading ? time : bagTransferTime - time), point, width, clip,
      }));
    }
    const loading = transfer(mount, loadSide, stow, true);
    const unloading = transfer(stop, unloadSide, retrieve, false);
    const packed = loading.at(-1);
    animate(bag, [
      [0, moveBag(roomBag, 1, 1, 'step-end')],
      [standUp, moveBag(roomBag, 0, 1, 'step-end')],
      ...loading.map(({ time, point, width }) => [time, moveBag(point, 1, width, time === stowed ? 'step-end' : undefined)]),
      [stowed + 1, moveBag(packed.point, 0, packed.width, 'step-end')],
      ...unloading.map(({ time, point, width }) => [time, moveBag(point, 1, width, time === retrieved ? 'step-end' : undefined)]),
      [retrieved + 1, moveBag(carried(unloadSide), 0)], [duration, moveBag(carried(unloadSide), 0)],
    ]);
    animate(laptopBag, [
      [0, { clipPath: 'inset(0)' }],
      ...[...loading, ...unloading].map(({ time, clip }) =>
        [time, { clipPath: `inset(0 0 ${clip}% 0)`, easing: 'ease-in-out' }]),
      [duration, { clipPath: 'inset(0)' }],
    ]);
    animate(walker.querySelector('[data-finale="point"]'), holdFrames([
      [0, 0], [besideSign, 1], [duration, 1],
    ]));
    const tucked = `translateX(${avatarHeight * .48}px)`;
    animate(peeker, [
      [0, { transform: tucked }], [peek, { transform: tucked, easing: 'ease-out' }],
      [peek + 330, { transform: 'none' }], [tuck, { transform: 'none', easing: 'ease-in-out' }],
      [stepBack, { transform: tucked }], [duration, { transform: tucked }],
    ]);
    const peekingPoses = [
      [0, ''], [peek, 'lean'],
      [wave, 'wave-in'], [wave + 170, 'wave-out'], [wave + 340, 'wave-in'],
      [wave + 510, 'wave-out'], [point - 100, 'lean'], [point, 'point'],
      [tuck + 100, 'duck'], [stepBack, ''], [duration, ''],
    ];
    for (const frame of peeker.querySelectorAll('[data-peek]')) {
      animate(frame, holdFrames(peekingPoses.map(([at, pose]) => [at, Number(frame.dataset.peek === pose)])));
    }
    animate(scene.querySelector('[data-dialogue="wave"]'), [
      [0, { opacity: 0 }], [wave, { opacity: 0 }], [wave + 120, { opacity: 1 }],
      [point - 120, { opacity: 1 }], [point, { opacity: 0 }], [duration, { opacity: 0 }],
    ]);
    animate(scene.querySelector('[data-dialogue="point"]'), [
      [0, { opacity: 0 }], [point, { opacity: 0 }], [point + 140, { opacity: 1 }],
      [tuck - 110, { opacity: 1 }], [tuck, { opacity: 0 }], [duration, { opacity: 0 }],
    ]);
    animate(scene.querySelector('.chapter-stone-pulse'), [
      [0, { opacity: 0 }], [point, { opacity: 0 }], [point + 240, { opacity: 1 }], [duration, { opacity: 1 }],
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
