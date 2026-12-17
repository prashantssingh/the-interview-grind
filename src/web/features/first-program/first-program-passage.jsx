import { useRef, useState } from 'react';
import Lightbulb from 'lucide-react/dist/esm/icons/lightbulb.js';
import ListOrdered from 'lucide-react/dist/esm/icons/list-ordered.js';
import Link2 from 'lucide-react/dist/esm/icons/link-2.js';
import Repeat2 from 'lucide-react/dist/esm/icons/repeat-2.js';
import { CodeExample } from '../../components/code-example.jsx';
import { ReadCard } from '../../components/read-card.jsx';
import { CountToken } from '../../components/walkthrough-token.jsx';
import { CardHeading, Icon, RichText } from '../../components/ui.jsx';
import { Walkthrough } from '../walkthrough/walkthrough.jsx';
import './first-program.css';

const topicIcons = { positions: ListOrdered, aliases: Link2, loop: Repeat2 };

function CodeExplanation({ id, example, open = true }) {
  return <div aria-live="polite">
    <div id={id} className="primer-explanation" hidden={!open}>
      <p className="primer-explanation-title">{example.countSteps ? 'Reading → running count' : 'How it works'}</p>
      {example.countSteps && open && <ol className="primer-count-steps walkthrough-tokens" role="list">
        {example.countSteps.map(([reading, count], index) => <li key={index}
          data-increment={reading > 0 ? '' : undefined} style={{ '--count-step': index }}>
          <span className="sr-only">Reading {reading}, count {count}.</span>
          <CountToken letter={reading} count={count} aria-hidden="true" />
        </li>)}
      </ol>}
      {[example.explanation].flat().map(paragraph => <RichText key={paragraph}>{paragraph}</RichText>)}
    </div>
  </div>;
}

function Exercise({ id, workedId, worked, demo, exercise, children }) {
  const [retry, setRetry] = useState(false);
  const [answerOpen, setAnswerOpen] = useState(false);
  const [workedOpen, setWorkedOpen] = useState(false);
  const answerButton = useRef(null);
  const hint = useRef(null);
  const task = retry ? exercise.retry : exercise;
  const explanationId = `${workedId}-explanation`;

  function closeOnEscape(event) {
    if (event.key !== 'Escape' || !answerOpen || hint.current.matches(':popover-open')) return;
    event.preventDefault();
    setAnswerOpen(false);
    answerButton.current.focus();
  }

  function showTraceCode(event) {
    if (answerOpen && event.target.closest('[data-step-play], [data-step-index]')) setAnswerOpen(false);
  }

  return <div className="lesson-pair-content primer-worked" onKeyDown={closeOnEscape}>
    <div className="passage-copy" onClick={demo ? showTraceCode : undefined}>
      <RichText>{worked.prompt}</RichText>
      {demo && <Walkthrough name={demo} />}
    </div>
    <div className="primer-exercise">
      <div className="exercise-prompt" aria-live="polite">
        {[task.prompt].flat().map(paragraph => <RichText key={paragraph}>{paragraph}</RichText>)}
      </div>
      <div className="exercise-actions" style={{ '--exercise-anchor': `--${id}-actions` }}>
        <button type="button" ref={answerButton} className="exercise-answer-toggle" aria-expanded={answerOpen}
          aria-controls={`${id}-answer`} onClick={() => setAnswerOpen(!answerOpen)}>
          {answerOpen ? 'Hide answer' : 'Check answer'}
        </button>
        <button type="button" className="exercise-hint-toggle" popoverTarget={`${id}-hint`} aria-controls={`${id}-hint`}>
          <Icon svg={Lightbulb} />Show hint
        </button>
        <div ref={hint} id={`${id}-hint`} className="exercise-hint" popover="auto" tabIndex={-1}
          role="note" aria-label="Exercise hint"
          onToggle={(event) => {
            const popover = event.currentTarget;
            if (popover.matches(':popover-open')) popover.focus({ preventScroll: true });
          }}
          onBlur={(event) => {
            const popover = event.currentTarget;
            if (event.relatedTarget !== popover.previousElementSibling && popover.matches(':popover-open')) popover.hidePopover();
          }}>
          <RichText>{task.hint}</RichText>
        </div>
        <button type="button" onClick={() => {
          setAnswerOpen(false);
          setRetry(!retry);
        }}>
          {retry ? 'Original exercise' : 'Retry with new values'}
        </button>
      </div>
    </div>
    <div className="primer-code">
      <div hidden={answerOpen}>
        <CodeExample id={workedId} examples={[worked]} label="Worked example" trace={Boolean(demo)}
          outputDisclosure={{ explanationId, onOpenChange: setWorkedOpen }} />
        <CodeExplanation id={explanationId} example={worked} open={workedOpen} />
      </div>
      <div id={`${id}-answer`} className="exercise-answer" hidden={!answerOpen}>
        {answerOpen && <>
          <CodeExample id={`${id}-solution`} label="Exercise solution" examples={[{
            title: 'One solution', code: task.code, output: task.output, outputLabel: 'Expected output',
          }]} />
          <CodeExplanation example={task} />
        </>}
      </div>
    </div>
    {children}
  </div>;
}

function Practice({ passage, children }) {
  const { id, topics } = passage;
  const [active, setActive] = useState(0);

  function moveTab(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const targets = {
      ArrowRight: (active + 1) % topics.length,
      ArrowLeft: (active + topics.length - 1) % topics.length,
      Home: 0,
      End: topics.length - 1,
    };
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    const index = targets[event.key];
    setActive(index);
    event.currentTarget.children[index].focus();
  }

  return <div className="primer-practice">
    <div className="practice-topics" role="tablist" aria-labelledby={id} onKeyDown={moveTab}>
      {topics.map(({ label, icon }, index) => <button key={label} type="button" role="tab"
        id={`${id}-task-${index}`} aria-controls={`${id}-panel-${index}`}
        aria-selected={index === active} tabIndex={index === active ? 0 : -1}
        onClick={() => setActive(index)}>
        <Icon svg={topicIcons[icon]} className="practice-topic-icon" /><span>{label}</span>
      </button>)}
    </div>
    {topics.map(({ label, title, exercise, worked, demo }, index) =>
      <div role="tabpanel" className="practice-panel" id={`${id}-panel-${index}`} key={label}
        aria-labelledby={`${id}-task-${index}`} tabIndex={0} hidden={index !== active}>
        <CardHeading as="h5" detail>{title}</CardHeading>
        <Exercise id={`${id}-exercise-${index}`} workedId={index === 0 ? id : `${id}-worked-${index}`}
          worked={worked} demo={demo} exercise={exercise}>
          {index === active && children}
        </Exercise>
      </div>)}
  </div>;
}

export function FirstProgramPassage({ passage, children }) {
  const { id, title } = passage;
  return <ReadCard id={id} title={title} className="concept-passage lesson-pair primer-card" bodyClassName="primer-body">
    {(readControl) => <>
      <CardHeading id={id}>{title}</CardHeading>
      <Practice passage={passage}>{children}</Practice>
      <div className="passage-actions">{readControl}</div>
    </>}
  </ReadCard>;
}
