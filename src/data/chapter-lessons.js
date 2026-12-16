import { treeSetup } from './tree-traversal.js';

const example = (title, code, output) => ({ title, code, output });
const compare = (hand, python) => [
  { ...hand, key: 'hand' },
  { ...python, key: 'python' },
];

export const chapterLessons = {
  'compare-pitfall': {
    indexTitle: 'Frequency maps',
    intro: [
      'A frequency map stores one count per value. Start with an empty dictionary and update <code>counts[item] = counts.get(item, 0) + 1</code> as you scan. <code>Counter(items)</code> builds the same counts for you.',
      'Dictionary equality compares keys and counts regardless of insertion order. For a one-to-one mapping, also check that two source keys never claim the same destination.',
    ],
    frequencyMaps: { words: ['tap', 'pat'], caption: 'Same letter counts', sources: ['a', 'b'], target: 'x' },
    passages: [
      {
        title: 'Count before you compare',
        text: 'Can you tell whether “eat” and “tea” are anagrams without sorting them? Watch the two dictionaries fill in different orders. At the last step, compare the count for each letter. Those counts are what dictionary equality checks.',
        trace: true,
        why: [
          '<code>Counter</code> builds a frequency map from any iterable.',
          'Dictionary equality compares key–value pairs regardless of insertion order.',
          '<code>list(counts)</code> gives you the keys in insertion order.',
        ],
      },
      {
        title: 'Check the second direction',
        text: 'Now suppose each letter needs a unique partner. The forward map can store both <code>a → x</code> and <code>b → x</code>. Flip the map and watch the second assignment overwrite the first. A reverse lookup during construction would catch that collision before you accept the pairing.',
        examples: [example('Compare the two maps', `forward = {"a": "x", "b": "x"}
backward = {}
for key, value in forward.items():
    backward[value] = key
print(forward)
print(backward)`, "{'a': 'x', 'b': 'x'}\n{'x': 'b'}")],
      },
    ],
    takeaway: 'Choose what your map needs to preserve. Counts ignore order, while one-to-one pairings have to hold in both directions.',
  },
  'translate-fact': {
    indexTitle: 'Translation',
    intro: 'So far a lookup told us what we’d already seen. A translation table uses a lookup to decide what to do with each character. For a one-off deletion, a simple scan is enough. A table helps when you want to apply the same rule to several strings.',
    diagram: ['"Hi!"', '→', '"Hi"', 'Remove punctuation'],
    passages: [
      {
        title: 'Remove a group of characters',
        text: 'Remove the comma and exclamation mark from “Ready, set!” The loop makes the keep-or-delete decision at each character. Switch to <code>translate</code> to see the same decision expressed once in a table, with the space left intact.',
        examples: compare(
          example('By hand', `text = "Ready, set!"
kept = []
for char in text:
    if char not in ",!":
        kept.append(char)
print("".join(kept))`, 'Ready set'),
          example('translate', `text = "Ready, set!"
table = str.maketrans("", "", ",!")
print(text.translate(table))`, 'Ready set'),
        ),
        why: [
          'The third argument to <code>maketrans</code> lists characters to delete.',
          'You can reuse one translation table across many strings.',
        ],
      },
    ],
    takeaway: 'When the same rule applies to every occurrence of a character, a translation table puts the rule in one place.',
  },
  'editing-pitfall': {
    title: 'Two pointers and in-place edits',
    indexTitle: 'Two pointers and edits',
    intro: [
      'Two pointers are two indices with different jobs. On sorted data, an index at each end can rule out pairs without checking them all. When compacting a list, use one index to read and another to mark the next write.',
      'An in-place edit changes the caller’s list. Removing an item shifts later indices, so check which positions are still valid before you advance.',
    ],
    diagram: ['[0, 0, 4]', '→', '[4]', 'Remove from the back first'],
    passages: [
      {
        title: 'Make room for the shifting elements',
        text: 'In the pair search, moving a pointer leaves the list alone. Deleting during a scan changes what every later index refers to. With two zeros side by side, removing the first can make a forward loop skip the second. Walk backward when you need to delete from this list, or use a comprehension when you can return a new one.',
        examples: compare(
          example('By hand', `nums = [0, 0, 4]
for index in range(len(nums) - 1, -1, -1):
    if nums[index] == 0:
        nums.pop(index)
print(nums)`, '[4]'),
          example('Comprehension', `nums = [0, 0, 4]
kept = [value for value in nums if value != 0]
print(kept)`, '[4]'),
        ),
        why: [
          'A comprehension builds a fresh list.',
          'Deleting from the middle of a list can shift many values.',
        ],
      },
      {
        title: 'Count only the turns that change the array',
        text: 'On a four-item array, four moves bring every item home. Seven moves leave only three useful moves. Compute that remainder before you pick an in-place rotation strategy, and handle an empty input before taking a remainder.',
        examples: [example('Reduce a rotation', `nums = [10, 20, 30, 40]
turns = 7
if nums:
    turns %= len(nums)
print(turns)`, '3')],
      },
    ],
    takeaway: 'Before editing an array, name which indices remain valid and whether the caller expects the original object to change.',
  },
  'product-side': {
    indexTitle: 'Product Except Self',
    intro: 'Build the answer without division by combining the product before each index with the product after it. For the full array, make one pass from each direction and reuse the running products. <a href="https://leetcode.com/problems/product-of-array-except-self/" target="_blank" rel="noopener">Practice Product of Array Except Self on LeetCode</a>.',
    diagram: ['2 × 3', '×', '7', 'Leave the current value out'],
    passages: [
      {
        title: 'Meet in the middle of two running products',
        text: 'At each position, imagine a boundary just before and just after the current value. The product on the left and the product on the right together cover everything the position needs. An empty side contributes one, which keeps the ends of the array in the same pattern as the middle.',
        examples: compare(
          example('By hand', `nums = [2, 3, 5, 7]
index = 2
left = 1
for value in nums[:index]:
    left *= value
right = 1
for value in nums[index + 1:]:
    right *= value
print(left, right, left * right)`, '6 7 42'),
          example('math.prod', `from math import prod
nums = [2, 3, 5, 7]
index = 2
left = prod(nums[:index])
right = prod(nums[index + 1:])
print(left, right, left * right)`, '6 7 42'),
        ),
        why: [
          '<code>prod()</code> starts from one, so an empty side still contributes one.',
          'These slices illustrate one position. Reuse running products when you need every position.',
        ],
      },
    ],
    takeaway: 'Give each running product a clear boundary. The current element belongs to neither side.',
  },
  'chain-pitfall': {
    title: 'Walk and rewire a linked list',
    indexTitle: 'Linked list edits',
    intro: 'A singly linked list starts at a head node. Each node holds a value and a reference to the next node, and the last node points to <code>None</code>. Learn to walk those links first. When an edit could replace the head, a dummy node gives the head a predecessor.',
    diagram: ['A → B', '→', 'B → A', 'Save B before moving A'],
    passages: [
      {
        title: 'Save the next link before you rewire',
        text: 'Start with a dummy node so the head has a predecessor. In the example, save the second node before you move the first one to the end. The saved reference is the handle you need to reconnect the chain.',
        examples: [example('Move the first node', `class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

dummy = Node(None, Node("A", Node("B")))
first = dummy.next
second = first.next
first.next = None
second.next = first
dummy.next = second
print(dummy.next.value, dummy.next.next.value)`, 'B A')],
      },
      {
        title: 'Look for two pointers on the same node',
        text: 'The sample cycle has a short tail before it loops. Follow the slow pointer one link at a time and the fast pointer two links at a time. The meeting shows a cycle exists. Starting one pointer at the head and advancing both one link at a time finds the entry.',
        examples: [example('Follow a cycle by index', `next_node = [1, 2, 3, 1]
slow = fast = 0
while True:
    slow = next_node[slow]
    fast = next_node[next_node[fast]]
    if slow == fast:
        break

entry = 0
while entry != slow:
    entry = next_node[entry]
    slow = next_node[slow]
print(entry)`, '1')],
      },
    ],
    takeaway: 'Keep a reference to every piece you still need, and compare pointer identity when the question is about the chain.',
  },
  'stack-fact': {
    title: 'Stacks and queues',
    indexTitle: 'Stacks and queues',
    intro: 'Linked lists made you choose which link to follow. For a collection of pending work, the choice is which item to take next. Use a list as a stack to take the newest item, or a <code>deque</code> as a queue to take the oldest.',
    diagram: ['[A, B]', '→', 'B', 'Last in, first out'],
    passages: [
      {
        title: 'Push two items and take the next one',
        text: 'Add “draft” and then “review” to an empty collection. The stack takes “review” first. The queue takes “draft” first. Check that a collection has an item before taking one from it.',
        examples: [
          { key: 'stack', ...example('List stack', `jobs = []
jobs.append("draft")
jobs.append("review")
if jobs:
    print(jobs.pop())`, 'review') },
          { key: 'queue', ...example('Deque queue', `from collections import deque

jobs = deque()
jobs.append("draft")
jobs.append("review")
if jobs:
    print(jobs.popleft())`, 'draft') },
        ],
        why: [
          'List append takes amortized constant time, and popping from its end takes constant time.',
          '<code>deque.popleft()</code> takes constant time. Removing index zero from a list shifts the remaining items.',
        ],
      },
    ],
    takeaway: 'Use a list for last-in, first-out work and a deque when you need efficient access to both ends.',
  },
  'recursion-pitfall': {
    title: 'Depth-first and breadth-first tree traversal',
    indexTitle: 'DFS and BFS',
    intro: 'A binary tree node has a value and up to two children. If you start at the same root, can you visit D before C? Put the pending children on a stack to follow a branch, or on a queue to finish the current level first.',
    passages: [
      {
        title: 'Give the missing child an answer',
        text: 'The stack walk visits a node before its children, a DFS order called preorder. When the answer depends on what each subtree returns, recursion can express that directly. Here each call counts both children and adds one for itself. Follow the call to the missing right child to see why the empty case returns zero.',
        examples: [example('Count a small tree', `def count(node):
    if node is None:
        return 0
    value, left, right = node
    return 1 + count(left) + count(right)

root = ("A", ("B", None, None), None)
print(count(root))`, '2')],
      },
      {
        title: 'Keep your own stack on a deep tree',
        text: 'The counting example puts each unfinished call on Python’s call stack. A tree shaped like a long chain can use up that stack. Here the input is still a nested tuple, but we return to an explicit list of pending nodes. The same right-before-left push keeps the visits left-first.',
        examples: [example('Visit left before right', `left = ("B", None, None)
right = ("C", None, None)
root = ("A", left, right)
pending = [root]
visited = []
while pending:
    node = pending.pop()
    if node is None:
        continue
    value, left, right = node
    visited.append(value)
    pending.extend([right, left])
print(visited)`, "['A', 'B', 'C']")],
      },
    ],
    takeaway: 'Say what an empty child contributes before writing the recursive call. Keep an explicit stack handy when the tree can get deep.',
  },
  'right-side-side': {
    indexTitle: 'Right Side View',
    intro: 'The right-side view contains the last visible node at every depth. Traverse by levels from left to right and record the last node of each level. <a href="https://leetcode.com/problems/binary-tree-right-side-view/" target="_blank" rel="noopener">Practice Binary Tree Right Side View on LeetCode</a>.',
    diagram: ['[B, C]', '→', 'C', 'Take the last node at each depth'],
    passages: [
      {
        title: 'Finish one level before starting the next',
        text: 'Reuse the queue from the earlier example. At the start of a level, its size tells you how many nodes belong to that level. Take exactly that many, appending children as usual, and save the last value you took. D appears in the result because it is alone at its depth.',
        examples: [example('Take the last node at each depth', `from collections import deque

def right_side_view(root):
    if root is None:
        return []
    visible = []
    pending = deque([root])
    while pending:
        for _ in range(len(pending)):
            node = pending.popleft()
            for child in (node.left, node.right):
                if child is not None:
                    pending.append(child)
        visible.append(node.value)
    return visible

${treeSetup}
print(right_side_view(root))`, "['A', 'C', 'D']")],
      },
    ],
    takeaway: 'Keep the boundary between depths clear. A tree’s rightmost child and the rightmost node at a depth can be different nodes.',
  },
  'visited-pitfall': {
    title: 'Explore a graph or grid',
    indexTitle: 'DFS and BFS',
    intro: [
      'A graph connects nodes with edges. Store each node’s neighbors in a dictionary. In a grid, generate the neighbors by adding a row and column offset, then check the bounds and whether the destination is open.',
      'Use a stack for depth-first search or a queue for breadth-first search. A visited set remembers nodes already scheduled. A grid can store those marks in its cells if the caller allows the input to change.',
    ],
    diagram: ['(0, 1)', '→', 'seen', 'Mark a cell when it joins the queue'],
    passages: [
      {
        title: 'Mark a neighbor as soon as you schedule it',
        text: 'Take the graph traversal above and give it a grid. Generate each cell’s neighbors with the four offsets. Check for land with <code>cell == 1</code> on an integer grid or <code>cell == "1"</code> on a string grid such as #200. Mark a cell as soon as you put it on the stack, just as you marked the neighbors in the graph.',
        examples: [example('Visit the open cells', `def reachable_cells(grid):
    land = (1, "1")
    if not grid or not grid[0] or grid[0][0] not in land:
        return set()
    rows, cols = len(grid), len(grid[0])
    steps = [(1, 0), (-1, 0), (0, 1), (0, -1)]
    seen = {(0, 0)}
    pending = [(0, 0)]
    while pending:
        row, col = pending.pop()
        for dr, dc in steps:
            r, c = row + dr, col + dc
            if not (0 <= r < rows and 0 <= c < cols):
                continue
            cell = (r, c)
            if grid[r][c] in land and cell not in seen:
                seen.add(cell)
                pending.append(cell)
    return seen

grid = [[1, 1, 0], [1, 1, 0]]
print(sorted(reachable_cells(grid)))`, '[(0, 0), (0, 1), (1, 0), (1, 1)]')],
      },
    ],
    takeaway: 'A visited mark means the work is already scheduled. Put the mark where the work enters the stack or queue.',
  },
  'heap-pitfall': {
    indexTitle: 'Min-heaps and top k',
    title: 'Use a min-heap and keep the top k',
    intro: [
      'Use a heap when items arrive over time and you repeatedly need the next item by priority. Python’s <code>heapq</code> min-heap makes the smallest entry available at index zero and restores heap order after a push or pop.',
      'Once that pattern is familiar, use a fixed-size min-heap for the largest <code>k</code> values. The smallest of those candidates is the one a new value has to beat.',
    ],
    diagram: ['[4, 7, 9, 8]', '→', 'heap[0] = 4', 'Only the root is guaranteed to be the minimum'],
    passages: [
      {
        title: 'Keep just enough values in the heap',
        text: 'The first example used the root to find the minimum. Now use that minimum to decide who loses a spot among the three largest values. Push each new value and discard the smallest whenever you have four candidates. By the time 8 arrives, it can take 4’s place without sorting everything you’ve seen.',
        examples: compare(
          example('By hand', `from heapq import heappop, heappush
values = [7, 1, 9, 4, 8]
top = []
for value in values:
    heappush(top, value)
    if len(top) > 3:
        heappop(top)
print(sorted(top, reverse=True))`, '[9, 8, 7]'),
          example('nlargest', `from heapq import nlargest
values = [7, 1, 9, 4, 8]
print(nlargest(3, values))`, '[9, 8, 7]'),
        ),
        why: [
          'The root is the kth largest value once the heap holds k items.',
          '<code>nlargest()</code> returns values in descending order.',
          'If you need to pop the largest first, store negated priorities in a min-heap, or use the <code>heapq</code> functions with a <code>_max</code> suffix in Python 3.14 and later.',
        ],
      },
      {
        title: 'Make tie-breaking explicit',
        text: 'Give each task an arrival index after its priority. When priorities tie, the heap will stop comparing at the index, long before it could compare two task dictionaries.',
        examples: [example('Break ties by arrival', `from heapq import heappop, heappush
tasks = [{"name": "draft"}, {"name": "review"}]
queue = []
for index, task in enumerate(tasks):
    heappush(queue, (1, index, task))
print(heappop(queue)[2]["name"])`, 'draft')],
      },
    ],
    takeaway: 'Use the root for the priority you need next. Add a sequence number when ties should follow arrival order.',
  },
  'meeting-side': {
    title: 'Compare intervals and count overlaps',
    indexTitle: 'Meeting Rooms II',
    intro: 'An interval records a start and an end. Sorting by start lets you compare overlaps as time moves forward. State whether touching endpoints overlap before you merge intervals or count active meetings. <a href="https://leetcode.com/problems/meeting-rooms-ii/" target="_blank" rel="noopener">Practice Meeting Rooms II on LeetCode</a>.',
    diagram: ['9–10', '→', '10–11', 'Two meetings can share one room'],
    passages: [
      {
        title: 'Let one room serve back-to-back meetings',
        text: 'Imagine one person leaving at ten and another arriving at ten. If a meeting occupies its start time up to its end time, the same room can serve both. Use that convention to predict when the example needs two rooms.',
        examples: [example('Walk a day of meetings', `meetings = [(9, 10), (9, 11), (10, 12)]
for hour in [9, 10, 11, 12]:
    active = 0
    for start, end in meetings:
        if start <= hour < end:
            active += 1
    print(hour, active)`, '9 2\n10 2\n11 1\n12 0')],
      },
    ],
    takeaway: 'State whether interval endpoints overlap before you count how many rooms are occupied.',
  },
  'search-pitfall': {
    title: 'Binary search for a value or a boundary',
    indexTitle: 'Search templates',
    intro: 'Binary search finds a value in sorted data by discarding half the remaining range at each comparison. First find an exact match using inclusive bounds. Then switch to a boundary search when you need an insertion point or the first of several equal values.',
    diagram: ['lo', '→', 'mid + 1', 'Skip a value you ruled out'],
    passages: [
      {
        title: 'Move the boundary past what you checked',
        text: 'The exact search can stop at either copy of 4. To find the first copy, keep searching after an equal comparison. Treat <code>hi</code> as a possible insertion position, even when it starts one past the end. A midpoint smaller than the target rules out everything through that index. Otherwise, keep the midpoint as the upper boundary.',
        examples: compare(
          example('By hand', `values = [2, 4, 4, 7]
target = 4
lo, hi = 0, len(values)
while lo < hi:
    mid = (lo + hi) // 2
    if values[mid] < target:
        lo = mid + 1
    else:
        hi = mid
print(lo)`, '1'),
          example('bisect_left', `from bisect import bisect_left
values = [2, 4, 4, 7]
print(bisect_left(values, 4))`, '1'),
        ),
        why: [
          '<code>bisect_left</code> gives the first insertion position in sorted data.',
          '<code>bisect_right</code> gives the position just after equal values.',
        ],
      },
    ],
    takeaway: 'Give every search boundary a precise meaning. Each move should shrink the range of possible answers.',
  },
  'bits-fact': {
    indexTitle: 'Set bits',
    intro: 'A set bit is a binary digit equal to one. To count set bits in a nonnegative integer, clear the lowest one repeatedly or use Python’s <code>bit_count()</code>.',
    diagram: ['1101', '→', '1100', 'Clear one set bit'],
    passages: [
      {
        title: 'Clear the lowest one bit',
        text: 'Picture the binary form of thirteen as <code>1101</code>. Subtracting one changes the low end of that representation. The bitwise AND keeps only positions set in both numbers, so the lowest one disappears. Repeat until zero to count all the ones.',
        examples: compare(
          example('By hand', `n = 13
ones = 0
while n:
    n &= n - 1
    ones += 1
print(ones)`, '3'),
          example('bit_count', `n = 13
print(n.bit_count())`, '3'),
        ),
        why: [
          '<code>int.bit_count()</code> counts the ones in the binary representation of the absolute value. It is available in Python 3.10 and later.',
          'Use the clearing loop on nonnegative integers.',
        ],
      },
    ],
    takeaway: 'Reach for <code>bit_count()</code> when you need a count. Keep the lowest-bit trick for algorithms that use the position or order of set bits.',
  },
  'undo-pitfall': {
    indexTitle: 'Choose and undo',
    title: 'Backtracking with a path of choices',
    intro: 'Backtracking explores possible answers by extending a partial choice, exploring its continuations, and restoring the previous state. Decide when a path is complete and which choices are allowed from it. Save a copy when the path becomes an answer.',
    diagram: ['[A, B]', '→', '[A]', 'Undo the last choice'],
    passages: [
      {
        title: 'Save a snapshot and then undo the choice',
        text: 'Zoom in on two sibling branches from the subset example. Both start at the same path. Save the left branch with a slice, undo its last choice, then try the right branch. If you saved the list itself, the second branch would change the first answer too.',
        examples: [example('Build two independent paths', `answers = []
path = ["start"]
for choice in ["left", "right"]:
    path.append(choice)
    answers.append(path[:])
    path.pop()
print(answers)`, "[['start', 'left'], ['start', 'right']]")],
      },
    ],
    takeaway: 'Name what the current path represents so you can check what to undo before trying the next choice.',
  },
  cache: {
    title: 'Least-recently-used caches',
    indexTitle: 'Cache recency',
    intro: 'Memoization saved answers for later use. A cache with a fixed capacity also needs a rule for what to discard. Least recently used (LRU) keeps recently touched keys near the front, so an insertion can evict from the other end.',
    diagram: ['[C, B, A]', '→', '[A, C, B]', 'Reading A makes it most recent'],
    passages: [
      {
        title: 'Keep the newest use at the front',
        text: 'Start with an empty shelf and follow one request at a time. A hit moves the item you already have. A miss may evict the oldest item if the shelf is full. Predict which item will leave when the fourth distinct request arrives.',
        trace: true,
        why: [
          '<code>move_to_end(last=False)</code> places the most recent item first.',
          '<code>popitem()</code> removes the last item, which is the oldest on this shelf.',
          'An ordered dictionary looks up hits by key without scanning the shelf.',
        ],
      },
    ],
    takeaway: 'Choose which end means most recent and use that convention for every hit, insertion, and eviction.',
  },
  gauntlet: {
    indexTitle: 'Boss gauntlet',
    title: 'Practice a timed interview problem',
    intro: [
      'State the inputs, return value, and constraints aloud. Work a small case by hand, explain your approach and its cost, then code it. Before you stop the timer, run a normal case and one edge case.',
      'For a follow-up, try <a href="https://leetcode.com/problems/median-of-two-sorted-arrays/" target="_blank" rel="noopener">Median of Two Sorted Arrays</a> after binary search, or <a href="https://leetcode.com/problems/merge-k-sorted-lists/" target="_blank" rel="noopener">Merge k Sorted Lists</a> after linked lists and heaps.',
    ],
    diagram: ['walls 4 & 3', '→', 'level 3', 'The shorter wall sets the level'],
    passages: [
      {
        title: 'Give yourself one small check before the timer starts',
        text: 'Pick a tiny example you can run in your head before attempting the timed problem. For a water-level example, focus on one low bar with a wall on each side. The lower wall sets the limit, so you can compute the water over that one bar without solving the whole map.',
        examples: [example('Check one low bar', `left_wall, bar, right_wall = 4, 1, 3
water_line = min(left_wall, right_wall)
print(max(0, water_line - bar))`, '2')],
      },
    ],
    takeaway: 'On a timed problem, say the rule in plain words and check it on a tiny input before you reach for a general solution.',
  },
};
