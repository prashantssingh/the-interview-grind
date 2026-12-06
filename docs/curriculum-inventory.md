# Curriculum routes and counts

The [frozen curriculum](../src/data/track-content.json) holds the original lessons and problem cards in order. The [Python lessons](../src/data/python-lessons.js) add language and standard-library topics to the existing landmarks. Python Village problem previews are listed separately.

The [chapter topic groups](../src/data/chapter-topics.js) define the reading order and Course index branches. Use `#/landmark/topic` to link to a group, such as `#/ridge/sliding-windows`.

| Landmark | Route | Lessons | Course problems |
| --- | --- | ---: | ---: |
| Python Village | `#/village` | 10 | 0 |
| Hashing Meadows | `#/meadows` | 4 | 13 |
| Two Pointer Foothills | `#/foothills` | 4 | 14 |
| The Chainwood | `#/chainwood` | 4 | 10 |
| The Branching Forest | `#/forest` | 3 | 12 |
| The Flooded Isles | `#/isles` | 2 | 6 |
| Heap Highlands | `#/highlands` | 4 | 9 |
| Precision Ridge | `#/ridge` | 5 | 9 |
| Algorithmic Mountains | `#/mountains` | 5 | 8 |
| **Total** | | **41** | **81** |

## Walkthroughs

Append `/step/1` to a lesson route to open its walkthrough at the first step.

| Example | Lesson route |
| --- | --- |
| List slice | `#/village/lists-dojo` |
| String reversal | `#/village/strings-dojo` |
| Dictionary counts | `#/village/hashing-dojo` |
| Filter and square | `#/village/tools-dojo` |
| Compare frequency maps | `#/meadows/compare-pitfall` |
| Tree queue | `#/forest/tree-nodes` |
| Graph queue | `#/isles/graph-neighbors` |
| Cache shelf | `#/mountains/cache` |

## Part 5 coverage

| Topic | Existing reader lesson | Addition |
| --- | --- | --- |
| Small classes | Chainwood used a node class in an example | Instance state, initialization, and methods in Python Village |
| Arrays | Foothills already walks indices backward. Village Strings uses `reversed()`. | Write index, `accumulate`, and infinity in Foothills. Fixed letter counts with `ord()` in Hashing Meadows. |
| Two pointers | Village Idioms and Shortcuts cover unpacking and swapping | Skip equal neighbors inside a sorted range in Foothills |
| Windows | Precision Ridge maintains counts in a plain dictionary | `defaultdict(int)` and a monotonic deque in Precision Ridge |
| Stack | Chainwood uses a list as a stack | Monotonic stack of indices in Chainwood |
| Bits | Precision Ridge counts and clears set bits | Operators, XOR cancellation, lowest set bit, bit length, and 32-bit masks in Precision Ridge |
| Binary search | Precision Ridge explains both insertion boundaries | `insort` and keyed lookup and insertion in Precision Ridge |
| Linked lists | Chainwood constructs a node with a next link | Short-circuit guard for advancing two links in Chainwood |
| Heaps | Highlands covers push, pop, negation, tuple priorities, and `nlargest` | Bulk heap construction, `nsmallest`, keyed `min` and `max`, and the Python 3.14 max-heap note in Highlands |
| Trees | The Branching Forest compares visit orders and uses an explicit stack | Hand-built tree nodes, a live queue, and a recursion-limit example in the Forest |
| Graphs | Village Hashing introduces `defaultdict(list)`. Chainwood demonstrates `popleft()`. | Build neighbor lists and trace a shared neighbor through the queue in the Flooded Isles |
| Backtracking | Mountains already uses append, snapshot, and pop | Small checks with permutations and combinations in the Mountains |
| Dynamic programming | Mountains fills a bottom-up table. Village Grids covers independent rows. | Memoized recursion and hashable arguments in the Mountains |
| Intervals | Highlands covers endpoint overlap. Village Idioms covers key functions. | Sorting intervals by an endpoint and scheduling with a heap in Highlands |
| Design | The cache shelf uses `OrderedDict.move_to_end` and evicts from the back | Guaranteed dictionary insertion order and front eviction with `popitem(last=False)` in Hashing Meadows |

## Village previews

- `#/village/problems` shows #242 Valid Anagram, #557 Reverse Words in a String III, and #88 Merge Sorted Array.
- `#/village/hashing-dojo` shows #1 Two Sum and another #242 Valid Anagram preview. Its second example is under More Hashing examples.
- The two course cards for #242 are in Hashing Meadows and Algorithmic Mountains. The Mountains card is a timed revisit.
