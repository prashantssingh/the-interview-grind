import { useRef } from 'react';
import { SiteHeader } from '../components/site-header.jsx';
import { CourseIndex } from '../components/course-index.jsx';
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
    <SiteHeader hasReadCards={readState.readCards.size > 0} resetRead={readState.resetRead} />
    <main id="app" ref={reader}>
      {reading ? <ReadCardsContext value={readState}>
        <div className={route.quest ? 'wrap lesson quest-page' : 'wrap lesson'} data-stop={route.stop?.id}>
          <div className="workspace">
            <CourseIndex route={route} />
            {route.quest ? <QuestPage key={route.quest.id} route={route} /> : <ChapterPage route={route} />}
          </div>
        </div>
      </ReadCardsContext> : <OverviewPage />}
    </main>
  </>;
}
