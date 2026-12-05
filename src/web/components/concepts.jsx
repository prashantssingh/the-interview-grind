import check from 'lucide-react/dist/esm/icons/check.js';
import lock from 'lucide-react/dist/esm/icons/lock-keyhole.js';
import { village, villageTitles } from '../../data/curriculum.js';
import { getChapterPassages, getConceptContent, getVillagePassages } from '../../data/lesson-content.js';
import { villageLessons } from '../../data/village-lessons.js';
import { HashingLesson } from '../features/hashing/hashing-lesson.jsx';
import { ConceptDiagram } from './concept-diagram.jsx';
import { LessonPassage } from './lesson-passage.jsx';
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

function PracticePrompts({ copy: { intro, prompts, drill }, optional }) {
  return <div className="passage-copy lesson-prompts">
    {optional && <p className="optional-drill">This drill is optional.</p>}
    <RichText>{intro}</RichText>
    <ol className="practice-prompts">{prompts.map(({ text }) => <li key={text}><RichText>{text}</RichText></li>)}</ol>
    {drill && <RichText className="practice-drill">{drill}</RichText>}
  </div>;
}

function ChapterPassages({ concept, takeaway }) {
  return <>
    {getChapterPassages(concept).map(({ id, prerequisite, ...props }) => <LessonPassage key={id} id={id}
      {...props} footer={prerequisite ? <PrerequisiteLink /> : null} />)}
    <p className="practice-drill"><strong>Takeaway</strong> <RichText as="span">{takeaway}</RichText></p>
  </>;
}

function ConceptOpening({ concept, title, intro, diagram, treeExample, read }) {
  return <header className="concept-opening">
    <div className="card-head">
      <h3 id={concept.id} tabIndex={-1}>{title}</h3>
      <div className="card-labels">
        {read === undefined ? <span className="problem-xp">{concept.xp} XP</span> :
          <span className="read-status" hidden={!read}><Icon svg={check} /> Read</span>}
      </div>
    </div>
    {intro && <RichText className="concept-intro">{intro}</RichText>}
    <ConceptDiagram diagram={diagram} treeExample={treeExample} />
  </header>;
}

export function ConceptCard({ stop, concept, optional, readLessons, onToggleRead }) {
  const isVillage = stop === village;
  const { copy, title, intro, hashing, treeExample, takeaway } = getConceptContent(stop, concept);
  const read = isVillage ? readLessons.has(concept.id) : undefined;

  return <article className="lesson-card reader-lesson" data-concept-id={concept.id} data-read={read ? '' : undefined}>
    <ConceptOpening concept={concept} title={title} intro={intro} diagram={copy.diagram} treeExample={treeExample} read={read} />
    {!isVillage && <ChapterPassages concept={concept} takeaway={takeaway} />}
    {isVillage && (hashing ? <HashingLesson copy={copy}><VillagePassages concept={concept} start={2} /></HashingLesson> :
      copy.prompts ? <PracticePrompts copy={copy} optional={optional} /> : <VillagePassages concept={concept} />)}
    {isVillage && <footer className="lesson-footer">
      <button className="button read-button" type="button" data-read-lesson={concept.id}
        aria-label={`Mark as ${read ? 'unread' : 'read'} (${title})`} onClick={() => onToggleRead(concept.id)}>
        Mark as {read ? 'unread' : 'read'}
      </button>
    </footer>}
  </article>;
}
