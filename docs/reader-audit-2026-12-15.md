# The Interview Grind — independent reader audit

15 December 2026 · revision `77dcd53` · Python coding interviews

**The site works best for someone who already writes Python and needs to remember a technique.** A first-time programmer has to decipher syntax while learning object identity. An intermediate reader can follow an example and still choose the wrong algorithm on the next card. A returning candidate can recognize familiar problems without finding out whether they can solve an unfamiliar one under time pressure.

The most valuable release would fix the handoff from lesson to independent attempt. Keep the nine landmarks. Put one small exercise with feedback directly after each technique, and put unfamiliar, unlabeled questions at the end.

**Keep** the single reading stream, side-by-side code, manual and library variants, tree traversal comparison, offline examples and distinctive illustrations. The working Python is a real strength.

## 1. Fix these first

| Priority | Evidence and consequence | Change and acceptance check |
|---|---|---|
| P0 · Grid data type — DONE | In [Isles](../src/data/chapter-lessons.js#L291), the starter checks truthiness on integer cells. The very next #200 examples use strings. I ran the starter on `[["1","0","1"]]`. It visited all three positions because Python treats `"0"` as true. | Show both formats. Compare the start **and** neighbors explicitly with `"1"` for #200. Add an outer scan with shared visited state. Starting at the left should reach one cell and the full scan should count two islands. Test all water too. |
| P0 · Missing requirement | #852 in Highlands asks for the peak index. A linear maximum scan passes all three shown examples. The [official prompt](https://leetcode.com/problems/peak-index-in-a-mountain-array/description/) requires logarithmic time. The binary search hint is hidden, and the lesson comes later. | Restore the performance requirement above the examples. Move the card after binary search. Have the reader justify why comparing adjacent values discards half the search space. |
| P0 · Copying code — DONE | Selecting the first Lists code block in Chrome returned separate lines containing 1, 2, 3 and so on. The [line numbers](../src/web/components/code-example.jsx#L12) are hidden from assistive technology but included in that selection. A number at column zero inside a function can break indentation. There is no Copy action. | Copy the active example's raw source. Exclude the gutter from selection. Paste a nested loop and both traversal tabs into a fresh Python process and verify output. The selection test did not inspect the system clipboard. |
| P0 · Narrow reading | At 375 px, Village measured 480 px across, with a 127 px reader, 55 px problem card and 36 px editor. At 640 px the editor was 142 px. The sidebar and two column layout consume the lesson. | Collapse the index into a keyboard accessible drawer at narrow reader widths. Stack prose above code and use one problem per row. This needs a narrow-screen exception to the pinned sidebar and 60/40 design. At 375 and 640 px verify no page overflow, visible controls and readable indentation. |
| P1 · Endpoint rules | The [interval starter](../src/data/topic-starters.js#L208) correctly separates touching half-open meetings and mentions the closed alternative. [#56](https://leetcode.com/problems/merge-intervals/) requires the opposite. Only its second example makes that explicit on the card. | Put `[1,4]` and `[4,5]` beside the corresponding half-open pair. Ask whether a room can be reused and whether intervals merge. Show why the new-group condition changes from `>=` to `>`. |
| P1 · Anagram wording | Both course versions of #242 imply the order must differ. Equal frequency maps also accept identical strings. [LeetCode explicitly allows the same order](https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram/). | Define equality by character counts. Test `"aa","aa"` and `"aab","abb"`. Keep the timed revisit and vary the input. |

These issues span the [course data](../src/data/track-content.json), [quest merge](../src/data/ultimate-quests.js) and [shared cards](../src/web/components/problems.jsx). Apply reviewed corrections through a separate layer keyed by problem number. Preserve the frozen original, card IDs, hash destinations and saved steps. Check every appearance of a corrected problem.

## 2. Who can use this today?

| Reader | First obstacle | Useful entry point |
|---|---|---|
| First program | The [overview](../src/web/pages/overview-page.jsx) promises a refresher. [Lists](../src/data/village-lessons.js#L2) immediately uses mutable, caller, alias, identity and shallow copy. The first panel uses `is` and `[::-1]` before slices. Grids uses a comprehension before Toolkit. | Add an optional first program above Lists. Show where to run Python 3.10+, assignment, indexing, indentation, conditions, loops, functions, return versus print and reading a traceback. Finish by writing a function that counts positive numbers, including an empty list. |
| Knows syntax | Village's Fluency and Review ask useful questions but provide no answer checks. A learner can mark both read without running anything. | Add expected outputs, a common wrong answer and a retry. Let someone skip the primer if they can predict mutation, write a counter and explain one loop. |
| Can solve familiar questions | The heading usually gives away the technique. Some end-of-chapter problems instead require a technique that has not appeared. Neither tells a reader how to choose. | Give two near-identical prompts with one changed constraint. Ask which approach still works and why. Follow with an untagged question. |
| Returning candidate | The overview offers nine locations and two lists. No lookup by number, weak topic, last mistake or remaining time. Timed practice sits at the end. | Add a direct “Practice from memory” entry with search by number or technique, a mixed set and quick links back to the exact prerequisite. Reuse the existing cards. |

Teach cost early. Village uses “amortized constant time” before explaining growth. The [pair starter](../src/data/topic-starters.js#L14) gives costs under Why it works, and [bisect](../src/data/python-lessons.js#L352) correctly distinguishes lookup from insertion. Make this consistent. Start with what doubles when input doubles, compare a scan, nested pairs and halving, then distinguish extra memory from the output. Ask for the time and space argument on every core template.

## 3. Reorder by prerequisite

The [topic map](../src/data/chapter-topics.js) groups material by landmark. The following sequence uses the same destinations. Each arrow marks the next exercise. Keep the chapter problem bank for mixed review and link to it from the relevant passage.

| Landmark | What breaks the progression | Recommended sequence |
|---|---|---|
| Python Village | The alias lesson is useful but early. #242 appears in Hashing and again in Problems before Meadows. | Basic reads and writes → slices → aliases → shared grid rows. Put a simple loop before comprehensions, a function before mutable defaults. Use #242 once here as a prediction exercise. |
| Hashing Meadows | Counting leads into translation while #3 requires a variable window and #5 benefits from expanding around a center. #128 is stranded in Foothills. | Membership #217 → complement lookup #1 → counts #242 → mapping #205 → grouping #49 → sequence starts #128. Keep translation as optional Python reference. Move #3 to windows and #5 to a center expansion lesson. |
| Two Pointer Foothills | The pair starter makes a sound elimination argument. The bank starts at #88 and #189. #53 needs a running best and #75 needs three regions. | Sorted pair #167 → merge from the back #88 → shorter wall #11 → duplicates #15. Add the three-region invariant before #75. Move #53 to DP. Show both full passes for #238 after the single-index product demo. |
| Chainwood | The first problems are stacks after a linked-list opening. The cycle example uses an always-cyclic index array before safe termination. | Walk → guard empty and one-node inputs → reverse #206 → merge #21 → detect #141 → locate #142. Then #20 → #155 → #739. Show the saved next pointer during reversal. |
| Branching Forest | The opening advertises BSTs. The three lessons focus on traversal, nodes and right-side views. #108, #669 and #230 need ordering. | DFS/BFS → levels #102 → recursive return values → inorder #94 → BST bounds #98 → kth smallest #230. Give one tree that passes parent-only checks but violates an ancestor bound. |
| Flooded Isles | Two traversal lessons feed #200, #207, #417, #529, #208 and #139. A visited set alone cannot distinguish a shared dependency from a directed cycle. | Components #200 → multi-source BFS #994 → directed cycles and indegrees #207 → reverse reachability #417. Give #208 a trie lesson after trees. Move #139 to DP and later revisit it with a trie. |
| Heap Highlands | #852 precedes heap selection #215. #763 needs a greedy last-occurrence rule. | Heap operations → #703 → #215 → #347 → #973. Pair #56 with meeting rooms. Move #852 to Ridge and teach the greedy cut before #763. |
| Precision Ridge | The section opens with binary search but the bank starts with #204 and #371. #525 needs equal prefix balances. #421 needs more than XOR syntax. | Exact #704 → boundaries #34 → slope #852 → rotated #33 → time lookup #981. Link windows directly from Foothills. Put #525 after prefix sums plus hashing, #204 with a sieve, #421 after bit prefixes or tries. |
| Algorithmic Mountains | One DP lesson precedes #300. The timed warm-up is #242 and the final boss is #42. Neither measures DP understanding. | Subsets #78 → permutations #46 → pruning #22. Then #70 → #198 → #53 → #139 → #300. Separate cache design #146 and feed design #355. Keep #42 as a labeled return to two pointers. |

Numbers drawn from quests can be linked into lessons without duplicating cards. New material should first cover **BST ordering, directed cycles, prefix sums with maps, greedy decisions, tries and 2D DP**. The [150 catalog](../src/data/quest-catalog.json) has 11 2D DP, eight greedy, six advanced graph and three trie problems. Add optional bridges for weighted shortest paths, union-find and matrix transformations before recommending those groups. A problem list alone cannot teach these methods.

## 4. Teach the difference between related problems

Use these as short exercises before adding more prose.

| Compare | What the reader should have to explain |
|---|---|
| Two Sum and sorted pairs | On `[3,2,4]` with target 6, the original indices are 1 and 2. Sorting loses that correspondence unless you carry indices. On `[3,3]`, looking up the complement before inserting prevents self-reuse. The Foothills helper returns zero-based indices while [#167](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) wants one-based positions. |
| Fixed window, one distinct character and no repeats | [Ridge](../src/data/python-lessons.js#L388) prints `a, b, bb` for `abb`. That final window is invalid for #3. Replay `abba` under both rules. Ask why the second b forces two removals for #3. Track the best length separately. Printing every slice of a growing window can copy quadratic total characters. |
| Tree BFS, graph BFS and course scheduling | The [tree](../src/data/tree-traversal.js) and [graph](../src/data/topic-starters.js#L125) share visit orders. Add a diamond where two parents reach D. Show the second enqueue blocked. Add a back edge, then contrast “already scheduled” with “on the active path.” Ask why only the second graph has a cycle. |
| Binary search and insertion | Use `[2,4,4,7]` for all tabs. Any 4, first 4, first value above 4 and insertion for 8 should yield 1 or 2, 1, 3 and 4. Make readers explain why an insertion index can equal the length and cannot always be dereferenced. |
| DP and memoization | The [table](../src/data/python-lessons.js#L501) maximizes a path score. The cached function sums tuple suffixes. Its first call has no overlapping branches. Retaining slices of lengths n−1 through 1 stores quadratic total element references. Solve the same score recurrence recursively and iteratively, cache by index, then remove all but the last two states. |
| Cache simulation and #146 | The [shelf trace](../src/data/walkthroughs/chapter-demos.js#L97) inserts every missing request. The [real get](../src/data/topic-starters.js#L320) returns −1 on a miss without inserting. List membership, removal and front insertion scale with capacity. [#146](https://leetcode.com/problems/lru-cache/) requires average constant time. Label the simulation, animate explicit reads and writes, and test missing reads, overwrites and capacity one. |

## 5. Animation, clicks and reading comfort

The strongest animation is the tree comparison. A reader can see exactly why D jumps ahead of C with a stack. The spending priority is backwards elsewhere. Marking a passage read has more feedback than making a wrong prediction.

- **Put motion where decisions happen.** The [walkthrough inventory](curriculum-inventory.md) lists nine routes, four in Village, plus the separate tree comparison. Foothills, Highlands and Ridge lack equivalent step traces. First add the second b in `abba`, the equal branch in lower bound and the eviction in a size-k heap. Then animate backtracking undo and DP reuse. Use the existing [player](../src/web/features/walkthrough/step-player.js). Ask for the next state before revealing it. Keep manual stepping and a static before/after view with reduced motion.
- **Keep the examples aligned.** [Meadows](../src/data/chapter-lessons.js#L16) switches between tap/pat in the diagram and eat/tea in the trace. Use one pair throughout and change a single character for a failing run. Identical success cases never show the first mismatch.
- **Make repeated clicks quieter.** The [burst](../src/web/components/read-burst.js) uses 14 particles, a 42 ms press and up to 360 ms of flight before a [410 ms fold](../src/web/components/read-card.jsx). That is about 0.8 seconds of motion per mark, plus three sound cues. Keyboard Enter still showed Mark as read at 120 ms, then focus moved to the folded control. Reduced motion was already folded at 120 ms. Undo worked in both. Keep the first celebration, offer mute independently of reduced motion, and shorten repeats. Test marking three consecutive cards without losing the next reading position.
- **Clarify what is clickable.** The warm background, strong title, teal section headings and dark code panels read clearly at desktop size. The lifted passage resembles a clickable overview tile but only controls inside it act. Reserve strong lift and sibling dimming for actionable tiles. Keep a stable reading surface when comparing neighboring solutions.
- **Use the header for returning readers.** Reset is the persistent progress action. Give Resume comparable visibility and offer an undo after a global reset. Keep the thread Back link, optional quest motion and user-controlled stone link. Show the next topic and prerequisite immediately beside the stone so the scooter sequence is optional even on a first visit.
- **Keep long examples usable.** At 1100 px the Village editor was 325 px wide, versus 437 at 1440 and 609 at 1920. Give long code an optional full-width view with the same active tab and step. Check indentation and whether the highlighted line, token and caption are visible together at 200% zoom.

## 6. Practice quality and current interview evidence

**The apparent volume overstates variety.** There are 81 course placements for 80 unique numbers. Of those, 43 also appear in NeetCode 150. Blind 75 is a subset of that catalog. Including previews, there are 187 unique numbers. After Blind 75, offer “75 remaining in NeetCode” before accounting for other work. Track independent solves by problem number and keep the existing [local read marks](../src/web/app/use-read-cards.js) per card. A timed repeat deserves its own attempt history.

**Help disappears in the quests.** Chrome found a nudge on 81/81 course cards, 29/75 Blind cards and 44/150 NeetCode cards. Even #217, #206, #70 and #238 lack one in NeetCode. Start there. Provide a first hint about the constraint, a second about the state to maintain, then a worked trace, cost and failing test. Add a direct prerequisite link. For independent review, hide hints, topic, rating and acceptance until the attempt ends.

**Ranking has a shelf life.** The [inventory](curriculum-inventory.md) dates acceptance to December 6, 2026 and the six-month frequency window to July 12, 2026, across 208 company lists. The [upstream repository](https://github.com/snehasishroy/leetcode-companywise-interview-questions) also identifies July. [LeetCode describes candidate surveys](https://support.leetcode.com/hc/en-us/articles/360011985113-How-does-grouping-questions-by-company-work). The [quest opening](../src/web/pages/quest-page.jsx) omits these dates. The [sort](../src/data/ultimate-quests.js) sums scores, so a longer category can outrank a shorter one with stronger individual problems. Six IDs lack scores (#271, #323, #846, #1899, #1851, #2013). Missing data says nothing about rarity.

Show the snapshot date, coverage and method beside the ranking. Keep frequency order available and add prerequisite order. Label unscored entries. Show the official difficulty alongside the editorial star adjustment. A submission acceptance percentage cannot predict an individual's chance of passing. Review the source quarterly, record changes and keep the old date if no new data exists. Avoid “asked recently” badges without a dated report for that question.

**Current interview practice needs two modes.** [Microsoft's technical interview guidance](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing.html) calls out planning, testing and complexity. [CodeSignal's June 2026 guidance](https://support.codesignal.com/hc/en-us/articles/16957386089879-Evaluate-test-takers-AI-skills-with-Cosmo) describes assessments that permit and record AI assistance. This establishes that the format exists. Its prevalence cannot be inferred from one platform.

1. Default to an unaided mock. In a suggested 35-minute session, spend 5 minutes clarifying, 5 comparing approaches, 15 coding, 5 testing and 5 adapting to a changed constraint. Score each with a concrete observation. The [current gauntlet](../src/data/chapter-lessons.js#L480) offers good advice and a one-bar water calculation but no assessment of the full solution.
2. Add an optional review exercise when tools are allowed. Give the candidate the faulty string-grid adaptation, ask for the smallest failing test, a repair and a defense of its runtime. Include a second task modifying an existing cache. Practice explaining a rejected suggestion. Follow the employer's actual tool rules.
3. Record whether the learner solved independently, needed a hint or could not finish. Save the mistake and schedule a different variant for the next session. Offer a short route for experienced readers who only want to revisit failures.

### Questions worth adding after the fixes

These are verified public exercises outside the local catalog, selected for what they test. There is no verified December employer ranking for them.

| Exercise | Why add it | Follow-up |
|---|---|---|
| [#3803 Count Residue Prefixes](https://leetcode.com/problems/count-residue-prefixes/) | A small transfer test for sets, indices and modulo | Why is prefix length one more than the index? |
| [#3804 Number of Centered Subarrays](https://leetcode.com/problems/number-of-centered-subarrays/) | Combine a running sum and membership. Negative values challenge automatic window shrinking. | Explain why a value outside the current range cannot count. |
| [#2962 Count Subarrays Where Max Element Appears at Least K Times](https://leetcode.com/problems/count-subarrays-where-max-element-appears-at-least-k-times/) | Move from finding one longest window to counting valid starts | Distinguish the global maximum from the current window maximum. |
| [#3510 Minimum Pair Removal to Sort Array II](https://leetcode.com/problems/minimum-pair-removal-to-sort-array-ii/) | Combine heap ordering, changing neighbors and stale entries | Defend the leftmost tie rule and show how an invalidated pair is rejected. |

## 7. Delivery order and evidence limits

1. **Correctness and access.** Ship the first six fixes. Add a repeatable check that runs the actual copy payload, compares stdout and tests at least one boundary per starter. Compare every prompt against its source for input type, mutation, indexing and required complexity.
2. **First successful solve.** Add the optional primer, cost lesson and three paired drills for hashing, windows and intervals. Observe a new learner run a program and solve a changed input without opening a solution.
3. **Progression.** Apply the chapter moves, keeping redirects and read marks. Fill prerequisite gaps and connect quest hints. Require each core question to have a preceding lesson or an explicit stretch label.
4. **Interview readiness.** Add mixed mocks, independent solve history, dated ranking details and the four transfer questions. Measure unseen solves with an explanation and tests. Read counts alone cannot answer that question.

**Scope.** Inspected source and the running Expo site in isolated headless Chrome. Counted cards and hints across all nine chapters and both quests. Checked document widths at 1100, 1440 and 1920 px with quest examples expanded. No settled desktop page overflow appeared. Section boxes did report internal excess width, so this does not certify every sticky edge or wrapping case. Used one Village screenshot, sampled keyboard marking, Undo, reduced motion and Ridge hash focus. Reviewed other motion from source and the [existing verification record](verification.md). Audio quality, every animation frame, full visual review of every first card, screen readers and the offline build were outside the live checks.

Ran 92 rendered Python panels individually under Python 3.10 after removing gutter numbers. All matched their declared outputs after trimming surrounding whitespace. These are sample checks. They do not prove general correctness. External checks targeted specific problem contracts, study plans and interview guidance. No live candidate study, complete revalidation of all 187 prompts or independent reconstruction of the frequency data was performed. [NeetCode's beginner plan](https://neetcode.io/practice/practice/neetcode250) explicitly targets first-time algorithm learners. Its useful lesson here is the separate starting path.

## 8. AI slop score — 5/10

An editorial judgment of how generic, padded or insufficiently checked the experience feels. Zero means specific and carefully edited. Ten means interchangeable filler. This score cannot identify authorship.

| Equally weighted area | Score | Reason |
|---|---|---|
| Problem prose | 8/10 | 74 of 81 course statements begin “You are given.” Forty use an em dash. The problem is repeated restatement while constraints such as #852's disappear. |
| Lesson specificity | 4/10 | Concrete runnable examples carry the lessons. Phrases such as “Two honest tools” in #207 and “the faster shape” in #300 waste space where a precise algorithm name would help. |
| Curriculum coherence | 7/10 | A trie assignment in graph traversal, a sieve in binary search and one DP lesson before LIS make the bank feel assembled by category. |
| Visual identity | 2/10 | Distinctive art, typography and custom traversal diagrams. Repeated card chrome and hover effects create some sameness. |
| Feedback and evidence | 4/10 | Useful traces and correct sample outputs. Missing quest guidance and undated rankings weaken confidence. |

**Editing standard:** Replace the #852 paragraph with “Return the index of the peak in a strictly increasing then strictly decreasing array. Use O(log n) time.” Spend the saved space on the one comparison that makes the bound possible.
