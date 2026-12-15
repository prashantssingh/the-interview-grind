import { practicePreview } from './curriculum.js';
import { pythonExamples } from './python-examples.js';
import { walkthroughs } from './walkthroughs/walkthroughs.js';

const [counter, scan] = pythonExamples['hashing-dojo'];
export const anagram = practicePreview.find(({ num }) => num === 242);
export const twoSum = {
  num: 1,
  title: 'Two Sum',
  slug: 'two-sum',
  diff: 'Easy',
  desc: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.',
  examples: [{ input: 'nums = [2, 7, 11, 15], target = 9', output: '[0, 1]' }],
  help: ['Which two values in the example add up to the target?'],
};

export const hashingProblems = [twoSum, anagram];

export const countPassage = {
  examples: [
    { key: 'hand', title: 'By hand', code: walkthroughs.count.trace.join('\n'), output: "{'b': 1, 'a': 3, 'n': 2}" },
    { ...counter, key: 'counter', title: 'Counter' },
  ],
  instruction: 'The loop creates a key on the first encounter and increments it on each repeat.',
  why: [
    '<code>Counter</code> starts a missing key at zero, just like the hand-written loop.',
    'Once the counts are built, <code>most_common(2)</code> returns the two highest counts in descending order.',
    'Keep the hand-written loop when your update needs something more specific than adding one.',
  ],
};

export const scanPassage = {
  examples: [scan],
  instruction: 'Start with the completed counts for "swiss". The scan walks the string from left to right and looks up each character’s count.',
};

export const swissCounts = [...'swiss'].reduce((counts, letter) =>
  counts.set(letter, (counts.get(letter) ?? 0) + 1), new Map());
