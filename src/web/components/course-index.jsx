import book from 'lucide-react/dist/esm/icons/book-open.js';
import { chapterLessons } from '../../data/chapter-lessons.js';
import { stops, village, villageSections, villageTitles } from '../../data/curriculum.js';
import { Icon } from './ui.jsx';

function ChapterLinks({ stop, current, readLessons }) {
  const isVillage = stop === village;
  const groups = isVillage ? villageSections : [{ id: 'concepts', title: 'Concepts', concepts: stop.concepts }];
  const linkProps = (id) => ({
    href: `#/${stop.id}/${id}`,
    'aria-current': current === id ? 'location' : undefined,
  });

  return <ol className="index-branches" aria-label={`${stop.name} lessons`} role="list">
    {groups.map(({ id, title, concepts }) => <li key={id}>
      <a className="index-section" {...linkProps(id)}>{title}</a>
      <ol className="index-branches" role="list">
        {concepts.map((concept) => <li key={concept.id}>
          <a className="index-lesson" {...linkProps(concept.id)} data-lesson-link={concept.id}>
            {isVillage ? villageTitles[concept.id] : chapterLessons[concept.id].indexTitle}
            {isVillage && readLessons.has(concept.id) && <span className="sr-only"> (Read)</span>}
          </a>
        </li>)}
      </ol>
    </li>)}
    <li><a className="index-section" {...linkProps('problems')}>Problems</a></li>
  </ol>;
}

export function CourseIndex({ stop, current, readLessons }) {
  return <aside className="course-shell">
    <nav className="course-index" aria-label="Course index">
      <h2><Icon svg={book} /> Course index</h2>
      <ol className="index-stops" aria-label="Landmarks" role="list">
        {stops.map((item) => {
          const open = item === stop;
          return <li className="index-landmark" data-open={open || undefined} key={item.id}>
            <a className="index-stop" href={`#/${item.id}`} aria-current={open ? 'page' : undefined}>{item.name}</a>
            <div className="index-reveal" inert={!open}>
              <ChapterLinks stop={item} current={open ? current : undefined} readLessons={readLessons} />
            </div>
          </li>;
        })}
      </ol>
    </nav>
  </aside>;
}
