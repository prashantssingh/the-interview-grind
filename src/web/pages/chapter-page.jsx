import { memo } from 'react';
import back from 'lucide-react/dist/esm/icons/arrow-left.js';
import chevron from 'lucide-react/dist/esm/icons/chevron-right.js';
import { ConceptCard } from '../components/concepts.jsx';
import { CourseIndex } from '../components/course-index.jsx';
import { LandmarkArt } from '../components/landmark-art.jsx';
import { ProblemSection } from '../components/problems.jsx';
import { Icon, SectionHeading } from '../components/ui.jsx';
import { practicePreview, stops, village, villageIntro, villageSections } from '../../data/curriculum.js';

function ChapterHeader({ stop }) {
  const isVillage = stop === village;
  const intro = isVillage ? villageIntro : [stop.intro];

  return <header className="lesson-header">
    <div className="lesson-heading">
      <p className="eyebrow">{isVillage ? 'Python refresher' : stop.topic}</p>
      <h1 id="lesson-title" tabIndex={-1}>{stop.name}</h1>
    </div>
    <div className="chapter-intro">{intro.map((paragraph) => <p className="intro" key={paragraph}>{paragraph}</p>)}</div>
    <LandmarkArt stopId={stop.id} className="chapter-art" />
  </header>;
}

function ChapterBridge({ stop }) {
  const next = stops[stops.indexOf(stop) + 1];
  return <footer className="lesson-bridge">
    <a href={`#/${next?.id ?? ''}`}>
      <span>
        {next && <span className="bridge-label">Next chapter</span>}
        <strong>{next?.name ?? 'Return to the track'}</strong>
      </span>
      <Icon svg={chevron} />
    </a>
  </footer>;
}

const ConceptSection = memo(function ConceptSection({ stop, group, readLessons, onToggleRead }) {
  return <section className="lesson-section" id={group && `panel-${group.id}`} aria-labelledby={group?.id ?? 'concepts'}>
    <SectionHeading id={group?.id ?? 'concepts'}>{group?.title ?? 'Concepts'}</SectionHeading>
    {(group?.concepts ?? stop.concepts).map((concept) => <ConceptCard key={concept.id} stop={stop}
      concept={concept} optional={group?.optional} readLessons={readLessons} onToggleRead={onToggleRead} />)}
  </section>;
});

export function ChapterPage({ route: { stop, page, indexSection }, readLessons, onToggleRead }) {
  const isVillage = stop === village;
  const group = isVillage ? villageSections.find(({ id }) => id === page) : undefined;
  const showProblems = !isVillage || page === 'problems';

  return <div className="wrap lesson" data-stop={stop.id}>
    <a className="back-link" href="#/"><Icon svg={back} /> Back to track</a>
    <div className="workspace">
      <CourseIndex stop={stop} current={indexSection} readLessons={readLessons} />
      <div className="reader">
        <ChapterHeader stop={stop} />
        <div key={page ?? stop.id}>
          {(!isVillage || group) && <ConceptSection stop={stop} group={group}
            readLessons={readLessons} onToggleRead={onToggleRead} />}
          {showProblems && <>
            <ProblemSection problems={isVillage ? practicePreview : stop.problems} prefix={stop.id} preview={isVillage} />
            <ChapterBridge stop={stop} />
          </>}
        </div>
      </div>
    </div>
  </div>;
}
