import { useState } from 'react';
import { walkthroughs } from '../../data/walkthroughs/walkthroughs.js';
import { Walkthrough } from '../features/walkthrough/walkthrough.jsx';
import { CodeExample } from './code-example.jsx';
import { Disclosure } from './disclosure.jsx';
import { ReadCard } from './read-card.jsx';
import { TreeComparison } from './tree-comparison.jsx';
import { CardHeading, RichText } from './ui.jsx';

export function Why({ id, points, label = 'Why it works' }) {
  return <Disclosure id={id} label={label} why>
    <ul>{points.map((point) => <RichText as="li" key={point}>{point}</RichText>)}</ul>
  </Disclosure>;
}

export function LessonPassage({ id, title, text, why, demo, examples, label, notes, treeComparison, handoff = false,
  editorId = id, editorLabel = title, footer, children }) {
  const hasSteps = Boolean(walkthroughs[demo]?.values.length);
  const [traversal, setTraversal] = useState(null);
  return <ReadCard id={id} title={title} className="concept-passage lesson-pair"
    bodyClassName={`lesson-pair-content${examples ? '' : ' lesson-pair-single'}`}>
    {(readControl) => <>
      <div className="passage-copy">
        {label && <p className="lesson-label">{label}</p>}
        <CardHeading id={id}>{title}</CardHeading>
        {text && <RichText>{text}</RichText>}
        {notes?.length > 0 && <ul className="passage-notes">
          {notes.map((note) => <RichText as="li" key={note}>{note}</RichText>)}
        </ul>}
        {children}
        {treeComparison && <TreeComparison run={traversal} />}
        {hasSteps && <Walkthrough name={demo} />}
        {why?.length > 0 && <Why id={`${id}-why`} points={why} />}
        {footer}
        <div className="passage-actions">{readControl}</div>
      </div>
      {examples && <CodeExample id={editorId} examples={examples} label={editorLabel} handoff={handoff} trace={hasSteps || treeComparison}
        onSelect={treeComparison ? (mode) => setTraversal({ mode }) : undefined} />}
    </>}
  </ReadCard>;
}
