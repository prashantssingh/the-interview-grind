import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motionPreference, reduceMotion } from '../app/motion.js';
import { treeEdges, treePositions, treeTraversals } from '../../data/tree-traversal.js';
import { pointToCodeLine } from './code-line-pointer.js';
import { WalkthroughToken } from './walkthrough-token.jsx';
import './tree-comparison.css';

function TreeWalk({ mode, active, frame }) {
  const { title, next, collection, frames } = treeTraversals[mode];
  const { node: visitedNow, pending, visited } = frames[frame];

  return <section className="tree-walk" data-mode={mode} data-selected={active || undefined} aria-label={`${title} trace`}>
    <h5>{title} <span>· {collection}</span></h5>
    <div className="tree-drawing" aria-hidden="true">
      {treeEdges.map(([parent, child]) => {
        const [x, y] = treePositions[parent];
        const [cx, cy] = treePositions[child];
        return <span key={child} className="tree-edge" data-left={cx < x || undefined}
          style={{ '--x': `${Math.min(x, cx)}%`, '--y': `${y}%`, '--w': `${Math.abs(cx - x)}%`, '--h': `${cy - y}%` }} />;
      })}
      {Object.entries(treePositions).map(([node, [x, y]]) => {
        const step = visited.indexOf(node);
        return <WalkthroughToken key={node} className="tree-node" data-current={node === visitedNow || undefined}
          data-visited={step >= 0 || undefined} data-pending={pending.includes(node) || undefined}
          style={{ '--x': `${x}%`, '--y': `${y}%` }}>
          {node}{step >= 0 && <sup>{step + 1}</sup>}
        </WalkthroughToken>;
      })}
    </div>
    <div className="tree-state">
      <p><strong>Pending</strong><small>{next}</small></p>
      <p className="tree-sequence tree-pending" aria-label={`Pending: ${pending.join(', ') || 'empty'}`}>
        {pending.length ? pending.map((node, index) =>
          <WalkthroughToken key={node} data-next={index === (mode === 'dfs' ? pending.length - 1 : 0) || undefined}>{node}</WalkthroughToken>) : 'Empty'}
      </p>
      <p><strong>Visited</strong></p>
      <p className="tree-sequence" aria-label={`Visited: ${visited.join(', ') || 'none yet'}`}>{visited.join(' → ') || '—'}</p>
    </div>
  </section>;
}

export function TreeComparison({ run }) {
  const comparison = useRef(null);
  const [position, setPosition] = useState({ frames: { dfs: 0, bfs: 0 } });
  const mode = run?.mode ?? 'dfs';
  const frame = position.run === run ? position.frames[mode] : 0;
  const complete = frame === treeTraversals[mode].frames.length - 1;

  useLayoutEffect(() => {
    if (!run) return;
    const panels = comparison.current.closest('[data-read-card]').querySelectorAll('.lesson-code-panel');
    const instruction = complete ? 'return order' : frame ? 'node = pending.' : 'pending = ';
    for (const panel of panels) {
      const lines = [...panel.querySelectorAll('.lesson-code-lines code')];
      pointToCodeLine(panel, panel.hidden ? -1 : lines.findIndex((line) => line.textContent.trim().startsWith(instruction)));
    }
  }, [run, frame, complete]);

  useEffect(() => {
    if (!run || complete) return;
    const advance = (step) => setPosition((previous) => ({
      run,
      frames: { ...previous.frames, [mode]: step },
    }));
    const finish = () => advance(treeTraversals[mode].frames.length - 1);
    if (reduceMotion()) {
      finish();
      return;
    }
    const timer = setTimeout(() => advance(frame + 1), frame === 0 ? 420 : 680);
    const onMotionChange = () => { if (reduceMotion()) finish(); };
    motionPreference.addEventListener('change', onMotionChange);
    return () => {
      clearTimeout(timer);
      motionPreference.removeEventListener('change', onMotionChange);
    };
  }, [run, mode, frame, complete]);

  return <figure className="tree-comparison walkthrough-tokens" ref={comparison}>
    <figcaption>
      <strong>Same tree, different visit orders</strong>
      <span>Select a Python tab to play or replay its traversal.</span>
    </figcaption>
    <div className="tree-walks">
      {Object.keys(treeTraversals).map((key) => <TreeWalk key={key} mode={key} active={key === mode}
        frame={key === mode ? frame : position.frames[key]} />)}
    </div>
    <p className="sr-only" role="status">
      {complete && `${treeTraversals[mode].title} visited ${treeTraversals[mode].frames[frame].visited.join(', ')}.`}
    </p>
  </figure>;
}
