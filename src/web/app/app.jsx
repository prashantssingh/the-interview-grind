import { useRef } from 'react';
import { ChapterPage } from '../pages/chapter-page.jsx';
import { OverviewPage } from '../pages/overview-page.jsx';
import { useReadLessons } from './use-read-lessons.js';
import { useReaderNavigation } from './use-reader-navigation.js';

export function App() {
  const reader = useRef(null);
  const route = useReaderNavigation(reader);
  const { readLessons, toggleRead } = useReadLessons();

  return <>
    <header className="topbar">
      <div className="topbar-inner">
        <span className="brand">The Interview Grind</span>
      </div>
    </header>
    <main id="app" ref={reader}>
      {route.stop ? <ChapterPage key={route.stop.id} route={route} readLessons={readLessons} onToggleRead={toggleRead} /> : <OverviewPage />}
    </main>
  </>;
}
