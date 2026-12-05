import chevron from 'lucide-react/dist/esm/icons/chevron-right.js';
import { LandmarkArt } from '../components/landmark-art.jsx';
import { Icon } from '../components/ui.jsx';
import { stops } from '../../data/curriculum.js';

export function OverviewPage() {
  return <div className="wrap overview">
    <header className="overview-head">
      <p className="eyebrow">Python interview prep</p>
      <h1 id="track-title" tabIndex={-1}>Choose a landmark</h1>
      <p>Start with Python Village to refresh the Python you’ll use in coding interviews.</p>
    </header>
    <nav aria-label="Track landmarks">
      <ol className="tiles" role="list">
        {stops.map((stop) => <li key={stop.id}>
          <a className="tile" id={`tile-${stop.id}`} href={`#/${stop.id}`}
            aria-labelledby={`tile-name-${stop.id}`} aria-describedby={`tile-topic-${stop.id} tile-count-${stop.id}`}>
            <LandmarkArt stopId={stop.id} className="tile-art" />
            <div className="tile-body">
              <h2 id={`tile-name-${stop.id}`}>{stop.name}</h2>
              <p className="tile-topic" id={`tile-topic-${stop.id}`}>{stop.topic}</p>
              <p className="tile-count" id={`tile-count-${stop.id}`}>
                {stop.concepts.length} {stop.concepts.length === 1 ? 'lesson' : 'lessons'}
                {stop.problems.length > 0 && ` · ${stop.problems.length} problems`}
              </p>
            </div>
            <Icon svg={chevron} />
          </a>
        </li>)}
      </ol>
    </nav>
  </div>;
}
