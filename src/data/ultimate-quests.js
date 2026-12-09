import catalog from './quest-catalog.json';
import frequency from './quest-frequency.json';
import { stops } from './curriculum.js';
import { twoSum } from './hashing-content.js';

const courseProblems = new Map(stops.flatMap(({ problems }) => problems).reverse()
  .map((problem) => [problem.num, problem]));
courseProblems.set(twoSum.num, twoSum);

const categories = catalog.map(({ id, title, problems }) => ({
  id,
  title,
  problems: problems.map(({ blind75, ...problem }) => ({
    blind75,
    ...courseProblems.get(problem.num),
    ...problem,
  })).sort((a, b) => (frequency[b.num] ?? -1) - (frequency[a.num] ?? -1)),
}));

function topicFrequency({ problems }) {
  return problems.reduce((total, { num }) => total + (frequency[num] ?? 0), 0);
}

export const ultimateQuests = [
  {
    id: 'blind-75',
    name: 'Blind 75',
    topic: 'Core interview patterns',
    source: 'https://neetcode.io/practice/practice/blind75',
    categories: categories.map(({ id, title, problems }) => ({
      id, title, problems: problems.filter(({ blind75 }) => blind75),
    })).filter(({ problems }) => problems.length),
  },
  {
    id: 'neetcode-150',
    name: 'NeetCode 150',
    topic: 'Extended interview practice',
    source: 'https://neetcode.io/practice/practice/neetcode150',
    categories,
  },
].map((quest) => ({
  ...quest,
  problemCount: quest.categories.reduce((total, { problems }) => total + problems.length, 0),
  categories: [...quest.categories].sort((a, b) => topicFrequency(b) - topicFrequency(a)),
}));
