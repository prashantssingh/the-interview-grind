import { pythonExamples } from '../python-examples.js';
import { chapterDemos } from './chapter-demos.js';
import { traversalDemos } from './traversal-demos.js';

const listValues = [10, 20, 30, 40];
const characters = [...'banana'];
const reverseText = 'python';
const filterValues = [1, 2, 3, 4];

const listExample = {
  title: 'Trace the slice',
  code: 'values = []\nfor value in (10, 20, 30, 40):\n    values.append(value)\nprint(values[1:3])',
  output: '[20, 30]',
};
const reverseExample = {
  key: 'slice', title: 'Slice',
  code: 's = "python"\nbackward = s[::-1]\nprint(backward)\nprint(s)',
  output: pythonExamples['strings-dojo'][1].output,
};
const loopExample = {
  key: 'loop', title: 'By hand',
  code: 'nums = [1, 2, 3, 4]\nsquares = []\nfor x in nums:\n    if x % 2 == 0:\n        squares.append(x * x)\nprint(squares)',
  output: pythonExamples['tools-dojo'][0].output,
};

function listFrame(position) {
  const index = position - 1;
  const value = listValues[index];
  const complete = position === listValues.length;
  const values = listValues.slice(0, position);
  return {
    items: values.map((value, slot) => ({ key: String(slot), value, slice: complete && slot >= 1 && slot < 3 })),
    active: String(index),
    caption: complete ? 'The slice takes 20 and 30. Index 3 is the stop, so 40 stays outside the slice.' :
      position ? `The value ${value} lands at index ${index}.` :
        'Advance one value at a time. Predict which values this list would return for values[1:3].',
    line: complete ? 3 : position ? 2 : 0,
    live: `values = [${values.join(', ')}]`,
  };
}

function countFrame(position) {
  const counts = new Map();
  for (const character of characters.slice(0, position)) {
    counts.set(character, (counts.get(character) ?? 0) + 1);
  }
  const active = characters[position - 1];
  const count = counts.get(active);
  const complete = position === characters.length;
  let caption = 'Advance one character at a time. Watch whether it adds a key or updates a count.';
  if (count === 1) caption = `The first “${active}” creates a key with a count of 1.`;
  if (count > 1) caption = `The key “${active}” already exists, so its count goes from ${count - 1} to ${count}.`;
  if (complete) caption = 'The last “a” raises its count to 3. The dictionary now holds the counts for all six characters.';
  return {
    items: [...counts].map(([key, value]) => ({ key, value })),
    active, caption,
    trace: position ? (count === 1 ? 1 : 2) : 0,
  };
}

function reverseFrame(position) {
  const slice = [...reverseText].reverse().slice(0, position);
  const character = slice.at(-1);
  const complete = position === reverseText.length;
  return {
    items: slice.map((value, index) => ({ key: String(index), value })),
    active: String(position - 1),
    caption: complete ? 'The reversed string is complete. The original stays intact.' :
      position ? `Read “${character}” from the end and add it to the result.` :
        'Start with an empty result and read the string from right to left.',
    line: complete ? 2 : position ? 1 : 0,
    live: `backward = "${slice.join('')}"`,
  };
}

function filterFrame(position) {
  const values = filterValues.slice(0, position);
  const current = values.at(-1);
  const even = current % 2 === 0;
  const complete = position === filterValues.length;
  const items = values.flatMap((value, index) => value % 2 === 0 ? [{ key: String(index), value: value ** 2 }] : []);
  return {
    items,
    active: String(position - 1),
    caption: !position ? 'Start empty. Read the numbers from left to right.' :
      even ? `${current} is even. Add its square, ${current ** 2}.` : `${current} is odd. Skip it.`,
    lines: complete ? [5, 4] : !position ? [1, 0] : even ? [4, 2] : [3, 2],
    live: `squares = [${items.map(({ value }) => value).join(', ')}]`,
  };
}

export const walkthroughs = {
  walk: {
    title: 'Trace the slice', targetLabel: 'List', values: listValues, frame: listFrame,
    labels: ['Start', 'Place first', 'Place second', 'Place third', 'Read slice'],
    examples: [listExample],
  },
  count: {
    title: 'Trace the count', targetLabel: 'Counts — dictionary', values: characters, frame: countFrame,
    labels: ['Start', 'Add first key', 'Add second key', 'Add third key', 'Increase count', 'Count again', 'Finish count'],
    trace: ['counts = {}', 'counts[character] = 1', 'counts[character] += 1'],
  },
  reverse: {
    title: 'Trace the reverse slice', targetLabel: 'Reversed string', values: [...reverseText],
    frame: reverseFrame, sourceIndex: (index) => reverseText.length - 1 - index,
    labels: ['Start', 'Read n', 'Read o', 'Read h', 'Read t', 'Read y', 'Read p'],
    examples: [reverseExample, { ...pythonExamples['strings-dojo'][1], key: 'reversed', title: 'Join with reversed()' }],
  },
  filter: {
    title: 'Trace the comprehension', targetLabel: 'Squares', values: filterValues, frame: filterFrame,
    labels: ['Start', 'Skip 1', 'Keep 2', 'Skip 3', 'Keep 4'],
    examples: [loopExample, { ...pythonExamples['tools-dojo'][0], key: 'comprehension', title: 'Comprehension' }],
  },
  ...chapterDemos,
  ...traversalDemos,
};
