import back from 'lucide-react/dist/esm/icons/arrow-left.js';
import rotateCcw from 'lucide-react/dist/esm/icons/rotate-ccw.js';
import { useRef } from 'react';
import { Icon } from '../components/ui.jsx';
import { ChapterPage } from '../pages/chapter-page.jsx';
import { OverviewPage } from '../pages/overview-page.jsx';
import { QuestPage } from '../pages/quest-page.jsx';
import { ReadCardsContext, useReadCards } from './use-read-cards.js';
import { useReaderNavigation } from './use-reader-navigation.js';

export function App() {
  const reader = useRef(null);
  const route = useReaderNavigation(reader);
  const readState = useReadCards();
  const reading = route.stop || route.quest;

  return <>
    <header className="topbar">
      <div className="topbar-inner">
        <span className="brand">The Interview Grind</span>
        <button className="button reset-read" type="button" onClick={readState.resetRead}
          aria-disabled={readState.readCards.size === 0}>
          <Icon svg={rotateCcw} />
          Reset read progress
        </button>
      </div>
    </header>
    <main id="app" ref={reader}>
      {reading ? <ReadCardsContext value={readState}>
        <div className="reader-return">
          <a className="back-link wrap" href="#/"><Icon svg={back} /> Back to track</a>
        </div>
        {route.quest ? <QuestPage key={route.quest.id} route={route} readLessons={readState.readLessons} /> :
          <ChapterPage route={route} readLessons={readState.readLessons} />}
      </ReadCardsContext> : <OverviewPage />}
    </main>
  </>;
}
