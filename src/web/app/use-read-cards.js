import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { village } from '../../data/curriculum.js';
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

function loadReadCards() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) return new Map(Object.entries(saved));

    const legacy = JSON.parse(localStorage.getItem(legacyKey));
    if (Array.isArray(legacy)) {
      return new Map(legacy.flatMap((id) => (villageCards.get(id) ?? []).map((card) => [card, null])));
    }
  } catch {
    // Read marks are still available when storage is unavailable.
  }
  return new Map();
}

export function useReadCards() {
  const [readCards, setReadCards] = useState(loadReadCards);

  const toggleRead = useCallback((id, frame) => {
    setReadCards((current) => {
      const next = new Map(current);
      if (next.has(id)) next.delete(id);
      else next.set(id, frame ?? null);
      return next;
    });
  }, []);

  useEffect(() => {
    try {
      const serialized = JSON.stringify(Object.fromEntries(readCards));
      if (localStorage.getItem(storageKey) !== serialized) localStorage.setItem(storageKey, serialized);
    } catch {
      // Read marks still work for the current visit.
    }
  }, [readCards]);

  const readLessons = useMemo(() => new Set([...villageCards]
    .filter(([, ids]) => ids.every((id) => readCards.has(id)))
    .map(([id]) => id)), [readCards]);

  return { readCards, toggleRead, readLessons };
}
