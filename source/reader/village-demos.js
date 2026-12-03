const listValues = [10, 20, 30, 40];
const characters = [...'banana'];
const escape = (line) => line.replaceAll('&', '&amp;').replaceAll('<', '&lt;');

function listFrame(position) {
  const index = position - 1;
  const value = listValues[index];
  const complete = position === listValues.length;
  return {
    items: listValues.slice(0, position).map((item, slot) => ({
      key: String(slot), value: item, slice: complete && slot >= 1 && slot < 3,
    })),
    active: String(index),
    caption: complete ? 'The slice takes 20 and 30. Index 3 is the stop, so 40 stays outside the slice.' :
      position ? `The value ${value} lands at index ${index}.` :
        'Advance one value at a time. Predict which values this list would return for values[1:3].',
    trace: position ? (complete ? 2 : 1) : 0,
    editorLine: complete ? 2 : 1,
  };
}

function countFrame(position) {
  const counts = new Map();
  for (const character of characters.slice(0, position)) {
    counts.set(character, (counts.get(character) ?? 0) + 1);
  }
  const active = characters[position - 1];
  const count = counts.get(active);
  const complete = position === characters.length;
  let caption = 'Advance one character at a time. Watch whether it adds a key or updates a count.';
  if (count === 1) caption = `The first “${active}” creates a key with a count of 1.`;
  if (count > 1) caption = `The key “${active}” already exists, so its count goes from ${count - 1} to ${count}.`;
  if (complete) caption = 'The last “a” raises its count to 3. The dictionary now holds the counts for all six characters.';
  return {
    items: [...counts].map(([key, value]) => ({ key, value })),
    active, caption,
    trace: position ? (count === 1 ? 1 : 2) : 0,
    editorLine: complete ? 5 : position ? 3 : 1,
  };
}

export const walkthroughs = {
  walk: {
    title: 'Trace the slice', sourceLabel: 'Value', targetLabel: 'List', unit: 'values',
    values: listValues, targetClass: 'demo-cells', frame: listFrame,
    labels: ['Start', 'Place first', 'Place second', 'Place third', 'Read slice'],
    trace: ['values = []', 'values.append(item)', 'values[1:3]'],
  },
  count: {
    title: 'Trace the count', sourceLabel: 'Character', targetLabel: 'Dictionary', unit: 'characters',
    values: characters, targetClass: 'dc-rows', frame: countFrame,
    labels: ['Start', 'Add first key', 'Add second key', 'Add third key', 'Increase count', 'Count again', 'Finish count'],
    trace: ['counts = {}', 'counts[character] = 1', 'counts[character] += 1'],
  },
};

export function demoMarkup(key) {
  const demo = walkthroughs[key];
  return `<section class="walkthrough" data-demo="${key}" aria-labelledby="demo-${key}-title">
    <div class="demo-head">
      <h5 id="demo-${key}-title">${demo.title}</h5>
      <span class="demo-progress"><span class="demo-number"><span data-progress>0</span></span> / ${demo.values.length} ${demo.unit}</span>
    </div>
    <div class="demo-stage">
      <div class="demo-visual">
        <div class="demo-input">
          <span class="demo-label">${demo.sourceLabel}</span>
          <span class="demo-token" data-source>—</span>
        </div>
        <div class="demo-target">
          <span class="demo-label">${demo.targetLabel}</span>
          <div class="${demo.targetClass}" data-destination></div>
        </div>
        <span class="demo-token demo-flight" aria-hidden="true" hidden></span>
        <span class="demo-pending" aria-hidden="true" hidden></span>
      </div>
      <ol class="demo-trace" aria-label="Python trace operations" role="list">
        ${demo.trace.map((line, index) => `<li><span aria-hidden="true">${index + 1}</span><code>${escape(line)}</code></li>`).join('')}
      </ol>
      <p class="demo-caption">${demo.frame(0).caption}</p>
    </div>
    <div class="step-navigation">
      <button type="button" class="button" data-step-back aria-disabled="true">Back</button>
      <button type="button" class="button button-primary" data-step-next>Next</button>
      <button type="button" class="button" data-step-play>Play</button>
    </div>
    <ol class="step-timeline" aria-label="Walkthrough steps" role="list">
      ${demo.labels.map((label, index) => `<li><button type="button" class="button" data-step="${index}" aria-label="Step ${index + 1}: ${label}"><span aria-hidden="true">${index + 1}</span> ${label}</button></li>`).join('')}
    </ol>
    <p class="sr-only" data-step-status role="status" aria-atomic="true"></p>
  </section>`;
}
