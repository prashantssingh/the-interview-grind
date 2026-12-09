import ChevronRight from 'lucide-react/dist/esm/icons/chevron-right.js';
import Pause from 'lucide-react/dist/esm/icons/pause.js';
import Play from 'lucide-react/dist/esm/icons/play.js';
import { useEffect, useRef, useState } from 'react';
import { chapterEndMotion } from './chapter-end-motion.js';
import { landmarkSource } from './landmark-art.jsx';
import { Icon } from './ui.jsx';
import './chapter-end.css';

const [atlasWidth, atlasHeight] = [1774, 887];
const standing = [92, 455, 260, 421];
const walk = [92, 535, 978, 1422].map(x => [x, 9, 260, 414]);
const roomTrail = landmarkSource('chapter-room-trail', 'jpg');
const trailEnd = landmarkSource('chapter-trail-end', 'jpg');
// Align each gesture's gripping fingers with the left edge of the next-chapter link.
const gestures = [
  ['low', 351, 178], ['rise', 351, 178], ['lean', 317, 171], ['wave-in', 317, 171],
  ['wave-out', 322, 170], ['point', 322, 170], ['press', 319, 170], ['duck', 319, 170],
];
const gestureTop = 52;

function AvatarPose({ frame: [x, y, width, height], grip, ...props }) {
  return <span className="chapter-pose" {...props} style={{
    '--pose-ratio': width / height,
    '--grip-x': grip && -grip[0] / height,
    '--grip-y': grip && -grip[1] / height,
    backgroundSize: `${atlasWidth / width * 100}% ${atlasHeight / height * 100}%`,
    backgroundPosition: `${x / (atlasWidth - width) * 100}% ${y / (atlasHeight - height) * 100}%`,
  }} />;
}

function PeekingAvatar() {
  return <div className="chapter-peek-window" aria-hidden="true">
    <div className="chapter-peeker">
      {gestures.map(([name, gripX, gripY], index) => <AvatarPose key={name}
        frame={[Math.floor(index % 4 * atlasWidth / 4), Math.floor(index / 4) * 443 + gestureTop, 443, 364]}
        grip={[gripX, gripY - gestureTop]} data-gesture={name} />)}
    </div>
    <span className="chapter-greeting">Hi!</span>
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
      src={landmarkSource(`chapter-workstation-${pose}`)} data-workstation={pose} alt="" draggable={false} />)}
    <span className="chapter-mac-glow" />
    <div className="chapter-monitor">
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
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const action = paused ? 'Resume chapter animation' : 'Pause chapter animation';

  useEffect(() => {
    const element = scene.current;
    const motion = chapterEndMotion(element);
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
    <div className="chapter-scene" ref={scene} style={{
      '--avatar-atlas': `url("${landmarkSource('chapter-developer')}")`,
      '--gesture-atlas': `url("${landmarkSource('chapter-gestures')}")`,
    }}>
      <div className="chapter-picture">
        <ChapterLandscape />
        <Workstation />
        <div className="chapter-footprints" aria-hidden="true">
          {Array.from({ length: 19 }, (_, index) => <span className="chapter-print" key={index} />)}
        </div>
        <div className="chapter-walk-start" aria-hidden="true">
          <span className="chapter-walker">
            <img className="chapter-rise" src={landmarkSource('chapter-rise')} data-rising alt="" draggable={false} />
            <AvatarPose frame={standing} data-standing />
            {walk.map(frame => <AvatarPose key={frame[0]} frame={frame} data-stride />)}
          </span>
        </div>
        <img className="chapter-doorframe" src={roomTrail} alt="" draggable={false} />
        <div className="chapter-stone-pop" aria-hidden="true">
          <img className="chapter-stone" src={trailEnd} alt="" draggable={false} />
        </div>
        <PeekingAvatar />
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
      <button type="button" className="chapter-motion-toggle" onClick={() => setPaused(value => !value)}
        aria-label={action} title={action}><Icon svg={paused ? Play : Pause} /></button>
    </div>
  </footer>;
}
