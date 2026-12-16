import { stops, village, villageSections } from './curriculum.js';
import { ultimateQuests } from './ultimate-quests.js';

export function readRoute(hash) {
  const [, id, anchor, suffix, step] = hash.split('/');
  const stop = stops.find((item) => item.id === id);
  const quest = ultimateQuests.find((item) => item.id === id);
  const [foundations] = villageSections;
  const section = stop === village && (!anchor || anchor === 'concepts') ? foundations.id :
    anchor === 'concepts' ? stop?.groups?.[0].id ?? anchor : anchor;
  const villageProblem = stop === village && section?.startsWith('village-problem-');
  const hashingProblem = stop === village && section?.startsWith('hashing-problem-');
  const group = stop === village ? villageSections.find(({ id, concepts }) =>
    id === section || concepts.some((concept) => concept.id === section)) : undefined;
  let villageSection;
  if (stop === village) {
    if (section === 'problems' || villageProblem) villageSection = 'problems';
    else if (hashingProblem) villageSection = 'toolkit';
    else villageSection = group?.id ?? foundations.id;
  }
  let indexSection = stop === village && section === foundations.id ? foundations.concepts.find(({ optional }) => !optional).id : section;
  if (villageProblem) indexSection = 'problems';
  if (hashingProblem) indexSection = 'hashing-dojo';
  if (stop && stop !== village) {
    if (!section) indexSection = stop.concepts[0].id;
    if (section?.startsWith(`${stop.id}-problem-`)) indexSection = 'problems';
  }
  if (quest) {
    if (!section) indexSection = quest.categories[0]?.id;
    else if (section.startsWith(`${quest.id}-problem-`)) {
      const number = Number(section.slice(`${quest.id}-problem-`.length));
      indexSection = quest.categories.find(({ problems }) => problems.some(({ num }) => num === number))?.id;
    }
  }
  return {
    stop,
    quest,
    section,
    villageSection,
    indexSection,
    step: suffix === 'step' && /^[1-9]\d*$/.test(step) ? Number(step) : 1,
    hasStep: suffix === 'step',
  };
}

