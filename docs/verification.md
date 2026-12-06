# Reader verification

## Desktop checks

The static and single-file offline builds passed Chrome checks at 1440 and 1100 px. The offline edition loaded with networking disabled.

- **Navigation.** Verified landmark and topic grouping, quest order, deep links, and Back and Forward. The active quest’s topic list closed on navigation, outside click, or Escape.
- **Walkthroughs.** Checked the output of all eight walkthroughs during the curriculum pass. Verified keyboard and reduced-motion stepping, playback, and off-screen pause and resume in the affected walkthroughs.
- **Read progress.** Passage, practice, and problem cards folded and reopened. Read marks and saved walkthrough steps survived navigation and reload. The regrouped sliding-window and bottom-up cards kept their saved read marks.
- **Problem cards.** Checked the shared ratings, examples, and solve links across the quest lists and course cards. Verified example coverage for all 225 quest entries, 81 course cards, and five Village previews. Representative diagram popups stayed within the viewport and returned focus on Escape.

## Known curriculum discrepancies

A historical audit compared the 81 course problem cards with 80 LeetCode descriptions. Several cards use adapted statements, example subsets, or different difficulty labels. The audit identified two output discrepancies.

- **#88 Merge Sorted Array.** The first example, used in both Two Pointer Foothills and the Village Problems preview, gives `[1,2,3,5,6]`. The expected result includes a second `2`, yielding `[1,2,2,3,5,6]`. [LeetCode example](https://leetcode.com/problems/merge-sorted-array/description/)
- **#529 Minesweeper.** The second example shows an unrevealed input board paired with output based on the already-revealed board from the preceding example. [LeetCode example](https://leetcode.com/problems/minesweeper/description/)
