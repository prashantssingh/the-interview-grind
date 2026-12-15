import { useEffect, useRef } from 'react';
import { reduceMotion } from '../app/motion.js';
import { WalkthroughToken } from './walkthrough-token.jsx';
import './concept-diagram.css';

function FrequencyMapDiagrams({ diagramRef, words, caption, sources, target }) {
  const letters = [...new Set(words.join(''))].sort();
  return <div className="concept-diagram hashing-diagrams walkthrough-tokens" ref={diagramRef}>
    <table className="letter-counts">
      <caption>{caption}</caption>
      <thead><tr>
        <th scope="col">Word</th>
        {letters.map((letter) => <th key={letter} scope="col"><code>{letter}</code></th>)}
      </tr></thead>
      <tbody>{words.map((word) => <tr key={word}>
        <th scope="row"><code>{word}</code></th>
        {letters.map((letter, index) => <td key={letter} style={{ '--column': index }}>
          <WalkthroughToken>{[...word].filter((char) => char === letter).length}</WalkthroughToken>
        </td>)}
      </tr>)}</tbody>
    </table>
    <figure className="letter-pairing">
      <figcaption>Two letters claim the same partner</figcaption>
      <div className="letter-mapping" role="img" aria-label={`Both ${sources.join(' and ')} map to ${target}.`}>
        {sources.map((letter) => <WalkthroughToken className="mapping-source" key={letter}>{letter}</WalkthroughToken>)}
        <svg viewBox="0 0 48 64" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path pathLength="1" d="M1 14 46 29 M42 24l4 5-6 2" />
          <path pathLength="1" d="M1 50 46 35 M40 33l6 2-4 5" />
        </svg>
        <WalkthroughToken className="mapping-target">{target}</WalkthroughToken>
      </div>
    </figure>
  </div>;
}

export function ConceptDiagram({ diagram, frequencyMaps }) {
  const illustrated = useRef(null);

  useEffect(() => {
    const figure = illustrated.current;
    if (!figure || reduceMotion()) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      figure.dataset.entered = '';
      observer.disconnect();
    }, { threshold: .35 });
    observer.observe(figure);
    return () => observer.disconnect();
  }, [frequencyMaps]);

  if (frequencyMaps) return <FrequencyMapDiagrams {...frequencyMaps} diagramRef={illustrated} />;
  if (!diagram) return null;
  const [before, relation, after, caption] = diagram;
  return <figure className="concept-diagram">
    <div className="concept-diagram-flow"><code>{before}</code><span>{relation}</span><code>{after}</code></div>
    <figcaption>{caption}</figcaption>
  </figure>;
}
