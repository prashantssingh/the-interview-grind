import { topicStarters } from '../topic-starters.js';
import { treeEdges, treePositions, treeSetup } from '../tree-traversal.js';

const showQueue = (items) => `[${items.map((item) => `'${item}'`).join(', ')}]`;

function queueDemo({ diagram, code, captions }) {
  const queue = ['A'];
  const seen = new Set(queue);
  const values = [];
  const queues = [[...queue]];

  while (queue.length) {
    const node = queue.shift();
    values.push(node);
    for (const [from, to] of diagram.edges) {
      const neighbor = from === node ? to : diagram.undirected && to === node ? from : null;
      if (neighbor === null || seen.has(neighbor)) continue;
      seen.add(neighbor);
      queue.push(neighbor);
    }
    queues.push([...queue]);
  }

  const lines = code.split('\n').filter(Boolean);
  const queueLine = lines.findIndex((line) => line.startsWith('pending = '));
  const visitLine = lines.findIndex((line) => line.includes('pending.popleft()'));
  return {
    title: 'Trace the queue',
    targetLabel: 'Visited in order',
    values,
    diagram,
    progressLabel: 'visited',
    labels: ['Queue A', ...values.map((node) => `Visit ${node}`)],
    examples: [{ title: 'Trace the queue', code, output: showQueue(values) }],
    frame(position) {
      const visited = values.slice(0, position);
      const pending = showQueue(queues[position]);
      return {
        items: visited.map((value) => ({ key: value, value })),
        active: visited.at(-1),
        caption: captions[position],
        queue: queues[position],
        line: position === values.length ? lines.length - 1 : position ? visitLine : queueLine,
        live: `pending = ${pending}\nvisited = ${showQueue(visited)}`,
      };
    },
  };
}

function linkedListDemo() {
  const [example] = topicStarters['chain-pitfall'].examples;
  const nodes = ['A', 'B', 'C'];
  const input = [...nodes, 'None'];
  const lines = example.code.split('\n').map((line) => line.trim()).filter(Boolean);
  const start = { source: 0, count: 0, label: 'Start at A', code: 'node = head',
    caption: 'Both head and node point to A. The collected list starts empty.' };
  const steps = nodes.flatMap((node, index) => [
    { source: index, from: index, count: index + 1, active: node, label: `Read ${node}`, code: 'values.append(node.value)',
      caption: `Append ${node}’s value. The pointer stays on ${node} until the next line.` },
    { source: index + 1, from: index, count: index + 1, toSource: index + 1,
      label: `Follow next to ${input[index + 1]}`, code: 'node = node.next',
      caption: `Follow the next link from ${node} to ${input[index + 1]}.` },
  ]);
  steps.push({ source: 3, from: 3, count: 3, label: 'Return the values', code: 'return values',
    caption: 'At None, the loop ends and returns A, B, C. The second call starts at None and returns an empty list.' });

  return {
    title: 'Follow the next links',
    targetLabel: 'Collected values',
    progressLabel: 'collected',
    progressTotal: nodes.length,
    linked: true,
    input,
    values: steps.map(({ source }) => input[source]),
    sourceIndex: (index) => steps[index].from,
    labels: [start.label, ...steps.map(({ label }) => label)],
    examples: [example],
    frame(position) {
      const { source, count, active, toSource, code, caption } = position ? steps[position - 1] : start;
      const collected = nodes.slice(0, count);
      return {
        items: collected.map((value) => ({ key: value, value })),
        active, source, toSource, caption, progress: count,
        line: lines.indexOf(code),
        live: `node = ${input[source]}\nvalues = ${showQueue(collected)}`,
      };
    },
  };
}

export const traversalDemos = {
  'linked-list': linkedListDemo(),
  'tree-queue': queueDemo({
    diagram: {
      label: 'Tree with A at the root, B and C as its children, and D below B.',
      nodes: treePositions,
      edges: treeEdges,
    },
    code: `from collections import deque

${treeSetup}pending = deque([root])
visited = []

while pending:
    node = pending.popleft()
    visited.append(node.value)
    for child in (node.left, node.right):
        if child is not None:
            pending.append(child)

print(visited)`,
    captions: [
      'Put the root A in the queue. The visited list is empty.',
      'Visit A and append its left child B, then its right child C.',
      'Visit B and append D. C was already waiting, so C still goes first.',
      'Visit C. It has no children, so D is the only node left in the queue.',
      'Visit D. The queue is empty, and the visited list gives the level order.',
    ],
  }),
  'graph-queue': queueDemo({
    diagram: {
      label: 'Graph with A linked to B and C, and both B and C linked to D.',
      nodes: { ...treePositions, D: [50, 82] },
      edges: [['A', 'B'], ['A', 'C'], ['B', 'D'], ['C', 'D']],
      undirected: true,
    },
    code: `from collections import defaultdict, deque

links = [("A", "B"), ("A", "C"), ("B", "D"), ("C", "D")]
neighbors = defaultdict(list)
for left, right in links:
    neighbors[left].append(right)
    neighbors[right].append(left)

pending = deque(["A"])
seen = {"A"}
visited = []

while pending:
    node = pending.popleft()
    visited.append(node)
    for neighbor in neighbors[node]:
        if neighbor not in seen:
            seen.add(neighbor)
            pending.append(neighbor)

print(visited)`,
    captions: [
      'Queue A and mark it seen before visiting it.',
      'Visit A. Both B and C are new, so mark them seen and queue them in that order.',
      'Visit B. A is already seen. Queue D behind C and mark D seen now.',
      'Visit C. D is already marked seen, so the queue keeps just one copy of D.',
      'Visit D. Both of its neighbors are already seen, so the queue empties.',
    ],
  }),
};
