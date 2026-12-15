import { LessonPassage, Why } from '../../components/lesson-passage.jsx';
import { CountToken } from '../../components/walkthrough-token.jsx';
import { ProblemExample, ProblemGrid } from '../../components/problems.jsx';
import { RichText, SectionHeading } from '../../components/ui.jsx';
import { anagram, countPassage, hashingProblems, scanPassage, swissCounts } from '../../../data/hashing-content.js';
import './hashing-lesson.css';

function SwissCounts() {
  return <div className="hashing-swiss walkthrough-tokens">
    <p className="lesson-label">Counts for "swiss"</p>
    <ul aria-label="Character counts">{[...swissCounts].map(([letter, count]) =>
      <li key={letter} aria-label={`${letter}: ${count}`}><CountToken letter={letter} count={count} /></li>)}</ul>
  </div>;
}

export function HashingLesson({ copy, children }) {
  const [count, unique] = copy.passages;
  return <>
    <LessonPassage id="hashing-dojo-idea-0" title={count.title} text={count.text} label="Passage 1 of 2"
      demo="count" editorId="hashing" editorLabel="Count occurrences" handoff examples={countPassage.examples}
      footer={<Why id="hashing-why-dialog" label="Why Counter wins" points={countPassage.why} />}>
      <p>{countPassage.instruction}</p>
    </LessonPassage>
    <LessonPassage id="hashing-dojo-idea-1" title={unique.title} text={unique.text} label="Passage 2 of 2"
      editorId="hashing-scan" editorLabel="Find the first unique character" examples={scanPassage.examples}>
      <p>{scanPassage.instruction}</p>
      <SwissCounts />
    </LessonPassage>
    <section className="hashing-practice" aria-labelledby="hashing-problems">
      <SectionHeading as="h4" className="section-label" id="hashing-problems" section="problems">Problems — your turn to solve</SectionHeading>
      <ProblemGrid problems={hashingProblems} prefix="hashing" firstExampleFor={anagram.num} />
    </section>
    <details className="hashing-more">
      <summary>More Hashing examples</summary>
      <RichText className="concept-intro">{copy.intro}</RichText>
      {children}
      <section className="hashing-extra-problem" aria-labelledby="hashing-anagram-extra">
        <h4 id="hashing-anagram-extra">{anagram.title}</h4>
        {anagram.examples.slice(1).map((example, index) => <ProblemExample key={index} {...example} />)}
      </section>
    </details>
  </>;
}
