# The Interview Grind

## Navigation

- Keep each landmark in one reading stream. Python Village opens at Foundations with Lists selected, then continues through Toolkit, Practice, and Problems. Sidebar links jump within the same stream.
- Center **Back to track** in its own row above the Course index and keep both pinned below the site header. Start the reader alongside that row so content can scroll directly beneath the site header. Match the index order to the reader, highlight the current lesson or topic as the reader scrolls, and keep inactive branches out of the keyboard order.
- Pin the separate **Ultimate quests** panel to the bottom of the sidebar, with Blind 75 above NeetCode 150. Let the Course index use the available space above it. Rank quest topics and problems by reported interview frequency. Entering a quest opens its topic list. Its title toggle, Escape, or a click outside the sidebar closes the list while the quest stays active.
- Preserve hash links and browser Back and Forward. Focus the destination and keep it visible below sticky headings. Restore focus to the originating tile when returning to the overview.

## Reader design

- Use the warm neutral background, bundled [Nunito Sans](src/web/public/fonts/), and approved [landmark art](src/web/public/landmarks/) at its natural aspect ratio. Center the artwork horizontally and vertically in its area across the full chapter or quest opening, with breathing room on all sides. Use dark teal for course sections and warm umber for lesson headings. Carry Blind 75’s oxblood and NeetCode 150’s slate violet through their tiles, headings, and sidebar.
- Show the hierarchy through responsive heading sizes and whitespace. Size lesson headings at 75% of section headings, with smaller sizes for nested headings and card titles. Use the shared `ReaderSection` for chapter sections, problem groups, and quest topics. Fade cards as they pass behind sticky section headings and place focused destinations below the fade. Give each Takeaway room before the next section and leave section and lesson breaks free of decorative rules.
- Make the full overview tile open its destination. Hover and keyboard focus animate the landmark art and pulse the border. Keep the effects visible, including the fireworks behind the Python Village rooftops. Hover lifts both overview and reader cards by 4 px and fades surrounding cards to 90% opacity. Keep a steady highlight in reduced motion.
- The quest adventurer approaches the entrance on tile hover or focus. Inside the quest, animate the room while visible and provide a pause control. Reduced motion keeps the adventurer standing.
- Give every paired passage the same 60/40 reading-to-code split, code font size, and line spacing. Let the full code and output determine the editor height. Preserve wrapping, keep the editor free of nested scrolling, and keep its height steady between tabs. Let prose fill its column and size diagrams to their content.

## Chapter endings

- Span the full reader column with a short footer scene, about 186 px tall on desktop, and leave a clear gap after the chapter content. Set the isometric room at the left and the limestone destination sign at the right. Extend the stepping-stone trail between them as the reader widens and preserve the proportions of the room, avatar, and sign. Put the destination link below the artwork in narrow readers.
- Use the existing developer in a light-gray hoodie, headset, and backpack. Show the seated developer from behind, with knees under the modern matte-black desk and the keyboard and right-hand monitor facing the chair. Keep the compact Mac close beside the monitor on the left. Show code for about a second, reveal colored EOF with three screen packets and a brief Mac screen glow, then have the developer yawn, stretch, stand, and walk through the doorway along the trail, leaving alternating footprints.
- Keep the full-body developer visible to the left of the sign at the end. Have the developer wave with **Hi!**, then point with **Click this** while the stone pops and rebounds twice. Hold the pointing pose and prompt after playback, pause off-screen, and use the playback control to pause, resume, or replay. Reduced motion shows a still pointing pose with EOF visible.
- Make the stone a chapter link with the destination name and a miniature of its overview artwork. The final chapter returns to the track. Keep navigation under the reader’s control.

## Lessons, walkthroughs, and progress

- Open each chapter with a short introduction, **Things to know**, and landmark art. Connect each example to the idea it teaches and the one that follows. Give readers a runnable template before variants. Teach exact-match binary search before boundary search and basic `heapq` before top-k. End chapter lessons with a Takeaway.
- Show DFS and BFS side by side in the first tree passage. Selecting a Python tab plays that traversal and tracks its pending nodes and visit order. Reduced motion shows the completed order. Tree and graph templates explain stack and queue order and why graphs track visited nodes. In Chainwood, trace the linked list from the head through `None`.
- Use the shared React token for walkthrough inputs, results, and moving values. Size standard tiles at 1.5 em of body text with smaller glyphs. Give dictionary key–count pairs extra width and a visible separator. Keep one set of controls and synchronize the stage, caption, live values, and code pointer. Show output at the final step and clear it on reset. Preserve keyboard stepping, off-screen pause, and reduced motion.
- Lay out problem cards in two columns with white example insets. Use one shared rating per LeetCode problem number and show its acceptance snapshot. Give every problem an input/output example. Quest examples open on demand. Keep illustrated examples available offline with Escape handling and focus restoration.
- Place **Mark as read** at the lower left. It folds the card and **Undo** reopens it. Keep card IDs and saved walkthrough steps stable. The sticky header’s **Reset read progress** clears read marks across the course and quests while keeping saved steps.

## Working in the repository

- Keep [track-content.json](src/data/track-content.json) frozen unless Prashant requests an edit to the original. Keep added templates and quest data separate. Treat [source/index.html](source/index.html) and [the-interview-grind.html](the-interview-grind.html) as read-only references.
- Make shared changes in shared components. Flag conflicts with the agreed design. Show a representative preview when visual direction is open, and wait for the build signal during collected review.
- Reuse the running Expo server when available. Build both editions for reader changes with `npm run build`. Verify affected routes, keyboard controls, reduced motion, and example output as applicable. Report any checks that could not run.
- Before signing off on layout or copy, inspect the opening and first card of every chapter page, topic group, and quest at 1100, 1440, and 1920 px in Chrome. Check image proportions, text and code sizing, spacing, diagrams, controls, tabs, and expanded examples for clipping, overlap, overflow, and excessive empty space. Keep captures outside the repository.

See the [design implementation](DESIGN.md), [curriculum routes and sources](docs/curriculum-inventory.md), [verification record](docs/verification.md), and [open work](PLAN.md).
