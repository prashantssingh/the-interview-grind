# Reader verification

The static and offline editions passed Chrome checks at 1100, 1440, and 1920 px. The offline edition was checked with networking disabled.

- **Layout.** Checked chapter and quest openings, the first card in each topic, artwork proportions, code tabs, expanded examples, and control bounds. Dark teal measured 8.5:1 and warm umber 7.2:1 against the page background.
- **Navigation.** Wheel-scrolled through all four Village sections. Checked sidebar links, direct links, browser history, and pinned controls. A Village walkthrough kept its step across section changes.
- **Animation.** Checked all nine EOF markers and their navigation links, including the packet sequence and stationary reduced-motion frame. Checked code pointers and keyboard stepping across the walkthroughs. Raising the body font from 16 px to 20 px scaled shared tokens from 24 px to 30 px, including generated results.
- **Progress and problems.** Checked read marks and saved steps across navigation and reload. Verified example coverage for 225 quest entries, 81 course cards, and five Village previews. Checked diagram bounds and focus restoration on Escape.
- **Python.** All 93 runnable examples matched their displayed output.

## Corrected problem examples

- **#88 Merge Sorted Array.** The first example preserves both copies of `2` and yields `[1,2,2,3,5,6]` in the Foothills and Village preview. [LeetCode example](https://leetcode.com/problems/merge-sorted-array/description/)
- **#529 Minesweeper.** The second example starts from the first example’s revealed board. Clicking the mine changes just that cell to `X`. [LeetCode example](https://leetcode.com/problems/minesweeper/description/)
