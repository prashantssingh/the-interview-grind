export const villageLessons = {
  'lists-dojo': {
    intro: 'Lists earn their keep in interviews as both sequences and stacks. Start by asking whether an operation changes the original list.',
    passages: [
      {
        title: 'Copies and aliases',
        text: 'Before you change a list, decide whether the original should change too. Assigning the list to another name shares it. <strong>A slice makes a new list</strong>, with any nested objects still shared. Compare the two identity checks, then see how <code>a[::-1]</code> makes a reversed copy of the original.',
      },
      {
        title: 'Sorting',
        text: 'Use <code>sorted(a)</code> when you need a sorted copy. Use <code>a.sort()</code> to change the original in place. Follow the printed values to see why assigning the result of <code>a.sort()</code> gives you <strong><code>None</code></strong>.',
      },
      {
        title: 'Stack operations',
        text: '<strong>Work at the end of a list when you use it as a stack.</strong> Predict what <code>pop()</code> returns after the append. Appending is amortized constant time and removing the last item is constant time.',
        why: ['<code>pop(0)</code> shifts the remaining items and costs linear time.'],
      },
      {
        title: 'Slice boundaries',
        traceText: 'A slice <strong>includes the start and excludes the stop</strong>.',
        text: 'Read <code>s[1:4]</code> as positions 1 through 3. Use <code>s[-3:]</code> to take the last three characters, then check both results beside the code.',
        walkthrough: true,
      },
    ],
  },
  'grid-pitfall': {
    intro: 'A grid can look right when you print it and still surprise you when you write to one cell.',
    passages: [
      {
        title: 'Repeated rows',
        text: 'Look for the <code>9</code> in each printed row. The outer multiplication repeats a reference to the same row, so <strong>one write appears in every row</strong>.',
      },
      {
        title: 'Independent rows',
        text: 'When you need to update cells independently, let a comprehension build a fresh list on each pass. Compare the output with the shared-row example. Now only the first row changes.',
      },
    ],
  },
  'strings-dojo': {
    intro: 'Python strings are immutable. When you clean or rearrange characters, you get a new string back.',
    passages: [
      {
        title: 'Clean and split',
        text: 'Use <code>strip()</code> to trim the edges and <code>lower()</code> to normalize the case. Then split at the comma. Check that the result is a list with two cleaned pieces.',
      },
      {
        title: 'Rebuild in reverse',
        demo: 'reverse',
        text: 'Read the characters in reverse order and join them with an empty separator. Compare the two printed lines to see that <strong>the original string stays intact</strong>.',
      },
      {
        title: 'Inspect characters',
        text: 'Use the first two methods to test for letters or digits. The last two functions translate between a character and its numeric code, which is useful when you count letters in a fixed-size array.',
      },
    ],
    drill: 'As a quick drill, reverse only the vowels in a string. Try it in your head, then on paper, then in code.',
  },
  'mutable-pitfall': {
    intro: 'A default argument can carry state from one call to the next. That is easy to miss in an interview.',
    passages: [
      {
        title: 'A shared list',
        text: 'Trace the second call. Python creates the default list <strong>once, when it defines the function</strong>, so the second call still sees the value appended by the first.',
      },
      {
        title: 'A fresh list per call',
        text: 'Use <code>None</code> as the default and allocate a fresh list inside the function when the caller leaves it out. Check that the second result now holds one item.',
        why: ['Apply the same care to mutable class attributes, which can be shared across instances.'],
      },
    ],
  },
  'hashing-dojo': {
    intro: 'Use a dictionary when the answer depends on what you have seen and how often it showed up.',
    passages: [
      {
        title: 'Count occurrences',
        text: 'Use <code>Counter</code> when you need to know how often each value appears. Count the a’s and n’s in “banana,” then compare that with what <code>most_common(2)</code> prints.',
        walkthrough: true,
      },
      {
        title: 'Find the first unique character',
        text: '<strong>Count first, then scan in the original order.</strong> Trace the scan through “swiss” and stop at the first character with a count of one.',
      },
      {
        title: 'Group values',
        text: 'Use <code>defaultdict(list)</code> when each key needs a bucket of values. On the first access to a missing key, Python creates an empty list, so you can append immediately. Follow both appends into the same bucket.',
      },
      {
        title: 'Check membership',
        text: 'Use a set when you only need to know whether a value has appeared. Check a present value and a missing one with <code>in</code>. Membership takes constant time on average.',
      },
    ],
  },
  'tools-dojo': {
    intro: 'These four tools keep common interview loops short and readable.',
    passages: [
      {
        title: 'Filter and transform',
        demo: 'filter',
        text: 'Read the comprehension as two decisions. Keep the even values, then square each one you keep.',
      },
      {
        title: 'Pair positions and values',
        text: 'Use <code>enumerate()</code> when a loop needs both the index and the value. Read each output line as a position paired with its word.',
      },
      {
        title: 'Walk two sequences together',
        text: 'Use <code>zip()</code> to pair items at the same position. Follow how each name gets its count.',
        why: ['By default, the walk ends when the shorter sequence runs out.'],
      },
      {
        title: 'Sort by two keys',
        text: 'Use a tuple key when a sort needs a tie-breaker. The negative length puts <strong>longer words first</strong>. Check how the alphabetical second key orders the three four-letter words.',
      },
    ],
  },
  'gifts-fact': {
    intro: 'Python handles several small bookkeeping tasks for you. Use these shortcuts when they make your intent clearer.',
    passages: [
      {
        title: 'Work with large integers',
        text: 'Keep arithmetic in integers when you need an exact whole number. Python’s built-in integers grow beyond fixed-width limits. The example checks how many digits Python stores for <code>2 ** 1000</code>.',
      },
      {
        title: 'Swap two values',
        text: 'Use simultaneous assignment to swap two values. Predict both new values before reading the output. Python evaluates the right-hand side first, so the swap needs no temporary variable.',
      },
      {
        title: 'Get a quotient and remainder',
        text: 'Use <code>divmod()</code> when you need both the quotient and the remainder. For 17 divided by 5, check that three groups of five leave two behind.',
      },
    ],
  },
  fluency: {
    intro: 'Close the notes and try these four tasks from memory.',
    prompts: [
      { text: 'Write a frequency counter.' },
      { text: 'Reverse a string.' },
      { text: 'Remove duplicates from a list while keeping its original order.' },
      { text: 'Sort a sequence using two keys.' },
    ],
    drill: 'If one task snags, revisit just that lesson and try it again.',
  },
  'boss-check': {
    intro: 'Explain these three ideas aloud as if you were teaching a friend.',
    prompts: [
      { text: 'Why does <code>b = a</code> create an alias?' },
      { text: 'Why does <code>a.sort()</code> return <code>None</code> after sorting?' },
      { text: 'When would a set serve you better than a list for <code>value in seen</code>?' },
    ],
    drill: 'When you can explain all three comfortably, you are ready to head into the meadows.',
  },
};
