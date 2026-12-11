import ChevronRight from 'lucide-react/dist/esm/icons/chevron-right.js';
import Pause from 'lucide-react/dist/esm/icons/pause.js';
import Play from 'lucide-react/dist/esm/icons/play.js';
import RotateCcw from 'lucide-react/dist/esm/icons/rotate-ccw.js';
import { useEffect, useRef, useState } from 'react';
import { chapterEndMotion } from './chapter-end-motion.js';
import { landmarkSource } from './landmark-art.jsx';
import { Icon } from './ui.jsx';
import './chapter-end.css';

const roomTrail = landmarkSource('chapter-room-trail', 'jpg');
const trailEnd = landmarkSource('chapter-trail-end', 'jpg');
const peekFrames = [
  ['lean', 2, 317, 171], ['wave-in', 3, 317, 171], ['wave-out', 4, 322, 170],
  ['point', 5, 322, 170], ['duck', 7, 319, 170],
];
const bagPoses = ['walk-a', 'walk-pass', 'walk-b', 'carry', 'pick-up', 'reach', 'reach-high'];

function landmarkBackground(id) {
  return `url("${new URL(landmarkSource(id), document.baseURI).href}")`;
}

function PeekingAvatar() {
  return <div className="chapter-peek" aria-hidden="true">
    {peekFrames.map(([name, cell, gripX, gripY]) => {
      const x = Math.floor((cell % 4) * 1774 / 4);
      const y = Math.floor(cell / 4) * 443 + 52;
      return <span className="chapter-peek-frame" key={name} data-peek={name} style={{
        '--grip-x': -gripX / 364,
        '--grip-y': (52 - gripY) / 364,
        backgroundPosition: `${x / (1774 - 443) * 100}% ${y / (887 - 364) * 100}%`,
      }} />;
    })}
  </div>;
}

function ChapterLandscape() {
  return <div className="chapter-landscape" aria-hidden="true">
    <img className="chapter-background" src={roomTrail} alt="" draggable={false} />
    <img className="chapter-empty-room" src={landmarkSource('chapter-room-empty', 'jpg')} alt="" draggable={false} />
    <div className="chapter-trail">
      {Array.from({ length: 5 }, (_, index) => <div className="chapter-trail-strip" key={index}>
        <img src={roomTrail} alt="" draggable={false} />
      </div>)}
    </div>
    <img className="chapter-background chapter-background-end" src={roomTrail} alt="" draggable={false} />
    <img className="chapter-destination-ground" src={trailEnd} alt="" draggable={false} />
  </div>;
}

function Workstation() {
  return <div className="chapter-workstation" aria-hidden="true">
    {['idle', 'seated', 'yawn', 'stretch'].map(pose => <img className="chapter-workstation-art" key={pose}
      src={landmarkSource(pose === 'stretch' ? 'chapter-workstation-full-stretch' : `chapter-workstation-${pose}`)}
      data-workstation={pose} alt="" draggable={false} />)}
    <span className="chapter-mac-glow" />
    <div className="chapter-monitor" style={{ '--monitor-art': landmarkBackground('chapter-workstation-idle') }}>
      <span className="eof-display">
        <span className="chapter-screen-code">
          <span><b>def</b> end():</span>
          <span>{'  '}<b>pass</b></span>
          <span>&gt;&gt;&gt; ▪</span>
        </span>
        <span className="eof-packet" /><span className="eof-packet" /><span className="eof-packet" />
        <span className="eof-letters"><span>E</span><span>O</span><span>F</span></span>
      </span>
    </div>
  </div>;
}

export function ChapterEnd({ next }) {
  const scene = useRef(null);
  const playback = useRef(null);
  const motionToggle = useRef(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [finished, setFinished] = useState(false);
  const action = paused ? 'Resume chapter animation' : 'Pause chapter animation';

  useEffect(() => {
    const element = scene.current;
    const motion = chapterEndMotion(element, setFinished);
    playback.current = motion;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= .5), { threshold: .5 });
    observer.observe(element);
    return () => {
      observer.disconnect();
      motion.destroy();
    };
  }, []);

  useEffect(() => {
    playback.current?.setPlaying(visible && !paused);
  }, [paused, visible]);

  return <footer className="chapter-end">
    <div className="chapter-scene" ref={scene} data-playing={visible && !paused ? '' : undefined} style={{
      '--avatar-atlas': landmarkBackground('chapter-developer'),
      '--peek-atlas': landmarkBackground('chapter-gestures'),
      '--bag-atlas': landmarkBackground('chapter-bag-poses'),
      '--stone-art': landmarkBackground('chapter-next-stone'),
    }}>
      <div className="chapter-picture">
        <ChapterLandscape />
        <span className="chapter-stone-shadow" aria-hidden="true" />
        <Workstation />
        <div className="chapter-parking" aria-hidden="true">
          {['parked', 'open'].map(seat => <img className="chapter-scooter" key={seat}
            src={landmarkSource(`chapter-scooter-${seat}`)} data-storage={seat} alt="" draggable={false} />)}
        </div>
        <div className="chapter-bag-anchor" aria-hidden="true">
          <img className="chapter-bag" src={landmarkSource('chapter-bag')} alt="" draggable={false} />
        </div>
        <div className="chapter-avatar-start" aria-hidden="true">
          <span className="chapter-avatar">
            <span className="chapter-pose chapter-standing chapter-peek-foot" />
            {bagPoses.map((pose, index) => <span className="chapter-bag-pose" key={pose}
              data-bag-pose={pose} style={{ backgroundPositionX: `${index * 100 / (bagPoses.length - 1)}%` }} />)}
            {['ride', 'dismount'].map(pose => <img className="chapter-scooter" key={pose}
              src={landmarkSource(`chapter-scooter-${pose}`)} data-scooter={pose} alt="" draggable={false} />)}
            <img className="chapter-finale-pose" src={landmarkSource('chapter-point-with-bag')}
              data-finale="point" alt="" draggable={false} />
          </span>
        </div>
        <img className="chapter-doorframe" src={roomTrail} alt="" draggable={false} />
        <span className="chapter-stone-pulse" aria-hidden="true" />
        <img className="chapter-stone" src={landmarkSource('chapter-next-stone')} alt="" draggable={false} />
        <PeekingAvatar />
        <div className="chapter-dialogue-anchor" aria-hidden="true">
          <span className="chapter-dialogue">
            <span data-dialogue="wave">Hi!</span>
            <span data-dialogue="point">Click this</span>
          </span>
        </div>
      </div>
      <div className="chapter-exit">
        <a className="chapter-next" href={`#/${next?.id ?? ''}`}>
          <span className="chapter-gate" data-return={next ? undefined : ''}>
            {next && <img className="chapter-destination-art" src={landmarkSource(next.id)} alt="" draggable={false} />}
            <span className="chapter-next-copy">
              {next && <span className="chapter-next-label">Next chapter</span>}
              <strong>{next?.name ?? 'Return to the track'}</strong>
            </span>
            <Icon svg={ChevronRight} />
          </span>
        </a>
      </div>
      <div className="chapter-motion-controls">
        {finished && <button type="button" aria-label="Replay chapter animation" title="Replay chapter animation" onClick={() => {
          playback.current?.replay();
          setPaused(false);
          motionToggle.current?.focus();
        }}><Icon svg={RotateCcw} /></button>}
        <button type="button" ref={motionToggle} aria-label={action} title={action}
          onClick={() => setPaused(value => !value)}><Icon svg={paused ? Play : Pause} /></button>
      </div>
    </div>
  </footer>;
}
