export const villageLessons = {
  'lists-dojo': {
    intro: 'A Python list is a mutable sequence. Create one with <code>a = [3, 1, 2]</code>, read its first item with <code>a[0]</code>, and add to the end with <code>a.append(value)</code>. Before you copy or sort a list, decide whether the caller’s list should change.',
    passages: [
      {
        title: 'Copies and aliases',
        text: 'Look at the identity checks before looking at the values. After <code>alias = a</code>, both names point to one list. After slicing, the two lists can hold equal values and still be separate objects. That copy is shallow, which matters as soon as a list contains other lists.',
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
    intro: 'The aliasing rule from Lists explains a common grid bug. A grid is an outer list whose items are row objects. If every item points to the same row, a write through <code>grid[row][col]</code> will show up in several places.',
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
    intro: 'The same indexing and slicing rules work for strings. This time the sequence is immutable. To change the case, reverse the order, or replace part of the text, build a new string from the original.',
    passages: [
      {
        title: 'Clean and split',
        text: 'Use <code>strip()</code> to trim the edges and <code>lower()</code> to normalize the case. Then split at the comma. Check that the result is a list with two cleaned pieces.',
      },
      {
        title: 'Rebuild in reverse',
        demo: 'reverse',
        text: 'Use <code>s[::-1]</code> to read from right to left. The second tab joins the characters from <code>reversed(s)</code> with an empty separator. Both approaches <strong>leave the original string intact</strong>.',
      },
      {
        title: 'Inspect characters',
        text: 'Use the first two methods to test for letters or digits. The last two functions translate between a character and its numeric code, which is useful when you count letters in a fixed-size array.',
      },
    ],
    drill: 'As a quick drill, reverse only the vowels in a string. Try it in your head, then on paper, then in code.',
  },
  'mutable-pitfall': {
    intro: 'Shared lists can also turn up across function calls. A default list belongs to the function and is reused each time the argument is omitted. Let the two calls in the first example show the effect, then move the allocation inside the function.',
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
        text: 'So far each key held a count. To keep the values themselves, let each key hold a list. With <code>defaultdict(list)</code>, the first access to a missing key creates an empty list. The next value for that key joins the same group.',
      },
      {
        title: 'Check membership',
        text: 'Use a set when you only need to know whether a value has appeared. Check a present value and a missing one with <code>in</code>. Membership takes constant time on average.',
      },
    ],
  },
  'tools-dojo': {
    intro: 'Start with a plain loop and name what each iteration needs. Use a comprehension to build a list, <code>enumerate()</code> for an index, <code>zip()</code> for aligned items, and <code>key=</code> to choose what a sort compares.',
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
        text: 'Use a tuple key when a sort needs a tie-breaker. The negative length puts <strong>longer words first</strong>. Check how the alphabetical second key orders the three four-letter words. Continue to <a href="#/village/lambda">Lambda</a> to practice writing keys and passing functions to other tools.',
      },
    ],
  },
  'gifts-fact': {
    intro: 'The earlier loops let Python handle positions and pairs. The same instinct helps with arithmetic and assignment. These examples show what to expect when you keep a large result as an integer, swap two values, or need both parts of a division.',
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
    intro: 'Close the notes and write a few lines for each task. Use a tiny input so you can predict the result before running it.',
    prompts: [
      { text: 'Write a frequency counter.' },
      { text: 'Reverse a string.' },
      { text: 'Remove duplicates from a list while keeping its original order.' },
      { text: 'Sort a sequence using two keys.' },
      { text: 'Write a loop and an <code>any()</code> expression that each check for a negative number. Test <code>[]</code>, <code>[0]</code>, and <code>[0, -1]</code>.' },
    ],
    drill: 'If one task snags, revisit just that lesson and try it again.',
  },
  'boss-check': {
    intro: 'Now describe what the code does in words. For each question, give a two- or three-line example you could talk through in an interview.',
    prompts: [
      { text: 'Why does <code>b = a</code> create an alias?' },
      { text: 'Why does <code>a.sort()</code> return <code>None</code> after sorting?' },
      { text: 'When would a set serve you better than a list for <code>value in seen</code>?' },
    ],
    drill: 'When you can explain all three comfortably, you are ready to head into the meadows.',
  },
};
