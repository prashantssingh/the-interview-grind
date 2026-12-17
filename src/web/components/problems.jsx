import { useState } from 'react';
import { problemCardId } from '../../data/curriculum.js';
import problemDiagrams from '../../data/problem-diagrams.json';
import problemExamples from '../../data/problem-examples.json';
import { getProblemRating } from '../../data/problem-ratings.js';
import { Disclosure } from './disclosure.jsx';
import { ProblemDiagram } from './problem-diagram.jsx';
import { ReadCard } from './read-card.jsx';
import { CardHeading, ReaderSection, RichText } from './ui.jsx';

export function ProblemExample({ input, output, code }) {
  const example = `Input: ${input}\nOutput: ${output}`;
  return <div className="problem-example">
    <p className="lesson-label">Example</p>
    <pre><code>{code ? `${example}\n\n${code.join('\n')}` : example}</code></pre>
  </div>;
}

function Nudges({ help, staged }) {
  const [revealed, setRevealed] = useState(1);
  if (!staged) return <RichText>{help[0]}</RichText>;
  const complete = revealed >= help.length;

  return <>
    <div className="problem-nudges" aria-live="polite">
      {help.map((hint, index) => <p key={index} data-nudge-step hidden={index >= revealed}>{hint}</p>)}
    </div>
    <button className="nudge-next" type="button" data-next-nudge aria-disabled={complete || undefined}
      onClick={() => { if (!complete) setRevealed(revealed + 1); }}>
      {complete ? 'All nudges revealed' : 'Reveal next nudge'}
    </button>
  </>;
}

function DifficultyStars({ count, label, explanation, id }) {
  const gradient = `${id}-gold`;
  return <span className="problem-stars" role="img" aria-label={`Difficulty: ${count} out of 5 stars, ${label}`}
    title={explanation}>
    {Array.from({ length: 5 }, (_, index) => <svg key={index} viewBox="0 0 17 17" aria-hidden="true">
      {index === 0 && <defs>
        <linearGradient id={gradient} x2="0%" y2="100%">
          <stop className="star-highlight" offset="0%" />
          <stop className="star-midpoint" offset="45%" />
          <stop className="star-base" offset="100%" />
        </linearGradient>
      </defs>}
      <path className={index < count ? 'star-filled' : 'star-empty'}
        fill={index < count ? `url(#${gradient})` : undefined} strokeWidth="1.1" strokeLinejoin="round"
        d="M8.5 1.1 10.8 5.8 16 6.55 12.25 10.2 13.13 15.36 8.5 12.93 3.87 15.36 4.75 10.2 1 6.55 6.2 5.8Z" />
    </svg>)}
  </span>;
}

function ProblemCard({ problem, prefix, firstExample, official, compact }) {
  const { num, title, slug, desc, help, boss, practiceSlug } = problem;
  const examples = problemExamples[num] ?? problem.examples ?? [];
  const diagram = problemDiagrams[num];
  const { stars, label, acceptance, level, reason } = getProblemRating(problem);
  const headingId = problemCardId(prefix, num);
  const exampleCards = (firstExample ? examples.slice(0, 1) : examples)
    .map((example, index) => <ProblemExample key={index} {...example} />);
  const exampleContent = num === 20 && exampleCards.length > 1
    ? <div className="problem-examples--two-up">{exampleCards}</div>
    : exampleCards;
  return <ReadCard as="article" className="problem-card" bodyClassName="problem-card-content" id={headingId} title={`#${num} ${title}`}>
    {(readControl) => <>
      <header className="problem-card-head">
        <div className="problem-tag-row">
          <p className="lesson-label">{boss ? 'Boss problem' : 'Problem'}</p>
          <DifficultyStars count={stars} label={label} id={headingId} explanation={reason && `LeetCode ${level}. ${reason}`} />
        </div>
        <CardHeading as="h3" id={headingId} tabIndex={-1}><span>#{num}</span> {title}</CardHeading>
        <p className="problem-rating-note">{label}{acceptance != null && ` · ${acceptance}% accepted on LeetCode`}</p>
      </header>
      <RichText className="problem-statement">{desc}</RichText>
      {compact && exampleCards.length > 0 ? <details className="quest-examples">
        <summary>{exampleCards.length === 1 ? 'Example' : 'Examples'}</summary>
        {exampleContent}
      </details> : exampleContent}
      <div className="problem-card-footer">
        {practiceSlug && <a href={`https://neetcode.io/problems/${practiceSlug}/question`}>Practice on NeetCode <span aria-hidden="true">↗</span></a>}
        <a href={`https://leetcode.com/problems/${slug}/`}>{practiceSlug ? 'LeetCode Premium' : 'Solve on LeetCode'} <span aria-hidden="true">↗</span></a>
        {diagram && <Disclosure id={`${headingId}-diagram`} label="Show diagram" title={`${title} example diagram`}
          className="problem-diagram">
          <ProblemDiagram panels={diagram} />
        </Disclosure>}
        {help?.length > 0 && <Disclosure id={`${prefix}-nudge-${num}`} label="Stuck? Reveal a nudge" title="A nudge">
          <Nudges help={help} staged={official} />
        </Disclosure>}
      </div>
      {readControl}
    </>}
  </ReadCard>;
}

export function ProblemGrid({ problems, prefix, official = false, firstExampleFor, compact = false }) {
  return <div className="problem-grid">
    {problems.map((problem) => <ProblemCard key={problem.num} problem={problem} prefix={prefix}
      official={official} firstExample={problem.num === firstExampleFor} compact={compact} />)}
  </div>;
}

export function ProblemSection({ problems, prefix, preview = false, children }) {
  if (!problems.length) return null;
  return <ReaderSection className="reader-problems" headingId="problems" title="Problems — your turn to solve">
    {children}
    {preview && <p className="problem-intro">Try these sample problems from the next two chapters. Work through an input by hand first, then try your solution on LeetCode.</p>}
    <ProblemGrid problems={problems} prefix={prefix} official={!preview} />
  </ReaderSection>;
}
