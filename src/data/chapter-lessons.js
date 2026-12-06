const example = (title, code, output) => ({ title, code, output });
const compare = (hand, python) => [
  { ...hand, key: 'hand' },
  { ...python, key: 'python' },
];

export const chapterLessons = {
  'compare-pitfall': {
    indexTitle: 'Frequency maps',
    frequencyMaps: { words: ['tap', 'pat'], caption: 'Same letter counts', sources: ['a', 'b'], target: 'x' },
    passages: [
      {
        title: 'Count before you compare',
        text: 'Read the two words a letter at a time. A frequency map keeps the number of times each letter appears. Predict whether the two maps will agree after the last letter, even though the keys arrive in a different order.',
        trace: true,
        why: [
          '<code>Counter</code> builds a frequency map from any iterable.',
          'Dictionary equality compares key–value pairs regardless of insertion order.',
          '<code>list(counts)</code> gives you the keys in insertion order.',
        ],
      },
      {
        title: 'Check the second direction',
        text: 'Give each source letter a partner and then look at the partners together. In this example both assignments are consistent when read from left to right. The reverse map exposes the collision because both source letters claim the same destination.',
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
    diagram: ['"Hi!"', '→', '"Hi"', 'Remove punctuation'],
    passages: [
      {
        title: 'Remove a group of characters',
        text: 'Try stripping the punctuation from a short message. The loop checks each character before adding it to the result. The translation table records the deletions up front and lets the string do the walk.',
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
    indexTitle: 'In-place edits',
    diagram: ['[0, 0, 4]', '→', '[4]', 'Remove from the back first'],
    passages: [
      {
        title: 'Make room for the shifting elements',
        text: 'Watch what happens when two unwanted values sit together. Removing the first shifts the second into the index the loop has already passed. Walking backward keeps upcoming indices valid, and a comprehension works when the caller can accept a separate list.',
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
    indexTitle: 'Linked list edits',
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
    indexTitle: 'Lists as stacks',
    diagram: ['[A, B]', '→', 'B', 'Last in, first out'],
    passages: [
      {
        title: 'Use the end that matches the job',
        text: 'A stack gives the last arrival back first, so a list can do its work at one end. A queue gives the first arrival back first. Compare the two ways of taking the oldest item and take a moment to picture what a list has to shift.',
        examples: compare(
          example('By hand', `jobs = ["draft", "review"]
first = jobs[0]
del jobs[0]
print(first, jobs)`, "draft ['review']"),
          example('deque', `from collections import deque
jobs = deque(["draft", "review"])
print(jobs.popleft(), list(jobs))`, "draft ['review']"),
        ),
        why: [
          '<code>list.append()</code> and <code>list.pop()</code> give you a stack at the right end.',
          '<code>deque.popleft()</code> removes the oldest item in constant time.',
        ],
      },
    ],
    takeaway: 'Use a list for last-in, first-out work and a deque when you need efficient access to both ends.',
  },
  'recursion-pitfall': {
    indexTitle: 'Recursion',
    diagram: ['child = None', '→', '0', 'An empty subtree adds zero'],
    passages: [
      {
        title: 'Give the missing child an answer',
        text: 'Start with the empty-tree case. If an empty tree contributes zero nodes, the same rule works for a leaf and for a branch. Read the recursive call for the right child when that child is missing, then count what the left child returns.',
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
        text: 'A skewed tree can grow as deep as it has nodes. Put the unfinished work on an explicit stack when the depth can exceed Python’s recursion limit. Push the right child first when you want the left child to be processed first.',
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
    diagram: ['[B, C]', '→', 'C', 'Take the last node at each depth'],
    passages: [
      {
        title: 'Finish one level before starting the next',
        text: 'Lay out a tree one level at a time and read each level from left to right. A missing child leaves other nodes at its depth visible, so a node in the left subtree can appear in the right-side view. Try identifying the visible values from this drawing written as lists.',
        examples: [example('Read a tree by levels', `levels = [["A"], ["B", "C"], ["D"]]
visible = []
for level in levels:
    visible.append(level[-1])
print(visible)`, "['A', 'C', 'D']")],
      },
    ],
    takeaway: 'Keep the boundary between depths clear. A tree’s rightmost child and the rightmost node at a depth can be different nodes.',
  },
  'visited-pitfall': {
    indexTitle: 'Visited cells',
    diagram: ['(0, 1)', '→', 'seen', 'Mark a cell when it joins the queue'],
    passages: [
      {
        title: 'Mark a neighbor as soon as you schedule it',
        text: 'Two neighboring cells can discover the same third cell. Mark each cell at the moment you put it on the stack, so the second discovery finds it already accounted for. This example keeps the marks in a separate set so the grid can be used again.',
        examples: [example('Visit the open cells', `grid = [[1, 1], [1, 1]]
steps = [(1, 0), (-1, 0), (0, 1), (0, -1)]
seen = {(0, 0)}
pending = [(0, 0)]
while pending:
    row, col = pending.pop()
    for dr, dc in steps:
        r, c = row + dr, col + dc
        cell = (r, c)
        inside = 0 <= r < 2 and 0 <= c < 2
        open_cell = inside and grid[r][c]
        if open_cell and cell not in seen:
            seen.add(cell)
            pending.append(cell)
print(sorted(seen))`, '[(0, 0), (0, 1), (1, 0), (1, 1)]')],
      },
    ],
    takeaway: 'A visited mark means the work is already scheduled. Put the mark where the work enters the stack or queue.',
  },
  'heap-pitfall': {
    indexTitle: 'Top K heaps',
    diagram: ['[7, 8, 9]', '→', '7', 'The smallest candidate sits at the root'],
    passages: [
      {
        title: 'Keep just enough values in the heap',
        text: 'Keep the three largest values you have seen by holding three candidates in a min-heap. The root is the weakest candidate, so each fourth value can compete with it. The negation trick in the introduction works on older Python releases. Python 3.14 added max-heap operations with a <code>_max</code> suffix.',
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
    takeaway: 'Decide what the root should represent, then give every heap entry a comparison that stays clear when priorities tie.',
  },
  'meeting-side': {
    indexTitle: 'Meeting Rooms II',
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
    indexTitle: 'Search bounds',
    diagram: ['lo', '→', 'mid + 1', 'Skip a value you ruled out'],
    passages: [
      {
        title: 'Move the boundary past what you checked',
        text: 'Look for the first value at least as large as the target. Keep the possible insertion positions between the two bounds. When the middle value is too small, move the lower bound past it. If the value could be the answer, hold it as the upper boundary.',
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
      {
        title: 'Update the window while you move it',
        text: 'Let the right edge bring in a value and update its count immediately. If that makes the window invalid, remove each left value from the counts before advancing the edge. Here a window is valid when it contains at most one kind of letter.',
        examples: [example('Maintain a window of one kind', `text = "abb"
counts = {}
left = 0
for right, char in enumerate(text):
    counts[char] = counts.get(char, 0) + 1
    while len(counts) > 1:
        outgoing = text[left]
        counts[outgoing] -= 1
        if counts[outgoing] == 0:
            del counts[outgoing]
        left += 1
    print(text[left:right + 1])`, 'a\nb\nbb')],
      },
    ],
    takeaway: 'Give every boundary a precise meaning. Each change should shrink the search or update the window to match its counts.',
  },
  'bits-fact': {
    indexTitle: 'Set bits',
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
          '<code>int.bit_count()</code> counts the ones in the binary representation of the absolute value.',
          'Use the clearing loop on nonnegative integers.',
        ],
      },
    ],
    takeaway: 'Reach for <code>bit_count()</code> when you need a count. Keep the lowest-bit trick for algorithms that use the position or order of set bits.',
  },
  'undo-pitfall': {
    indexTitle: 'Backtracking',
    diagram: ['[A, B]', '→', '[A]', 'Undo the last choice'],
    passages: [
      {
        title: 'Save a snapshot and then undo the choice',
        text: 'Let the path describe just the choices on the current branch. When the branch reaches an answer, make a copy before putting that answer away. The final pop returns the path to the state the next branch expects.',
        examples: [example('Build two independent paths', `answers = []
path = ["start"]
for choice in ["left", "right"]:
    path.append(choice)
    answers.append(path[:])
    path.pop()
print(answers)`, "[['start', 'left'], ['start', 'right']]")],
      },
      {
        title: 'Say what one table entry means',
        text: 'For this example, an entry means the best total ending at exactly that position when you can move one or two steps. At the next position, take the better of its two possible predecessors before adding its value.',
        examples: [example('Write the recurrence in code', `scores = [2, -3, 4, 6]
best = [scores[0], scores[0] + scores[1]]
for index in range(2, len(scores)):
    previous = max(best[-1], best[-2])
    best.append(scores[index] + previous)
print(best)`, '[2, -1, 6, 12]')],
      },
    ],
    takeaway: 'Name what a partial answer represents. That makes the backtracking undo step and the dynamic-programming recurrence easier to check.',
  },
  cache: {
    indexTitle: 'Cache recency',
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
