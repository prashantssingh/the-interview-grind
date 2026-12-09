import { useRef, useState } from 'react';
import { codeLines } from '../../data/python-code.js';

function CodePanel({ example, id, tabs, selected, handoff, trace, onHandoff }) {
  const { key, code, output = '' } = example;
  const lines = codeLines(code, trace || handoff);
  return <div className="lesson-code-panel" id={tabs ? `${id}-panel-${key}` : undefined}
    role={tabs ? 'tabpanel' : undefined} aria-labelledby={tabs ? `${id}-tab-${key}` : undefined}
    hidden={!selected} tabIndex={0}>
    <ol className="lesson-code-lines" aria-label="Python code" role="list">
      {lines.map(({ tokens, indent }, index) => <li key={index}>
        <span aria-hidden="true">{index + 1}</span>
        <code style={{ '--python-indent': indent }}>
          {tokens.map(({ text, classes }, token) => classes ? <span key={token} className={classes}>{text}</span> : text)}
        </code>
      </li>)}
    </ol>
    {(trace || handoff) && <div className="lesson-live"><samp /></div>}
    {onHandoff && <a className="hashing-see-counter" href={`#${id}-panel-counter`} onClick={onHandoff} hidden>See the Python way →</a>}
    <div className="lesson-output" data-trace-output={trace ? output : undefined}>
      <p className="lesson-label">Output</p>
      <pre><samp>{!trace && output}</samp></pre>
    </div>
  </div>;
}

export function CodeExample({ id, examples, label, handoff = false, trace = false, onSelect }) {
  const [selected, setSelected] = useState(0);
  const tabButtons = useRef([]);
  const tabs = examples.length > 1;

  function selectExample(index) {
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
      {tabs ? <div className="lesson-tabs" role="tablist" aria-label={`${label} examples`}>
        {examples.map(({ key, title }, index) => <button type="button" role="tab" key={key}
          ref={(node) => { tabButtons.current[index] = node; }}
          id={`${id}-tab-${key}`} aria-controls={`${id}-panel-${key}`}
          aria-selected={selected === index} tabIndex={selected === index ? 0 : -1}
          onClick={() => selectExample(index)} onKeyDown={(event) => onTabKey(event, index)}>{title}</button>)}
      </div> : <span>{examples[0].title}</span>}
      <span className="lesson-label" aria-hidden="true">Python</span>
    </div>
    <div className="lesson-code-area">
      {examples.map((example, index) => <CodePanel key={example.key ?? index}
        example={example} id={id} tabs={tabs} trace={trace} selected={selected === index}
        handoff={handoff} onHandoff={handoff && index === 0 ? openNextExample : undefined} />)}
    </div>
  </div>;
}
