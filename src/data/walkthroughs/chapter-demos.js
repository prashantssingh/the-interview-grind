const firstWord = 'eat';
const secondWord = 'tea';
const strings = [{ name: 'a', value: firstWord }, { name: 'b', value: secondWord }];
const letters = [...firstWord, ...secondWord];
const showMap = (counts) => `{${[...counts].map(([key, value]) => `'${key}': ${value}`).join(', ')}}`;
const showList = (values) => `[${values.map((value) => `'${value}'`).join(', ')}]`;

function fingerprintFrame(position) {
  const maps = [new Map(), new Map()];
  letters.slice(0, position).forEach((letter, index) => {
    const counts = maps[index < firstWord.length ? 0 : 1];
    counts.set(letter, (counts.get(letter) ?? 0) + 1);
  });
  const complete = position === letters.length;
  const readingFirst = position <= firstWord.length;
  const inputIndex = readingFirst ? 0 : 1;
  const { name } = strings[inputIndex];
  const letter = letters[position - 1];
  const countsName = `counts_${name}`;
  const count = maps[inputIndex].get(letter);
  const dictionaries = maps.map(showMap);
  let caption = 'Count each letter in “eat”, then do the same for “tea”.';
  if (position) {
    caption = `Read “${letter}”. Its count in ${countsName} goes from ${count - 1} to ${count}.`;
    if (position === firstWord.length) caption += ' Next, count string b.';
    if (complete) caption = 'Both maps contain one e, one a and one t. The counts match even though the letters arrived in a different order.';
  }
  return {
    maps: maps.map((map) => [...map].map(([key, value]) => ({ key, value }))),
    inputIndex: position ? inputIndex : undefined, active: letter, caption,
    lines: complete ? [7, 4] : position ? [readingFirst ? 4 : 6, readingFirst ? 2 : 3] : [2, 1],
    live: strings.map(({ name }, index) => `counts_${name} = ${dictionaries[index]}`).join('\n'),
  };
}

const requests = ['A', 'B', 'C', 'A', 'D', 'C'];
const capacity = 3;

function cacheFrame(position) {
  const shelf = [];
  let caption = `The shelf holds ${capacity} items. The newest goes on the left. The oldest leaves from the right.`;
  for (const key of requests.slice(0, position)) {
    const previous = shelf.indexOf(key);
    if (previous >= 0) {
      shelf.splice(previous, 1);
      caption = `“${key}” is a hit. Move it to the front of the shelf.`;
    } else {
      caption = `“${key}” is a miss. Put it on the front of the shelf.`;
    }
    shelf.unshift(key);
    if (shelf.length > capacity) {
      caption = `“${key}” is a miss. Shelve it at the front and evict “${shelf.pop()}” from the back.`;
    }
  }
  const lines = [[1, 3], [5, 8], [5, 8], [5, 8], [4, 8], [7, 10], [8, 11]];
  return {
    items: shelf.map((key) => ({ key, value: key })),
    active: requests[position - 1],
    caption,
    lines: lines[position],
    live: `shelf = ${showList(shelf)}`,
  };
}

export const chapterDemos = {
  fingerprint: {
    title: 'Trace the frequency maps', strings, pairs: true,
    values: letters,
    frame: fingerprintFrame,
    labels: ['Start', 'Read a[0]', 'Read a[1]', 'Read a[2]', 'Read b[0]', 'Read b[1]', 'Compare counts'],
    examples: [
      {
        key: 'hand',
        title: 'By hand',
        code: `a = "${firstWord}"
b = "${secondWord}"
counts_a, counts_b = {}, {}
for letter in a:
    counts_a[letter] = counts_a.get(letter, 0) + 1
for letter in b:
    counts_b[letter] = counts_b.get(letter, 0) + 1
print(counts_a == counts_b)`,
        output: 'True',
      },
      {
        key: 'counter',
        title: 'Counter',
        code: `from collections import Counter
a, b = "${firstWord}", "${secondWord}"
counts_a = Counter(a)
counts_b = Counter(b)
print(counts_a == counts_b)`,
        output: 'True',
      },
    ],
  },
  cache: {
    title: 'Trace the cache shelf',
    targetLabel: 'Shelf · most recent first',
    values: requests,
    frame: cacheFrame,
    progressLabel: 'requests',
    reorder: true,
    labels: ['Start', 'Shelve A', 'Shelve B', 'Shelve C', 'Touch A', 'Evict B', 'Touch C'],
    examples: [
      {
        key: 'hand',
        title: 'By hand',
        code: `requests = ${showList(requests)}
shelf = []
for key in requests:
    if key in shelf:
        shelf.remove(key)
    shelf.insert(0, key)
    if len(shelf) > ${capacity}:
        shelf.pop()
print(shelf)`,
        output: "['C', 'D', 'A']",
      },
      {
        key: 'ordered-dict',
        title: 'OrderedDict',
        code: `from collections import OrderedDict
requests = ${showList(requests)}
capacity = ${capacity}
shelf = OrderedDict()
for key in requests:
    if key not in shelf:
        shelf[key] = None
    # First key is the most recent.
    shelf.move_to_end(key, last=False)
    if len(shelf) > capacity:
        shelf.popitem()
print(list(shelf))`,
        output: "['C', 'D', 'A']",
      },
    ],
  },
};
