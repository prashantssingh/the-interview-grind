import { memo } from 'react';
import back from 'lucide-react/dist/esm/icons/arrow-left.js';
import chevron from 'lucide-react/dist/esm/icons/chevron-right.js';
import { ConceptCard } from '../components/concepts.jsx';
import { CourseIndex } from '../components/course-index.jsx';
import { LandmarkArt } from '../components/landmark-art.jsx';
import { ProblemSection } from '../components/problems.jsx';
import { Icon, RichText, SectionHeading } from '../components/ui.jsx';
import { chapterOpenings } from '../../data/chapter-openings.js';
import { practicePreview, stops, village, villageSections } from '../../data/curriculum.js';

function ChapterHeader({ stop, page }) {
  const isVillage = stop === village;
  const { intro, basics } = chapterOpenings[page ?? stop.id];

  return <header className="lesson-header">
    <div className="lesson-heading">
      <p className="eyebrow">{isVillage ? 'Python refresher' : stop.topic}</p>
      <h1 id="lesson-title" tabIndex={-1}>{stop.name}</h1>
    </div>
    <div className="chapter-intro">
      <p className="intro">{intro}</p>
      <div className="chapter-basics">
        <h2>Things to know</h2>
        <ul>{basics.map((item) => <RichText as="li" key={item}>{item}</RichText>)}</ul>
      </div>
    </div>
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

const ConceptSection = memo(function ConceptSection({ stop, group }) {
  return <section className="lesson-section" id={`panel-${group.id}`} aria-labelledby={group.id}>
    <SectionHeading id={group.id} section={stop === village ? group.id : 'concepts'}>{group.title}</SectionHeading>
    {group.concepts.map((concept) => <ConceptCard key={concept.id} stop={stop}
      concept={concept} optional={group.optional} />)}
  </section>;
});

export function ChapterPage({ route: { stop, page, indexSection }, readLessons }) {
  const isVillage = stop === village;
  const groups = isVillage ? villageSections.filter(({ id }) => id === page) : stop.groups;
  const showProblems = !isVillage || page === 'problems';

  return <div className="wrap lesson" data-stop={stop.id}>
    <a className="back-link" href="#/"><Icon svg={back} /> Back to track</a>
    <div className="workspace">
      <CourseIndex stop={stop} current={indexSection} readLessons={readLessons} />
      <div className="reader">
        <ChapterHeader stop={stop} page={page} />
        <div key={page ?? stop.id}>
          {groups.map((group) => <ConceptSection key={group.id} stop={stop} group={group} />)}
          {showProblems && <>
            <ProblemSection problems={isVillage ? practicePreview : stop.problems} prefix={stop.id} preview={isVillage} />
            <ChapterBridge stop={stop} />
          </>}
        </div>
      </div>
    </div>
  </div>;
}
