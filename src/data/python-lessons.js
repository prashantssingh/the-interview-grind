const example = (title, code, output) => ({ title, code, output });

export const pythonLessons = {
  village: [
    {
      id: 'small-classes',
      title: 'Writing small classes',
      intro: 'Give a class the state it needs to remember. A counter is a good first example because two counters can run the same method and still keep separate totals.',
      diagram: ['first.total', '≠', 'second.total', 'Each object has its own state'],
      passages: [
        {
          title: 'Decide what should survive the call',
          text: 'When you call <code>Tally(2)</code>, Python creates an instance and calls <code>__init__</code> to set its starting state. In <code>first.add(3)</code>, <code>self</code> is <code>first</code>. Try predicting the three printed lines. The method calculates a local <code>updated</code> each time, and saving it to <code>self.total</code> makes the new total available to the next call.',
          examples: [example('Two independent tallies', `class Tally:
    def __init__(self, start=0):
        self.total = start

    def add(self, amount):
        updated = self.total + amount
        self.total = updated
        return updated

first = Tally(2)
second = Tally()
print(first.add(3))
print(second.add(1))
print(first.add(4))`, '5\n1\n9')],
          why: [
            'A method receives the instance as its first argument when called through that instance.',
            'The local name <code>updated</code> ends with the call. The instance keeps the number assigned to <code>self.total</code>.',
          ],
        },
      ],
      takeaway: 'Put a value on <code>self</code> when a later method call needs it. Keep intermediate calculations local.',
    },
  ],
  meadows: [
    {
      id: 'alphabet-counts',
      title: 'Count letters in fixed slots',
      intro: 'When the input is limited to lowercase English letters, you can give each letter a permanent position in a list of 26 counts.',
      diagram: ['ord("c") − ord("a")', '→', '2', 'The difference selects a slot'],
      passages: [
        {
          title: 'Turn a character into an index',
          text: '<code>ord()</code> returns the Unicode code point for one character. The lowercase letters a through z occupy consecutive code points, so subtracting <code>ord("a")</code> gives positions 0 through 25. In “cabca”, the second “c” goes back to the same slot and increases its count.',
          examples: [example('Count a, b, and c', `counts = [0] * 26
base = ord("a")
for char in "cabca":
    index = ord(char) - base
    counts[index] += 1

print(counts[:3])`, '[2, 1, 2]')],
          why: [
            'This indexing assumes each input character is between a and z. Use a dictionary when the alphabet can vary.',
            'Some invalid characters yield negative indices that still address the list. Check the input alphabet before using a fixed table.',
          ],
        },
      ],
      takeaway: 'Use a fixed count table when the input guarantees a small, known alphabet.',
    },
    {
      id: 'dictionary-order',
      title: 'Dictionary order and eviction',
      indexTitle: 'Dictionary order',
      intro: 'Sometimes order tells part of the story. Think of two entries arriving in a queue and then an update arriving for the first entry.',
      diagram: ['[draft, review]', '→', '[review]', 'Remove the first entry'],
      passages: [
        {
          title: 'Read insertion order and remove the oldest entry',
          text: 'Since Python 3.7, a plain dictionary is guaranteed to iterate in insertion order. Updating an existing key keeps it in its original position. When you need to remove the first entry directly, <code>OrderedDict.popitem(last=False)</code> exposes that operation. See how updating “draft” leaves it first in both collections.',
          examples: [example('Update a key, then remove the first entry', `from collections import OrderedDict

pending = {"draft": 1, "review": 2}
pending["draft"] = 3
print(list(pending))

ordered = OrderedDict(pending)
print(ordered.popitem(last=False))
print(list(ordered))`, "['draft', 'review']\n('draft', 3)\n['review']")],
          why: [
            'Deleting and reinserting a key puts it at the end.',
            'When the order should mean recency of use, move a key on every hit. The <a href="#/mountains/cache">cache walkthrough</a> traces that policy.',
          ],
        },
      ],
      takeaway: 'Decide what the first entry means. If access should change the order, make that change explicit.',
    },
  ],
  foothills: [
    {
      id: 'array-tools',
      title: 'Write into a list and track running values',
      indexTitle: 'Array tools',
      intro: 'A pass over a list is easier to reason about when you give each variable one job. An index can mark the next write, a running total can summarize a prefix, and a separate value can hold the best result you’ve seen.',
      diagram: ['[0, 4, 0, 7]', '→', '[4, 7]', 'Keep the same list and compact its contents'],
      passages: [
        {
          title: 'Give the next write its own index',
          text: 'Read from left to right. When you want to keep an item, store it at <code>write</code> and advance that index. Everything before <code>write</code> is now the kept prefix. Since the write index never gets ahead of the current read, you won’t overwrite an item before reading it.',
          examples: [example('Compact the caller’s list', `values = [0, 4, 0, 7]
original = values
write = 0
for value in values:
    if value != 0:
        values[write] = value
        write += 1

del values[write:]
print(original)
print(values is original)`, '[4, 7]\nTrue')],
          why: ['Trim the unused tail after reading all the values. Deleting while you scan would shift the unread items.'],
        },
        {
          title: 'Keep a running total with accumulate',
          text: 'Picture a running total on a receipt. Each new item produces another total. By default, <code>itertools.accumulate()</code> adds as it goes and yields one result per item. Give it <code>initial=0</code> when you also want a total for the empty prefix.',
          examples: [example('Read each prefix total', `from itertools import accumulate

values = [4, -2, 5]
print(list(accumulate(values)))
prefix = list(accumulate(values, initial=0))
print(prefix)
print(prefix[3] - prefix[1])`, '[4, 2, 7]\n[0, 4, 2, 7]\n3')],
          why: ['With the leading zero, <code>prefix[i]</code> holds the sum before index <code>i</code>. Subtract two such totals to get the sum between them.'],
        },
        {
          title: 'Start a minimum with infinity',
          text: 'Before you have seen a score, there is no smallest score yet. Use <code>float("inf")</code> as a placeholder so that the first finite score wins. For a maximum, start with <code>float("-inf")</code>. Decide what an empty list should return before writing the loop.',
          examples: [example('Find the smallest measured score', `def smallest(scores):
    best = float("inf")
    for score in scores:
        if score < best:
            best = score
    return best if scores else None

print(smallest([9, 4, 7]))
print(smallest([]))`, '4\nNone')],
        },
      ],
      takeaway: 'State what the write position, prefix total, or best value represents before the first iteration.',
    },
    {
      id: 'skip-equal-values',
      title: 'Skip equal neighbors in a sorted range',
      indexTitle: 'Skip equal values',
      intro: 'Sorting brings equal items together. Once they’re neighbors, a single comparison tells you whether you’ve already handled that value in the current range.',
      diagram: ['[1, 1, 2, 2, 3]', '→', '[1, 2, 3]', 'Keep the first item of each run'],
      passages: [
        {
          title: 'Compare only inside the current range',
          text: 'Start at index 1 in the example. Its value matches index 0, but index 0 lies outside the range you’re working on. Keep the first item at <code>start</code>. For later positions, skip the value if it matches the one just before it.',
          examples: [example('Visit each value once in a suffix', `nums = sorted([2, 1, 3, 2, 1])
start = 1
chosen = []
for i in range(start, len(nums)):
    if i > start and nums[i] == nums[i - 1]:
        continue
    chosen.append(nums[i])

print(nums)
print(chosen)`, '[1, 1, 2, 2, 3]\n[1, 2, 3]')],
        },
      ],
      takeaway: 'Use the start of the current range as the guard before comparing an item with its predecessor.',
    },
  ],
  chainwood: [
    {
      id: 'linked-list-guard',
      title: 'Guard both links before a two-step move',
      indexTitle: 'Guard the next link',
      intro: 'Before a pointer moves two links, ask which references the expression will need to read.',
      diagram: ['A → B → C', '→', 'C', 'Check for a next node before reading its link'],
      passages: [
        {
          title: 'Let and check the links in order',
          text: 'Python evaluates <code>fast and fast.next</code> from left to right. If <code>fast</code> is <code>None</code>, it stops before reading <code>.next</code>. If <code>fast.next</code> is <code>None</code>, the loop stops before trying to follow its link. Here the first move lands at C, and the guard ends the walk there.',
          examples: [example('Try a three-node chain', `class ListNode:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

fast = ListNode("A", ListNode("B", ListNode("C")))
while fast and fast.next:
    print(fast.value)
    fast = fast.next.next
print(fast.value if fast else None)`, 'A\nC')],
          why: ['A two-step move can land on <code>None</code> when the last link is empty. The guard protects the next iteration.'],
        },
      ],
      takeaway: 'Before reading <code>fast.next.next</code>, make sure both <code>fast</code> and <code>fast.next</code> exist.',
    },
    {
      id: 'index-stack',
      title: 'Keep positions in a monotonic stack',
      indexTitle: 'Monotonic stack',
      intro: 'A plain list can hold the positions you are still waiting to resolve. Those positions let you recover both the original values and their distances.',
      diagram: ['values[0] = 4', '→', '4 − 0', 'Indices tell you how far apart the items are'],
      passages: [
        {
          title: 'Keep the indices whose answer is still open',
          text: 'Here each index waits for a strictly larger value to its right. Read the list one value at a time. When a larger value arrives, pop every waiting index it can answer. Both copies of 4 wait for the 6 at index 4, and their distances are different.',
          examples: [example('Record the distance to the next larger value', `values = [4, 2, 4, 3, 6]
waiting = []
distance = [0] * len(values)
for index, value in enumerate(values):
    while waiting and values[waiting[-1]] < value:
        old = waiting.pop()
        distance[old] = index - old
    waiting.append(index)

print(distance)`, '[4, 1, 2, 1, 0]')],
          why: ['Values at the waiting indices are nonincreasing from bottom to top. Equal values can stay because the comparison asks for a strictly larger value.'],
        },
      ],
      takeaway: 'Store indices when the answer depends on position. Use the input list to compare the values at those indices.',
    },
  ],
  forest: [
    {
      id: 'tree-nodes',
      title: 'Build a tree you can trace',
      indexTitle: 'Tree nodes and depth',
      intro: 'For a quick test, build the tree yourself. Three or four named nodes make it easy to predict what your code should visit and spot the first place it goes astray.',
      diagram: ['TreeNode("B")', '→', 'root.left', 'A link points to another node'],
      demo: 'tree-queue',
      passages: [
        {
          title: 'Build the nodes, then follow the queue',
          text: 'Start with D and give it to B as its left child. Then put B and C under A. Step through <code>pending</code> and watch what happens when B discovers D. C is already waiting at the front, so it gets its turn first.',
          trace: true,
          why: [
            'Each node stores the actual child objects. A missing link is <code>None</code>.',
            '<code>popleft()</code> takes the oldest queued node. Appending its children sends them to the back.',
          ],
        },
        {
          title: 'Know what happens when recursion runs too deep',
          text: 'A base case stops your function when it reaches the end of the tree. Python also has a separate limit on nested calls. If a long chain hits that limit first, Python raises <code>RecursionError</code>. <code>sys.setrecursionlimit()</code> changes the interpreter’s limit. Keep the existing limit in shared code and use an explicit stack when the input can be very deep.',
          examples: [example('Catch the depth limit', `import sys

def count_down(remaining):
    if remaining == 0:
        return
    count_down(remaining - 1)

original_limit = sys.getrecursionlimit()
try:
    sys.setrecursionlimit(80)
    count_down(100)
except RecursionError:
    print("The call stack reached its limit")
finally:
    sys.setrecursionlimit(original_limit)`, 'The call stack reached its limit')],
          why: [
            'This small demonstration temporarily lowers the limit and restores it afterward. Setting a very high limit can crash the process.',
            'An iterative stack keeps pending nodes in a collection with no recursive Python calls.',
          ],
        },
      ],
      takeaway: 'Build a tiny tree you can check by hand. Use a queue for level order, and keep an explicit stack available when a depth-first walk may be deeply nested.',
    },
  ],
  isles: [
    {
      id: 'graph-neighbors',
      title: 'Build neighbor lists and follow a queue',
      indexTitle: 'Neighbor lists and queues',
      intro: 'An edge list says which nodes are connected. A neighbor list tells you where you can go from each node.',
      diagram: ['("A", "B")', '→', 'A: [B], B: [A]', 'Record both directions for an undirected edge'],
      demo: 'graph-queue',
      passages: [
        {
          title: 'Queue a shared neighbor once',
          text: 'Use a <code>defaultdict(list)</code> to collect the neighbors for each endpoint. Then take each waiting node from the left of a <code>deque</code>. Watch D when you visit B and C. Both lead to D, and marking it seen when B queues it keeps C from adding it again.',
          trace: true,
          why: [
            'With an undirected graph, add an entry at both ends of each edge.',
            '<code>deque.popleft()</code> removes the oldest entry in constant time. <code>list.pop(0)</code> shifts all subsequent entries.',
          ],
        },
      ],
      takeaway: 'Build the neighbor lists once. Put discovered nodes at the back of the queue and mark them seen at that moment.',
    },
  ],
  highlands: [
    {
      id: 'heap-library',
      title: 'Prepare a heap and select by a key',
      indexTitle: 'Heap library tools',
      intro: 'Choose the tool based on how many answers you need. An existing batch can become a heap, a handful of results can come from <code>nsmallest()</code>, and a single result often needs just <code>min()</code> or <code>max()</code>.',
      diagram: ['[7, 4, 9, 2]', '→', 'heap[0] = 2', 'Heapify makes the smallest item available first'],
      passages: [
        {
          title: 'Turn a batch into a heap in one call',
          text: 'When all the values are already in a list, give that list to <code>heapify()</code>. It rearranges the list in place in linear time. Read <code>heap[0]</code> to peek at the smallest value, then remove it and see which value comes to the front.',
          examples: [example('Peek, remove, and peek again', `from heapq import heapify, heappop

heap = [7, 4, 9, 2]
heapify(heap)
print(heap[0])
print(heappop(heap))
print(heap[0])`, '2\n2\n4')],
          why: ['A heap guarantees the smallest value at the root. The remaining positions follow heap order, so they can be out of sorted order.'],
        },
        {
          title: 'Select records by the value you care about',
          text: 'Imagine that each task has a name and a duration. Pass the duration function as <code>key</code> so Python compares durations and gives you the original task records. Take a moment to predict which task each of these calls will return.',
          examples: [example('Compare tasks by duration', `from heapq import nsmallest

tasks = [("review", 8), ("draft", 3), ("notes", 5)]

def duration(task):
    return task[1]

print(nsmallest(2, tasks, key=duration))
print(min(tasks, key=duration))
print(max(tasks, key=duration))`, "[('draft', 3), ('notes', 5)]\n('draft', 3)\n('review', 8)")],
        },
      ],
      takeaway: 'Use the key to say how records should be compared. Pick a heap when you need to keep making selections from a changing collection.',
    },
    {
      id: 'schedule-by-end',
      title: 'Sort intervals and peek at the earliest finish',
      indexTitle: 'Scheduling with a heap',
      intro: 'Two times matter when you schedule an interval. Its start tells you when to consider it. The earliest finish tells you when an active slot becomes free.',
      diagram: ['[(9, 10), (9, 11)]', '→', '10', 'The earliest finish is at the root'],
      passages: [
        {
          title: 'Sort by start, keep active finishes in a heap',
          text: 'Use <code>sort(key=lambda interval: interval[0])</code> for start order. At each start time, remove finish times that have already passed or that meet the start exactly. Put the new finish into the heap. At ten in the example, the interval ending at ten has freed its slot.',
          examples: [example('Track the number of active slots', `from heapq import heappop, heappush

intervals = [(10, 12), (9, 11), (9, 10)]
intervals.sort(key=lambda interval: interval[0])
active = []
for start, end in intervals:
    while active and active[0] <= start:
        heappop(active)
    heappush(active, end)
    print(start, len(active))`, '9 1\n9 2\n10 2')],
          why: ['To sort by end time for a different scheduling rule, make the key return <code>interval[1]</code>.'],
        },
      ],
      takeaway: 'In a sweep by start time, store finish times in the heap so that the next slot to free is always easy to find.',
    },
  ],
  ridge: [
    {
      id: 'bisect-records',
      title: 'Search and insert records by key',
      indexTitle: 'Bisect by key',
      intro: 'A sorted list of records can be searched by one field. Choose the field when you sort, and use the same field when you search or insert.',
      diagram: ['[8, 12, 12, 20]', '→', '[1, 3)', 'The equal keys sit between the two insertion positions'],
      passages: [
        {
          title: 'Search with a key value and insert a full record',
          text: 'The records are sorted by score. Give <code>bisect_left()</code> and <code>bisect_right()</code> the number 12 because it’s the score they should compare with. Give <code>insort()</code> the whole record. It extracts the score for its search, then inserts the record after any equal scores.',
          examples: [example('Insert a task at the right boundary', `from bisect import bisect_left, bisect_right, insort

tasks = [("draft", 8), ("review", 12), ("notes", 12)]

def score(task):
    return task[1]

print(bisect_left(tasks, 12, key=score))
print(bisect_right(tasks, 12, key=score))
insort(tasks, ("send", 12), key=score)
print([name for name, _ in tasks])`, "1\n3\n['draft', 'review', 'notes', 'send']")],
          why: [
            'The <code>key</code> argument for these helpers is available in Python 3.10 and later.',
            'The search takes logarithmic time. Inserting into the list still takes linear time in the worst case because Python shifts the entries after the insertion point.',
          ],
        },
      ],
      takeaway: 'Use the same key to maintain sort order and to find the insertion point. Budget for the shift when you insert.',
    },
    {
      id: 'window-collections',
      title: 'Choose what a sliding window remembers',
      indexTitle: 'Window collections',
      intro: 'Sometimes a window needs a count of each item. Sometimes it needs only the items that could still become the maximum. Pick the collection that matches the question you’ll ask at each step.',
      diagram: ['[4, 2] → [2, 5]', '→', '5', 'Only live candidates can supply the maximum'],
      passages: [
        {
          id: 'search-pitfall-idea-1',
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
        {
          id: 'window-collections-idea-0',
          title: 'Start missing counts at zero',
          text: 'With <code>defaultdict(int)</code>, looking up a missing key supplies a zero. Add the incoming letter and subtract the outgoing one. Delete any count that reaches zero so that the dictionary keys tell you exactly which letters are in the current window.',
          examples: [example('Count letters in each two-character window', `from collections import defaultdict

text = "abba"
counts = defaultdict(int)
width = 2
for right, char in enumerate(text):
    counts[char] += 1
    if right >= width:
        outgoing = text[right - width]
        counts[outgoing] -= 1
        if counts[outgoing] == 0:
            del counts[outgoing]
    if right + 1 >= width:
        print(dict(counts))`, "{'a': 1, 'b': 1}\n{'b': 2}\n{'b': 1, 'a': 1}")],
        },
        {
          id: 'window-collections-idea-1',
          title: 'Keep only candidates that could still win',
          text: 'Store indices in a deque. Drop an expired index from the front. From the back, drop every candidate whose value is at most the incoming value. The incoming value is at least as large and will stay in the window longer. The front now points to the maximum.',
          examples: [example('Read the maximum in each pair', `from collections import deque

values = [4, 2, 5, 3, 1]
width = 2
candidates = deque()
largest = []
for right, value in enumerate(values):
    if candidates and candidates[0] <= right - width:
        candidates.popleft()
    while candidates and values[candidates[-1]] <= value:
        candidates.pop()
    candidates.append(right)
    if right + 1 >= width:
        largest.append(values[candidates[0]])

print(largest)`, '[4, 5, 5, 3]')],
          why: ['The values at the queued indices decrease from front to back. The indices tell you when an item has left the window.'],
        },
      ],
      takeaway: 'Use counts for what’s present. Use a deque of indices when you need to track which candidate can still lead.',
    },
    {
      id: 'bit-operators',
      title: 'Read, shift, and mask bits',
      indexTitle: 'Bit operators and masks',
      intro: 'Write out a few bits before reaching for a shortcut. The individual columns make it easier to predict what an operator will keep or change.',
      diagram: ['1100 & 1010', '→', '1000', 'AND keeps bits set on both sides'],
      passages: [
        {
          title: 'Compare bit patterns and move the bits',
          text: 'AND (<code>&amp;</code>) keeps a 1 where both inputs have one. OR (<code>|</code>) keeps a 1 where either input has one. XOR (<code>^</code>) keeps a 1 where the inputs differ. The shifts <code>&lt;&lt;</code> and <code>&gt;&gt;</code> move bits left and right. In Python, <code>~x</code> equals <code>-x - 1</code>, so the result can be negative.',
          examples: [example('Read each operation on small integers', `a, b = 0b1100, 0b1010
print(f"{a & b:04b}", f"{a | b:04b}", f"{a ^ b:04b}")
print(f"{a << 1:05b}", f"{a >> 1:04b}", ~a)
print(5 ^ 9 ^ 5)`, '1000 1110 0110\n11000 0110 -13\n9')],
          why: ['XOR cancels equal pairs because <code>x ^ x</code> is zero and <code>x ^ 0</code> is x.'],
        },
        {
          title: 'Find the lowest bit and choose a width',
          text: 'For a positive integer, <code>x &amp; -x</code> keeps just its lowest set bit. <code>x.bit_length()</code> tells you how many bits its magnitude takes. Subtract one to get the highest set bit’s index for nonzero x when you count from zero on the right. A mask such as <code>0xFFFFFFFF</code> keeps only the low 32 bits.',
          examples: [example('Read the bit positions and mask to 32 bits', `x = 0b1100
print(f"{x & -x:04b}")
print(x.bit_length(), x.bit_length() - 1)
print(f"{-1 & 0xFFFFFFFF:08X}")`, '0100\n4 3\nFFFFFFFF')],
          why: [
            '<code>(0).bit_length()</code> is 0. Zero has no highest set bit.',
            'A 32-bit mask yields an unsigned value from 0 through 2³² − 1.',
          ],
        },
      ],
      takeaway: 'Do each bit operation on a small example first. Choose a width explicitly when a task expects fixed-width behavior.',
    },
  ],
  mountains: [
    {
      id: 'choice-iterators',
      title: 'Check small choice sets with itertools',
      indexTitle: 'Permutations and combinations',
      intro: 'A tiny exhaustive check can tell you whether your hand-written branching code missed a choice.',
      diagram: ['(A, B) and (B, A)', '↔', '(A, B)', 'Order matters for permutations'],
      passages: [
        {
          title: 'Decide whether order creates a new choice',
          text: '<code>permutations(items, 2)</code> gives ordered pairs of positions, while <code>combinations(items, 2)</code> takes each pair of positions once. Predict how many pairs each call will yield for three distinct items. Generate these lists on small inputs to check your answers. If you already know a partial choice can’t work, prune that branch before generating its completions.',
          examples: [example('Compare the two lists of pairs', `from itertools import combinations, permutations

items = ["A", "B", "C"]
print(list(permutations(items, 2)))
print(list(combinations(items, 2)))`, "[('A', 'B'), ('A', 'C'), ('B', 'A'), ('B', 'C'), ('C', 'A'), ('C', 'B')]\n[('A', 'B'), ('A', 'C'), ('B', 'C')]")],
        },
      ],
      takeaway: 'Use the iterator that matches how you define a distinct choice. Keep exhaustive checks small.',
    },
    {
      id: 'memoized-arguments',
      title: 'Fill a table or cache a result',
      indexTitle: 'Tables and memoized recursion',
      intro: 'Start by deciding what one subproblem means. You can fill its result in a table as you go, or let a memoized function remember that result when it sees the same arguments again.',
      diagram: ['total((4, 6))', '→', '10', 'The second call reuses a stored result'],
      passages: [
        {
          id: 'undo-pitfall-idea-1',
          title: 'Say what one table entry means',
          text: 'For this example, an entry means the best total ending at exactly that position when you can move one or two steps. At the next position, take the better of its two possible predecessors before adding its value.',
          examples: [example('Write the recurrence in code', `scores = [2, -3, 4, 6]
best = [scores[0], scores[0] + scores[1]]
for index in range(2, len(scores)):
    previous = max(best[-1], best[-2])
    best.append(scores[index] + previous)
print(best)`, '[2, -1, 6, 12]')],
        },
        {
          id: 'memoized-arguments-idea-0',
          title: 'Give the cache a hashable key',
          text: 'Use <code>@cache</code> to remember results by argument, or <code>@lru_cache(maxsize=128)</code> to keep a bounded number of recent results. The arguments must be hashable. In this example a tuple of integers works as a cache key. The first call already computes the suffix <code>(4, 6)</code>, so the second call finds its result ready.',
          examples: [example('Reuse a computed suffix total', `from functools import cache

@cache
def total(values):
    if not values:
        return 0
    return values[0] + total(values[1:])

print(total((2, 4, 6)))
print(total((4, 6)))
print(total.cache_info().hits)`, '12\n10\n1')],
          why: [
            '<code>@lru_cache(maxsize=None)</code> also gives an unbounded cache.',
            'A tuple is hashable only when every element is hashable. A tuple containing a list still fails as a key.',
            'Memoization can avoid repeated calls. A long first chain of calls can still reach the recursion limit.',
          ],
        },
      ],
      takeaway: 'Give each subproblem a clear meaning. Use that definition to choose a table entry or a hashable cache key.',
    },
  ],
};
