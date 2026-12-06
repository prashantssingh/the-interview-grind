const paragraphStarts = {
  village: 'Before you touch a single algorithm',
  meadows: 'Take your time on this stop',
  foothills: 'This family is the single most tested',
  chainwood: 'Nothing on this stop is truly hard',
  forest: 'You will master the depth-first shapes',
  isles: 'Once that clicks',
  highlands: 'Alongside the heaps',
  ridge: 'None of these ideas is deep',
  mountains: 'And the design problems ask',
  'compare-pitfall': 'And when a problem asks you',
  'editing-pitfall': 'When a problem asks you to rotate',
  'chain-pitfall': 'And when you meet Floyd',
  'recursion-pitfall': 'Whatever style you choose',
  'visited-pitfall': 'Finally, know that marking visited',
  'heap-pitfall': 'When you do reach for',
  'search-pitfall': 'Remember also that the standard library',
  'undo-pitfall': 'With dynamic programming',
  cache: 'When a miss arrives at a full shelf',
};

export function openingParagraphs(id, copy) {
  if (!copy) return [];
  const start = paragraphStarts[id];
  const boundary = start ? copy.indexOf(` ${start}`) : -1;
  return boundary < 0 ? [copy] : [copy.slice(0, boundary), copy.slice(boundary + 1)];
}
