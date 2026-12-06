import { chapterLessons } from './chapter-lessons.js';
import { pythonExamples } from './python-examples.js';
import { village, villageTitles } from './curriculum.js';
import { villageLessons } from './village-lessons.js';
import { walkthroughs } from './walkthroughs/walkthroughs.js';

export function getVillagePassages(concept, start = 0) {
  const { passages } = villageLessons[concept.id];
  const visible = passages.slice(start);
  return visible.flatMap(({ title, text, traceText, why, demo, walkthrough }, offset) => {
    const index = start + offset;
    const id = `${concept.id}-idea-${index}`;
    const example = pythonExamples[concept.id][index];
    const label = `Passage ${offset + 1} of ${visible.length}`;
    const activeDemo = walkthrough ? concept.demo : demo;
    const passage = {
      id, title, label, why, demo: activeDemo, text: walkthrough ? traceText : text,
      examples: activeDemo ? walkthroughs[activeDemo].examples : [example],
    };
    return walkthrough ? [passage, { id: `${id}-example`, title: example.title, text, examples: [example] }] : [passage];
  });
}

export function getChapterPassages(concept) {
  const { passages } = concept.passages ? concept : chapterLessons[concept.id];
  return passages.map(({ id, title, text, why, examples, trace }, index) => ({
    id: id ?? `${concept.id}-idea-${index}`,
    title,
    text,
    why,
    demo: trace ? concept.demo : undefined,
    examples: trace ? walkthroughs[concept.demo].examples : examples,
    recommended: index === 0 && ['compare-pitfall', 'editing-pitfall'].includes(concept.id),
  }));
}

export function getConceptContent(stop, concept) {
  const isVillageLesson = stop === village && !concept.passages;
  const copy = concept.passages ? concept : (isVillageLesson ? villageLessons : chapterLessons)[concept.id];
  const hashing = concept.id === 'hashing-dojo';
  return {
    copy,
    hashing,
    title: villageTitles[concept.id] ?? copy.title ?? concept.title,
    intro: isVillageLesson && (copy.prompts || hashing) ? undefined : copy.intro ?? concept.text,
    treeExample: concept.id === 'recursion-pitfall' ? stop.problems.find(({ num }) => num === 102)?.examples[0] : undefined,
    takeaway: concept.takeaway ?? copy.takeaway,
  };
}
