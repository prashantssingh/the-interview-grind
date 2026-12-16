import { useRef, useState } from 'react';
import Lightbulb from 'lucide-react/dist/esm/icons/lightbulb.js';
import RefreshCw from 'lucide-react/dist/esm/icons/refresh-cw.js';
import ChevronDown from 'lucide-react/dist/esm/icons/chevron-down.js';
import { CodeExample } from '../../components/code-example.jsx';
import { ReadCard } from '../../components/read-card.jsx';
import { Icon, RichText } from '../../components/ui.jsx';
import { Walkthrough } from '../walkthrough/walkthrough.jsx';
import './first-program.css';

function WorkedExample({ id, example, demo, children }) {
  return <div className="lesson-pair-content primer-worked">
    <div className="passage-copy">
      <RichText>{example.prompt}</RichText>
      {demo && <Walkthrough name={demo} />}
      {children}
    </div>
    <CodeExample id={id} examples={[example]} label="Worked example" trace={Boolean(demo)} />
  </div>;
}

function Exercise({ id, workedId, worked, demo, exercise }) {
  const [retry, setRetry] = useState(false);
  const [open, setOpen] = useState(null);
  const controls = useRef(null);
  const task = retry ? exercise.retry : exercise;

  function toggle(panel) {
    setOpen(current => current === panel ? null : panel);
  }

  function closeOnEscape(event) {
    if (event.key !== 'Escape' || !open) return;
    event.preventDefault();
    controls.current.querySelector('[aria-expanded="true"]').focus();
    setOpen(null);
  }

  const prompt = <div className="primer-exercise">
    <div className="exercise-prompt" aria-live="polite">
      {[task.prompt].flat().map(paragraph => <RichText key={paragraph}>{paragraph}</RichText>)}
    </div>
    <div className="exercise-actions" ref={controls}>
      <button type="button" className="button" aria-expanded={open === 'answer'}
        aria-controls={`${id}-answer`} onClick={() => toggle('answer')}>
        {open === 'answer' ? 'Hide answer' : 'Check answer'}<Icon svg={ChevronDown} />
      </button>
      <button type="button" aria-expanded={open === 'hint'} aria-controls={`${id}-hint`}
        onClick={() => toggle('hint')}>
        <Icon svg={Lightbulb} />{open === 'hint' ? 'Hide hint' : 'Show hint'}
      </button>
      <button type="button" onClick={() => {
        setOpen(null);
        setRetry(!retry);
      }}>
        <Icon svg={RefreshCw} />{retry ? 'Original exercise' : 'Retry with new values'}
      </button>
    </div>
    <div id={`${id}-hint`} className="exercise-hint" hidden={open !== 'hint'}>
      <RichText>{task.hint}</RichText>
    </div>
  </div>;

  return <div onKeyDown={closeOnEscape}>
    <WorkedExample id={workedId} example={worked} demo={demo}>
      {!demo && prompt}
    </WorkedExample>
    {demo && prompt}
    <div id={`${id}-answer`} className="lesson-pair-content exercise-answer" hidden={open !== 'answer'}>
      <div>
        <p className="lesson-label">Expected output</p>
        <pre><samp>{task.output}</samp></pre>
        {[task.explanation].flat().map(paragraph => <RichText key={paragraph} className="exercise-reason">{paragraph}</RichText>)}
      </div>
      {open === 'answer' && <CodeExample id={`${id}-solution`} label="One solution"
        examples={[{ title: 'One solution', code: task.code }]} />}
    </div>
  </div>;
}

function Practice({ passage }) {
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
      {topics.map(({ label }, index) => <button key={label} type="button" role="tab"
        id={`${id}-task-${index}`} aria-controls={`${id}-panel-${index}`}
        aria-selected={index === active} tabIndex={index === active ? 0 : -1}
        onClick={() => setActive(index)}>{label}</button>)}
    </div>
    {topics.map(({ label, title, exercise, worked, demo }, index) =>
      <div role="tabpanel" className="practice-panel" id={`${id}-panel-${index}`} key={label}
        aria-labelledby={`${id}-task-${index}`} tabIndex={0} hidden={index !== active}>
        <h5>{title}</h5>
        <Exercise id={`${id}-exercise-${index}`} workedId={index === 0 ? id : `${id}-worked-${index}`}
          worked={worked} demo={demo} exercise={exercise} />
      </div>)}
  </div>;
}

export function FirstProgramPassage({ passage, children }) {
  const { id, title } = passage;
  return <ReadCard id={id} title={title} className="concept-passage lesson-pair primer-card" bodyClassName="primer-body">
    {(readControl) => <>
      <h4 id={id}>{title}</h4>
      <Practice passage={passage} />
      {children}
      <div className="passage-actions">{readControl}</div>
    </>}
  </ReadCard>;
}
