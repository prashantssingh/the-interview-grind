import bookmark from 'lucide-react/dist/esm/icons/bookmark.js';
import lightbulb from 'lucide-react/dist/esm/icons/lightbulb.js';
import { village, villageTitles } from '../../data/curriculum.js';
import { firstProgram } from '../../data/first-program.js';
import { getChapterPassages, getConceptContent, getVillagePassages } from '../../data/lesson-content.js';
import { villageLessons } from '../../data/village-lessons.js';
import { FirstProgramPassage } from '../features/first-program/first-program-passage.jsx';
import { HashingLesson } from '../features/hashing/hashing-lesson.jsx';
import { ConceptDiagram } from './concept-diagram.jsx';
import { LessonPassage } from './lesson-passage.jsx';
import { ReadCard } from './read-card.jsx';
import { CardHeading, Icon, RichText } from './ui.jsx';

function RecommendedReading() {
  const [firstLesson] = village.concepts;
  return <a className="recommended-reading" href={`#/${village.id}/${firstLesson.id}`}>
    <Icon svg={bookmark} /> Recommended reading · {villageTitles[firstLesson.id] ?? firstLesson.title}
  </a>;
}

function VillagePassages({ concept, start = 0 }) {
  const { drill } = villageLessons[concept.id];
  return <>
    {getVillagePassages(concept, start).map(({ id, ...props }) => <LessonPassage key={id} id={id} {...props} />)}
    {drill && <RichText className="practice-drill">{drill}</RichText>}
  </>;
}

function PracticePrompts({ id, title, copy: { intro, prompts, drill }, optional }) {
  return <ReadCard id={`${id}-prompts`} headingId={id} title={title} className="practice-card" bodyClassName="passage-copy lesson-prompts">
    {(readControl) => <>
      {optional && <p className="optional-drill">This drill is optional.</p>}
      <RichText>{intro}</RichText>
      <ol className="practice-prompts">{prompts.map(({ text }) => <li key={text}><RichText>{text}</RichText></li>)}</ol>
      {drill && <RichText className="practice-drill">{drill}</RichText>}
      {readControl}
    </>}
  </ReadCard>;
}

function Takeaway({ id, text, heading = 'h4', plain = false }) {
  return <aside className="lesson-takeaway" aria-labelledby={id} data-plain={plain || undefined}>
    {!plain && <Icon svg={lightbulb} />}
    <div>
      <CardHeading as={heading} id={id} detail>Takeaway</CardHeading>
      {[text].flat().map(paragraph => <RichText key={paragraph}>{paragraph}</RichText>)}
    </div>
  </aside>;
}

function ChapterPassages({ concept, takeaway }) {
  return <>
    {getChapterPassages(concept).map(({ id, recommended, ...props }) => <LessonPassage key={id} id={id}
      {...props} footer={recommended ? <RecommendedReading /> : null} />)}
    <Takeaway id={`${concept.id}-takeaway`} text={takeaway} />
  </>;
}

function ConceptOpening({ concept, title, intro, diagram, frequencyMaps }) {
  const paragraphs = [intro].flat().filter(Boolean);
  return <header className="concept-opening">
    <div className="card-head">
      <h3 id={concept.id} tabIndex={-1}>{title}</h3>
    </div>
    {paragraphs.length > 0 && <div className="concept-copy">
      {paragraphs.map((paragraph) => <RichText key={paragraph} className="concept-intro">{paragraph}</RichText>)}
    </div>}
    <ConceptDiagram diagram={diagram} frequencyMaps={frequencyMaps} />
  </header>;
}

export function ConceptCard({ stop, concept, optional }) {
  if (concept === firstProgram) return <article className="lesson-card reader-lesson" data-concept-id={concept.id} data-optional-entry>
    <ConceptOpening concept={concept} title={concept.title} intro={concept.intro} />
    {concept.passages.map((passage) => <FirstProgramPassage key={passage.id} passage={passage}>
      <Takeaway id={`${passage.id}-takeaway`} text={passage.takeaway} heading="h5" plain />
    </FirstProgramPassage>)}
  </article>;
  const isVillageLesson = stop === village && !concept.passages;
  const { copy, title, intro, hashing, takeaway } = getConceptContent(stop, concept);
  return <article className="lesson-card reader-lesson" data-concept-id={concept.id}>
    <ConceptOpening concept={concept} title={title} intro={intro} diagram={copy.diagram}
      frequencyMaps={copy.frequencyMaps} />
    {!isVillageLesson && <ChapterPassages concept={concept} takeaway={takeaway} />}
    {isVillageLesson && (hashing ? <HashingLesson copy={copy}><VillagePassages concept={concept} start={2} /></HashingLesson> :
      copy.prompts ? <PracticePrompts id={concept.id} title={title} copy={copy} optional={optional} /> : <VillagePassages concept={concept} />)}
  </article>;
}
