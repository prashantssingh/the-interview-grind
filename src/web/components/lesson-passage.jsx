import { Walkthrough } from '../features/walkthrough/walkthrough.jsx';
import { CodeExample } from './code-example.jsx';
import { Disclosure } from './disclosure.jsx';
import { RichText } from './ui.jsx';

export function Why({ id, points, label = 'Why it works' }) {
  return <Disclosure id={id} label={label} why>
    <ul>{points.map((point) => <RichText as="li" key={point}>{point}</RichText>)}</ul>
  </Disclosure>;
}

export function LessonPassage({ id, title, text, why, demo, examples, label, handoff = false, editorId = id, editorLabel = title, footer, children }) {
  return <section className={`concept-passage lesson-pair${examples ? '' : ' lesson-pair-single'}`} aria-labelledby={id}>
    <div className="passage-copy">
      {label && <p className="lesson-label">{label}</p>}
      <h4 id={id}>{title}</h4>
      {text && <RichText>{text}</RichText>}
      {children}
      {demo && <Walkthrough name={demo} />}
      {why?.length > 0 && <Why id={`${id}-why`} points={why} />}
      {footer}
    </div>
    {examples && <CodeExample id={editorId} examples={examples} label={editorLabel} handoff={handoff} trace={Boolean(demo) && !handoff} />}
  </section>;
}
