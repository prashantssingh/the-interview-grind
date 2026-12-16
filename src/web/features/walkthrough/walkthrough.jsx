import { Fragment } from 'react';
import { walkthroughs } from '../../../data/walkthroughs/walkthroughs.js';
import { TraversalDiagram, WalkthroughControls, WalkthroughPanel } from '../../components/walkthrough-parts.jsx';
import { CountToken, WalkthroughToken } from '../../components/walkthrough-token.jsx';

function InputRow({ values, label, linked }) {
  return <div className={`trace-input${linked ? ' linked-input' : ''}`} aria-label={label}>
    {values.map((value, index) => <Fragment key={index}>
      {linked && index > 0 && <span className="chain-link" aria-hidden="true">→</span>}
      <WalkthroughToken data-source layout={linked && value === 'None' ? 'word' : undefined}>{value}</WalkthroughToken>
    </Fragment>)}
  </div>;
}

function ResultRow({ label, pairs }) {
  return <>
    <p className="lesson-label">{label}</p>
    <div className="demo-result" data-pairs={pairs || undefined} data-destination />
  </>;
}

function Stage({ demo }) {
  if (demo.strings) return <div className="frequency-maps">
    {demo.strings.map(({ name, value }) => <div key={name} className="trace-result" data-frequency-map>
      <p className="lesson-label">String {name}</p>
      <InputRow values={[...value]} label={`Characters in string ${name}`} />
      <ResultRow label={`Counts for ${name}`} pairs />
    </div>)}
  </div>;

  const result = <ResultRow label={demo.targetLabel} pairs={demo.pairs} />;
  if (demo.indexed) return <div className="indexed-list">
    <div className="indexed-values">
      <div className="indexed-labels"><span>Value</span><span>Index</span></div>
      <div className="demo-result" data-indexed data-destination />
    </div>
    <div className="indexed-replacement">
      <span>New value</span>
      <WalkthroughToken data-source>{demo.input[0]}</WalkthroughToken>
    </div>
  </div>;
  if (demo.diagram) return <div className="traversal-layout">
    <TraversalDiagram {...demo.diagram} />
    <div className="trace-result">
      <p className="lesson-label">Queue · front on the left</p>
      <div className="trace-queue" data-traversal-queue />
      {result}
    </div>
  </div>;

  return <>
    <InputRow values={demo.input ?? demo.values} linked={demo.linked}
      label={demo.linked ? 'Linked list from head to None' : 'Input values'} />
    <div className="trace-result">{result}</div>
  </>;
}

export function Walkthrough({ name }) {
  const demo = walkthroughs[name];
  return <WalkthroughPanel data-demo={name} aria-labelledby={`demo-${name}-title`}>
    <div className="demo-head">
      <h5 className="lesson-label" id={`demo-${name}-title`}>{demo.title}</h5>
      {!demo.indexed && <span><span className="demo-number"><span data-progress /></span> of {demo.progressTotal ?? demo.values.length} {demo.progressLabel ?? 'read'}</span>}
    </div>
    <div className="demo-stage">
      <div className="demo-visual">
        <Stage demo={demo} />
        <p className="demo-caption" />
        <WalkthroughToken className="demo-flight" aria-hidden="true" hidden />
        <WalkthroughToken className="demo-pending" aria-hidden="true" hidden />
      </div>
      <div hidden>
        {demo.pairs ? <CountToken data-result-token /> : <WalkthroughToken data-result-token />}
      </div>
    </div>
    <WalkthroughControls labels={demo.labels} />
    <p className="sr-only" data-step-status role="status" aria-atomic="true" />
  </WalkthroughPanel>;
}
