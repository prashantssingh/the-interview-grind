# Reader verification

## Desktop baseline

Both builds passed Chrome checks across all nine landmarks and six walkthroughs. The offline edition loaded with networking disabled.

- **Navigation.** The Course index expanded in place in curriculum order. Deep links, Back and Forward, and keyboard stepping worked.
- **Walkthroughs.** Playback, off-screen pause, reduced-motion stepping, and final output passed. The Counter output and cache tile and output order were checked.
- **Read progress.** Passage, practice, and problem cards folded and reopened. Read marks and a saved walkthrough step survived navigation and reload.
- **Design review.** All 25 concept openings and captures at 1440 and 1100 px were inspected. Follow-up checks confirmed a single selected lesson, two prose columns at the narrower width, and compact diagrams in Hashing Meadows.

## Known curriculum discrepancies

A historical audit compared the 81 course problem cards with 80 LeetCode descriptions. Several cards use adapted statements, example subsets, or different difficulty labels. The audit identified two output discrepancies.

- **#88 Merge Sorted Array.** The first example, used in both Two Pointer Foothills and the Village Problems preview, gives `[1,2,3,5,6]`. The expected result includes a second `2`, yielding `[1,2,2,3,5,6]`. [LeetCode example](https://leetcode.com/problems/merge-sorted-array/description/)
- **#529 Minesweeper.** The second example shows an unrevealed input board paired with output based on the already-revealed board from the preceding example. [LeetCode example](https://leetcode.com/problems/minesweeper/description/)
