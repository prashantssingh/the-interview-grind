import curriculum from './track-content.json';

const previewNumbers = new Set([242, 557, 88]);

export const stops = curriculum.stops.map(({ id, name, levelTag, intro, concepts, problems }) => ({
  id,
  name,
  topic: levelTag.split(' · ')[1],
  intro,
  concepts,
  problems,
}));

export const practicePreview = stops.slice(1, 3).flatMap(({ problems }) =>
  problems.filter(({ num }) => previewNumbers.has(num)));

export const village = stops[0];
export const villageTitles = {
  'lists-dojo': 'Lists',
  'grid-pitfall': 'Grids',
  'strings-dojo': 'Strings',
  'mutable-pitfall': 'Defaults',
  'hashing-dojo': 'Hashing',
  'tools-dojo': 'Idioms',
  'gifts-fact': 'Shortcuts',
  fluency: 'Fluency',
  'boss-check': 'Review',
};
const toolkitStart = village.concepts.findIndex(({ id }) => id === 'hashing-dojo');
const practiceStart = village.concepts.findIndex(({ id }) => id === 'fluency');
export const villageSections = [
  { id: 'foundations', title: 'Foundations', concepts: village.concepts.slice(0, toolkitStart) },
  { id: 'toolkit', title: 'Toolkit', concepts: village.concepts.slice(toolkitStart, practiceStart) },
  { id: 'practice', title: 'Practice', concepts: village.concepts.slice(practiceStart), optional: true },
];
export const villageIntro = village.intro.split(/ (?=Before you touch a single algorithm)/);
