import { useState } from 'react';
import { Disclosure } from './disclosure.jsx';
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

function ProblemCard({ problem, prefix, firstExample, official }) {
  const { num, title, slug, diff, desc, examples, help, xp, boss } = problem;
  const headingId = `${prefix}-problem-${num}`;
  return <article className={`problem-card${boss ? ' problem-boss' : ''}`} aria-labelledby={headingId}>
    <div className="problem-card-head">
      <div className="problem-heading">
        {boss && <span className="boss-medallion" aria-hidden="true">★</span>}
        <div>
          <p className="lesson-label">{boss ? 'Boss problem' : 'Problem'}</p>
          <h3 id={headingId} tabIndex={-1}><span>#{num}</span> {title}</h3>
        </div>
      </div>
      <div className="problem-badges">
        <span className="difficulty">{diff}</span>{official && <span className="problem-xp">{xp} XP</span>}
      </div>
    </div>
    {boss && <div className="boss-threat">
      <p className="lesson-label">Threat · max</p>
      <div className="boss-meter" role="meter" aria-label="Threat" aria-valuemin={0} aria-valuemax={5} aria-valuenow={5} />
    </div>}
    <RichText className="problem-statement">{desc}</RichText>
    {(firstExample ? examples.slice(0, 1) : examples).map((example, index) => <ProblemExample key={index} {...example} />)}
    <div className="problem-card-footer">
      <a href={`https://leetcode.com/problems/${slug}/`}>Solve on LeetCode <span aria-hidden="true">↗</span></a>
      <Disclosure id={`${prefix}-nudge-${num}`} label="Stuck? Reveal a nudge" title="A nudge">
        <Nudges help={help} staged={official} />
      </Disclosure>
    </div>
  </article>;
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
