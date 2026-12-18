import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { problemCardId, stops, village } from '../../data/curriculum.js';
import { firstProgram } from '../../data/first-program.js';
import { hashingProblems } from '../../data/hashing-content.js';
import { getChapterPassages, getVillagePassages } from '../../data/lesson-content.js';
import { villageLessons } from '../../data/village-lessons.js';

export const ReadCardsContext = createContext(null);

const storageKey = 'interview-grind-reader:read-cards';
const legacyKey = 'interview-grind-reader:read-lessons';
const villageCards = new Map(village.concepts.map((concept) => {
  const { id } = concept;
  if (concept.passages) return [id, getChapterPassages(concept).map((passage) => passage.id)];
  if (villageLessons[id].prompts) return [id, [`${id}-prompts`]];
  const hashing = id === 'hashing-dojo';
  const ids = getVillagePassages(concept, hashing ? 2 : 0).map((passage) => passage.id);
  if (hashing) ids.unshift(`${id}-idea-0`, `${id}-idea-1`);
  return [id, ids];
}));

// Legacy lesson marks covered passages only. Keep their migration separate
// from the full set of cards that can be marked in today's reader.
const lessonCards = new Map(villageCards);
lessonCards.set(firstProgram.id, firstProgram.passages.map(({ id }) => id));
lessonCards.set('hashing-dojo', [
  ...villageCards.get('hashing-dojo'),
  ...hashingProblems.map(({ num }) => problemCardId('hashing', num)),
]);
for (const stop of stops) {
  if (stop === village) continue;
  for (const concept of stop.concepts) {
    lessonCards.set(concept.id, getChapterPassages(concept).map(({ id }) => id));
  }
}

function loadReadCards() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved?.readCards)) {
      return {
        readCards: new Set(saved.readCards),
        savedFrames: new Map(Object.entries(saved.savedFrames ?? {})),
        problemStamps: new Map(Object.entries(saved.problemStamps ?? {})),
      };
    }
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
      return {
        readCards: new Set(Object.keys(saved)),
        savedFrames: new Map(Object.entries(saved).filter(([, frame]) => Number.isSafeInteger(frame))),
        problemStamps: new Map(),
      };
    }

    const legacy = JSON.parse(localStorage.getItem(legacyKey));
    if (Array.isArray(legacy)) {
      return {
        readCards: new Set(legacy.flatMap((id) => villageCards.get(id) ?? [])),
        savedFrames: new Map(),
        problemStamps: new Map(),
      };
    }
  } catch {
    // Read marks are still available when storage is unavailable.
  }
  return { readCards: new Set(), savedFrames: new Map(), problemStamps: new Map() };
}

export function useReadCards() {
  const [{ readCards, savedFrames, problemStamps, resetVersion = 0 }, setProgress] = useState(loadReadCards);

  const toggleRead = useCallback((id, frame, resetVersion, stamp) => {
    setProgress((current) => {
      if (resetVersion !== (current.resetVersion ?? 0)) return current;
      const nextReadCards = new Set(current.readCards);
      if (nextReadCards.delete(id)) {
        if (!current.problemStamps.has(id)) return { ...current, readCards: nextReadCards };
        const nextStamps = new Map(current.problemStamps);
        nextStamps.delete(id);
        return { ...current, readCards: nextReadCards, problemStamps: nextStamps };
      }

      nextReadCards.add(id);
      return {
        ...current,
        readCards: nextReadCards,
        savedFrames: frame === undefined ? current.savedFrames : new Map(current.savedFrames).set(id, frame),
        problemStamps: stamp ? new Map(current.problemStamps).set(id, stamp) : current.problemStamps,
      };
    });
  }, []);

  const resetRead = useCallback(() => {
    setProgress((current) => current.readCards.size ? {
      ...current, readCards: new Set(), problemStamps: new Map(), resetVersion: (current.resetVersion ?? 0) + 1,
    } : current);
  }, []);

  useEffect(() => {
    try {
      const serialized = JSON.stringify({
        readCards: [...readCards],
        savedFrames: Object.fromEntries(savedFrames),
        problemStamps: Object.fromEntries(problemStamps),
      });
      if (localStorage.getItem(storageKey) !== serialized) localStorage.setItem(storageKey, serialized);
    } catch {
      // Read marks still work for the current visit.
    }
  }, [readCards, savedFrames, problemStamps]);

  const readLessons = useMemo(() => new Set([...lessonCards]
    .filter(([, ids]) => ids.length && ids.every((id) => readCards.has(id)))
    .map(([id]) => id)), [readCards]);

  return { readCards, savedFrames, problemStamps, toggleRead, resetRead, readLessons, resetVersion };
}
