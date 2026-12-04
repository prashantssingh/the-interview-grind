import './style.css';
import villageArt from '../assets/cut-village.png?inline';
import meadowsArt from '../assets/cut-meadows.png?inline';
import foothillsArt from '../assets/cut-foothills.png?inline';
import book from 'lucide-static/icons/book-open.svg?raw';
import back from 'lucide-static/icons/arrow-left.svg?raw';
import chevron from 'lucide-static/icons/chevron-right.svg?raw';
import lock from 'lucide-static/icons/lock-keyhole.svg?raw';
import check from 'lucide-static/icons/check.svg?raw';
import { pythonExamples } from './python-examples.js';
import { mountPythonEditors } from './python-editor.js';
import { demoMarkup } from './village-demos.js';
import { villageLessons } from './village-lessons.js';
import { crossfade, mountCourseTrail, reduceMotion } from './motion.js';
import { mountStepPlayers } from './step-player.js';

const app = document.querySelector('#app');
const phone = matchMedia('(max-width: 48rem)');
const art = { village: villageArt, meadows: meadowsArt, foothills: foothillsArt };
const stops = __SAMPLE_STOPS__;
const practicePreview = __PRACTICE_PREVIEW__;
const village = stops[0];
const villageTitles = {
  'lists-dojo': 'Lists',
  'grid-pitfall': 'Grids',
  'strings-dojo': 'Strings',
  'mutable-pitfall': 'Defaults',
  'hashing-dojo': 'Hashing',
  'tools-dojo': 'Idioms',
  'gifts-fact': 'Shortcuts',
  fluency: 'Fluency',
  'boss-check': 'Review',
};
const toolkitStart = village.concepts.findIndex(({ id }) => id === 'hashing-dojo');
const practiceStart = village.concepts.findIndex(({ id }) => id === 'fluency');
const villageSections = [
  { id: 'foundations', title: 'Foundations', concepts: village.concepts.slice(0, toolkitStart) },
  { id: 'toolkit', title: 'Toolkit', concepts: village.concepts.slice(toolkitStart, practiceStart) },
  { id: 'practice', title: 'Practice', concepts: village.concepts.slice(practiceStart), optional: true },
];
const villageIntro = village.intro.split(/ (?=Before you touch a single algorithm)/);
const readStorageKey = 'interview-grind-reader:read-lessons';
const readLessons = loadReadLessons();
const revealedHints = new Map();
const hintLabels = ['All hints revealed', 'Reveal the approach', 'Reveal the idea'];
let displayedStop;
let steps;
let unmountEditors = () => {};
let trail;
let routeTransition;
let routeVersion = 0;
let renderedRoute;

const icon = (svg) => `<span class="icon" aria-hidden="true">${svg}</span>`;

function loadReadLessons() {
  try {
    const saved = JSON.parse(localStorage.getItem(readStorageKey));
    if (Array.isArray(saved)) return new Set(saved);
  } catch {
    // The reader still works if browser storage is unavailable.
  }
  return new Set();
}

function updateReadState(lessonId, read) {
  const button = document.querySelector(`[data-read-lesson="${lessonId}"]`);
  const card = button.closest('.lesson-card');
  const link = app.querySelector(`[data-lesson-link="${lessonId}"]`);
  card.toggleAttribute('data-read', read);
  card.querySelector('.read-status').hidden = !read;
  link.querySelector('.index-read').hidden = !read;
  button.textContent = read ? 'Mark as unread' : 'Mark as read';
  button.setAttribute('aria-label', `${button.textContent} (${villageTitles[lessonId]})`);
}

function overview() {
  return `<div class="wrap overview">
    <header class="overview-head">
      <p class="eyebrow">Python interview prep</p>
      <h1 id="track-title" tabindex="-1">Choose a landmark</h1>
      <p>Start with Python Village to refresh the Python you’ll use in coding interviews.</p>
    </header>
    <nav aria-label="Track landmarks">
      <ol class="tiles" role="list">
        ${stops.map((stop) => `<li>
          <a class="tile" id="tile-${stop.id}" href="#/${stop.id}" aria-labelledby="tile-name-${stop.id}" aria-describedby="tile-topic-${stop.id} tile-count-${stop.id}">
            <div class="tile-art"><img src="${art[stop.id]}" alt=""></div>
            <div class="tile-body">
              <h2 id="tile-name-${stop.id}">${stop.name}</h2>
              <p class="tile-topic" id="tile-topic-${stop.id}">${stop.topic}</p>
              <p class="tile-count" id="tile-count-${stop.id}">${stop === village ? `${stop.concepts.length} lessons` : 'Chapter preview'}</p>
            </div>
            ${icon(chevron)}
          </a>
        </li>`).join('')}
      </ol>
    </nav>
  </div>`;
}

function courseIndex(stop) {
  return `<nav class="course-index${stop === village ? ' village-index' : ''}" aria-label="Course index">
    ${stop === village ? '<svg class="course-trail" aria-hidden="true"><path/><path class="trail-position"/></svg>' : ''}
    <h2>${icon(book)} Course index</h2>
    <ol role="list">
      ${stops.map((item) => `<li>
        <a href="#/${item.id}" ${item.id === stop.id ? 'aria-current="page"' : ''}>
          <img src="${art[item.id]}" alt="">
          <span>${item.name}</span>
        </a>
        ${item === village && stop === village ? `<ol class="chapter-lessons" aria-label="Python Village lessons" role="list">
          ${villageSections.map(({ id, title, concepts }) => `<li class="chapter-group">
            <a class="chapter-group-link" data-trail-stop href="#/${village.id}/${id}">${title}</a>
            <ol role="list">
              ${concepts.map(({ id }) => `<li><a href="#/${village.id}/${id}" data-trail-stop data-lesson-link="${id}">
                <span>${villageTitles[id]}</span><span class="index-read" ${readLessons.has(id) ? '' : 'hidden'}>${icon(check)}<span class="sr-only">Read</span></span>
              </a></li>`).join('')}
            </ol>
          </li>`).join('')}
        </ol><a class="chapter-group-link chapter-problems" data-trail-stop href="#/${village.id}/problems">Problems</a>` : item === stop ? `<ol class="chapter-lessons" aria-label="${stop.name} sections" role="list">
          <li><a href="#/${stop.id}/concepts">Concepts</a></li>
          ${stop.problem ? `<li><a href="#/${stop.id}/problems">Problems</a></li>` : ''}
        </ol>` : ''}
      </li>`).join('')}
    </ol>
  </nav>`;
}

function prerequisiteLink() {
  const [firstLesson] = village.concepts;
  return `<a class="prerequisite" href="#/${village.id}/${firstLesson.id}">${icon(lock)} First: ${villageTitles[firstLesson.id] ?? firstLesson.title}</a>`;
}

function escapeCode(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function villageCopy(concept, { intro, passages, prompts, drill }, optional) {
  return `
    ${optional ? '<p class="optional-drill">This drill is optional.</p>' : ''}
    <p class="concept-intro">${intro}</p>
    ${(passages ?? []).map(({ title, text, walkthrough }, index) => `<section class="concept-passage${walkthrough ? ' with-walkthrough' : ''}" aria-labelledby="${concept.id}-idea-${index}">
      <div class="concept-copy">
        <h4 id="${concept.id}-idea-${index}">${title}</h4>
        <p>${text}</p>
      </div>
      ${walkthrough ? demoMarkup(concept.demo) : ''}
      ${pythonExample(concept.id, index, walkthrough)}
    </section>`).join('')}
    ${prompts ? `<ol class="practice-prompts">${prompts.map(({ text }) => `<li><p>${text}</p></li>`).join('')}</ol>` : ''}
    ${drill ? `<p class="lesson-drill">${drill}</p>` : ''}`;
}

function pythonExample(lessonId, index, walkthrough) {
  const { title, output } = pythonExamples[lessonId][index];
  return `<figure class="python-example">
    <figcaption>${title}</figcaption>
    <div class="python-code" data-python-lesson="${lessonId}" data-python-example="${index}"></div>
    <div class="python-output">
      <p>${walkthrough ? 'Final output' : 'Output'}</p>
      <div class="python-values">${output.split('\n').map((line) => `<pre data-output-line><samp>${escapeCode(line)}</samp></pre>`).join('')}</div>
    </div>
  </figure>`;
}

function conceptCard(stop, concept, optional = false) {
  const isVillage = stop === village;
  const copy = isVillage ? villageLessons[concept.id] : undefined;
  const title = isVillage ? villageTitles[concept.id] ?? concept.title : concept.title;
  const read = isVillage && readLessons.has(concept.id);
  return `<article class="lesson-card" data-concept-id="${concept.id}"${read ? ' data-read' : ''}>
    <div class="card-head">
      <h3 id="${concept.id}" tabindex="-1">${title}</h3>
      <div class="card-labels">
        ${isVillage ? `<span class="read-status" ${read ? '' : 'hidden'}>${icon(check)} Read</span>` : ''}
        <span class="card-tag">Concept</span>
      </div>
    </div>
    ${copy ? villageCopy(concept, copy, optional) : `<p class="concept-copy">${concept.text}</p>${prerequisiteLink()}`}
    ${isVillage ? `<footer class="lesson-footer"><button class="button read-button" type="button" data-read-lesson="${concept.id}" aria-label="Mark as ${read ? 'unread' : 'read'} (${title})">Mark as ${read ? 'unread' : 'read'}</button></footer>` : ''}
  </article>`;
}

function problemCard(problem, preview = false) {
  const revealed = revealedHints.get(String(problem.num)) ?? 0;
  const remaining = preview ? problem.help.length - revealed : 0;
  return `<article class="lesson-card problem-card">
    <div class="card-head">
      <h3>#${problem.num} ${problem.title}</h3>
      <span class="card-tag">Problem</span>
    </div>
    <p class="problem-meta"><span class="difficulty">${problem.diff}</span>${preview ? '' : ` <span>${problem.xp} XP</span>`}</p>
    <p>${problem.desc}</p>
    <div class="problem-examples">
      ${problem.examples.map(({ input, output }) => `<dl class="example">
        <div><dt>Input</dt><dd><code>${escapeCode(input)}</code></dd></div>
        <div><dt>Output</dt><dd><code>${escapeCode(output)}</code></dd></div>
      </dl>`).join('')}
    </div>
    ${preview ? `<ol class="problem-hints" aria-label="Hints" ${revealed ? '' : 'hidden'}>
      ${problem.help.map((hint, index) => `<li ${index < revealed ? '' : 'hidden'}>${hint}</li>`).join('')}
    </ol>` : ''}
    <div class="problem-foot">
      ${preview ? `<a class="problem-link" href="https://leetcode.com/problems/${problem.slug}/">Solve on LeetCode</a>` : prerequisiteLink()}
      ${preview ? `<button type="button" class="button button-primary" data-reveal-hint="${problem.num}"
        aria-expanded="${revealed > 0}"${remaining === 0 ? ' aria-disabled="true"' : ''}>${revealed ? hintLabels[remaining] : 'Reveal a hint'}</button>` : '<button type="button" class="button button-primary" disabled>Reveal a hint</button>'}
    </div>
  </article>`;
}

function problemSection(stop) {
  const isVillage = stop === village;
  const problems = isVillage ? practicePreview : stop.problem ? [stop.problem] : [];
  if (!problems.length) return '';
  return `<section class="lesson-section" aria-labelledby="problems">
    <h2 id="problems" tabindex="-1">Problems</h2>
    ${isVillage ? '<p class="problem-intro">Try these sample problems from the next two chapters. Work through an input by hand first, then try your solution on LeetCode.</p>' : ''}
    ${problems.map((problem) => problemCard(problem, isVillage)).join('')}
  </section>`;
}

function villageGroup({ id, title, concepts, optional }) {
  return `<section class="lesson-section village-section" id="panel-${id}" aria-labelledby="${id}">
    <h2 id="${id}" tabindex="-1">${title}</h2>
    ${concepts.map((concept) => conceptCard(village, concept, optional)).join('')}
  </section>`;
}

function nextLesson(stop) {
  const next = stops[stops.indexOf(stop) + 1];
  return `<footer class="lesson-bridge">
    <a href="#/${next?.id ?? ''}">
      ${next ? `<img src="${art[next.id]}" alt="">` : icon(book)}
      <span>${next ? `<span class="bridge-label">Next chapter</span><strong>${next.name}</strong>` : '<strong>Return to the track</strong>'}</span>
      ${icon(chevron)}
    </a>
  </footer>`;
}

function readerContent(stop, page) {
  const isVillage = stop === village;
  const intro = isVillage ? villageIntro : [stop.intro];
  const header = `<header class="lesson-header${isVillage ? ' village-intro' : ''}">
    <div class="lesson-heading">
      <p class="eyebrow">${isVillage ? 'Python refresher' : stop.topic}</p>
      <h1 id="lesson-title" tabindex="-1">${stop.name}</h1>
    </div>
    <div class="chapter-intro">${intro.map((paragraph) => `<p class="intro">${paragraph}</p>`).join('')}</div>
    <div class="chapter-landmark" aria-hidden="true"><img src="${art[stop.id]}" alt=""></div>
    ${isVillage ? '' : `<nav class="section-links" aria-label="In this stop">
      <a href="#/${stop.id}/concepts">Concepts</a>
      ${stop.problem ? `<a href="#/${stop.id}/problems">Problems</a>` : ''}
    </nav>`}
  </header>`;

  if (isVillage) {
    if (page === 'problems') return header + problemSection(stop) + nextLesson(stop);
    return header + villageGroup(villageSections.find(({ id }) => id === page));
  }

  return `${header}<section class="lesson-section" aria-labelledby="concepts">
    <h2 id="concepts" tabindex="-1">Concepts</h2>
    ${stop.concepts.map((concept) => conceptCard(stop, concept)).join('')}
  </section>${problemSection(stop)}${nextLesson(stop)}`;
}

function lesson(stop, page) {
  return `<div class="wrap lesson">
    <a class="back-link" href="#/">${icon(back)} Back to track</a>
    <div class="workspace">
      <aside class="course-shell">
        <details class="course-disclosure" ${phone.matches ? '' : 'open'}>
          <summary>Course index</summary>
          ${courseIndex(stop)}
        </details>
      </aside>
      <div class="reader">${readerContent(stop, page)}</div>
    </div>
  </div>`;
}

function readRoute() {
  const [, id, anchor, suffix, step] = location.hash.split('/');
  const stop = stops.find((item) => item.id === id);
  const [foundations] = villageSections;
  const section = stop === village && (!anchor || anchor === 'concepts') ? foundations.id : anchor;
  const group = stop === village ? villageSections.find(({ id, concepts }) =>
    id === section || concepts.some((concept) => concept.id === section)) : undefined;
  const page = stop === village ? (section === 'problems' ? section : group?.id ?? foundations.id) : undefined;
  return {
    stop,
    section,
    page,
    indexSection: group && section === group.id ? group.concepts[0].id : section,
    step: suffix === 'step' && /^[1-9]\d*$/.test(step) ? Number(step) : 1,
    hasStep: suffix === 'step',
  };
}

function writeStep(lessonId, frame, mode) {
  const hash = `#/${displayedStop.id}/${lessonId}/step/${frame}`;
  if (location.hash !== hash) history[mode === 'auto' ? 'replaceState' : 'pushState'](null, '', hash);
  const route = readRoute();
  renderedRoute = route;
  selectIndex(route);
}

function selectIndex({ stop, indexSection }) {
  app.querySelector('.course-index [aria-current="location"]')?.removeAttribute('aria-current');
  const links = [...app.querySelectorAll('.course-index a')];
  const link = links.find((item) => item.getAttribute('href') === `#/${stop.id}/${indexSection}`);
  link?.setAttribute('aria-current', 'location');
  trail?.select(link);
}

function render(route, stepOnly = false) {
  const { stop, section, page, step, hasStep } = route;
  const previous = displayedStop;
  const newShell = previous !== stop || !app.hasChildNodes();
  if (newShell || page !== renderedRoute?.page) {
    steps?.destroy();
    unmountEditors();
    if (newShell) {
      trail?.destroy();
      revealedHints.clear();
      app.innerHTML = stop ? lesson(stop, page) : overview();
      trail = stop === village ? mountCourseTrail(app.querySelector('.course-index')) : undefined;
      displayedStop = stop;
    } else {
      app.querySelector('.reader').innerHTML = readerContent(stop, page);
    }
    unmountEditors = mountPythonEditors(app);
    steps = mountStepPlayers(app, writeStep);
  }

  renderedRoute = route;
  if (stop) {
    steps.restore(section, step);
    selectIndex(route);
    if (stepOnly) return;
    const destination = [...app.querySelectorAll('h2[id], h3[id]')].find((heading) => heading.id === section) ??
      app.querySelector('#lesson-title');
    const pageHeading = page && document.getElementById(page);
    document.title = [pageHeading?.textContent, stop.name, 'The Interview Grind'].filter(Boolean).join(' · ');
    destination.focus({ preventScroll: true });
    if (hasStep && steps.scrollTo(section)) return;
    if (destination.id === 'lesson-title' || destination === pageHeading) window.scrollTo(0, 0);
    else (destination.closest('.lesson-card') ?? destination).scrollIntoView({ block: 'start' });
  } else {
    document.title = 'The Interview Grind';
    if (!previous) return;
    const tile = document.getElementById(`tile-${previous.id}`);
    tile.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    tile.scrollIntoView({ block: 'nearest' });
  }
}

function navigate() {
  const route = readRoute();
  const version = ++routeVersion;
  routeTransition?.skipTransition();
  const sameStop = displayedStop === route.stop;
  const stepOnly = sameStop && renderedRoute?.section === route.section && (route.hasStep || renderedRoute?.hasStep);
  const update = () => {
    if (version === routeVersion) render(route, stepOnly);
  };
  if (stepOnly || reduceMotion()) {
    update();
    return;
  }
  steps?.pause();
  if (!document.startViewTransition) {
    crossfade(sameStop ? app.querySelector('.reader') ?? app : app, update);
    return;
  }

  document.documentElement.toggleAttribute('data-reader-transition', sameStop && Boolean(route.stop));
  const transition = document.startViewTransition(update);
  routeTransition = transition;
  transition.ready.catch(() => {});
  transition.finished.then(() => {
    if (routeTransition !== transition) return;
    document.documentElement.removeAttribute('data-reader-transition');
    routeTransition = undefined;
  });
}

app.addEventListener('click', (event) => {
  const hintButton = event.target.closest('[data-reveal-hint]');
  if (hintButton) {
    const hints = hintButton.closest('.problem-card').querySelector('.problem-hints');
    const hiddenHint = hints.querySelector('li[hidden]');
    if (!hiddenHint) return;
    hints.hidden = false;
    hiddenHint.hidden = false;
    hintButton.setAttribute('aria-expanded', 'true');
    const remaining = hints.querySelectorAll('li[hidden]').length;
    revealedHints.set(hintButton.dataset.revealHint, hints.children.length - remaining);
    hintButton.textContent = hintLabels[remaining];
    hintButton.setAttribute('aria-disabled', String(remaining === 0));
    return;
  }

  const readButton = event.target.closest('[data-read-lesson]');
  if (readButton) {
    const { readLesson } = readButton.dataset;
    const read = !readLessons.has(readLesson);
    if (read) readLessons.add(readLesson);
    else readLessons.delete(readLesson);
    try {
      localStorage.setItem(readStorageKey, JSON.stringify([...readLessons]));
    } catch {
      // Keep the read marks for this visit if browser storage is unavailable.
    }
    updateReadState(readLesson, read);
    return;
  }

  const link = event.target.closest('a[href^="#/"]');
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const disclosure = link.closest('.course-disclosure');
  if (displayedStop === village && phone.matches && disclosure) disclosure.open = false;
  if (link.hash === location.hash) {
    event.preventDefault();
    navigate();
  }
});

phone.addEventListener('change', () => {
  const index = app.querySelector('.course-disclosure');
  if (index) index.open = !phone.matches;
});
window.addEventListener('hashchange', navigate);
render(readRoute());
