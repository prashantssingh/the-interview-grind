import ChevronLeft from 'lucide-react/dist/esm/icons/chevron-left.js';
import ChevronRight from 'lucide-react/dist/esm/icons/chevron-right.js';
import Pause from 'lucide-react/dist/esm/icons/pause.js';
import Play from 'lucide-react/dist/esm/icons/play.js';
import RotateCcw from 'lucide-react/dist/esm/icons/rotate-ccw.js';
import { walkthroughs } from '../../../data/walkthroughs/walkthroughs.js';
import { Icon } from '../../components/ui.jsx';

function FrequencyMaps({ strings }) {
  return <>
    <div className="frequency-maps">
      {strings.map(({ name, value }) => <div key={name} className="frequency-map" data-frequency-map>
        <p className="frequency-string">String <code>{name}</code></p>
        <div className="trace-input" aria-label={`Characters in string ${name}`}>
          {[...value].map((letter, index) => <span key={index} className="demo-token" data-source>{letter}</span>)}
        </div>
        <div className="frequency-dictionary">
          <p className="frequency-name">{`counts_${name}`}</p>
          <samp data-frequency-value>{'{}'}</samp>
        </div>
      </div>)}
    </div>
    <p className="demo-caption" />
  </>;
}

function TraversalDiagram({ diagram, values }) {
  return <div className="traversal-diagram" role="img" aria-label={diagram.label}>
    {diagram.edges.map(([from, to]) => {
      const [x, y] = diagram.nodes[from];
      const [endX, endY] = diagram.nodes[to];
      const dx = endX - x;
      const dy = endY - y;
      return <span key={`${from}-${to}`} className="traversal-edge" style={{
        left: x, top: y, width: Math.hypot(dx, dy), rotate: `${Math.atan2(dy, dx)}rad`,
      }} />;
    })}
    {values.map((value) => {
      const [left, top] = diagram.nodes[value];
      return <span key={value} className="demo-token traversal-node" data-source style={{ left, top }}>{value}</span>;
    })}
  </div>;
}

export function Walkthrough({ name }) {
  const demo = walkthroughs[name];
  const count = name === 'count';

  // The shared step controller animates these stage and transport elements.
  return <section className="walkthrough trace-stage" data-demo={name} aria-labelledby={`demo-${name}-title`}>
    <div className="demo-head">
      <h5 className="lesson-label" id={`demo-${name}-title`}>{demo.title}</h5>
      <span>{count && 'banana · '}<span className="demo-number"><span data-progress /></span> of {demo.values.length} {demo.progressLabel ?? 'read'}</span>
    </div>
    <div className="demo-stage">
      <div className="demo-visual">
        {demo.strings ? <FrequencyMaps strings={demo.strings} /> : demo.diagram ? <>
          <div className="traversal-layout">
            <TraversalDiagram diagram={demo.diagram} values={demo.values} />
            <div className="trace-result">
              <div className="traversal-queue">
                <p className="lesson-label">Queue · next first</p>
                <samp data-traversal-queue />
              </div>
              <p className="lesson-label">{demo.targetLabel}</p>
              <div className="demo-result" data-destination />
            </div>
          </div>
          <p className="demo-caption" />
        </> : <>
          <div className="trace-input" aria-label={count ? 'Characters in banana' : 'Input values'}
            data-conceal-input={demo.concealInput ? '' : undefined}>
            {demo.values.map((value, index) => <span key={index} className="demo-token" data-source>
              {demo.concealInput ? <span>{value}</span> : value}
            </span>)}
          </div>
          <div className="trace-result">
            <p className="lesson-label">{demo.targetLabel}</p>
            <div className={count ? 'dc-rows' : 'demo-result'} data-destination />
            <p className="demo-caption" />
          </div>
        </>}
        <span className="demo-token demo-flight" aria-hidden="true" hidden />
        <span className="demo-pending" aria-hidden="true" hidden />
      </div>
    </div>
    <div className="trace-transport">
      <div className="step-navigation" aria-label="Walkthrough controls">
        <button type="button" className="button" data-step-back aria-label="Back"><Icon svg={ChevronLeft} /></button>
        <button type="button" className="button" data-step-play>
          <span className="playback-symbols" aria-hidden="true"><Play /><Pause /><RotateCcw /></span>
          <span data-play-label />
        </button>
        <button type="button" className="button" data-step-next aria-label="Next"><Icon svg={ChevronRight} /></button>
      </div>
      <p className="trace-step-label"><strong data-step-number /><span data-step-name /></p>
      <div className="step-segments" aria-hidden="true">
        {demo.labels.map((_, index) => <span key={index} data-step-segment />)}
      </div>
    </div>
    <p className="sr-only" data-step-status role="status" aria-atomic="true" />
  </section>;
}
