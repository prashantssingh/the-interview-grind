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
      {nodes.map((node) => <span key={node.index} className="tree-node" style={{ '--x': `${node.x}%`, '--y': `${node.y}%` }}>
        {node.value}<sup>{order.indexOf(node) + 1}</sup>
      </span>)}
    </div>
    <p className="tree-order">{result}</p>
  </section>;
}

function TreeTraversal(props) {
  const { nodes, depthOrder, breadthResult, depthResult } = getTreeTraversal(props);
  return <figure className="concept-diagram tree-traversal">
    <figcaption>One tree, two visit orders</figcaption>
    <div className="tree-walks">
      <TreeWalk title="Level order" strategy="BFS" nodes={nodes} order={nodes}
        result={breadthResult} showLevels />
      <TreeWalk title="Inorder" strategy="DFS" nodes={nodes} order={depthOrder}
        result={depthResult} />
    </div>
  </figure>;
}

export function ConceptDiagram({ diagram, treeExample }) {
  if (treeExample) return <TreeTraversal {...treeExample} />;
  if (!diagram) return null;
  const [before, relation, after, caption] = diagram;
  return <figure className="concept-diagram">
    <div className="concept-diagram-flow"><code>{before}</code><span>{relation}</span><code>{after}</code></div>
    <figcaption>{caption}</figcaption>
  </figure>;
}
