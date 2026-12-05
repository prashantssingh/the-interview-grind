import { useCallback, useEffect, useRef, useState } from 'react';

const storageKey = 'interview-grind-reader:read-lessons';

function loadReadLessons() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved)) return new Set(saved);
  } catch {
    // Read marks can still be used for the current visit.
  }
  return new Set();
}

export function useReadLessons() {
  const [readLessons, setReadLessons] = useState(loadReadLessons);
  const lastSaved = useRef(readLessons);

  const toggleRead = useCallback((lesson) => {
    setReadLessons((current) => {
      const next = new Set(current);
      if (next.has(lesson)) next.delete(lesson);
      else next.add(lesson);
      return next;
    });
  }, []);

  useEffect(() => {
    if (lastSaved.current === readLessons) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify([...readLessons]));
      lastSaved.current = readLessons;
    } catch {
      // Read marks can still be used for the current visit.
    }
  }, [readLessons]);

  return { readLessons, toggleRead };
}
