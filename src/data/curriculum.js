import curriculum from './track-content.json';
import { chapterTopics } from './chapter-topics.js';
import { firstProgram } from './first-program.js';
import { pythonLessons } from './python-lessons.js';

const previewNumbers = new Set([242, 557, 88]);

function villageWithClasses(concepts) {
  const toolkitStart = concepts.findIndex(({ id }) => id === 'hashing-dojo');
  return [...concepts.slice(0, toolkitStart), ...pythonLessons.village, ...concepts.slice(toolkitStart)];
}

export const stops = curriculum.stops.map(({ id, name, levelTag, concepts, problems }) => {
  const lessons = new Map([...concepts, ...pythonLessons[id]].map((concept) => [concept.id, concept]));
  const groups = chapterTopics[id]?.map(({ id, title, lessons: ids }) => ({
    id, title, concepts: ids.map((lessonId) => lessons.get(lessonId)),
  }));
  return {
    id,
    name,
    topic: levelTag.split(' · ')[1],
    concepts: groups ? groups.flatMap((group) => group.concepts) : villageWithClasses(concepts),
    groups,
    problems,
  };
});

export const practicePreview = stops.slice(1, 3).flatMap(({ problems }) =>
  problems.filter(({ num }) => previewNumbers.has(num)));

export function problemCardId(prefix, num) {
  return `${prefix}-problem-${num}`;
}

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
  { id: 'foundations', title: 'Foundations', concepts: [firstProgram, ...village.concepts.slice(0, toolkitStart)] },
  { id: 'toolkit', title: 'Toolkit', concepts: village.concepts.slice(toolkitStart, practiceStart) },
  { id: 'practice', title: 'Practice', concepts: village.concepts.slice(practiceStart), optional: true },
];
