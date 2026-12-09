import { treeSetup } from './tree-traversal.js';

const graph = `graph = {
    "A": ["B", "C"],
    "B": ["A", "D"],
    "C": ["A", "D"],
    "D": ["B", "C"],
}
`;

export const topicStarters = {
  'editing-pitfall': {
    id: 'editing-pitfall-sorted-pair',
    title: 'Find a pair with two pointers',
    text: 'On a sorted list, start at the two ends and compare their sum with the target. If the sum is low, the left value cannot reach the target with any remaining partner, so advance <code>left</code>. If the sum is high, discard the right value by moving <code>right</code> inward. Stop when the pointers meet so you never use one element twice.',
    notes: ['For target 8, the first sum is 9. Drop the rightmost value, then try <code>1 + 5</code>. That sum is too small, so advance the left pointer to 3 and you have your pair.'],
    examples: [{
      title: 'Find two distinct indices',
      code: `def find_pair(nums, target):
    left, right = 0, len(nums) - 1
    while left < right:
        total = nums[left] + nums[right]
        if total == target:
            return left, right
        if total < target:
            left += 1
        else:
            right -= 1
    return None

print(find_pair([1, 3, 5, 8], 8))
print(find_pair([1, 3, 5, 8], 4))
print(find_pair([1, 3, 5, 8], 7))`,
      output: '(1, 2)\n(0, 1)\nNone',
    }],
    why: ['Each step discards one endpoint, so the scan takes <code>O(n)</code> time and <code>O(1)</code> extra space.'],
  },
  'chain-pitfall': {
    id: 'chain-pitfall-walk-list',
    title: 'Build and walk a singly linked list',
    text: 'Start at the head, A. Step through the loop to collect each node’s value, then follow its <code>next</code> link. The pointer stops when it reaches <code>None</code>.',
    notes: [
      'Read the constructor calls from the inside out. Create C first, then B with a link to C, then A with a link to B.',
    ],
    demo: 'linked-list',
    examples: [{
      title: 'Collect values from the head',
      code: `class ListNode:
    def __init__(self, value, next_node=None):
        self.value = value
        self.next = next_node

def list_values(head):
    values = []
    node = head
    while node is not None:
        values.append(node.value)
        node = node.next
    return values

head = ListNode("A", ListNode("B", ListNode("C")))
print(list_values(head))
print(list_values(None))`,
      output: "['A', 'B', 'C']\n[]",
    }],
  },
  'recursion-pitfall': {
    id: 'recursion-pitfall-traversal-basics',
    title: 'Traverse a binary tree with DFS and BFS',
    text: 'Start at A and notice what happens after visiting B. The DFS stack puts D on top of C, so D goes next. The BFS queue puts D behind C, so C gets its turn first. Both walks take a node, record it, and add its children at each step.',
    treeComparison: true,
    examples: [
      {
        key: 'dfs',
        title: 'DFS · stack',
        code: `def depth_first(root):
    if root is None:
        return []
    order = []
    pending = [root]
    while pending:
        node = pending.pop()
        order.append(node.value)
        if node.right is not None:
            pending.append(node.right)
        if node.left is not None:
            pending.append(node.left)
    return order

${treeSetup}
print(depth_first(root))`,
        output: "['A', 'B', 'D', 'C']",
      },
      {
        key: 'bfs',
        title: 'BFS · queue',
        code: `from collections import deque

def breadth_first(root):
    if root is None:
        return []
    order = []
    pending = deque([root])
    while pending:
        node = pending.popleft()
        order.append(node.value)
        if node.left is not None:
            pending.append(node.left)
        if node.right is not None:
            pending.append(node.right)
    return order

${treeSetup}
print(breadth_first(root))`,
        output: "['A', 'B', 'C', 'D']",
      },
    ],
    why: [
      'Each node in a rooted tree has one path from the root, so each child is scheduled once.',
      'Both traversals visit <code>n</code> nodes in <code>O(n)</code> time. BFS can hold an entire level in the queue.',
    ],
  },
  'visited-pitfall': {
    id: 'visited-pitfall-traversal-basics',
    title: 'Traverse a graph with DFS and BFS',
    text: 'Use the same stack and queue pattern as in a tree, with neighbor lists in place of child links. A graph may have cycles or several paths to the same node. Mark a node in <code>seen</code> when you schedule it so each node is visited once.',
    notes: [
      '<strong>DFS:</strong> After A, the stack takes B and then D. D can reach C, but C is already waiting on the stack and does not need another entry.',
      '<strong>BFS:</strong> B and C are one edge away from A. The queue visits both before D, which is two edges away. This order is what makes BFS useful for unweighted shortest paths.',
    ],
    examples: [
      {
        key: 'dfs',
        title: 'DFS · stack',
        code: `def depth_first(graph, start):
    seen = {start}
    order = []
    pending = [start]
    while pending:
        node = pending.pop()
        order.append(node)
        for neighbor in reversed(graph.get(node, ())):
            if neighbor not in seen:
                seen.add(neighbor)
                pending.append(neighbor)
    return order

${graph}
print(depth_first(graph, "A"))`,
        output: "['A', 'B', 'D', 'C']",
      },
      {
        key: 'bfs',
        title: 'BFS · queue',
        code: `from collections import deque

def breadth_first(graph, start):
    seen = {start}
    order = []
    pending = deque([start])
    while pending:
        node = pending.popleft()
        order.append(node)
        for neighbor in graph.get(node, ()):
            if neighbor not in seen:
                seen.add(neighbor)
                pending.append(neighbor)
    return order

${graph}
print(breadth_first(graph, "A"))`,
        output: "['A', 'B', 'C', 'D']",
      },
    ],
    why: [
      'One start reaches one connected component in an undirected graph. For all components, start another walk from each still-unseen node and keep the same visited set.',
      'With neighbor lists, both walks run in <code>O(V + E)</code> time over the reachable vertices and edges.',
    ],
  },
  'heap-pitfall': {
    id: 'heap-pitfall-min-heap',
    title: 'Build, push, peek, and pop',
    text: 'A min-heap is a priority queue backed by a list. Every parent is at most as large as its children, which puts the minimum at <code>heap[0]</code>. The rest of the list can be out of sorted order.',
    notes: [
      'Call <code>heapify()</code> on the batch of 7, 4, and 9. The root is now 4. To build a heap from a stream, start with <code>[]</code> instead.',
      'Add 2 using <code>heappush()</code>. Peeking at <code>heap[0]</code> reads 2 and leaves it in place. <code>heappop()</code> removes 2, and 4 becomes the root again.',
      'Check that the heap is nonempty before peeking or popping.',
    ],
    examples: [{
      title: 'Use Python’s min-heap',
      code: `from heapq import heapify, heappop, heappush

heap = [7, 4, 9]
heapify(heap)
heappush(heap, 2)

if heap:
    print(heap[0])     # peek
    print(heappop(heap))  # remove
if heap:
    print(heap[0])     # new minimum`,
      output: '2\n2\n4',
    }],
    why: ['Building a heap with <code>heapify()</code> takes <code>O(n)</code>. Peek is <code>O(1)</code>, and push and pop take <code>O(log n)</code>.'],
  },
  'meeting-side': {
    id: 'meeting-side-merge-intervals',
    title: 'Sort and merge overlapping intervals',
    text: 'Sort by start time. Compare each new interval with the last merged interval. When they overlap, extend the end to the later of the two ends. This example takes nonempty, half-open intervals <code>[start, end)</code>, so touching intervals stay separate. For closed intervals, start a new interval only when <code>start &gt; last_end</code>.',
    examples: [{
      title: 'Merge half-open intervals',
      code: `def merge_intervals(intervals):
    merged = []
    for start, end in sorted(intervals):
        if not merged or start >= merged[-1][1]:
            merged.append((start, end))
        else:
            first, last = merged[-1]
            merged[-1] = (first, max(last, end))
    return merged

meetings = [(10, 12), (9, 11), (12, 13)]
print(merge_intervals(meetings))`,
      output: '[(9, 12), (12, 13)]',
    }],
  },
  'search-pitfall': {
    id: 'search-pitfall-exact-search',
    title: 'Find an exact match with binary search',
    text: 'The input must be sorted in ascending order. Keep the target’s possible indices between <code>lo</code> and <code>hi</code>, including both ends. Check the middle index to decide which half can still contain the target.',
    notes: [
      'For target 12, the first midpoint is index 2, holding 7. Discard that midpoint and all smaller indices by setting <code>lo = mid + 1</code>.',
      'The next midpoint holds 12, so return its index, 3. When the midpoint exceeds the target, keep the left side instead with <code>hi = mid - 1</code>.',
      'The range is empty when <code>lo &gt; hi</code>. Return <code>-1</code> for a missing target or empty list.',
    ],
    examples: [{
      title: 'Binary search · exact match',
      code: `def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

nums = [2, 4, 7, 12, 20]
print(binary_search(nums, 12))
print(binary_search(nums, 9))
print(binary_search([], 12))`,
      output: '3\n-1\n-1',
    }],
    why: [
      'Halving the range gives <code>O(log n)</code> time and the iterative version uses <code>O(1)</code> extra space.',
      'With duplicates, this template returns any matching index. Use the next template when you need the first matching index or an insertion point.',
    ],
  },
  'window-collections': {
    id: 'window-collections-fixed-window',
    title: 'Slide a window of fixed size',
    text: 'A window is a contiguous part of the input. Add the incoming value on the right and subtract the outgoing value on the left. Once the window reaches <code>size</code>, the running total belongs to exactly that many elements. The same update works for every position.',
    notes: [
      'Build the first complete window from 2 and 1. Its total is 3.',
      'Slide right by adding 5 and removing 2. The total becomes 6 without adding the 1 again.',
      'At size 5 the four-item list has no complete window, so the second call returns an empty list.',
    ],
    examples: [{
      title: 'Sum each window in one pass',
      code: `def window_sums(nums, size):
    if not 1 <= size <= len(nums):
        return []
    sums = []
    total = 0
    for right, value in enumerate(nums):
        total += value
        if right >= size:
            total -= nums[right - size]
        if right >= size - 1:
            sums.append(total)
    return sums

print(window_sums([2, 1, 5, 4], 2))
print(window_sums([2, 1, 5, 4], 5))`,
      output: '[3, 6, 9]\n[]',
    }],
  },
  'undo-pitfall': {
    id: 'undo-pitfall-backtracking-basics',
    title: 'Choose, explore, and undo',
    text: 'Build a path one choice at a time. Each recursive call explores what is possible from that path. Save a copy when the current path is an answer, then undo the last choice so the next branch starts from the same state. For subsets, the next index moves forward so each combination of positions is visited once.',
    notes: [
      'The empty path is a valid subset. Save it before trying the first choice.',
      'Follow the first branch from <code>[1]</code> to <code>[1, 2]</code>. The two returning calls remove 2 and then 1, so the next branch can start with <code>[2]</code>.',
    ],
    examples: [{
      title: 'Generate all subsets of distinct items',
      code: `def subsets(nums):
    answers = []
    path = []

    def visit(start):
        answers.append(path.copy())
        for index in range(start, len(nums)):
            path.append(nums[index])
            visit(index + 1)
            path.pop()

    visit(0)
    return answers

print(subsets([1, 2]))`,
      output: '[[], [1], [1, 2], [2]]',
    }],
  },
  cache: {
    id: 'cache-get-and-put',
    title: 'Implement an LRU cache',
    text: 'A least-recently-used cache gives fast lookup by key and keeps keys ordered by access. On a hit or write, move the key to the front. If the cache exceeds capacity, remove the last key. This example uses an <code>OrderedDict</code> for both lookup and order, and returns <code>-1</code> on a miss.',
    notes: [
      'After writing A and then B, B is most recent, so the order is <code>[B, A]</code>.',
      'Reading A returns 10 and moves A to the front. Now B is the oldest entry.',
      'Writing C would leave three entries in a cache with room for two. The write evicts B, so the final lookup returns <code>-1</code>.',
    ],
    examples: [{
      title: 'Update recency on reads and writes',
      code: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.values = OrderedDict()

    def get(self, key):
        if key not in self.values:
            return -1
        self.values.move_to_end(key, last=False)
        return self.values[key]

    def put(self, key, value):
        self.values[key] = value
        self.values.move_to_end(key, last=False)
        if len(self.values) > self.capacity:
            self.values.popitem()

cache = LRUCache(2)
cache.put("A", 10)
cache.put("B", 20)
print(cache.get("A"))
cache.put("C", 30)
print(cache.get("B"))`,
      output: '10\n-1',
    }],
  },
};
