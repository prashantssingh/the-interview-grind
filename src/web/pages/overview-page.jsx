import chevron from 'lucide-react/dist/esm/icons/chevron-right.js';
import { LandmarkTileArt, QuestScene } from '../components/landmark-art.jsx';
import { CardHeading, Icon } from '../components/ui.jsx';
import { stops } from '../../data/curriculum.js';
import { ultimateQuests } from '../../data/ultimate-quests.js';

function OverviewTile({ id, name, topic, count, quest, heading = 'h2' }) {
  const titleId = `tile-name-${id}`;
  const topicId = `tile-topic-${id}`;
  const countId = `tile-count-${id}`;

  return <li>
    <a className="tile reader-card" id={`tile-${id}`} href={`#/${id}`} data-quest={quest ? id : undefined}
      aria-labelledby={titleId} aria-describedby={`${topicId} ${countId}`}>
      {quest ? <QuestScene questId={id} className="tile-art" /> : <LandmarkTileArt stopId={id} />}
      <div className="tile-body">
        <CardHeading as={heading} className="tile-title" id={titleId}>{name}</CardHeading>
        <p className="tile-topic" id={topicId}>{topic}</p>
        <p className="tile-count" id={countId}>{count}</p>
      </div>
      <Icon svg={chevron} />
    </a>
  </li>;
}

export function OverviewPage() {
  return <div className="wrap overview">
    <header className="overview-head">
      <p className="eyebrow">Python interview prep</p>
      <h1 id="track-title" tabIndex={-1}>Choose a landmark</h1>
      <p>Start with Python Village to refresh the Python you’ll use in coding interviews.</p>
    </header>
    <nav aria-label="Track landmarks">
      <ol className="tiles" role="list">
        {stops.map(({ id, name, topic, concepts, problems }) => {
          const lessons = `${concepts.length} ${concepts.length === 1 ? 'lesson' : 'lessons'}`;
          const count = problems.length ? `${lessons} · ${problems.length} problems` : lessons;
          return <OverviewTile key={id} id={id} name={name} topic={topic} count={count} />;
        })}
      </ol>
    </nav>
    <nav className="overview-quests" aria-labelledby="overview-quests-title">
      <h2 id="overview-quests-title">Ultimate quests</h2>
      <ol className="tiles" role="list">
        {ultimateQuests.map(({ id, name, topic, problemCount }) => <OverviewTile key={id}
          id={id} name={name} topic={topic} count={`${problemCount} problems`} quest heading="h3" />)}
      </ol>
    </nav>
  </div>;
}
