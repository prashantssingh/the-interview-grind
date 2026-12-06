import { useEffect, useRef } from 'react';
import { reduceMotion } from '../app/motion.js';
import { getTreeTraversal } from '../../data/tree-traversal.js';
import './concept-diagram.css';

function TreeWalk({ title, strategy, nodes, order, result, showLevels }) {
  return <section className="tree-walk">
    <h4>{title} <span>({strategy})</span></h4>
    <div className="tree-drawing" aria-hidden="true">
      {showLevels && <span className="tree-levels" />}
      {nodes.flatMap(({ left, right, x, y }) => [left, right].filter(Boolean).map((child) =>
        <span key={child.index} className="tree-edge" data-left={child.x < x ? '' : undefined}
          style={{ '--x': `${Math.min(x, child.x)}%`, '--y': `${y}%`,
            '--w': `${Math.abs(child.x - x)}%`, '--h': `${child.y - y}%` }} />
      ))}
      {nodes.map((node) => <span key={node.index} className="tree-node"
        style={{ '--x': `${node.x}%`, '--y': `${node.y}%`, '--visit': order.indexOf(node) }}>
        {node.value}<sup>{order.indexOf(node) + 1}</sup>
      </span>)}
    </div>
    <p className="tree-order">{result}</p>
  </section>;
}

function TreeTraversal({ diagramRef, ...props }) {
  const { nodes, depthOrder, breadthResult, depthResult } = getTreeTraversal(props);
  return <figure className="concept-diagram tree-traversal" ref={diagramRef}>
    <figcaption>One tree, two visit orders</figcaption>
    <div className="tree-walks">
      <TreeWalk title="Level order" strategy="BFS" nodes={nodes} order={nodes}
        result={breadthResult} showLevels />
      <TreeWalk title="Inorder" strategy="DFS" nodes={nodes} order={depthOrder}
        result={depthResult} />
    </div>
  </figure>;
}

function FrequencyMapDiagrams({ diagramRef, words, caption, sources, target }) {
  const letters = [...new Set(words.join(''))].sort();
  return <div className="concept-diagram hashing-diagrams" ref={diagramRef}>
    <table className="letter-counts">
      <caption>{caption}</caption>
      <thead><tr>
        <th scope="col">Word</th>
        {letters.map((letter) => <th key={letter} scope="col"><code>{letter}</code></th>)}
      </tr></thead>
      <tbody>{words.map((word) => <tr key={word}>
        <th scope="row"><code>{word}</code></th>
        {letters.map((letter) => <td key={letter}>{[...word].filter((char) => char === letter).length}</td>)}
      </tr>)}</tbody>
    </table>
    <figure className="letter-pairing">
      <figcaption>Two letters claim the same partner</figcaption>
      <div className="letter-mapping" role="img" aria-label={`Both ${sources.join(' and ')} map to ${target}.`}>
        {sources.map((letter) => <code className="mapping-source" key={letter}>{letter}</code>)}
        <svg viewBox="0 0 48 64" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M1 14 46 29 M42 24l4 5-6 2" />
          <path d="M1 50 46 35 M40 33l6 2-4 5" />
        </svg>
        <code className="mapping-target">{target}</code>
      </div>
    </figure>
  </div>;
}

export function ConceptDiagram({ diagram, frequencyMaps, treeExample }) {
  const illustrated = useRef(null);

  useEffect(() => {
    const figure = illustrated.current;
    if (!figure || reduceMotion()) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      figure.dataset.entered = '';
      observer.disconnect();
    }, { threshold: .35 });
    observer.observe(figure);
    return () => observer.disconnect();
  }, [frequencyMaps, treeExample]);

  if (treeExample) return <TreeTraversal {...treeExample} diagramRef={illustrated} />;
  if (frequencyMaps) return <FrequencyMapDiagrams {...frequencyMaps} diagramRef={illustrated} />;
  if (!diagram) return null;
  const [before, relation, after, caption] = diagram;
  return <figure className="concept-diagram">
    <div className="concept-diagram-flow"><code>{before}</code><span>{relation}</span><code>{after}</code></div>
    <figcaption>{caption}</figcaption>
  </figure>;
}
