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
        queue: pending,
        line: position === values.length ? lines.length - 1 : position ? visitLine : queueLine,
        live: `pending = ${pending}\nvisited = ${showQueue(visited)}`,
      };
    },
  };
}

const topNodes = { A: [64, 20], B: [24, 62], C: [104, 62] };

export const traversalDemos = {
  'tree-queue': queueDemo({
    diagram: {
      label: 'Tree with A at the root, B and C as its children, and D below B.',
      nodes: { ...topNodes, D: [24, 106] },
      edges: [['A', 'B'], ['A', 'C'], ['B', 'D']],
    },
    code: `from collections import deque

class TreeNode:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

left = TreeNode("B", left=TreeNode("D"))
root = TreeNode("A", left=left, right=TreeNode("C"))
pending = deque([root])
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
      nodes: { ...topNodes, D: [64, 106] },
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
      'Visit C. It also leads to D, which is already waiting in the queue.',
      'Visit D. Both of its neighbors are already seen, so the queue empties.',
    ],
  }),
};
