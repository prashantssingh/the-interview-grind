import Pause from 'lucide-react/dist/esm/icons/pause.js';
import Play from 'lucide-react/dist/esm/icons/play.js';
import RotateCcw from 'lucide-react/dist/esm/icons/rotate-ccw.js';
import { stepFill } from '../features/walkthrough/step-flow.js';
import { WalkthroughToken } from './walkthrough-token.jsx';

export function WalkthroughPanel({ as: Panel = 'section', className = '', children, ...props }) {
  return <Panel className={`walkthrough trace-stage walkthrough-tokens ${className}`} {...props}>
    {children}
  </Panel>;
}

export function WalkthroughControls({ labels, position, destination, action, onSeek, onPlay }) {
  function onKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const steps = event.currentTarget.querySelectorAll('[data-step-index]');
    const pending = event.currentTarget.querySelector('[data-seeking]');
    const current = Number((pending ?? event.currentTarget.querySelector('[aria-current]')).dataset.stepIndex);
    const targets = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: steps.length - 1 };
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    const target = steps[targets[event.key]];
    if (!target) return;
    if (event.target.hasAttribute('data-step-index')) target.focus({ preventScroll: true });
    target.click();
  }

  return <div className="trace-transport" role="group" aria-label="Walkthrough controls" onKeyDown={onKeyDown}>
    <button type="button" className="button" data-step-play aria-label={action}
      aria-disabled={action === 'Restart' && position === 0} onClick={onPlay}>
      <span className="playback-symbols" aria-hidden="true"><Play /><Pause /><RotateCcw /></span>
      <span data-play-label>{action}</span>
    </button>
    <div className="step-timeline" role="toolbar" aria-label="Jump to a step"
      style={{ '--step-count': labels.length, '--step-fill': stepFill(position ?? 0, labels.length - 1) }}>
      {labels.map((label, index) => <button type="button" key={index} data-step-index={index}
        aria-label={`Step ${index + 1} of ${labels.length}, ${label}`}
        aria-current={position === index ? 'step' : undefined} tabIndex={index === position ? 0 : -1}
        data-seeking={index === destination && position !== index || undefined}
        data-past={index < position || undefined} onClick={() => onSeek?.(index)}>
        <span className="step-dot">{index + 1}</span>
        <span className="step-title">{label}</span>
      </button>)}
      <span className="step-track" aria-hidden="true"><span className="step-flow" /></span>
    </div>
  </div>;
}

export function TraversalDiagram({ nodes, edges, label, visited = [], pending = [], current }) {
  return <div className="traversal-diagram" role="img" aria-label={label}>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {edges.map(([from, to]) => {
        const [x1, y1] = nodes[from];
        const [x2, y2] = nodes[to];
        return <line key={`${from}-${to}`} x1={x1} y1={y1} x2={x2} y2={y2} vectorEffect="non-scaling-stroke" />;
      })}
    </svg>
    {Object.entries(nodes).map(([node, [left, top]]) => {
      const step = visited.indexOf(node);
      return <WalkthroughToken key={node} className="traversal-node" data-source
        data-current={node === current || undefined} data-read-letter={step >= 0 || undefined}
        data-pending={pending.includes(node) || undefined} style={{ left: `${left}%`, top: `${top}%` }}>
        {node}{step >= 0 && <sup>{step + 1}</sup>}
      </WalkthroughToken>;
    })}
  </div>;
}
