import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

const curriculum = JSON.parse(readFileSync(new URL('../../../content/track-content.json', import.meta.url)));
const previewNumbers = new Set([242, 557, 88]);
const practicePreview = curriculum.stops.slice(1, 3).flatMap(({ problems }) => problems.filter(({ num }) => previewNumbers.has(num)));
const sampleStops = curriculum.stops.slice(0, 3).map(({ id, name, levelTag, intro, concepts, problems }) => {
  const firstProblem = problems[0];
  const { num, title, diff, xp, desc, examples } = firstProblem ?? {};

  return {
    id, name, topic: levelTag.split(' · ')[1], intro,
    concepts: id === 'village' ? concepts : concepts.slice(0, 1),
    problem: firstProblem ? { num, title, diff, xp, desc, examples } : null,
  };
});

export default defineConfig({
  base: './',
  plugins: [viteSingleFile()],
  define: {
    __SAMPLE_STOPS__: JSON.stringify(sampleStops),
    __PRACTICE_PREVIEW__: JSON.stringify(practicePreview),
  },
});
