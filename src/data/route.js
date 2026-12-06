import { stops, village, villageSections } from './curriculum.js';

export function readRoute(hash) {
  const [, id, anchor, suffix, step] = hash.split('/');
  const stop = stops.find((item) => item.id === id);
  const [foundations] = villageSections;
  const section = stop === village && (!anchor || anchor === 'concepts') ? foundations.id :
    anchor === 'concepts' ? stop?.groups?.[0].id ?? anchor : anchor;
  const villageProblem = stop === village && section?.startsWith('village-problem-');
  const hashingProblem = stop === village && section?.startsWith('hashing-problem-');
  const group = stop === village ? villageSections.find(({ id, concepts }) =>
    id === section || concepts.some((concept) => concept.id === section)) : undefined;
  let page;
  if (stop === village) {
    if (section === 'problems' || villageProblem) page = 'problems';
    else if (hashingProblem) page = 'toolkit';
    else page = group?.id ?? foundations.id;
  }
  let indexSection = group && section === group.id ? group.concepts[0].id : section;
  if (villageProblem) indexSection = 'problems';
  if (hashingProblem) indexSection = 'hashing-dojo';
  if (stop && stop !== village) {
    if (!section) indexSection = stop.concepts[0].id;
    if (section?.startsWith(`${stop.id}-problem-`)) indexSection = 'problems';
  }
  return {
    stop,
    section,
    page,
    indexSection,
    step: suffix === 'step' && /^[1-9]\d*$/.test(step) ? Number(step) : 1,
    hasStep: suffix === 'step',
  };
}

