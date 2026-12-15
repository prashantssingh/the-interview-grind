import ChevronLeft from 'lucide-react/dist/esm/icons/chevron-left.js';
import ChevronRight from 'lucide-react/dist/esm/icons/chevron-right.js';
import Pause from 'lucide-react/dist/esm/icons/pause.js';
import Play from 'lucide-react/dist/esm/icons/play.js';
import RotateCcw from 'lucide-react/dist/esm/icons/rotate-ccw.js';
import { Icon } from './ui.jsx';
import { WalkthroughToken } from './walkthrough-token.jsx';

export function WalkthroughPanel({ as: Panel = 'section', className = '', children, ...props }) {
  return <Panel className={`walkthrough trace-stage walkthrough-tokens ${className}`} {...props}>
    {children}
  </Panel>;
}

export function WalkthroughControls({ labels, position, action, onMove, onPlay }) {
  function onKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const control = event.key === 'ArrowLeft' ? '[data-step-back]' : '[data-step-next]';
    event.currentTarget.querySelector(control).click();
  }

  return <div className="trace-transport" onKeyDown={onKeyDown}>
    <div className="step-navigation" role="group" aria-label="Walkthrough controls">
      <button type="button" className="button" data-step-back aria-label="Back"
        aria-disabled={position === 0} onClick={() => onMove?.(-1)}><Icon svg={ChevronLeft} /></button>
      <button type="button" className="button" data-step-play aria-label={action}
        aria-disabled={action === 'Restart' && position === 0} onClick={onPlay}>
        <span className="playback-symbols" aria-hidden="true"><Play /><Pause /><RotateCcw /></span>
        <span data-play-label>{action}</span>
      </button>
      <button type="button" className="button" data-step-next aria-label="Next"
        aria-disabled={position === labels.length - 1} onClick={() => onMove?.(1)}><Icon svg={ChevronRight} /></button>
    </div>
    <p className="trace-step-label">
      <strong data-step-number>{position != null && `Step ${position + 1} of ${labels.length}`}</strong>
      <span data-step-name>{labels[position]}</span>
    </p>
    <div className="step-segments" aria-hidden="true">
      {labels.map((label, index) => <span key={index} data-step-segment data-step-done={index <= position || undefined} />)}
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
