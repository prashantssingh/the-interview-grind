# The Interview Grind

## Navigation

- Keep each landmark in one reading stream. Python Village opens at Foundations with Lists selected. The optional interview warm-up sits above Lists. Foundations continues into Toolkit, Practice, and Problems. Sidebar links jump within the same stream.
- Align **Back** to the sidebar’s right edge above the Course index. Use a light surface and one continuous cursive thread in the current control color. On hover or keyboard focus, unravel from B through k in 620 ms and keep short, fast ripples moving while the arrow stays at the sidebar’s left edge. Let the button background lighten before rethreading in 550 ms. Reduced motion switches immediately between the lettering and the still arrow. Keep the link’s accessible name **Back to track** and its hit area confined to the button.
- Keep the Back link and Course index pinned below the header. Start the reader alongside the Back row so content can scroll directly beneath the site header. Match the index order to the reader, highlight the current lesson or topic as the reader scrolls, and keep inactive branches out of the keyboard order.
- Keep labels close to their branches in the Compact Course index. **Writing small classes** fits on one line at 1100, 1440, and 1920 px. Allow longer labels to wrap when they need the space, including when a completion check is present.
- Pin the separate **Ultimate quests** panel to the bottom of the sidebar, with Blind 75 above NeetCode 150. Let the Course index use the available space above it. Rank quest topics and problems by reported interview frequency. Entering a quest opens its topic list. Its title toggle, Escape, or a click outside the sidebar closes the list while the quest stays active.
- Preserve hash links and browser Back and Forward. Focus the destination and keep it visible below sticky headings. Restore focus to the originating tile when returning to the overview.

## Reader design

- Use the warm neutral background, bundled [Nunito Sans](src/web/public/fonts/), and approved [landmark art](src/web/public/landmarks/) at its natural aspect ratio. Center the artwork horizontally and vertically in its area across the full chapter or quest opening, with breathing room on all sides. Use dark teal for course sections and warm umber for lesson headings. Carry Blind 75’s oxblood and NeetCode 150’s slate violet through their tiles, headings, and sidebar.
- Use shared control colors for the Back link, selected sidebar entries, and reader buttons. Course controls use dark teal. Blind 75 and NeetCode 150 inherit their oxblood and slate violet accents. In code editors, use the editor’s gold pointer color for selected tabs.
- Show the hierarchy through responsive heading sizes and whitespace. Size lesson headings at 75% of section headings, with smaller sizes for nested headings and card titles. Use the shared `ReaderSection` for chapter sections, problem groups, and quest topics. Fade cards as they pass behind sticky section headings and place focused destinations below the fade. Give each Takeaway room before the next section and leave section and lesson breaks free of decorative rules.
- Compact is the approved reader layout. At 100% browser zoom use 15 px prose and 12 px Python editor text. Use the shared spacing and control sizes across the reader. Let open content determine the card height. [Shared styles](src/web/styles/style.css) · [Lesson styles](src/web/styles/lesson-parts.css)
- Make the full overview tile open its destination. Hover and keyboard focus animate the landmark art and pulse the border. Keep the effects visible, including the fireworks behind the Python Village rooftops. Hover lifts both overview and reader cards by 4 px and fades surrounding cards to 90% opacity. Keep a steady highlight in reduced motion.
- The quest adventurer approaches the entrance on tile hover or focus. Inside the quest, animate the room while visible and provide a pause control. Reduced motion keeps the adventurer standing.
- Give every paired passage the same 60/40 reading-to-code split, code font size, and line spacing. Let the full code and output determine the editor height. Preserve wrapping, keep the editor free of nested scrolling, and keep its height steady between tabs. Let prose fill its column and size diagrams to their content.

## Chapter endings

- Check each new scene item in context at desktop and narrow reader widths. Compare it with the developer and nearby scenery or furniture, and preserve its aspect ratio and contact with the ground or supporting surface.
- Leave extra space above the footer and span the reader column with a compact scene. Set the isometric room at the left, the stepping-stone trail between the landmarks, and the static limestone destination stone at the right. Size the stone to 80% of the house width. Put the destination link below the artwork in narrow readers.
- Show the developer from behind at the matte-black desk, with the compact Mac beside the monitor. Keep space around the workstation and make the monitor text readable. Show code, reveal colored EOF with three packets and a brief Mac glow, then have the seated developer yawn and stretch both arms fully out.
- Have the developer pick up a large rectangular ochre laptop bag by its top handle and carry it out in his right hand. Give standing poses a relaxed stance with both feet planted apart. Park the red Suzuki Access–inspired motor scooter side-on at both ends and keep it clearly smaller than the house. Show the bag pass behind the open compartment's rim as he lowers it inside, then close the saddle before he mounts and rides. At the destination he steps off, opens the seat, lifts the bag back out, and carries it to the stone. Give the ride a little more time than the original scooter sequence.
- Keep part of a planted shoe visible at the stone’s base. The upper torso leans sideways from behind the stone at the rider’s scale. Use rounded speech bubbles with tails for **Hi!** and **Click this**. After the wave, hold the pointing pose and **Click this** behind the stone. Keep the stone still and let a subtle ripple pulse around it from the pointing cue onward. Pause off-screen and support keyboard pause, resume, and replay. Reduced motion shows the held pointing pose and dialogue, a steady outline, and EOF.
- Make the stone a chapter link with the destination name and a miniature of its overview artwork. Give the miniature up to 35% of the stone’s width, preserve its aspect ratio, and keep it fully within the stone when the link sits on the artwork. The final chapter returns to the track. Keep navigation under the reader’s control.

## Lessons, walkthroughs, and progress

- Open each chapter with a short introduction, **Things to know**, and landmark art. Connect each example to the idea it teaches and the one that follows. Give readers a runnable template before variants. Teach exact-match binary search before boundary search and basic `heapq` before top-k. End chapter lessons with a Takeaway.
- Show DFS and BFS side by side in the first tree passage. Selecting a Python tab plays that traversal and tracks its pending nodes and visit order. Reduced motion shows the completed order. Tree and graph templates explain stack and queue order and why graphs track visited nodes. In Chainwood, trace the linked list from the head through `None`.
- Use the shared React token for walkthrough inputs, results, and moving values. Size standard tiles at 1.5 em of body text with smaller glyphs. Give dictionary key–count pairs extra width and a visible separator. Keep one set of controls and synchronize the stage, caption, live values, and code pointer. Show output at the final step and clear it on reset. Preserve keyboard stepping, off-screen pause, and reduced motion.
- Lay out problem cards in two columns with white example insets. Use one shared rating per LeetCode problem number and show its acceptance snapshot. Give every problem an input/output example. Quest examples open on demand. Keep illustrated examples available offline with Escape handling and focus restoration.
- Use two examples per row only for **#20 Valid Parentheses**, including when its quest examples are expanded. Stack them when space is tight. Give **#155 Min Stack** a full-width example directly below its statement when it shares the row in Chainwood.
- Place **Mark as read** at the lower left. It folds the card and **Undo** reopens it. Keep card IDs and saved walkthrough steps stable. The sticky header’s **Reset read progress** clears read marks across the course and quests while keeping saved steps.

## Lesson animation review decisions and current work

- Review each walkthrough against the operation it teaches. Highlight the source before a value moves, then update the result, caption, live Python state, code pointer, and output together. Pause motion off-screen, keep keyboard stepping available, and show the completed state with reduced motion.
- In Python Village, the slice trace selects a source before placing it and outlines only the returned values at completion. Reverse slicing reads from the end. Filtering leaves skipped odd values in place and transfers the calculated squares for even values. Character counting uses runnable hand-written code and visible key–count pairs.
- The frequency-map trace displays both maps as key–count tiles and makes their final equality clear. The linked-list trace follows the pointer through `None` while collecting values separately. Tree and graph traces display the queue with its front on the left. The DFS/BFS comparison shares stepping controls and displays each pending collection and visit order. The cache trace moves existing keys on hits, inserts misses at the front, and removes the oldest key when capacity is exceeded.
- Reuse [walkthrough parts](src/web/components/walkthrough-parts.jsx), [tokens](src/web/components/walkthrough-token.jsx), and the shared [step player](src/web/features/walkthrough/step-player.js) for repeated controls, diagrams, values, and timing. Keep control colors, button sizing, font sizes, and responsive spacing aligned with the reader. The frequency-map illustration draws counts before its mapping arrows.
- **Mark as read** gives a visible upward particle burst before the elastic card retraction. The synthesized pop, whoosh, and chime follow the burst, fold, and landing. Reduced motion folds immediately. Keep the animation in the shared [read card](src/web/components/read-card.jsx) so passages and problems behave alike.
- Both editions built. Chrome checks covered the walkthroughs, keyboard stepping, reduced motion, and 1100, 1440, and 1920 px layouts. All 16 Python examples paired with the lesson animations produced their displayed outputs. Narrow walkthroughs were also inspected at 640 px.

## Working in the repository

- Keep [track-content.json](src/data/track-content.json) frozen unless Prashant requests an edit to the original. Keep added templates and quest data separate. Treat [source/index.html](source/index.html) and [the-interview-grind.html](the-interview-grind.html) as read-only references.
- Make shared changes in shared components. Flag conflicts with the agreed design. Show a representative preview when visual direction is open, and wait for the build signal during collected review.
- Reuse the running Expo server when available. Build both editions for reader changes with `npm run build`. Verify affected routes, keyboard controls, reduced motion, and example output as applicable. Report any checks that could not run.
- Before signing off on layout or copy, inspect the opening and first card of every chapter page, topic group, and quest at 1100, 1440, and 1920 px in Chrome. Check image proportions, text and code sizing, spacing, diagrams, controls, tabs, and expanded examples for clipping, overlap, overflow, and excessive empty space. Keep captures outside the repository.

## Completed reader updates

- A lesson is complete when all its markable cards are read. Its filled node, name check, and 220 ms downward guide fill use the course control color. A section receives its check only after every lesson within it is complete. Navigation and selection do not change completion. Undo and Reset remove the corresponding progress. Reduced motion fills immediately.
- Web and offline editions built. Chrome checks covered ordered completion, navigation without marking, keyboard input, Back and Forward, Undo, Reset, reduced motion, and desktop layouts. [Course index](src/web/components/course-index.jsx) · [Read state](src/web/app/use-read-cards.js) · [Shared styles](src/web/styles/style.css)

## Course index progress follow-up

- Extract the guide, filled node, name check, and fill animation into a reusable React component. Keep completion derived from actual read marks. Do not make a separately maintained progress counter.
- Extend the green guide to the currently selected lesson, including Strings when it is selected. The selection may illuminate its path without adding a completion check or changing saved progress. Keep the dark selection pill.
- Preserve the existing filesystem-tree layout, label wrapping, keyboard order, pale upcoming branches, and the 220 ms completion animation. Verify selection changes separately from completion changes in Chrome.

- The chapter-ending artwork and bag sequence landed in `68c5c40` and `92063e5`. The latter also added the Valid Parentheses layout in the shared problem card.
- The shared chapter footer and Course index updates landed in `5f79a09`, including the held pointing cue, larger destination artwork, and centered **Back to track** control. The Course index is shared by chapters and both quests.
- The cursive Back link landed in `4d8f014`. The current version adds the shared control palette and faster, closely spaced ripples. See [Back link](src/web/components/back-link.jsx) and [shared styles](src/web/styles/style.css).
- Both editions built and passed Chrome checks at 1100, 1440, and 1920 px, including keyboard navigation, animation controls, and reduced motion. The Valid Parentheses examples stacked at 640 px. At 375 px, the pinned sidebar crowds the problem grid.

## Foundations warm-up handoff

- Keep **Python interview warm-up** optional and ahead of Lists. The separate **Trace a list**, **Shared lists**, and **Loop state** buttons move from an indexed write to two names for a list and then to a counter. Keep one concept visible at a time. Use worked Python, a hint, an answer, and a retry to support each concept. The final exercise returns a positive-reading count and checks an empty list. **Skip to Lists** reaches the next lesson. [Lesson content](src/data/first-program.js) · [Practice controls](src/web/features/first-program/first-program-passage.jsx)
- Preserve `#/village/first-program`, the `first-program-list-positions` read-card ID, and the five trace steps. The warm-up uses the shared code editor, walkthrough, and read card. At the screenshot’s 1424 × 767 CSS px viewport, the full **Loop state** card fits with its worked output open. The exercise solution expands in the reading stream. [Warm-up styles](src/web/features/first-program/first-program.css)

## Site header handoff

- Keep the name **The Interview Grind** on the overview, chapters, and quests. The reference image supplied the typography idea only. Use the shared [SiteHeader](src/web/components/site-header.jsx) and [header styles](src/web/components/site-header.css).
- Keep the three words on one baseline with clear gaps. Set “The” in light DM Sans, “Interview” in DM Sans Black Italic at up to about 41 px in the expanded desktop masthead, and “Grind” in Fraunces Italic. Use near-black ink on cream and reserve the original Back thread amber for the full stop. Only scrolling resizes the lettering.
- The [bundled fonts](src/web/public/fonts/) contain only the title glyphs. Preload them, reserve each word’s width while loading, and include the fonts and license in the offline edition. Keep Nunito Sans for the reader.
- At desktop widths the visible masthead shrinks from 68 px to 52 px over the first 120 px of scrolling and expands as the reader returns to the top. Reduced motion switches between those sizes immediately. Keep the masthead’s layout height steady during the animation. Leave 16 px between the current rule and the Back row or reader opening. Keep the overview’s 48 px opening space. Use `--topbar-height` and `--sticky-gap` for the pinned sidebar and section headings. Deep links account for the compact masthead before the scroll event. [Shared styles](src/web/styles/style.css) · [Reader navigation](src/web/app/use-reader-navigation.js)
- Keep the quest pause button clear of the first sticky heading. Its [bottom inset](src/web/styles/quest-scenes.css) includes the sticky gap plus 8 px for the focus outline.
- Keep motion on **Reset read progress**. Hover and keyboard focus turn a page as the arrow rewinds around the book. A successful reset briefly shows a checkmark and **Done**. Reduced motion shows the feedback immediately. At narrow widths shorten the visible label to **Reset** and keep the full accessible name.

## Code-copy audit handoff

- The shared [code editor](src/web/components/code-example.jsx) now has an always-visible **Copy** button that copies the active example's stored Python source verbatim. Its fallback writes the same source through the browser's copy command. Success and failure use motion-free live announcements and keep keyboard focus on the button. The [line-number gutter](src/web/styles/lesson-parts.css) is excluded from text selection and hidden from assistive technology.
- Desktop Chrome on macOS verified the system clipboard and fresh Python runs for the Branching Forest nested loop, both tabs of **Traverse a binary tree with DFS and BFS**, and the first non-tabbed Lists example. Checks covered mouse selection, keyboard activation, tab switching, reduced motion, both fallback cases, and total copy failure. Editor and tab geometry matched the earlier build at 1100, 1440, and 1920 px.
- `npm run build` passed for the web and offline editions. All 82 stored Python examples produced their declared output. The fix and rebuilt offline reader landed in `6e4cc65`. **P0 · Copying code** is marked **DONE**. [Reader audit](docs/reader-audit-2026-12-15.md#1-fix-these-first)

## Grid data type audit handoff

- The [Isles starter](src/data/chapter-lessons.js#L292) shows integer and string land checks in its existing passage. Before the fix, `[["1","0","1"]]` reached all three cells because Python treats `"0"` as true.
- The [shared #200 example override](src/data/problem-examples.json) checks starts and neighbors against `"1"` and scans the whole grid with one visited set shared across traversals. The existing example inset shows the same code in Isles, Blind 75, and NeetCode 150. The frozen source, card IDs, hash destinations, and saved steps were preserved.
- Python verified that the left traversal reaches one cell, the full scan counts two islands, and an all-water grid counts zero. The existing #200 examples returned `1` and `3`, and all 92 rendered Python editor examples matched their declared outputs during the grid fix. `npm run build` passed for both editions. Chrome verified the three #200 routes at 1100, 1440, and 1920 px, including keyboard expansion, history, and focus.
- The grid fix landed in `6e4cc65`. **P0 · Grid data type** is marked **DONE**. [Reader audit](docs/reader-audit-2026-12-15.md#1-fix-these-first)

## Current state · 2026-12-16

- The Compact layout, scroll-driven masthead, Foundations warm-up, code-copy and grid fixes, reader audit, and regenerated offline reader landed in `6e4cc65`. The **Missing requirement** row for #852 and **Narrow reading** remain open. The narrow header checks covered the title and Reset control. The pinned sidebar and problem layout still need a narrow-reading review. [Reader audit](docs/reader-audit-2026-12-15.md#1-fix-these-first)
- Before resuming #852, verify that the copying-code and primer changes are committed and that the working tree is clean. Inventory current placements and ask Prashant to approve the proposed Precision Ridge insertion before editing.
- `npm run build` passed for both editions. Chrome verified the masthead, deep-link focus, Back and Forward, keyboard walkthrough and reset controls, and reduced motion. The Compact layout review checked chapter and quest openings and first cards at 1100, 1440, and 1920 px, including expanded quest examples. All nine warm-up Python snippets produced their displayed output. The repo has no test script. [Offline reader](interview-grind-reader.html)

See the [design implementation](DESIGN.md), [curriculum routes and sources](docs/curriculum-inventory.md), [verification record](docs/verification.md), and [open work](PLAN.md).
