const paragraphStarts = {
  'compare-pitfall': 'And when a problem asks you',
  'editing-pitfall': 'When a problem asks you to rotate',
  'chain-pitfall': 'And when you meet Floyd',
  'recursion-pitfall': 'Whatever style you choose',
  'visited-pitfall': 'Finally, know that marking visited',
  'heap-pitfall': 'When you do reach for',
  cache: 'When a miss arrives at a full shelf',
};

export function openingParagraphs(id, copy) {
  if (!copy) return [];
  const start = paragraphStarts[id];
  const boundary = start ? copy.indexOf(` ${start}`) : -1;
  return boundary < 0 ? [copy] : [copy.slice(0, boundary), copy.slice(boundary + 1)];
}
