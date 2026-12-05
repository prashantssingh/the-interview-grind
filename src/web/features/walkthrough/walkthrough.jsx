import ArrowLeft from 'lucide-react/dist/esm/icons/arrow-left.js';
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.js';
import Pause from 'lucide-react/dist/esm/icons/pause.js';
import Play from 'lucide-react/dist/esm/icons/play.js';
import RotateCcw from 'lucide-react/dist/esm/icons/rotate-ccw.js';
import { walkthroughs } from '../../../data/walkthroughs/walkthroughs.js';
import { Icon } from '../../components/ui.jsx';

export function Walkthrough({ name }) {
  const demo = walkthroughs[name];
  const count = name === 'count';

  // The shared step controller animates these stage and transport elements.
  return <section className="walkthrough trace-stage" data-demo={name} aria-labelledby={`demo-${name}-title`}>
    <div className="demo-head">
      <h5 className="lesson-label" id={`demo-${name}-title`}>{demo.title}</h5>
      <span>{count && 'banana · '}<span className="demo-number"><span data-progress /></span> of {demo.values.length} read</span>
    </div>
    <div className="demo-stage">
      <div className="demo-visual">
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
        <span className="demo-token demo-flight" aria-hidden="true" hidden />
        <span className="demo-pending" aria-hidden="true" hidden />
      </div>
    </div>
    <div className="trace-transport">
      <div className="step-navigation" aria-label="Walkthrough controls">
        <button type="button" className="button" data-step-back aria-label="Back"><Icon svg={ArrowLeft} /></button>
        <button type="button" className="button" data-step-play>
          <span className="playback-symbols" aria-hidden="true"><Play /><Pause /><RotateCcw /></span>
        </button>
        <button type="button" className="button" data-step-next aria-label="Next"><Icon svg={ArrowRight} /></button>
      </div>
      <p className="trace-step-label"><strong data-step-number /><span data-step-name /></p>
      <ol className="step-timeline" aria-label="Walkthrough steps" role="list">
        {demo.labels.map((label, index) => <li key={index}>
          <button type="button" data-step={index} aria-label={`Step ${index + 1}: ${label}`} />
        </li>)}
      </ol>
    </div>
    <p className="sr-only" data-step-status role="status" aria-atomic="true" />
  </section>;
}
