const firstWord = 'eat';
const secondWord = 'tea';
const letters = [...firstWord, ...secondWord];
const showMap = (counts) => `{${[...counts].map(([key, value]) => `'${key}': ${value}`).join(', ')}}`;
const showList = (values) => `[${values.map((value) => `'${value}'`).join(', ')}]`;

function fingerprintFrame(position) {
  const maps = [new Map(), new Map()];
  const items = letters.slice(0, position).map((letter, index) => {
    const counts = maps[index < firstWord.length ? 0 : 1];
    counts.set(letter, (counts.get(letter) ?? 0) + 1);
    return { key: String(index), value: letter };
  });
  const complete = position === letters.length;
  const readingFirst = position <= firstWord.length;
  const caption = complete ? 'The final “a” completes the second map. Both words have the same counts.' :
    position ? `Add “${items.at(-1).value}” to the counts for ${readingFirst ? 'a' : 'b'}.` :
      'Both frequency maps are empty. Read the first word before starting the second.';
  return {
    items,
    active: String(position - 1),
    caption,
    lines: complete ? [7, 4] : position ? [readingFirst ? 4 : 6, readingFirst ? 2 : 3] : [2, 1],
    live: `a = ${showMap(maps[0])}\nb = ${showMap(maps[1])}`,
  };
}

const requests = ['A', 'B', 'C', 'A', 'D', 'C'];
const capacity = 3;

function cacheFrame(position) {
  const shelf = [];
  let caption = 'The shelf starts empty. The front will hold the most recently used item.';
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
    title: 'Trace the frequency maps',
    targetLabel: 'Characters counted',
    values: letters,
    frame: fingerprintFrame,
    concealInput: true,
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
    concealInput: true,
    ordered: true,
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
