const positions = [[46, 16], [22, 48], [70, 48], [53, 80], [88, 80]];

function inorder(node) {
  return node ? [...inorder(node.left), node, ...inorder(node.right)] : [];
}

export function getTreeTraversal({ input, output }) {
  const values = JSON.parse(input.slice(input.indexOf('=') + 1));
  let nextPosition = 0;
  const slots = values.map((value, index) => {
    if (value === null) return null;
    const [x, y] = positions[nextPosition++];
    return { value, index, x, y };
  });
  const nodes = slots.filter(Boolean);
  nodes.forEach((node, index) => {
    node.left = slots[2 * index + 1];
    node.right = slots[2 * index + 2];
  });
  const levels = JSON.parse(output);
  const depthOrder = inorder(nodes[0]);
  return {
    nodes,
    depthOrder,
    breadthResult: levels.map((level) => `[${level.join(', ')}]`).join(' · '),
    depthResult: depthOrder.map(({ value }) => value).join(' → '),
  };
}
