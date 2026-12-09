import chevron from 'lucide-react/dist/esm/icons/chevron-right.js';
import { useEffect, useRef } from 'react';
import { Icon } from './ui.jsx';
import './chapter-end.css';

export function ChapterEnd({ name, next }) {
  const marker = useRef(null);

  useEffect(() => {
    const element = marker.current;
    const threshold = .65;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < threshold) return;
      element.dataset.arrived = '';
      observer.disconnect();
    }, { threshold });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <footer className="lesson-bridge chapter-end">
    <a href={`#/${next?.id ?? ''}`}>
      <span>
        {next && <span className="bridge-label">Next chapter</span>}
        <strong>{next?.name ?? 'Return to the track'}</strong>
      </span>
      <Icon svg={chevron} />
    </a>
    <div className="eof-marker" ref={marker} role="img" aria-label={`End of file · ${name}`}>
      <span className="eof-prompt" aria-hidden="true">$<span>_</span></span>
      <div className="eof-cable" aria-hidden="true">
        <span className="eof-packet" /><span className="eof-packet" /><span className="eof-packet" />
      </div>
      <div className="eof-computer" aria-hidden="true">
        <div className="eof-monitor">
          <span className="eof-screen"><span>E</span><span>O</span><span>F</span></span>
          <span className="eof-vent" />
          <span className="eof-light" />
        </div>
        <span className="eof-keyboard" />
      </div>
    </div>
  </footer>;
}
