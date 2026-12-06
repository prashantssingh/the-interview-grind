import { useRef } from 'react';
import { ChapterPage } from '../pages/chapter-page.jsx';
import { OverviewPage } from '../pages/overview-page.jsx';
import { ReadCardsContext, useReadCards } from './use-read-cards.js';
import { useReaderNavigation } from './use-reader-navigation.js';

export function App() {
  const reader = useRef(null);
  const route = useReaderNavigation(reader);
  const readState = useReadCards();

  return <>
    <header className="topbar">
      <div className="topbar-inner">
        <span className="brand">The Interview Grind</span>
      </div>
    </header>
    <main id="app" ref={reader}>
      {route.stop ? <ReadCardsContext value={readState}>
        <ChapterPage route={route} readLessons={readState.readLessons} />
      </ReadCardsContext> : <OverviewPage />}
    </main>
  </>;
}
