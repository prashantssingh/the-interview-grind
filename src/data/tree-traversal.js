const tree = {
  A: ['B', 'C'],
  B: ['D'],
  C: [],
  D: [],
};

export const treeRoot = 'A';
export const treePositions = {
  A: [50, 14],
  B: [26, 44],
  C: [74, 44],
  D: [14, 78],
};

export const treeEdges = Object.entries(tree).flatMap(([parent, children]) =>
  children.map((child) => [parent, child]));

export const treeSetup = `class TreeNode:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

left = TreeNode("B", left=TreeNode("D"))
root = TreeNode("A", left=left, right=TreeNode("C"))
`;

function traversalFrames(depthFirst) {
  const pending = [treeRoot];
  const visited = [];
  const frames = [{ pending: [...pending], visited: [] }];
  while (pending.length) {
    const node = depthFirst ? pending.pop() : pending.shift();
    const children = tree[node];
    visited.push(node);
    pending.push(...(depthFirst ? [...children].reverse() : children));
    frames.push({ node, pending: [...pending], visited: [...visited] });
  }
  return frames;
}

export const treeTraversals = {
  dfs: { title: 'DFS', next: 'Take from the right', collection: 'Stack', frames: traversalFrames(true) },
  bfs: { title: 'BFS', next: 'Take from the left', collection: 'Queue', frames: traversalFrames(false) },
};
