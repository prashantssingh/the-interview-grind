import { useLayoutEffect, useRef } from 'react';
import book from 'lucide-react/dist/esm/icons/book-open.js';
import check from 'lucide-react/dist/esm/icons/check.js';
import { mountCourseTrail } from './course-trail.js';
import { chapterLessons } from '../../data/chapter-lessons.js';
import { stops, village, villageSections, villageTitles } from '../../data/curriculum.js';
import { Icon } from './ui.jsx';

function ChapterLinks({ stop, current, readLessons }) {
  const isVillage = stop === village;
  const groups = isVillage ? villageSections : [{ id: 'concepts', title: 'Concepts', concepts: stop.concepts }];
  const linkProps = (id) => ({
    href: `#/${stop.id}/${id}`,
    'aria-current': current === id ? 'location' : undefined,
    'data-trail-stop': isVillage ? '' : undefined,
  });

  return <div>
    <ol className="chapter-lessons" aria-label={`${stop.name} lessons`} role="list">
      {groups.map(({ id, title, concepts }) => <li className="chapter-group" key={id}>
        <a className="chapter-group-link" {...linkProps(id)}>{title}</a>
        <ol role="list">
          {concepts.map((concept) => <li key={concept.id}>
            <a {...linkProps(concept.id)} data-lesson-link={concept.id}>
              <span>{isVillage ? villageTitles[concept.id] : chapterLessons[concept.id].indexTitle}</span>
              {isVillage && <span className="index-read" hidden={!readLessons.has(concept.id)}>
                <Icon svg={check} /><span className="sr-only">Read</span>
              </span>}
            </a>
          </li>)}
        </ol>
      </li>)}
    </ol>
    <a className="chapter-group-link chapter-problems" {...linkProps('problems')}>Problems</a>
  </div>;
}

export function CourseIndex({ stop, current, readLessons }) {
  const index = useRef(null);
  const trail = useRef(null);

  useLayoutEffect(() => {
    if (stop !== village) return;
    const controller = mountCourseTrail(index.current);
    trail.current = controller;
    return () => {
      controller.destroy();
      trail.current = null;
    };
  }, [stop]);

  useLayoutEffect(() => {
    trail.current?.select(index.current.querySelector('[aria-current="location"]'));
  }, [stop, current]);

  return <aside className="course-shell">
    <nav className="course-index" aria-label="Course index" ref={index}>
      {stop === village && <svg className="course-trail" aria-hidden="true"><path /><path className="trail-position" /></svg>}
      <h2><Icon svg={book} /> Course index</h2>
      <ol role="list">
        {stops.map((item) => <li key={item.id}>
          <a href={`#/${item.id}`} aria-current={item === stop ? 'page' : undefined}>
            <span>{item.name}</span>
          </a>
          {item === stop && <ChapterLinks stop={stop} current={current} readLessons={readLessons} />}
        </li>)}
      </ol>
    </nav>
  </aside>;
}
