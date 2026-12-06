import { walkthroughs } from '../../data/walkthroughs/walkthroughs.js';
import { Walkthrough } from '../features/walkthrough/walkthrough.jsx';
import { CodeExample } from './code-example.jsx';
import { Disclosure } from './disclosure.jsx';
import { ReadCard } from './read-card.jsx';
import { RichText } from './ui.jsx';

export function Why({ id, points, label = 'Why it works' }) {
  return <Disclosure id={id} label={label} why>
    <ul>{points.map((point) => <RichText as="li" key={point}>{point}</RichText>)}</ul>
  </Disclosure>;
}

export function LessonPassage({ id, title, text, why, demo, examples, label, handoff = false, editorId = id, editorLabel = title, footer, children }) {
  const hasSteps = Boolean(walkthroughs[demo]?.values.length);
  return <ReadCard id={id} title={title} className="concept-passage lesson-pair"
    bodyClassName={`lesson-pair-content${examples ? '' : ' lesson-pair-single'}`}>
    {(readControl) => <>
      <div className="passage-copy">
        {label && <p className="lesson-label">{label}</p>}
        <h4 id={id}>{title}</h4>
        {text && <RichText>{text}</RichText>}
        {children}
        {hasSteps && <Walkthrough name={demo} />}
        {why?.length > 0 && <Why id={`${id}-why`} points={why} />}
        {footer}
        <div className="passage-actions">{readControl}</div>
      </div>
      {examples && <CodeExample id={editorId} examples={examples} label={editorLabel} handoff={handoff} trace={hasSteps} />}
    </>}
  </ReadCard>;
}
