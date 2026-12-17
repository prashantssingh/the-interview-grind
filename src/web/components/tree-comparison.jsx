import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { motionPreference, reduceMotion } from '../app/motion.js';
import { treeEdges, treePositions, treeTraversals } from '../../data/tree-traversal.js';
import { animateStepFlow, currentStepFill, stepSeekDuration } from '../features/walkthrough/step-flow.js';
import { showCodeStep } from './code-line-pointer.js';
import { TraversalDiagram, WalkthroughControls, WalkthroughPanel } from './walkthrough-parts.jsx';
import { WalkthroughToken } from './walkthrough-token.jsx';
import './tree-comparison.css';

function subscribeMotion(listener) {
  motionPreference.addEventListener('change', listener);
  return () => motionPreference.removeEventListener('change', listener);
}

function TreeWalk({ mode, active, frame }) {
  const { title, next, collection, frames } = treeTraversals[mode];
  const { node, pending, visited } = frames[frame];
  const nextNode = mode === 'dfs' ? pending.at(-1) : pending[0];
  return <section className="tree-walk trace-result" data-mode={mode} data-selected={active || undefined} aria-label={`${title} trace`}>
    <h5>{title} <span>· {collection}</span></h5>
    <TraversalDiagram nodes={treePositions} edges={treeEdges} current={node} pending={pending} visited={visited}
      label="A has children B and C. B has a left child D." />
    <div className="tree-state">
      <p className="lesson-label">Pending</p>
      <p>{next}</p>
      <div className="tree-sequence" aria-label={`Pending: ${pending.join(', ') || 'empty'}`}>
        {pending.length ? pending.map(value =>
          <WalkthroughToken key={value} data-next={value === nextNode || undefined}>{value}</WalkthroughToken>) : 'Empty'}
      </div>
      <p className="lesson-label">Visited</p>
      <div className="tree-sequence" aria-label={`Visited: ${visited.join(', ') || 'none yet'}`}>
        {visited.map(value => <WalkthroughToken key={value} data-current={value === node || undefined}>{value}</WalkthroughToken>)}
      </div>
    </div>
  </section>;
}

export function TreeComparison({ run }) {
  const comparison = useRef(null);
  const flow = useRef(null);
  const seekFrom = useRef(null);
  const reduced = useSyncExternalStore(subscribeMotion, reduceMotion);
  const mode = run?.mode ?? 'dfs';
  const { frames, title } = treeTraversals[mode];
  const last = frames.length - 1;
  const [positions, setPositions] = useState(() => ({ dfs: reduced ? last : 0, bfs: reduced ? last : 0 }));
  const [playback, setPlayback] = useState('idle');
  const [destination, setDestination] = useState(null);
  const [visible, setVisible] = useState(false);
  const position = positions[mode];
  const complete = position === last;
  const playing = playback === 'playing';

  function seek(step) {
    if (step < 0 || step > last) return;
    if (!playing && destination === step) return;
    seekFrom.current = flow.current ? currentStepFill(comparison.current, last, position) : position;
    flow.current?.cancel();
    flow.current = null;
    setPlayback('idle');
    if (reduced) {
      setPositions(previous => ({ ...previous, [mode]: step }));
      return;
    }
    setDestination(step);
    if (!visible) comparison.current.querySelector('.tree-walks').scrollIntoView({ block: 'center' });
  }

  function togglePlayback() {
    if (reduced) seek(0);
    else if (complete && destination === null) {
      setPositions(previous => ({ ...previous, [mode]: 0 }));
      setPlayback('playing');
    } else setPlayback(playing ? 'paused' : 'playing');
  }

  useLayoutEffect(() => {
    seekFrom.current = null;
    setDestination(null);
    if (reduced) {
      setPlayback('idle');
      setPositions({ dfs: last, bfs: last });
    } else if (run) {
      setPositions(previous => ({ ...previous, [mode]: 0 }));
      setPlayback('playing');
    }
  }, [run, reduced, mode, last]);

  useEffect(() => {
    let onScreen = false;
    const update = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.intersectionRatio >= .5;
      update();
    }, { threshold: .5 });
    observer.observe(comparison.current.querySelector('.tree-walks'));
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  useLayoutEffect(() => () => {
    flow.current?.cancel();
    flow.current = null;
  }, [mode, position, reduced, run]);

  useLayoutEffect(() => {
    const seeking = destination !== null;
    const to = destination ?? (playing && !complete ? position + 1 : null);
    if (!visible || reduced || playback === 'paused' || to === null) {
      flow.current?.pause();
      return;
    }
    const from = seekFrom.current ?? position;
    const duration = seeking ? stepSeekDuration(from, to) : position === 0 ? 500 : 920;
    const motion = flow.current ??= animateStepFlow(comparison.current, from, to, last, duration, seeking);
    seekFrom.current = null;
    motion.onfinish = () => {
      if (position === to) {
        motion.cancel();
        flow.current = null;
      }
      setPositions(previous => ({ ...previous, [mode]: to }));
      setDestination(null);
      if (to === last) setPlayback('idle');
    };
    motion.play();
    return () => { motion.onfinish = null; };
  }, [visible, playing, playback, destination, reduced, mode, position, last, complete, run]);

  useLayoutEffect(() => {
    const panel = comparison.current.closest('[data-read-card]').querySelector('.lesson-code-panel:not([hidden])');
    const instruction = complete ? 'return order' : position ? 'node = pending.' : 'pending = ';
    const lines = [...panel.querySelectorAll('.lesson-code-lines code')];
    const index = lines.findIndex(line => line.textContent.trim().startsWith(instruction));
    const { pending, visited } = frames[position];
    const order = visited.map(value => `'${value}'`).join(', ');
    showCodeStep(panel, index, `pending = [${pending.join(', ')}]\norder = [${order}]`, complete);
  }, [mode, position, complete, frames]);

  const action = reduced ? 'Restart' : playing ? 'Pause' : complete ? 'Replay' : 'Play';
  return <WalkthroughPanel as="figure" className="tree-comparison" ref={comparison}>
    <figcaption>
      <h5 className="lesson-label">Same tree, different visit orders</h5>
      Select a Python tab to replay its traversal.
    </figcaption>
    <div className="tree-walks">
      {Object.keys(treeTraversals).map(key => <TreeWalk key={key} mode={key} active={key === mode} frame={positions[key]} />)}
    </div>
    <WalkthroughControls labels={frames.map(({ node }) => node ? `Visit ${node}` : 'Start at A')}
      position={position} destination={destination} action={action} onSeek={seek} onPlay={togglePlayback} />
    <p className="sr-only" role="status">{title} visited {frames[position].visited.join(', ') || 'no nodes yet'}.</p>
  </WalkthroughPanel>;
}
