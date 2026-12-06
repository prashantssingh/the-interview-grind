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

## Ultimate quests

| Quest | Route | Problems |
| --- | --- | ---: |
| Blind 75 | `#/blind-75` | 75 |
| NeetCode 150 | `#/neetcode-150` | 150 |

The [quest catalog](../src/data/quest-catalog.json) follows [NeetCode’s list flags and topic order](https://github.com/neetcode-gh/leetcode/blob/main/.problemSiteData.json). Blind 75 uses the same catalog filtered to its 75 entries. Quest cards reuse available course prompts, examples, and nudges. New entries have short original prompts, [sample cases](../src/data/problem-examples.json), and a link to the full problem. The seven LeetCode Premium entries also link to their NeetCode practice versions.

Supplemental examples use the first public LeetCode case where available. Five locked LeetCode statements use the equivalent public NeetCode sample. Encode and Decode Strings uses a round-trip case that includes an empty string and a delimiter. Walls and Gates uses a smaller room layout. The [problem diagrams](../src/data/problem-diagrams.json) render their example data with local markup for both editions. [Meeting Rooms](https://neetcode.io/problems/meeting-schedule/question) · [Meeting Rooms II](https://neetcode.io/problems/meeting-schedule-ii/question) · [Graph Valid Tree](https://neetcode.io/problems/valid-tree/question) · [Connected Components](https://neetcode.io/problems/count-connected-components/question) · [Alien Dictionary](https://neetcode.io/problems/foreign-dictionary/question)

The [shared star ratings](../src/data/problem-ratings.json) cover 187 distinct LeetCode problems, including course previews. The baseline uses LeetCode’s difficulty labels and its acceptance snapshot from December 6, 2026. The two- and four-star adjustments weigh acceptance against the required technique, constraints, and implementation edge cases. Public discussions helped check borderline cases, including duplicate handling in 3Sum, zero handling in Decode Ways, and constant-time recency updates in LRU Cache. Where available, contest ratings provide another check. The per-problem notes summarize the reason for each adjustment. [3Sum discussion](https://www.reddit.com/r/leetcode/comments/1b18hcx) · [Decode Ways discussion](https://www.reddit.com/r/leetcode/comments/15a4ze5/my_first_attempt_at_medium_dp_problem_decode_ways/) · [LRU Cache discussion](https://www.reddit.com/r/leetcode/comments/1kbgkpr) · [Contest ratings](https://github.com/zerotrac/leetcode_problem_rating)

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

## Supplemental Python lessons

| Landmark | Lessons and techniques |
| --- | --- |
| Python Village | Small classes, initialization, methods, and instance state |
| Hashing Meadows | Fixed letter counts with `ord()`, dictionary order, and front eviction with `OrderedDict.popitem(last=False)` |
| Two Pointer Foothills | In-place write indices, `accumulate`, infinity, and skipping equal neighbors within a sorted range |
| The Chainwood | The guard for advancing two links and a monotonic stack of indices |
| The Branching Forest | Hand-built tree nodes, the live traversal queue, and recursion limits |
| The Flooded Isles | Neighbor lists with `defaultdict(list)` and a queue that schedules shared neighbors once |
| Heap Highlands | `heapify`, `nsmallest`, keyed `min` and `max`, and interval scheduling with a heap |
| Precision Ridge | Keyed `bisect` and `insort`, window counts and monotonic deques, and bit operations and masks |
| Algorithmic Mountains | Small checks with permutations and combinations, bottom-up tables, memoization, and hashable arguments |

## Village previews

- `#/village/problems` shows #242 Valid Anagram, #557 Reverse Words in a String III, and #88 Merge Sorted Array.
- `#/village/hashing-dojo` shows #1 Two Sum and another #242 Valid Anagram preview. Its second example is under More Hashing examples.
- The two course cards for #242 are in Hashing Meadows and Algorithmic Mountains. The Mountains card is a timed revisit.
