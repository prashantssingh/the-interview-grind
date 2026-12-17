export const chapterOpenings = {
  foundations: {
    intro: 'What changes when this line runs? Start with that question for a single list, then follow it through grids, strings, function defaults, and objects that keep state.',
    basics: [
      'Lists can change in place. Check whether two names share the same list.',
      'Give each grid row its own list when you need to edit rows independently.',
      'Strings are immutable. Mutable default arguments are reused across calls.',
    ],
  },
  toolkit: {
    intro: 'Once you know what Python shares and copies, you can spend less time on bookkeeping. Start by counting what you’ve seen, then let Python carry an index, pair values, or sort records. When you only need a yes or no, look for the earliest safe answer.',
    basics: [
      'Use dictionaries for counts and sets to track membership.',
      'Use <code>enumerate()</code> for positions and <code>zip()</code> for paired values.',
      'A sort key determines what Python compares, including how it breaks ties.',
      'Check that a lookup is safe before reading the value. Use <code>any()</code> or <code>all()</code> when you only need a Boolean result.',
    ],
  },
  practice: {
    intro: 'Try writing the patterns from Foundations and Toolkit from memory. Then explain what the code is doing to the inputs. That second step is what makes a familiar bit of Python useful in a new problem.',
    basics: [
      'Try each prompt from memory first.',
      'Predict the output and explain any changes to the original inputs.',
    ],
  },
  problems: {
    intro: 'Try the same Python ideas in three different settings. Count letters for an anagram, rebuild words in a string, and work out where to write when the caller needs the original array updated.',
    basics: [
      'For anagrams, letter counts matter more than character order.',
      'Check whether the array problem expects an in-place edit.',
    ],
  },
  meadows: {
    intro: 'The Village used a dictionary to count one string. Here you’ll use counts to compare two strings, then see how the same key lookup can enforce a pairing. What you store depends on what the problem needs you to remember.',
    basics: [
      'A frequency map stores one count for each distinct value.',
      'Dictionaries can have equal counts even when their keys were added in a different order.',
      'A one-to-one mapping needs to work in both directions.',
    ],
  },
  foothills: {
    intro: 'A list gives you direct access to any position. Start by using two positions to narrow a search, then give each index a separate job when you need to read and write the same list.',
    basics: [
      'An in-place edit changes the original array.',
      'Deleting an element shifts the indices that follow it.',
      'A full rotation leaves the order where it started.',
    ],
  },
  chainwood: {
    intro: 'In an array, you reach the next item by changing an index. In a linked list, you follow a reference you could lose with one assignment. Practice keeping those references first, then use stacks and queues to decide which piece of unfinished work comes next.',
    basics: [
      'Save a node’s next link before changing it.',
      'Two nodes can hold the same value and still be different nodes.',
      'A stack returns the most recently added item first.',
    ],
  },
  forest: {
    intro: 'A linked list gives you one next node. A tree can give you two. Use the stack and queue from Chainwood to see how that choice changes the visit order, then use the order to answer a question about each level.',
    basics: [
      'Define what an empty child returns before writing the recursive call.',
      'Depth-first traversal follows a branch before moving to its siblings.',
      'Breadth-first traversal uses a queue to keep levels in order.',
    ],
  },
  isles: {
    intro: 'Keep the stack and queue from the Forest. In a graph, two routes can reach the same node, so you need one more piece of state. See where to record a discovery, then apply the same rule to open cells in a grid.',
    basics: [
      'Each cell is a node. Allowed moves determine its neighbors.',
      'Check the grid bounds before visiting a neighbor.',
      'Mark a neighbor visited as soon as you add it to the stack or queue.',
    ],
  },
  highlands: {
    intro: 'A queue hands you the oldest item. Sometimes the next item you need is the cheapest candidate or the meeting that ends first. Start by learning what a heap can give you at a glance, then use it to keep track of those changing priorities.',
    basics: [
      'Python’s default heap puts the smallest entry at the root.',
      'A size-<code>k</code> heap can retain the best <code>k</code> candidates as values arrive.',
      'Decide whether two intervals that touch at an endpoint overlap.',
    ],
  },
  ridge: {
    intro: 'In binary search, two bounds describe where an answer could be. In a sliding window, two edges describe the data you’re working with now. The bit lessons carry that habit over to individual digits in a number.',
    basics: [
      'Binary search compares the midpoint of a sorted range and discards the half that cannot contain the target.',
      'Update the window’s counts as elements enter and leave.',
      'Use <code>1 &lt;&lt; i</code> to make a mask for the bit at position <code>i</code>.',
    ],
  },
  mountains: {
    intro: 'Start by exploring choices with backtracking. If different paths keep asking the same smaller question, dynamic programming can save the answer. Then design a cache that decides what to keep when space is limited.',
    basics: [
      'Backtracking undoes each choice before trying the next one.',
      'Dynamic programming starts by defining what each stored answer means.',
      'An LRU cache needs both key lookup and a record of recent use.',
    ],
  },
};
