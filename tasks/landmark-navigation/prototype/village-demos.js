const listValues = [10, 20, 30, 40];
const characters = [...'banana'];

const demos = {
  walk: {
    title: 'Trace the slice',
    sourceLabel: 'Value',
    targetLabel: 'List',
    unit: 'values',
    ready: 'Advance one value at a time. Predict which values this list would return for values[1:3].',
    values: listValues,
    targetClass: 'demo-cells',
    show(destination, position) {
      destination.replaceChildren(...listValues.slice(0, position).map((value, index) => {
        const cell = document.createElement('span');
        cell.textContent = value;
        cell.dataset.index = index;
        cell.classList.toggle('demo-changed', position < listValues.length && position === index + 1);
        cell.classList.toggle('demo-in-slice', position === listValues.length && index >= 1 && index < 3);
        return cell;
      }));
      if (!position) return this.ready;
      if (position === listValues.length) return 'The slice takes 20 and 30. Index 3 is the stop, so 40 stays outside the slice.';
      return `The value ${listValues[position - 1]} lands at index ${position - 1}.`;
    },
  },
  count: {
    title: 'Trace the count',
    sourceLabel: 'Character',
    targetLabel: 'Dictionary',
    unit: 'characters',
    ready: 'Advance one character at a time. Watch whether it adds a key or updates a count.',
    values: characters,
    targetClass: 'dc-rows',
    show(destination, position) {
      const counts = new Map();
      for (const character of characters.slice(0, position)) {
        counts.set(character, (counts.get(character) ?? 0) + 1);
      }

      for (const row of destination.children) {
        row.classList.remove('demo-changed');
      }
      while (destination.children.length > counts.size) destination.lastElementChild.remove();
      const current = characters[position - 1];
      for (const [key, count] of counts) {
        let row = destination.querySelector(`[data-key="${key}"]`);
        if (!row) {
          row = document.createElement('div');
          row.className = 'dc-row';
          row.dataset.key = key;
          const label = document.createElement('span');
          label.textContent = key;
          const tally = document.createElement('span');
          tally.className = 'dc-val';
          row.append(label, tally);
          destination.append(row);
        }
        row.classList.toggle('demo-changed', key === current);
        row.lastElementChild.textContent = count;
      }

      if (!position) return this.ready;
      const count = counts.get(current);
      if (count === 1) return `The first “${current}” creates a key with a count of 1.`;
      if (position === characters.length) return 'The last “a” raises its count to 3. The dictionary now holds the counts for all six characters.';
      return `The key “${current}” already exists, so its count goes from ${count - 1} to ${count}.`;
    },
  },
};

export function demoMarkup(key) {
  const demo = demos[key];
  if (!demo) return '';
  return `<section class="walkthrough" data-demo="${key}" aria-labelledby="demo-${key}-title">
    <div class="demo-head">
      <h5 id="demo-${key}-title">${demo.title}</h5>
      <span class="demo-progress" data-progress></span>
    </div>
    <div class="demo-visual">
      <div class="demo-input">
        <span class="demo-label">${demo.sourceLabel}</span>
        <span class="demo-token" data-source>—</span>
      </div>
      <div class="demo-target">
        <span class="demo-label">${demo.targetLabel}</span>
        <div class="${demo.targetClass}" data-destination></div>
      </div>
      <span class="demo-ghost" aria-hidden="true"></span>
    </div>
    <p class="demo-caption">${demo.ready}</p>
  </section>`;
}

export function demoFrames(demo) {
  return demos[demo.dataset.demo].values.length + 1;
}

export function showDemoFrame(demo, position) {
  const config = demos[demo.dataset.demo];
  const total = config.values.length;
  demo.querySelector('[data-progress]').textContent = `${position} of ${total} ${config.unit}`;
  demo.querySelector('[data-source]').textContent = config.values[position - 1] ?? '—';
  demo.querySelector('.demo-caption').textContent = config.show(demo.querySelector('[data-destination]'), position);
  demo.toggleAttribute('data-has-next', position < total);
}
