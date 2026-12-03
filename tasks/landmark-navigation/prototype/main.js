import './style.css';
import villageArt from '../../../source/assets/cut-village.png?inline';
import meadowsArt from '../../../source/assets/cut-meadows.png?inline';
import foothillsArt from '../../../source/assets/cut-foothills.png?inline';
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
import { mountStepPlayers, stepPlayer } from './step-player.js';

const app = document.querySelector('#app');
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
let displayedStop;
let unmountSteps = () => {};
let unmountEditors = () => {};
let trail;
let routeTransition;
let routeVersion = 0;
let renderedHash;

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
  return `<nav class="course-index" aria-label="Course index">
    ${stop === village ? '<svg class="course-trail" aria-hidden="true"><path/><path/></svg>' : ''}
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
        </ol><a class="chapter-group-link chapter-problems" data-trail-stop href="#/${village.id}/problems">Problems</a>` : ''}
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

function valueCells(value) {
  const cell = (item) => `<span class="value-cell">${item}</span>`;
  return escapeCode(value).replace(/\[([^\[\]]*)\]|"[^"]*"|\b(?:true|false|True|False|None)\b/g, (match, items) =>
    items === undefined ? cell(match) : `[${items.replace(/[^,\s]+/g, cell)}]`);
}

function villageCopy(concept, { intro, passages, prompts, drill }, optional) {
  const panels = (passages ?? []).map(({ title, text, walkthrough }, index) => `<section data-step-panel class="concept-passage${walkthrough ? ' with-walkthrough' : ''}" aria-labelledby="${concept.id}-idea-${index}">
    <div class="concept-copy">
      <h4 id="${concept.id}-idea-${index}">${title}</h4>
      <p>${text}</p>
    </div>
    ${walkthrough ? demoMarkup(concept.demo) : ''}
    ${pythonExample(concept.id, index, walkthrough)}
  </section>`);
  (prompts ?? []).forEach(({ text }, index) => panels.push(`<ol data-step-panel class="practice-prompts" start="${index + 1}"><li><p>${text}</p></li></ol>`));
  if (drill) panels.push(`<p data-step-panel class="lesson-drill">${drill}</p>`);
  return `
    ${optional ? '<p class="optional-drill">This drill is optional.</p>' : ''}
    <p class="concept-intro">${intro}</p>
    ${stepPlayer(panels)}`;
}

function pythonExample(lessonId, index, walkthrough) {
  const { title, output } = pythonExamples[lessonId][index];
  return `<figure class="python-example">
    <figcaption>${title}</figcaption>
    <div class="python-code" data-python-lesson="${lessonId}" data-python-example="${index}"></div>
    <div class="python-output">
      <p>${walkthrough ? 'Final output' : 'Output'}</p>
      <div class="python-values">${output.split('\n').map((line) => `<pre data-output-line><samp>${valueCells(line)}</samp></pre>`).join('')}</div>
    </div>
  </figure>`;
}

function conceptCard(stop, concept, optional = false) {
  const isVillage = stop === village;
  const copy = isVillage ? villageLessons[concept.id] : undefined;
  const title = isVillage ? villageTitles[concept.id] ?? concept.title : concept.title;
  const read = isVillage && readLessons.has(concept.id);
  const prose = copy ? '' : stepPlayer([...new Intl.Segmenter('en', { granularity: 'sentence' }).segment(concept.text)]
    .map(({ segment }) => `<div data-step-panel class="concept-copy"><p>${segment}</p></div>`));
  return `<article class="lesson-card" data-concept-id="${concept.id}"${read ? ' data-read' : ''}>
    <div class="card-head">
      <h3 id="${concept.id}" tabindex="-1">${title}</h3>
      <div class="card-labels">
        ${isVillage ? `<span class="read-status" ${read ? '' : 'hidden'}>${icon(check)} Read</span>` : ''}
        <span class="card-tag">Concept</span>
      </div>
    </div>
    ${copy ? villageCopy(concept, copy, optional) : `${prose}${isVillage ? '' : prerequisiteLink()}`}
    ${isVillage ? `<footer class="lesson-footer"><button class="read-button" type="button" data-read-lesson="${concept.id}" aria-label="Mark as ${read ? 'unread' : 'read'} (${title})">Mark as ${read ? 'unread' : 'read'}</button></footer>` : ''}
  </article>`;
}

function problemCard(problem, preview = false) {
  const examples = problem.examples.map(({ input, output }) => `<dl class="example" data-step-panel>
    <div class="example-input"><dt>Input</dt><dd><code>${valueCells(input)}</code></dd></div>
    <div class="example-output"><dt>Output</dt><dd>
      <code data-example-result hidden>${valueCells(output)}</code>
      <span class="example-ghost" data-example-preview aria-hidden="true"></span>
    </dd></div>
  </dl>`);
  const hints = preview ? problem.help.map((hint, index) =>
    `<ol data-step-panel data-hint-step class="problem-hints" aria-label="Hints" start="${index + 1}"><li>${hint}</li></ol>`) : [];
  return `<article class="lesson-card problem-card">
    <div class="card-head">
      <h3>#${problem.num} ${problem.title}</h3>
      <span class="card-tag">Problem</span>
    </div>
    <p class="problem-meta"><span class="difficulty">${problem.diff}</span>${preview ? '' : ` <span>${problem.xp} XP</span>`}</p>
    <p>${problem.desc}</p>
    ${stepPlayer([...examples, ...hints])}
    <div class="problem-foot">
      ${preview ? `<a class="problem-link" href="https://leetcode.com/problems/${problem.slug}/">Solve on LeetCode</a>` : prerequisiteLink()}
      <button type="button" class="demo-button" ${preview ? 'data-reveal-hint' : 'disabled'}>Reveal a hint</button>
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

function villageGroups() {
  return villageSections.map(({ id, title, concepts, optional }) => `<section class="lesson-section village-section" id="panel-${id}" aria-labelledby="${id}" hidden>
    <h2 id="${id}" tabindex="-1">${title}</h2>
    ${concepts.map((concept) => conceptCard(village, concept, optional)).join('')}
  </section>`).join('');
}

function lesson(stop) {
  const isVillage = stop === village;
  return `<div class="wrap lesson${isVillage ? ' village-reader' : ''}">
    <a class="back-link" href="#/">${icon(back)} Back to track</a>
    <div class="workspace">
      ${courseIndex(stop)}
      <div class="reader">
        <header class="lesson-header ${isVillage ? 'village-header' : ''}">
          <div class="lesson-heading">
            <div>
              <p class="eyebrow">${isVillage ? 'Python refresher' : stop.topic}</p>
              <h1 id="lesson-title" tabindex="-1">${stop.name}</h1>
            </div>
            ${isVillage ? '' : `<img src="${art[stop.id]}" alt="">`}
          </div>
          ${isVillage ? `<div class="chapter-intro">${villageIntro.map((paragraph) => `<p class="intro">${paragraph}</p>`).join('')}</div>` : `<p class="intro">${stop.intro}</p>`}
          ${isVillage ? `<div class="village-landmark" aria-hidden="true"><img src="${art[stop.id]}" alt=""></div>` : ''}
          ${isVillage ? '' : `<nav class="section-links" aria-label="In this stop">
            <a href="#/${stop.id}/concepts">Concepts</a>
            ${stop.problem ? `<a href="#/${stop.id}/problems">Problems</a>` : ''}
          </nav>`}
        </header>
        ${isVillage ? villageGroups() : `<section class="lesson-section" aria-labelledby="concepts">
          <h2 id="concepts" tabindex="-1">Concepts</h2>
          ${stop.concepts.map((concept) => conceptCard(stop, concept)).join('')}
        </section>`}
        ${problemSection(stop)}
        ${stop === village ? '' : '<p class="reader-note">This sample shows the introduction and a few cards from this stop. It does not save study progress.</p>'}
      </div>
    </div>
  </div>`;
}

function selectVillageGroup(destinationId) {
  const active = villageSections.find(({ id, concepts }) => id === destinationId || concepts.some(({ id }) => id === destinationId)) ?? villageSections[0];
  const problems = destinationId === 'problems';
  const activeConcept = active.concepts.find(({ id }) => id === destinationId) ?? active.concepts[0];
  for (const { id } of villageSections) {
    document.getElementById(`panel-${id}`).hidden = problems || id !== active.id;
  }
  for (const card of app.querySelectorAll('.village-section [data-concept-id]')) {
    card.hidden = card.dataset.conceptId !== activeConcept.id;
  }
  document.getElementById('problems').closest('.lesson-section').hidden = !problems;
  app.querySelector('.chapter-group[data-open]')?.removeAttribute('data-open');
  const activeLink = app.querySelector(`.chapter-group-link[href="#/${village.id}/${active.id}"]`);
  if (!problems) activeLink.closest('.chapter-group').setAttribute('data-open', '');
  const stopLink = app.querySelector(`[data-trail-stop][href="#/${village.id}/${CSS.escape(destinationId)}"]`) ?? activeLink;
  trail.select(stopLink);
  return stopLink;
}

function render(hash, keepPosition = false) {
  const [, id, section] = hash.split('/');
  const stop = stops.find((item) => item.id === id);
  const previous = displayedStop;
  if (previous !== stop || !app.hasChildNodes()) {
    trail?.destroy();
    unmountSteps();
    unmountEditors();
    app.innerHTML = stop ? lesson(stop) : overview();
    unmountEditors = mountPythonEditors(app);
    unmountSteps = mountStepPlayers(app);
    trail = stop === village ? mountCourseTrail(app.querySelector('.course-index')) : undefined;
    displayedStop = stop;
    document.title = `${stop ? `${stop.name} · ` : ''}The Interview Grind`;
  }

  renderedHash = hash;
  if (stop) {
    const destinationId = stop === village && section === 'concepts' ? 'foundations' : section;
    app.querySelector('.course-index [aria-current="location"]')?.removeAttribute('aria-current');
    const destinationPath = `#/${stop.id}/${destinationId}`;
    const currentLink = stop === village ? selectVillageGroup(destinationId) :
      app.querySelector(`.course-index a[href="${CSS.escape(destinationPath)}"]`);
    currentLink?.setAttribute('aria-current', 'location');
    const destination = document.getElementById(destinationId) ?? document.getElementById('lesson-title');
    if (keepPosition) {
      const bounds = destination.getBoundingClientRect();
      const visible = bounds.top >= 0 && bounds.bottom <= innerHeight;
      if (visible) destination.focus({ preventScroll: true });
      else currentLink?.focus({ preventScroll: true });
    } else {
      destination.focus({ preventScroll: true });
      if (destination.id === 'lesson-title') window.scrollTo(0, 0);
      else (destination.closest('.lesson-card, .village-section') ?? destination).scrollIntoView({ block: 'start' });
    }
  } else if (previous) {
    const tile = document.getElementById(`tile-${previous.id}`);
    tile.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    tile.scrollIntoView({ block: 'nearest' });
  }
}

function navigate() {
  const hash = location.hash;
  const version = ++routeVersion;
  routeTransition?.skipTransition();
  const [, stop, section] = hash.split('/');
  const keepPosition = displayedStop === village && stop === village.id &&
    villageSections.some(({ id, concepts }) => id === section || concepts.some(({ id }) => id === section));
  const update = () => {
    if (version === routeVersion) render(hash, keepPosition);
  };
  if (hash === renderedHash || reduceMotion()) {
    update();
    return;
  }
  if (!document.startViewTransition) {
    crossfade(keepPosition ? app.querySelector('.reader') : app, update);
    return;
  }

  document.documentElement.toggleAttribute('data-reader-transition', keepPosition);
  const transition = document.startViewTransition(update);
  routeTransition = transition;
  // A later navigation can skip this snapshot while the current DOM update completes.
  transition.ready.catch(() => {});
  transition.finished.then(() => {
    if (routeTransition !== transition) return;
    document.documentElement.removeAttribute('data-reader-transition');
    routeTransition = undefined;
  });
}

app.addEventListener('click', (event) => {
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
  if (link.hash === location.hash) {
    event.preventDefault();
    navigate();
  }
});

window.addEventListener('hashchange', navigate);
render(location.hash);
