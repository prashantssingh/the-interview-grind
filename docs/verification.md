# Reader verification

The course contains nine stops, 25 concepts, and 81 official problems. The [curriculum inventory](curriculum-inventory.md) records their IDs, order, and preview locations.

## Desktop reader changes

- **No-Accent Minimal.** Both editions built. Desktop captures covered Hashing, Idioms, Lists, and Problems. Spot checks covered equal-height tabs, playback, Why, nudges, and Course index selection. The offline file loaded without networking. The review caught transient sidebar selections and a clipped heading in the original captures. The replacement captures showed settled selection and the full passage.
- **Component scaling.** Both editions built. Native Chrome captures covered Hashing Meadows and Idioms at 100% and 125% zoom. The tiles and transport buttons measured 44 and 55 physical pixels respectively. Hashing tab switching kept equal pane heights, and playback built from empty one tile at a time. The review caught cropping in the original 125% captures. The replacement captures used Chrome’s full viewport.
- **Transport, read folds, and section icons.** Both editions built, and the offline artifact embedded its scripts, styles, fonts, and landmark art. Hashing checks covered play, forward and back, transport arrow keys, tabs, an empty initial and reset console, and final item order. One passage and one problem folded and reopened with the 200 ms animation. Both read marks survived navigation and reload, and the folded demo restored its saved step. The static Lists passage had no transport, and Frequency maps had one. The review caught a transient sidebar selection in the Lists capture and replaced it with a settled frame. The Hashing reference image was unavailable for direct comparison. The section icon sheet and written brief guided the review.
- **Landmark navigation, introductions, and controls.** Both editions built and passed desktop Chrome checks across all nine landmarks and six walkthroughs. The checks covered in-place index expansion, browser Back and Forward, keyboard steps, playback, final output, reduced motion, and read folds for passages, practice prompts, and problems. Read marks and a saved walkthrough step survived navigation and reload. The design review inspected all 25 concept openings and captures at 1440 and 1100 px viewport widths. It caught a transient double highlight in the index and introductions stacking beside the landmark art at the narrower width. The follow-up captures verified immediate lesson selection and two prose columns below the title and artwork. The Hashing Meadows count cells and mapping arrows keep compact, fixed visual proportions.

The old palette values, folder-tab rules, duplicate walkthrough controls, dash placeholders, and reader XP and rank labels each returned zero matches in their scoped source searches. The latest desktop build is ready for visual acceptance.

## Historical problem audit

The sections below record the comparison with LeetCode at the time of the audit. Two known frozen output discrepancies are #88 Merge Sorted Array missing a duplicate `2` and #529 Minesweeper showing an unrevealed input with output based on the official example’s already-revealed board.

## Python Village previews

The reader shows five preview cards across two locations. The cards’ numbers, linked destinations, and Easy difficulty match LeetCode. All five start with their nudge closed and expose a single nudge when opened. The comparisons below record differences in wording, coverage, and example values.

| Village card | Statement check | Example check | LeetCode |
| --- | --- | --- | --- |
| #1 Two Sum in Hashing | The opening differs in wording. The preview omits the answer-order allowance, constraints, and follow-up. | The first input and output match by value. The preview shows one of three examples and omits the explanation. | [Two Sum](https://leetcode.com/problems/two-sum/) |
| #242 Valid Anagram in Hashing | The frozen description restates the official task and omits its constraints and Unicode follow-up. | The first input and output match. The second pair also matches and appears separately under More Hashing examples. | [Valid Anagram](https://leetcode.com/problems/valid-anagram/) |
| #242 Valid Anagram in Problems | The same restated description appears here. | Both input and output pairs match. | [Valid Anagram](https://leetcode.com/problems/valid-anagram/description/) |
| #557 Reverse Words in a String III in Problems | The frozen description restates the task and incorporates the single-space condition. LeetCode gives that condition under constraints. The card omits the other constraints. | Both input and output pairs match. | [Reverse Words in a String III](https://leetcode.com/problems/reverse-words-in-a-string-iii/description/) |
| #88 Merge Sorted Array in Problems | The frozen description restates the in-place merge. It omits the exact lengths, zero-padding rule, constraints, and linear-time follow-up. | The first output is missing one `2`. The second input and output match. The third example and the published explanations are absent. | [Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/description/) |

The separate three-card spot check compared the #242, #557, and #88 Problems cards in each built edition directly with the inputs and outputs on their LeetCode description pages. It confirmed the #88 mismatch in both editions. The preview shows `[1,2,3,5,6]` where LeetCode gives `[1,2,2,3,5,6]`. [Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/description/)

## Official problem audit

All 81 official problem cards were checked against 80 LeetCode problem descriptions. #242 appears as two curriculum cards. The comparison used LeetCode’s public problem content and a separate description-page spot check for three problems per chapter. The Village has zero official problem cards. Its displayed previews were audited separately. See [Python Village previews](#python-village-previews).

Each official card uses the frozen statement. All 81 statements differ in wording or coverage from the published versions. The cards also use the frozen input and output pairs, which generally omit LeetCode’s prose explanations and diagrams. Example comparisons ignore spacing outside quoted text. The table records differences in example inputs, outputs, coverage, titles, and difficulty.

All 81 cards have three stored nudges. The reader reveals them in source order, one at a time. Some final stored nudges specify a technique. The reader presents them within the opt-in popup and omits the separate curriculum approach and problem takeaway fields.

### Hashing Meadows

| Curriculum card | Title, difficulty, or statement detail | Example check | Official description |
| --- | --- | --- | --- |
| #242 Valid Anagram | Frozen statement wording. | 2 input/output pairs match. | [Description · spot-checked](https://leetcode.com/problems/valid-anagram/description/) |
| #205 Isomorphic Strings | LeetCode explicitly permits self-mapping. | The frozen second input differs from the current second example. Both are false cases. | [Description · spot-checked](https://leetcode.com/problems/isomorphic-strings/description/) |
| #13 Roman to Integer | Frozen statement wording. | 3 input/output pairs match. | [Description](https://leetcode.com/problems/roman-to-integer/description/) |
| #557 Reverse Words in a String III | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/reverse-words-in-a-string-iii/description/) |
| #1160 Find Words That Can Be Formed by Characters | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/find-words-that-can-be-formed-by-characters/description/) |
| #202 Happy Number | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/happy-number/description/) |
| #49 Group Anagrams | Frozen statement wording. | 3 input/output pairs match. | [Description · spot-checked](https://leetcode.com/problems/group-anagrams/description/) |
| #151 Reverse Words in a String | Frozen statement wording. | 3 input/output pairs match. | [Description](https://leetcode.com/problems/reverse-words-in-a-string/description/) |
| #5 Longest Palindromic Substring | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/longest-palindromic-substring/description/) |
| #166 Fraction to Recurring Decimal | Frozen statement wording. | 3 input/output pairs match. | [Description](https://leetcode.com/problems/fraction-to-recurring-decimal/description/) |
| #454 4Sum II | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/4sum-ii/description/) |
| #3 Longest Substring Without Repeating Characters | Frozen statement wording. | 3 input/output pairs match. | [Description](https://leetcode.com/problems/longest-substring-without-repeating-characters/description/) |
| #705 Design HashSet | Frozen statement wording. | 1 input/output pair matches. | [Description](https://leetcode.com/problems/design-hashset/description/) |

### Two Pointer Foothills

| Curriculum card | Title, difficulty, or statement detail | Example check | Official description |
| --- | --- | --- | --- |
| #88 Merge Sorted Array | The official definition spells out valid elements, zero padding, and in-place output. | The first output omits a duplicate `2`. LeetCode includes a third example. | [Description · spot-checked](https://leetcode.com/problems/merge-sorted-array/description/) |
| #189 Rotate Array | Frozen difficulty is Easy. LeetCode labels it Medium. | 2 input/output pairs match. | [Description · spot-checked](https://leetcode.com/problems/rotate-array/description/) |
| #169 Majority Element | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/majority-element/description/) |
| #448 Find All Numbers Disappeared in an Array | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/description/) |
| #605 Can Place Flowers | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/can-place-flowers/description/) |
| #665 Non-decreasing Array | Frozen difficulty is Easy. LeetCode labels it Medium. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/non-decreasing-array/description/) |
| #674 Longest Continuous Increasing Subsequence | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/longest-continuous-increasing-subsequence/description/) |
| #11 Container With Most Water | Frozen statement wording. | 2 input/output pairs match. | [Description · spot-checked](https://leetcode.com/problems/container-with-most-water/description/) |
| #75 Sort Colors | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/sort-colors/description/) |
| #179 Largest Number | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/largest-number/description/) |
| #48 Rotate Image | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/rotate-image/description/) |
| #15 3Sum | Frozen statement wording. | 3 input/output pairs match. | [Description](https://leetcode.com/problems/3sum/description/) |
| #53 Maximum Subarray | Frozen statement wording. | 3 input/output pairs match. | [Description](https://leetcode.com/problems/maximum-subarray/description/) |
| #128 Longest Consecutive Sequence | Frozen statement wording. | 2 input/output pairs match. The frozen card omits official example #3. | [Description](https://leetcode.com/problems/longest-consecutive-sequence/description/) |

### The Chainwood

| Curriculum card | Title, difficulty, or statement detail | Example check | Official description |
| --- | --- | --- | --- |
| #20 Valid Parentheses | Frozen statement wording. | 4 input/output pairs match. The frozen card omits official example #4. | [Description · spot-checked](https://leetcode.com/problems/valid-parentheses/description/) |
| #155 Min Stack | Frozen difficulty is Easy. LeetCode labels it Medium. | 1 input/output pair matches. | [Description](https://leetcode.com/problems/min-stack/description/) |
| #21 Merge Two Sorted Lists | Frozen statement wording. | 3 input/output pairs match. | [Description](https://leetcode.com/problems/merge-two-sorted-lists/description/) |
| #141 Linked List Cycle | Frozen statement wording. | 3 input/output pairs match. | [Description](https://leetcode.com/problems/linked-list-cycle/description/) |
| #24 Swap Nodes in Pairs | Frozen statement wording. | 3 input/output pairs match. The frozen card omits official example #4. | [Description](https://leetcode.com/problems/swap-nodes-in-pairs/description/) |
| #142 Linked List Cycle II | LeetCode defines node identity, the internal index, and the no-modification rule separately. | The first two outputs name the correct nodes by value. LeetCode describes their indices. | [Description · spot-checked](https://leetcode.com/problems/linked-list-cycle-ii/description/) |
| #150 Evaluate Reverse Polish Notation | Frozen statement wording. | 3 input/output pairs match. | [Description](https://leetcode.com/problems/evaluate-reverse-polish-notation/description/) |
| #328 Odd Even Linked List | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/odd-even-linked-list/description/) |
| #1171 Remove Zero Sum Consecutive Nodes | Published title is “Remove Zero Sum Consecutive Nodes from Linked List”. | All output values match. The official first example also names an accepted alternate output. | [Description · spot-checked](https://leetcode.com/problems/remove-zero-sum-consecutive-nodes-from-linked-list/description/) |
| #739 Daily Temperatures | Frozen statement wording. | 3 input/output pairs match. | [Description](https://leetcode.com/problems/daily-temperatures/description/) |

### The Branching Forest

| Curriculum card | Title, difficulty, or statement detail | Example check | Official description |
| --- | --- | --- | --- |
| #226 Invert Binary Tree | Frozen statement wording. | 3 input/output pairs match. | [Description](https://leetcode.com/problems/invert-binary-tree/description/) |
| #108 Convert Sorted Array to BST | Published title is “Convert Sorted Array to Binary Search Tree”. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/description/) |
| #572 Subtree of Another Tree | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/subtree-of-another-tree/description/) |
| #617 Merge Two Binary Trees | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/merge-two-binary-trees/description/) |
| #589 N-ary Tree Preorder Traversal | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/n-ary-tree-preorder-traversal/description/) |
| #669 Trim a BST | Published title is “Trim a Binary Search Tree”. Frozen difficulty is Easy. LeetCode labels it Medium. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/trim-a-binary-search-tree/description/) |
| #94 Binary Tree Inorder Traversal | Frozen difficulty is Medium. LeetCode labels it Easy. | 3 input/output pairs match. The frozen card omits official example #2. | [Description · spot-checked](https://leetcode.com/problems/binary-tree-inorder-traversal/description/) |
| #102 Binary Tree Level Order Traversal | Frozen statement wording. | 3 input/output pairs match. | [Description](https://leetcode.com/problems/binary-tree-level-order-traversal/description/) |
| #106 Construct Binary Tree from Inorder and Postorder | Published title is “Construct Binary Tree from Inorder and Postorder Traversal”. | 2 input/output pairs match. | [Description · spot-checked](https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/description/) |
| #117 Populating Next Right Pointers II | Published title is “Populating Next Right Pointers in Each Node II”. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/populating-next-right-pointers-in-each-node-ii/description/) |
| #236 Lowest Common Ancestor of a Binary Tree | Frozen statement wording. | 2 input/output pairs match. The frozen card omits official example #3. | [Description · spot-checked](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/description/) |
| #230 Kth Smallest Element in a BST | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/kth-smallest-element-in-a-bst/description/) |

### The Flooded Isles

| Curriculum card | Title, difficulty, or statement detail | Example check | Official description |
| --- | --- | --- | --- |
| #200 Number of Islands | Frozen statement wording. | 2 input/output pairs match. | [Description · spot-checked](https://leetcode.com/problems/number-of-islands/description/) |
| #207 Course Schedule | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/course-schedule/description/) |
| #417 Pacific Atlantic Water Flow | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/pacific-atlantic-water-flow/description/) |
| #529 Minesweeper | LeetCode spells out the reveal rules and cell states. | The second frozen input shows an unrevealed board. The official example starts with the board revealed by the first example. The frozen output includes reveals that the stated click would leave unchanged. | [Description · spot-checked](https://leetcode.com/problems/minesweeper/description/) |
| #208 Implement Trie (Prefix Tree) | Frozen statement wording. | 1 input/output pair matches. | [Description · spot-checked](https://leetcode.com/problems/implement-trie-prefix-tree/description/) |
| #139 Word Break | Frozen statement wording. | 3 input/output pairs match. | [Description](https://leetcode.com/problems/word-break/description/) |

### Heap Highlands

| Curriculum card | Title, difficulty, or statement detail | Example check | Official description |
| --- | --- | --- | --- |
| #703 Kth Largest Element in a Stream | Frozen statement wording. | 1 input/output pair matches. The frozen card omits official example #2. | [Description · spot-checked](https://leetcode.com/problems/kth-largest-element-in-a-stream/description/) |
| #852 Peak Index in a Mountain Array | Frozen difficulty is Easy. LeetCode labels it Medium. | 3 input/output pairs match. | [Description](https://leetcode.com/problems/peak-index-in-a-mountain-array/description/) |
| #56 Merge Intervals | Frozen statement wording. | 2 input/output pairs match. The frozen card omits official example #3. | [Description · spot-checked](https://leetcode.com/problems/merge-intervals/description/) |
| #215 Kth Largest Element in an Array | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/kth-largest-element-in-an-array/description/) |
| #347 Top K Frequent Elements | Frozen statement wording. | 2 input/output pairs match. The frozen card omits official example #3. | [Description · spot-checked](https://leetcode.com/problems/top-k-frequent-elements/description/) |
| #658 Find K Closest Elements | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/find-k-closest-elements/description/) |
| #763 Partition Labels | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/partition-labels/description/) |
| #767 Reorganize String | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/reorganize-string/description/) |
| #973 K Closest Points to Origin | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/k-closest-points-to-origin/description/) |

### Precision Ridge

| Curriculum card | Title, difficulty, or statement detail | Example check | Official description |
| --- | --- | --- | --- |
| #204 Count Primes | Frozen difficulty is Easy. LeetCode labels it Medium. | 3 input/output pairs match. | [Description · spot-checked](https://leetcode.com/problems/count-primes/description/) |
| #371 Sum of Two Integers | Frozen difficulty is Easy. LeetCode labels it Medium. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/sum-of-two-integers/description/) |
| #33 Search in Rotated Sorted Array | Frozen statement wording. | 3 input/output pairs match. | [Description](https://leetcode.com/problems/search-in-rotated-sorted-array/description/) |
| #34 Find First and Last Position in Sorted Array | Published title is “Find First and Last Position of Element in Sorted Array”. | 3 input/output pairs match. | [Description · spot-checked](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/description/) |
| #424 Longest Repeating Character Replacement | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/longest-repeating-character-replacement/description/) |
| #525 Contiguous Array | Frozen statement wording. | 3 input/output pairs match. | [Description](https://leetcode.com/problems/contiguous-array/description/) |
| #338 Counting Bits | Frozen difficulty is Medium. LeetCode labels it Easy. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/counting-bits/description/) |
| #421 Maximum XOR of Two Numbers | Published title is “Maximum XOR of Two Numbers in an Array”. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/description/) |
| #981 Time Based Key-Value Store | Frozen statement wording. | 1 input/output pair matches. | [Description · spot-checked](https://leetcode.com/problems/time-based-key-value-store/description/) |

### Algorithmic Mountains

| Curriculum card | Title, difficulty, or statement detail | Example check | Official description |
| --- | --- | --- | --- |
| #242 Valid Anagram — revisit timed | Published title is “Valid Anagram”. The frozen card adds the timed revisit. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/valid-anagram/description/) |
| #46 Permutations | Frozen statement wording. | 3 input/output pairs match. | [Description](https://leetcode.com/problems/permutations/description/) |
| #17 Letter Combinations of a Phone Number | The current official constraints require at least one digit. | The frozen empty-input example is absent from the current description and falls outside its constraints. | [Description · spot-checked](https://leetcode.com/problems/letter-combinations-of-a-phone-number/description/) |
| #22 Generate Parentheses | Frozen statement wording. | 2 input/output pairs match. | [Description](https://leetcode.com/problems/generate-parentheses/description/) |
| #300 Longest Increasing Subsequence | Frozen statement wording. | 3 input/output pairs match. | [Description](https://leetcode.com/problems/longest-increasing-subsequence/description/) |
| #355 Design Twitter | Frozen statement wording. | 1 input/output pair matches. | [Description](https://leetcode.com/problems/design-twitter/description/) |
| #146 LRU Cache | Frozen statement wording. | 1 input/output pair matches. | [Description · spot-checked](https://leetcode.com/problems/lru-cache/description/) |
| #42 Trapping Rain Water | LeetCode specifies nonnegative heights and a width of one for each bar. | 2 input/output pairs match. | [Description · spot-checked](https://leetcode.com/problems/trapping-rain-water/description/) |
