# The Interview Grind

## Navigation

- Keep each landmark in one reading stream. Python Village opens at Foundations with Lists selected, then continues through Toolkit, Practice, and Problems. Sidebar links jump within the same stream.
- Pin **Back to track** at the left edge of its own row below the site header. Keep the Course index sticky, match its order to the reader, and highlight the current lesson or topic as the reader scrolls. Keep inactive branches out of the keyboard order.
- Pin the separate **Ultimate quests** panel to the bottom of the sidebar, with Blind 75 above NeetCode 150. Let the Course index use the available space above it. Rank quest topics and problems by reported interview frequency. Entering a quest opens its topic list. Its title toggle, Escape, or a click outside the sidebar closes the list while the quest stays active.
- Preserve hash links, browser Back and Forward, and focus at the destination. On return to the overview, restore focus to the tile the reader came from.

## Layout and motion

- Use the warm neutral background, bundled [Nunito Sans](src/web/public/fonts/), and approved [landmark art](src/web/public/landmarks/) at its natural aspect ratio. Section headings are dark teal at 30 px. Lesson headings are warm umber at 22 px. Passage and problem titles are 19 px. Carry Blind 75’s oxblood and NeetCode 150’s slate violet through their tiles, headings, and sidebar.
- Make the full overview tile open its destination. Hover and keyboard focus animate the landmark art and pulse the border. Keep the effects visible, including the fireworks behind the Python Village rooftops. Hover lifts both overview and reader cards by 4 px and fades surrounding cards to 90% opacity. Keep a steady highlight in reduced motion.
- The quest adventurer approaches the entrance on tile hover or focus. Inside the quest, animate the room while visible and provide a pause control. Reduced motion keeps the adventurer standing.
- Use fine rules with monospace closing delimiters at section and lesson breaks. Finish every landmark with its next-chapter or return link and a small retro CRT at the bottom right. Once visible, three packets travel from the terminal prompt along the line, reveal the colored EOF letters, and give the CRT a brief bounce. Reduced motion shows the completed display.
- Give every paired passage the same 60/40 reading-to-code split, code font size, and line spacing. Let the full code and output determine the editor height. Preserve wrapping, keep the editor free of nested scrolling, and keep its height steady between tabs. Let prose fill its column and size diagrams to their content.

## Lessons, walkthroughs, and progress

- Open each chapter with a short introduction, **Things to know**, landmark art, and a divider. Connect each example to the idea it teaches and the one that follows. Give readers a runnable basic template before variants. Teach exact-match binary search before boundary search and basic `heapq` before top-k. End chapter lessons with a Takeaway.
- Show DFS and BFS side by side in the first tree passage. Selecting a Python tab plays that traversal and tracks its pending nodes and visit order. Reduced motion shows the completed order. Tree and graph templates explain stack and queue order and why graphs track visited nodes. In Chainwood, trace the linked list from the head through `None`.
- Use the shared React walkthrough token for inputs, generated results, and moving values. It inherits the card’s body font size and uses a 1.5 em standard box. Keep one set of controls per walkthrough and synchronize the stage, caption, live values, and code-line pointer. Show output at the final step and clear it on reset. Preserve keyboard stepping, off-screen pause, and reduced motion.
- Lay out problem cards in two columns with white example insets. Use one shared rating per LeetCode problem number and show its acceptance snapshot. Give every problem an input/output example. Quest examples open on demand. Keep illustrated examples available offline with Escape handling and focus restoration.
- Place **Mark as read** at the lower left. It folds the card and **Undo** reopens it. Keep card IDs and saved walkthrough steps stable. The sticky header’s **Reset read progress** clears read marks across the course and quests while keeping saved steps.

## Working in the repository

- Keep [track-content.json](src/data/track-content.json) frozen unless Prashant requests an edit to the original. Keep added templates and quest data separate. Treat [source/index.html](source/index.html) and [the-interview-grind.html](the-interview-grind.html) as read-only references.
- Make shared changes in shared components. Flag conflicts with the agreed design. Show a representative preview when visual direction is open, and wait for the build signal during collected review.
- Reuse the running Expo server when available. Build both editions for reader changes with `npm run build`. Verify affected routes, keyboard controls, reduced motion, and example output as applicable. Report any checks that could not run.
- Before signing off on layout or copy, inspect the opening and first card of every chapter page, topic group, and quest at 1100, 1440, and 1920 px in Chrome. Check image proportions, text and code sizing, spacing, diagrams, controls, tabs, and expanded examples for clipping, overlap, overflow, and excessive empty space. Keep captures outside the repository.

See the [design implementation](DESIGN.md), [curriculum routes and sources](docs/curriculum-inventory.md), [verification record](docs/verification.md), and [open work](PLAN.md).
