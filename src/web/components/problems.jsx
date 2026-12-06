import { useState } from 'react';
import { Disclosure } from './disclosure.jsx';
import { ReadCard } from './read-card.jsx';
import { RichText, SectionHeading } from './ui.jsx';

export function ProblemExample({ input, output }) {
  return <div className="problem-example">
    <p className="lesson-label">Example</p>
    <pre><code>{`Input: ${input}\nOutput: ${output}`}</code></pre>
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

function DifficultyStars({ count, id }) {
  const gradient = `${id}-gold`;
  return <span className="problem-stars" role="img" aria-label={`Difficulty: ${count} out of 5 stars`}>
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

const starCounts = { Easy: 2, Medium: 3, Hard: 4 };

function ProblemCard({ problem, prefix, firstExample, official }) {
  const { num, title, slug, diff, desc, examples, help, boss } = problem;
  const headingId = `${prefix}-problem-${num}`;
  return <ReadCard as="article" className="problem-card" bodyClassName="problem-card-content" id={headingId} title={`#${num} ${title}`}>
    {(readControl) => <>
      <header className="problem-card-head">
        <div className="problem-tag-row">
          <p className="lesson-label">{boss ? 'Boss problem' : 'Problem'}</p>
          <DifficultyStars count={boss ? 5 : starCounts[diff]} id={headingId} />
        </div>
        <h3 id={headingId} tabIndex={-1}><span>#{num}</span> {title}</h3>
      </header>
      <RichText className="problem-statement">{desc}</RichText>
      {(firstExample ? examples.slice(0, 1) : examples).map((example, index) => <ProblemExample key={index} {...example} />)}
      <div className="problem-card-footer">
        <a href={`https://leetcode.com/problems/${slug}/`}>Solve on LeetCode <span aria-hidden="true">↗</span></a>
        <Disclosure id={`${prefix}-nudge-${num}`} label="Stuck? Reveal a nudge" title="A nudge">
          <Nudges help={help} staged={official} />
        </Disclosure>
      </div>
      {readControl}
    </>}
  </ReadCard>;
}

export function ProblemGrid({ problems, prefix, official = false, firstExampleFor }) {
  return <div className="problem-grid">
    {problems.map((problem) => <ProblemCard key={problem.num} problem={problem} prefix={prefix}
      official={official} firstExample={problem.num === firstExampleFor} />)}
  </div>;
}

export function ProblemSection({ problems, prefix, preview = false }) {
  if (!problems.length) return null;
  return <section className="lesson-section reader-problems" aria-labelledby="problems">
    <SectionHeading id="problems">Problems — your turn to solve</SectionHeading>
    {preview && <p className="problem-intro">Try these sample problems from the next two chapters. Work through an input by hand first, then try your solution on LeetCode.</p>}
    <ProblemGrid problems={problems} prefix={prefix} official={!preview} />
  </section>;
}
