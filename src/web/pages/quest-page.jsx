import { CourseIndex } from '../components/course-index.jsx';
import { QuestScene } from '../components/landmark-art.jsx';
import { ProblemGrid } from '../components/problems.jsx';
import { SectionHeading } from '../components/ui.jsx';

export function QuestPage({ route, readLessons }) {
  const { quest } = route;
  return <div className="wrap lesson quest-page">
    <div className="workspace">
      <CourseIndex route={route} readLessons={readLessons} />
      <div className="reader" data-quest={quest.id}>
        <header className="lesson-heading reader-opening quest-heading">
          <div>
            <h1 id="lesson-title" tabIndex={-1}>{quest.name}</h1>
            <p className="intro">{quest.problemCount} interview problems grouped by topic and ranked by reported interview frequency.</p>
            <div className="quest-resources">
              <a href={quest.source}>Original list on NeetCode <span aria-hidden="true">↗</span></a>
              <details>
                <summary>How stars are rated</summary>
                <p>One star is Easy, three stars is Medium, and five stars is Hard. Select tougher Easy and Medium problems earn two and four stars. The reader uses LeetCode acceptance rates, public discussions, and the work required in an interview.</p>
              </details>
            </div>
          </div>
          <QuestScene questId={quest.id} className="quest-interior-art" inside />
        </header>
        {quest.categories.map(({ id, title, problems }) => <section className="lesson-section quest-problems"
          aria-labelledby={id} key={id}>
          <SectionHeading id={id} section="problems">{title}</SectionHeading>
          <ProblemGrid problems={problems} prefix={quest.id} official compact />
        </section>)}
      </div>
    </div>
  </div>;
}
