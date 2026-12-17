const exercise = (prompt, hint, code, output, explanation, retry) => ({ prompt, hint, code, output, explanation, retry });

const countSteps = [[4, 1], [-2, 1], [0, 1], [3, 2]];

const countPositive = `def count_positive(readings):
    count = 0
    for reading in readings:
        if reading > 0:
            count += 1
    return count`;

const positions = {
  id: 'first-program-list-positions',
  title: 'From a list to a loop',
  topics: [
    {
      label: 'Trace a list',
      icon: 'positions',
      title: 'Read and change one item',
      demo: 'listPositions',
      worked: {
        title: 'Python',
        prompt: 'List positions are called indices, and they start at <code>0</code>. Predict both printed lines, then play the trace. To try an example yourself, use <strong>Copy</strong> and run it with Python 3.10 or later.',
        code: `readings = [4, -2, 0]
print(readings[0])
readings[1] = 3
print(readings)`,
        output: '4\n[4, 3, 0]',
        explanation: 'Index <code>0</code> reads <code>4</code>. The assignment at index <code>1</code> replaces <code>-2</code> with <code>3</code>. The list still has three items.',
      },
      exercise: exercise(
        'Change only the index on line 3 so <code>3</code> replaces the last item. Predict both output lines.',
        'Count the positions from <code>0</code> to the last tile.',
        `readings = [4, -2, 0]
print(readings[0])
readings[2] = 3
print(readings)`,
        '4\n[4, -2, 3]',
        'The last position is <code>2</code> in this list. Using <code>3</code> would raise <code>IndexError</code> because that position does not exist.',
        exercise(
          'Start with <code>[7, 0]</code>. Print the first item, replace it with <code>1</code>, then print the list.',
          'Read and write index <code>0</code>, in that order.',
          `readings = [7, 0]
print(readings[0])
readings[0] = 1
print(readings)`,
          '7\n[1, 0]',
          'The first print happens before the update. Changing an existing item keeps the list the same length.'),
      ),
    },
    {
      label: 'Shared lists',
      icon: 'aliases',
      title: 'Two names for one list',
      worked: {
        title: 'Python',
        prompt: 'Line 2 gives the list another name. Predict what each name shows after line 3 changes an item.',
        code: `readings = [4, -2, 0]
saved = readings
readings[1] = 3
print(readings)
print(saved)`,
        output: '[4, 3, 0]\n[4, 3, 0]',
        explanation: 'Both names refer to the same list. An extra name for an existing object is called an <strong>alias</strong>. An update through either name reaches the same object.',
      },
      exercise: exercise(
        'Change only line 2 so that <code>saved</code> keeps the original readings. Say how many list objects there are after the change.',
        'Use <code>readings.copy()</code> to make a separate list with the same items.',
        `readings = [4, -2, 0]
saved = readings.copy()
readings[1] = 3
print(readings)
print(saved)`,
        '[4, 3, 0]\n[4, -2, 0]',
        'There are two lists. The assignment replaces an item in <code>readings</code>, and the separate list named <code>saved</code> keeps its old item.',
        exercise(
          'Start with <code>readings = [6, 0]</code> and <code>saved = readings</code>. Change <code>saved[0]</code> to <code>1</code>. Predict what printing <code>readings</code> shows.',
          'The two names refer to the same list. The name used for the write can be different from the name used for the read.',
          `readings = [6, 0]
saved = readings
saved[0] = 1
print(readings)`,
          '[1, 0]',
          'Writing through <code>saved</code> changes the list that <code>readings</code> also refers to.'),
      ),
    },
    {
      label: 'Loop state',
      icon: 'loop',
      title: 'Keep a running count',
      worked: {
        title: 'Python',
        prompt: 'A <code>for</code> loop reads one item at a time. Predict <code>count</code> after each item. Use the indentation to see which lines run every time and which run only when the condition is true.',
        code: `readings = [${countSteps.map(([reading]) => reading).join(', ')}]
count = 0
for reading in readings:
    if reading > 0:
        count += 1
print(count)`,
        output: '2',
        countSteps,
        explanation: 'Only <code>4</code> and <code>3</code> increase the count. The unindented <code>print</code> runs once, after the loop.',
      },
      exercise: exercise(
        'Put the loop in a function named <code>count_positive(readings)</code>. Return the finished count and print it from the caller. Test <code>[4, -2, 0, 3]</code> and <code>[]</code>.',
        'Use <code>return count</code> at the same indent as <code>for</code>, so it runs after the loop. An empty list skips the loop entirely.',
        `${countPositive}


print(count_positive([4, -2, 0, 3]))
print(count_positive([]))`,
        '2\n0',
        'A <code>return</code> inside the loop would stop at the first reading. After each step, the counter holds the number of positive values seen so far. The function checks each reading once and keeps just one counter.',
        exercise(
          'Call your function on <code>[0, -2, 0]</code> and <code>[1, 2, 3]</code>. Explain what each call starts its count at.',
          'The function sets <code>count = 0</code> at the start of each call. A reading of zero fails the <code>&gt; 0</code> check.',
          `${countPositive}


print(count_positive([0, -2, 0]))
print(count_positive([1, 2, 3]))`,
          '0\n3',
          'Each call starts from zero. The first input never changes the counter. The second increments it once for each of its three readings.'),
      ),
    },
  ],
  takeaway: [
    'Name the list you’re reading or changing and track what each variable holds after each step.',
    'In Lists, use the same habit to tell copies from aliases.',
  ],
};

export const firstProgram = {
  id: 'first-program',
  title: 'Python interview warm-up',
  indexTitle: 'Interview warm-up',
  intro: '<a href="#/village/lists-dojo">Skip to Lists →</a>',
  optional: true,
  passages: [positions],
};

const original = [4, -2, 0];
const replacement = 3;
const updated = [4, replacement, 0];
const listFrames = [
  { line: 0, caption: 'The list starts with three readings.' },
  { line: 1, active: '0', caption: 'Index 0 reads the first item, 4.' },
  { line: 2, active: '1', caption: 'Index 1 selects the second item, −2.' },
  { line: 2, active: '1', caption: 'The value 3 replaces −2 at index 1.', write: true },
  { line: 3, caption: 'The last line prints all three readings.' },
];

export const listPositionsWalkthrough = {
  title: 'Trace the update',
  values: listFrames.slice(1), input: [replacement], indexed: true, completeWithReducedMotion: true,
  labels: ['Start', 'Read', 'Select', 'Write', 'Print'],
  sourceIndex: () => 0,
  frame(position) {
    const { write, ...step } = listFrames[position];
    const readings = position >= 3 ? updated : original;
    return {
      ...step,
      transfer: Boolean(write), source: -1,
      items: readings.map((value, index) => ({ key: String(index), value })),
      live: `readings = [${readings.join(', ')}]`,
    };
  },
};
