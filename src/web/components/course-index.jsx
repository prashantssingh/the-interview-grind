import book from 'lucide-react/dist/esm/icons/book-open.js';
import Check from 'lucide-react/dist/esm/icons/check.js';
import chevron from 'lucide-react/dist/esm/icons/chevron-down.js';
import shield from 'lucide-react/dist/esm/icons/shield.js';
import trophy from 'lucide-react/dist/esm/icons/trophy.js';
import { useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { chapterLessons } from '../../data/chapter-lessons.js';
import { practicePreview, problemCardId, stops, village, villageSections, villageTitles } from '../../data/curriculum.js';
import { ultimateQuests } from '../../data/ultimate-quests.js';
import { useCoursePosition } from '../app/use-course-position.js';
import { ReadCardsContext } from '../app/use-read-cards.js';
import { useSlidingIndicator } from '../app/use-sliding-indicator.js';
import { BackLink } from './back-link.jsx';
import { Icon } from './ui.jsx';

function IndexLabel({ children, read }) {
  return <>
    <span className="index-label">{children}</span>
    {read && <>
      <Check className="index-node" aria-hidden="true" />
      <Check className="index-check" aria-hidden="true" />
      <span className="sr-only"> (Read)</span>
    </>}
  </>;
}

function animateLessonLabels(previous, next, from, to) {
  const oldLink = previous.parentElement;
  const newLink = next.parentElement;
  const distance = Math.max(Math.abs(to.top - from.top), 1);
  const leaveAfter = Math.min(50, Math.max(16, 100 * from.height / distance));
  const arriveAfter = Math.max(50, Math.min(130, 160 - 100 * to.height / distance));
  const selectedColor = getComputedStyle(newLink).color;
  const unselectedColor = getComputedStyle(oldLink).color;
  const switchColor = (element, from, to, duration) => element.animate(
    [{ color: from }, { color: to }], { duration, easing: 'steps(1, end)' });
  const animations = [switchColor(oldLink.querySelector('.index-label'), selectedColor, unselectedColor, leaveAfter),
    switchColor(newLink.querySelector('.index-label'), unselectedColor, selectedColor, arriveAfter)];
  const oldCheck = oldLink.querySelector('.index-check');
  const newCheck = newLink.querySelector('.index-check');
  if (oldCheck) animations.push(switchColor(oldCheck, selectedColor, getComputedStyle(oldCheck).color, leaveAfter));
  if (newCheck) animations.push(switchColor(newCheck, getComputedStyle(newLink).getPropertyValue('--control-ink'), selectedColor, arriveAfter));
  return animations;
}

function ChapterLinks({ stop, current }) {
  const { readCards, readLessons } = useContext(ReadCardsContext);
  const isVillage = stop === village;
  const groups = isVillage ? villageSections : stop.groups;
  const problems = isVillage ? practicePreview : stop.problems;
  const problemsRead = problems.length > 0 && problems.every(({ num }) => readCards.has(problemCardId(stop.id, num)));
  const linkProps = (id) => ({
    href: `#/${stop.id}/${id}`,
    'aria-current': current === id ? 'location' : undefined,
  });

  return <ol className="index-branches" aria-label={`${stop.name} lessons`} role="list">
    {groups.map(({ id, title, concepts }) => <li key={id}>
      <a className="index-section" {...linkProps(id)}>
        <IndexLabel read={concepts.length > 0 && concepts.every(({ id }) => readLessons.has(id))}>
          {title}
        </IndexLabel>
      </a>
      <ol className="index-branches" role="list">
        {concepts.map((concept) => <li key={concept.id}>
          <a className="index-lesson" {...linkProps(concept.id)} data-lesson-link={concept.id}>
            <span className="index-selection-marker" aria-hidden="true" />
            <IndexLabel read={readLessons.has(concept.id)}>
              {concept.indexTitle ?? villageTitles[concept.id] ?? chapterLessons[concept.id]?.indexTitle ?? concept.title}
            </IndexLabel>
          </a>
        </li>)}
      </ol>
    </li>)}
    <li><a className="index-section" {...linkProps('problems')}>
      <IndexLabel read={problemsRead}>Problems</IndexLabel>
    </a></li>
  </ol>;
}

function QuestEntry({ quest, active, current, sidebar }) {
  const [closed, setClosed] = useState(false);
  const open = active && !closed;
  const toggle = useRef(null);
  const id = `index-${quest.id}-topics`;
  const title = <><Icon className="index-quest-mark" svg={quest.id === 'blind-75' ? shield : trophy} />{quest.name}</>;

  useLayoutEffect(() => {
    if (!active) setClosed(false);
  }, [active]);

  useEffect(() => {
    if (!active || !open) return;
    const dismiss = (event) => {
      if (!sidebar.current?.contains(event.target)) setClosed(true);
    };
    document.addEventListener('click', dismiss);
    return () => document.removeEventListener('click', dismiss);
  }, [active, open, sidebar]);

  return <li className="index-quest" data-quest={quest.id} data-active={active || undefined} onKeyDown={(event) => {
    if (event.key !== 'Escape' || !active || !open) return;
    event.preventDefault();
    setClosed(true);
    toggle.current.focus();
  }}>
    {active ?
      <button type="button" ref={toggle} className="index-quest-title" aria-current="page" aria-controls={id}
        aria-expanded={open} onClick={() => setClosed((value) => !value)}>
        {title}<Icon className="icon index-quest-chevron" svg={chevron} />
      </button> : <a className="index-quest-title" href={`#/${quest.id}`}>{title}</a>}
    <div className="index-reveal" id={id} data-open={open || undefined} inert={!open}>
        <ol className="index-branches" aria-label={`${quest.name} topics`} role="list">
          {quest.categories.map(({ id, title: topicTitle }) => <li key={id}>
            <a className="index-section" href={`#/${quest.id}/${id}`} aria-current={active && current === id ? 'location' : undefined}>{topicTitle}</a>
          </li>)}
        </ol>
    </div>
  </li>;
}

export function CourseIndex({ route }) {
  const { stop, quest } = route;
  const sidebar = useRef(null);
  const current = useCoursePosition(sidebar, route);
  useSlidingIndicator(sidebar, current, '.index-lesson[aria-current] .index-selection-marker', stop?.id, animateLessonLabels);
  return <aside className="course-shell" data-quest={quest?.id} ref={sidebar}>
    <div className="reader-return">
      <BackLink />
    </div>
    <nav className="course-index" aria-labelledby="course-index-label">
      <h2 id="course-index-label"><Icon svg={book} /> Course index</h2>
      <ol className="index-stops" aria-label="Landmarks" role="list">
        {stops.map((item) => {
          const open = item === stop;
          return <li className="index-landmark" data-open={open || undefined} key={item.id}>
            <a className="index-stop" href={`#/${item.id}`} aria-current={open ? 'page' : undefined}>{item.name}</a>
            <div className="index-reveal" inert={!open}>
              <ChapterLinks stop={item} current={open ? current : undefined} />
            </div>
          </li>;
        })}
      </ol>
    </nav>
    <nav className="index-quests" aria-labelledby="ultimate-quests-label">
      <h2 id="ultimate-quests-label">Ultimate quests</h2>
      <ol className="index-quest-list" role="list">
        {ultimateQuests.map((item) => <QuestEntry quest={item} active={item === quest}
          current={current} sidebar={sidebar} key={item.id} />)}
      </ol>
    </nav>
  </aside>;
}
