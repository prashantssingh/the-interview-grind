import lock from 'lucide-react/dist/esm/icons/lock-keyhole.js';
import { village, villageTitles } from '../../data/curriculum.js';
import { getChapterPassages, getConceptContent, getVillagePassages } from '../../data/lesson-content.js';
import { villageLessons } from '../../data/village-lessons.js';
import { HashingLesson } from '../features/hashing/hashing-lesson.jsx';
import { ConceptDiagram } from './concept-diagram.jsx';
import { LessonPassage } from './lesson-passage.jsx';
import { openingParagraphs } from './opening-copy.js';
import { ReadCard } from './read-card.jsx';
import { Icon, RichText } from './ui.jsx';

function PrerequisiteLink() {
  const [firstLesson] = village.concepts;
  return <a className="prerequisite" href={`#/${village.id}/${firstLesson.id}`}>
    <Icon svg={lock} /> First: {villageTitles[firstLesson.id] ?? firstLesson.title}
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

function ChapterPassages({ concept, takeaway }) {
  return <>
    {getChapterPassages(concept).map(({ id, prerequisite, ...props }) => <LessonPassage key={id} id={id}
      {...props} footer={prerequisite ? <PrerequisiteLink /> : null} />)}
    <p className="practice-drill"><strong>Takeaway</strong> <RichText as="span">{takeaway}</RichText></p>
  </>;
}

function ConceptOpening({ concept, title, intro, diagram, frequencyMaps, treeExample }) {
  const paragraphs = openingParagraphs(concept.id, intro);
  return <header className="concept-opening" data-grouped={paragraphs.length > 1 || undefined}>
    <div className="card-head">
      <h3 id={concept.id} tabIndex={-1}>{title}</h3>
    </div>
    {paragraphs.length > 0 && <div className="concept-copy">
      {paragraphs.map((paragraph) => <RichText key={paragraph} className="concept-intro">{paragraph}</RichText>)}
    </div>}
    <ConceptDiagram diagram={diagram} frequencyMaps={frequencyMaps} treeExample={treeExample} />
  </header>;
}

export function ConceptCard({ stop, concept, optional }) {
  const isVillage = stop === village;
  const { copy, title, intro, hashing, treeExample, takeaway } = getConceptContent(stop, concept);
  return <article className="lesson-card reader-lesson" data-concept-id={concept.id}>
    <ConceptOpening concept={concept} title={title} intro={intro} diagram={copy.diagram}
      frequencyMaps={copy.frequencyMaps} treeExample={treeExample} />
    {!isVillage && <ChapterPassages concept={concept} takeaway={takeaway} />}
    {isVillage && (hashing ? <HashingLesson copy={copy}><VillagePassages concept={concept} start={2} /></HashingLesson> :
      copy.prompts ? <PracticePrompts id={concept.id} title={title} copy={copy} optional={optional} /> : <VillagePassages concept={concept} />)}
  </article>;
}
