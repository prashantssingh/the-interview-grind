import pause from 'lucide-react/dist/esm/icons/pause.js';
import play from 'lucide-react/dist/esm/icons/play.js';
import { useEffect, useRef, useState } from 'react';
import { Icon } from './ui.jsx';

const embeddedLandmarks = JSON.parse(document.getElementById('landmark-assets')?.textContent ?? '{}');

const landmarkScenes = {
  village: {
    ratio: 540 / 266,
    effect: 'fireworks',
    points: [[13, 22, 0], [79, 13, .22], [93, 33, .65], [31, 8, 1.16]],
  },
  meadows: {
    ratio: 564 / 384,
    effect: 'leaves',
    points: [[15, 47, 0], [86, 43, .15], [24, 59, .48], [78, 58, .76], [14, 61, 1.12], [92, 48, 1.24]],
  },
  foothills: {
    ratio: 900 / 399,
    effect: 'lanterns',
    points: [[33, 15, 0], [68, 16, .28]],
  },
  chainwood: {
    ratio: 900 / 984,
    effect: 'fireflies',
    points: [[23, 71, 0], [68, 62, .16], [34, 84, .49], [79, 80, .68], [14, 79, .9], [61, 88, 1.15]],
  },
  forest: {
    ratio: 900 / 894,
    effect: 'branches',
    points: [[49, 73, 0], [49, 61, .15], [42, 54, .28], [57, 54, .31], [32, 47, .49], [68, 46, .53], [76, 49, .72]],
  },
  isles: {
    ratio: 900 / 519,
    effect: 'ripples',
    points: [[19, 82, 0], [79, 81, .15], [38, 86, .52], [19, 82, .66], [79, 81, .81]],
  },
  highlands: {
    ratio: 900 / 673,
    effect: 'mist',
    points: [[14, 34, 0], [69, 25, .2], [47, 62, .52]],
  },
  ridge: {
    ratio: 900 / 816,
    effect: 'beacon',
    points: [[88, 11, 0], [88, 11, .28], [88, 11, .57]],
  },
  mountains: {
    ratio: 736 / 284,
    effect: 'snow',
    points: [[7, 7, .15], [22, -2, 0], [36, 13, .4], [53, 0, .64], [68, 9, .26], [81, 4, .5], [95, 17, .67],
      [13, 34, .51], [31, 24, .23], [45, 41, .81], [58, 29, .32], [75, 37, .89], [87, 24, .1]],
  },
};

export function landmarkSource(stopId, extension = 'png') {
  const filename = `cut-${stopId}.${extension}`;
  return embeddedLandmarks[filename] ?? `./landmarks/${filename}`;
}

export function LandmarkArt({ stopId, className }) {
  return <div className={className}>
    <img src={landmarkSource(stopId)} alt="" />
  </div>;
}

export function LandmarkTileArt({ stopId }) {
  const { ratio, effect, points } = landmarkScenes[stopId];
  return <div className="tile-art" aria-hidden="true">
    <div className="landmark-scene" data-effect={effect} style={{ '--art-ratio': ratio }}>
      <img src={landmarkSource(stopId)} alt="" draggable={false} />
      {points.map(([x, y, delay]) => <span key={`${x}-${y}-${delay}`} className="landmark-effect"
        style={{ '--x': `${x}%`, '--y': `${y}%`, '--delay': `${delay}s` }} />)}
    </div>
  </div>;
}

export function QuestScene({ questId, className, inside = false }) {
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const scene = useRef(null);
  const artId = inside ? `${questId}-interior` : questId;
  const action = paused ? 'Resume exploration animation' : 'Pause exploration animation';

  useEffect(() => {
    if (!inside) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(scene.current);
    return () => observer.disconnect();
  }, [inside]);

  return <div className={className}>
    <div className="quest-scene" ref={scene} aria-hidden="true" data-quest={questId} data-stage={inside ? 'inside' : 'entrance'}
      data-ready={ready || undefined} data-paused={inside && (paused || !visible) || undefined}>
      <img className="quest-scene-art" src={landmarkSource(artId)} alt="" onLoad={() => setReady(true)} />
      {inside ? <span className="quest-orb-glow" /> : <span className="quest-summon-ring" />}
      <span className="quest-traveler">
        <span className="quest-traveler-turn">
          {inside && <img className="quest-standing-frame" src={landmarkSource('quest-hero')} alt="" />}
          <span className="quest-stride">
            <img className="quest-idle-frame" src={landmarkSource('quest-hero')} alt="" />
            <img className="quest-step-frame" src={landmarkSource('quest-hero-step')} alt="" />
          </span>
          {inside && <img className="quest-peek-frame" src={landmarkSource('quest-hero-peek')} alt="" />}
        </span>
      </span>
    </div>
    {inside && ready && <button className="quest-animation-toggle" type="button" aria-label={action} title={action}
      onClick={() => setPaused((current) => !current)}><Icon svg={paused ? play : pause} /></button>}
  </div>;
}
