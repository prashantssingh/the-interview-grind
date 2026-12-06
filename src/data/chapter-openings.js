export const chapterOpenings = {
  foundations: {
    intro: 'Refresh the list, grid, string, and function behaviors that matter in interviews.',
    basics: [
      'Lists can change in place. Check whether two names share the same list.',
      'Give each grid row its own list when you need to edit rows independently.',
      'Strings are immutable. Mutable default arguments are reused across calls.',
    ],
  },
  toolkit: {
    intro: 'Practice the tools Python gives you for counting, looping, and sorting.',
    basics: [
      'Use dictionaries for counts and sets to track membership.',
      'Use <code>enumerate()</code> for positions and <code>zip()</code> for paired values.',
      'A sort key determines what Python compares, including how it breaks ties.',
    ],
  },
  practice: {
    intro: 'Recall the Python moves from Foundations and Toolkit before using them in problems.',
    basics: [
      'Try each prompt from memory first.',
      'Predict the output and explain any changes to the original inputs.',
    ],
  },
  problems: {
    intro: 'Apply the Python refresher to a few interview problems.',
    basics: [
      'For anagrams, letter counts matter more than character order.',
      'Check whether the array problem expects an in-place edit.',
    ],
  },
  meadows: {
    intro: 'Use dictionaries to count occurrences, compare strings, and check one-to-one mappings.',
    basics: [
      'A frequency map stores one count for each distinct value.',
      'Dictionaries can have equal counts even when their keys were added in a different order.',
      'A one-to-one mapping needs to work in both directions.',
    ],
  },
  foothills: {
    intro: 'Move through arrays with two pointers and control which values change in place.',
    basics: [
      'An in-place edit changes the original array.',
      'Deleting an element shifts the indices that follow it.',
      'A full rotation leaves the order where it started.',
    ],
  },
  chainwood: {
    intro: 'Rewire linked lists safely and use stacks to track work in reverse order.',
    basics: [
      'Save a node’s next link before changing it.',
      'Two nodes can hold the same value and still be different nodes.',
      'A stack returns the most recently added item first.',
    ],
  },
  forest: {
    intro: 'Traverse trees by branching into children or visiting one level at a time.',
    basics: [
      'Define what an empty child returns before writing the recursive call.',
      'Depth-first traversal follows a branch before moving to its siblings.',
      'Breadth-first traversal uses a queue to keep levels in order.',
    ],
  },
  isles: {
    intro: 'Treat grids as graphs and reuse the same traversal to explore connected cells.',
    basics: [
      'Each cell is a node. Allowed moves determine its neighbors.',
      'Check the grid bounds before visiting a neighbor.',
      'Mark a neighbor visited as soon as you add it to the stack or queue.',
    ],
  },
  highlands: {
    intro: 'Use heaps to keep the best candidates and sorted intervals to track overlap.',
    basics: [
      'Python’s default heap puts the smallest entry at the root.',
      'A size-<code>k</code> heap can retain the best <code>k</code> candidates as values arrive.',
      'Decide whether two intervals that touch at an endpoint overlap.',
    ],
  },
  ridge: {
    intro: 'Keep search boundaries, window counts, and bit updates precise.',
    basics: [
      'Each binary search step should shrink the remaining range.',
      'Update the window’s counts as elements enter and leave.',
      'For positive <code>n</code>, <code>n &amp; (n - 1)</code> clears its lowest set bit.',
    ],
  },
  mountains: {
    intro: 'Generate choices, reuse subproblem answers, and design a cache that tracks recency.',
    basics: [
      'Backtracking undoes each choice before trying the next one.',
      'Dynamic programming starts by defining what each stored answer means.',
      'An LRU cache needs both key lookup and a record of recent use.',
    ],
  },
};
