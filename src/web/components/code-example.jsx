import { useEffect, useRef, useState } from 'react';
import { InlineDisclosure } from './disclosure.jsx';
import { useSlidingIndicator } from '../app/use-sliding-indicator.js';
import { codeLines } from '../../data/python-code.js';

async function copySource(source) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(source);
      return true;
    }
  } catch {
    // Try the browser's copy command if the Clipboard API rejects the write.
  }

  let copied = false;
  function writeSource(event) {
    if (!event.clipboardData) return;
    event.clipboardData.setData('text/plain', source);
    event.preventDefault();
    copied = true;
  }

  document.addEventListener('copy', writeSource);
  try {
    return document.execCommand('copy') && copied;
  } catch {
    return false;
  } finally {
    document.removeEventListener('copy', writeSource);
  }
}

function CodePanel({ example, id, tabs, selected, handoff, trace, onHandoff, outputDisclosure }) {
  const { key, code, output = '' } = example;
  const lines = codeLines(code, trace || handoff);
  return <div className="lesson-code-panel" id={tabs ? `${id}-panel-${key}` : undefined}
    role={tabs ? 'tabpanel' : undefined} aria-labelledby={tabs ? `${id}-tab-${key}` : undefined}
    hidden={!selected} tabIndex={0}>
    <ol className="lesson-code-lines" aria-label="Python code" role="list">
      {lines.map(({ tokens, indent }, index) => <li key={index}>
        <span aria-hidden="true">{index + 1}</span>
        <code style={{ '--python-indent': indent }}>
          {tokens.length === 0 && '\n'}
          {tokens.map(({ text, classes }, token) => classes ? <span key={token} className={classes}>{text}</span> : text)}
        </code>
      </li>)}
    </ol>
    {(trace || handoff) && <div className="lesson-live"><samp /></div>}
    {onHandoff && <a className="hashing-see-counter" href={`#${id}-panel-counter`} onClick={onHandoff} hidden>See the Python way →</a>}
    {outputDisclosure ? <InlineDisclosure id={`${id}-answer`} label="Show output and explanation"
      closeLabel="Hide output and explanation" relatedId={outputDisclosure.explanationId} onOpenChange={outputDisclosure.onOpenChange}>
      <div className="lesson-output" data-trace-output={trace ? output : undefined}>
        <pre><samp>{output}</samp></pre>
      </div>
    </InlineDisclosure> : example.output != null && <div className="lesson-output" data-trace-output={trace ? output : undefined}>
      <p className="lesson-label">{example.outputLabel ?? 'Output'}</p>
      <pre><samp>{!trace && output}</samp></pre>
    </div>}
  </div>;
}

export function CodeExample({ id, examples, label, handoff = false, trace = false, onSelect, outputDisclosure }) {
  const [selected, setSelected] = useState(0);
  const [copyFeedback, setCopyFeedback] = useState(null);
  const copyAttempt = useRef(0);
  const tabButtons = useRef([]);
  const tabList = useRef(null);
  const tabs = examples.length > 1;
  useSlidingIndicator(tabList, selected, '[aria-selected="true"] .lesson-tab-indicator');

  useEffect(() => {
    if (!copyFeedback) return;
    const timeout = setTimeout(() => setCopyFeedback(null), 2500);
    return () => clearTimeout(timeout);
  }, [copyFeedback]);

  async function copyExample() {
    const attempt = ++copyAttempt.current;
    setCopyFeedback(null);
    const copied = await copySource(examples[selected].code);
    if (attempt === copyAttempt.current) setCopyFeedback({ attempt, copied });
  }

  function selectExample(index) {
    if (index !== selected) {
      copyAttempt.current += 1;
      setCopyFeedback(null);
    }
    setSelected(index);
    onSelect?.(examples[index].key);
  }

  function selectAndFocus(index) {
    selectExample(index);
    tabButtons.current[index].focus({ preventScroll: true });
  }

  function onTabKey(event, index) {
    const keys = {
      ArrowLeft: (index + examples.length - 1) % examples.length,
      ArrowRight: (index + 1) % examples.length,
      Home: 0,
      End: examples.length - 1,
    };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    selectAndFocus(keys[event.key]);
  }

  function openNextExample(event) {
    event.preventDefault();
    selectAndFocus(1);
  }

  return <div className="lesson-editor" aria-label={`${label} Python examples`}>
    <div className="lesson-editor-head">
      {tabs ? <div ref={tabList} className="lesson-tabs" role="tablist" aria-label={`${label} examples`}>
        {examples.map(({ key, title }, index) => <button type="button" role="tab" key={key}
          ref={(node) => { tabButtons.current[index] = node; }}
          id={`${id}-tab-${key}`} aria-controls={`${id}-panel-${key}`}
          aria-selected={selected === index} tabIndex={selected === index ? 0 : -1}
          onClick={() => selectExample(index)} onKeyDown={(event) => onTabKey(event, index)}>
          {title}<span className="lesson-tab-indicator" aria-hidden="true" />
        </button>)}
      </div> : <span>{examples[0].title}</span>}
      <button className="lesson-copy" type="button" aria-label="Copy code" onClick={copyExample}>
        <span aria-hidden="true">{copyFeedback ? (copyFeedback.copied ? 'Copied' : 'Copy failed') : 'Copy'}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {copyFeedback && <span key={copyFeedback.attempt}>{copyFeedback.copied ? 'Code copied.' : 'Could not copy code.'}</span>}
      </span>
    </div>
    <div className="lesson-code-area">
      {examples.map((example, index) => <CodePanel key={example.key ?? index}
        example={example} id={id} tabs={tabs} trace={trace} selected={selected === index}
        handoff={handoff} onHandoff={handoff && index === 0 ? openNextExample : undefined}
        outputDisclosure={outputDisclosure} />)}
    </div>
  </div>;
}
