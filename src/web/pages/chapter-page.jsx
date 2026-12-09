import { memo } from 'react';
import { ChapterEnd } from '../components/chapter-end.jsx';
import { ConceptCard } from '../components/concepts.jsx';
import { CourseIndex } from '../components/course-index.jsx';
import { LandmarkArt } from '../components/landmark-art.jsx';
import { ProblemSection } from '../components/problems.jsx';
import { RichText, SectionHeading } from '../components/ui.jsx';
import { chapterOpenings } from '../../data/chapter-openings.js';
import { practicePreview, stops, village, villageSections } from '../../data/curriculum.js';

function ChapterNotes({ opening, as: Heading = 'h2' }) {
  return <>
    <p className="intro">{opening.intro}</p>
    <div className="chapter-basics">
      <Heading className="chapter-basics-title">Things to know</Heading>
      <ul>{opening.basics.map((item) => <RichText as="li" key={item}>{item}</RichText>)}</ul>
    </div>
  </>;
}

function ChapterHeader({ stop }) {
  const isVillage = stop === village;

  return <header className="lesson-header reader-opening">
    <div className="lesson-heading">
      <p className="eyebrow">{isVillage ? 'Python refresher' : stop.topic}</p>
      <h1 id="lesson-title" tabIndex={-1}>{stop.name}</h1>
    </div>
    <div className="chapter-intro"><ChapterNotes opening={chapterOpenings[isVillage ? 'foundations' : stop.id]} /></div>
    <LandmarkArt stopId={stop.id} className="chapter-art" />
  </header>;
}

function SectionNotes({ id }) {
  return <div className="section-notes"><ChapterNotes opening={chapterOpenings[id]} as="h3" /></div>;
}

const ConceptSection = memo(function ConceptSection({ stop, group }) {
  return <section className="lesson-section" id={`panel-${group.id}`} aria-labelledby={group.id}>
    <SectionHeading id={group.id} section={stop === village ? group.id : 'concepts'}>{group.title}</SectionHeading>
    {stop === village && group.id !== 'foundations' && <SectionNotes id={group.id} />}
    {group.concepts.map((concept) => <ConceptCard key={concept.id} stop={stop}
      concept={concept} optional={group.optional} />)}
  </section>;
});

export function ChapterPage({ route, readLessons }) {
  const { stop } = route;
  const isVillage = stop === village;
  const groups = isVillage ? villageSections : stop.groups;
  const next = stops[stops.indexOf(stop) + 1];

  return <div className="wrap lesson" data-stop={stop.id}>
    <div className="workspace">
      <CourseIndex route={route} readLessons={readLessons} />
      <div className="reader">
        <ChapterHeader stop={stop} />
        <div key={stop.id}>
          {groups.map((group) => <ConceptSection key={group.id} stop={stop} group={group} />)}
          <ProblemSection problems={isVillage ? practicePreview : stop.problems} prefix={stop.id} preview={isVillage}>
            {isVillage && <SectionNotes id="problems" />}
          </ProblemSection>
          <ChapterEnd name={stop.name} next={next} />
        </div>
      </div>
    </div>
  </div>;
}
