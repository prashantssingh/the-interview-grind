# Reader design

## Navigation

The desktop overview shows the nine landmarks in curriculum order with approved artwork, topic, and lesson and problem counts. Preserve the artwork’s proportions throughout the reader.

Python Village opens on Foundations with Lists selected. Toolkit, Practice, and Problems are separate Village pages. The other landmarks put named topic groups and problems in one reading stream. The Course index links to those same groups and their lessons. The end link advances to the next landmark or returns to the overview.

The sticky Course index keeps one ordered list of landmarks. The active landmark opens in place over 200 ms, with a warm gray header and borders above and below its group. Nested guides distinguish section branches from lesson links. The selected lesson switches immediately to an ink pill. Inactive branches stay out of the keyboard order.

Hash links reach chapters, sections, lessons, problems, and walkthrough steps. Browser Back and Forward follow those routes. Focus follows the destination heading or a folded card’s bar. Returning to the overview focuses the landmark the reader came from.

## Typography and layout

Use the No-Accent Minimal palette and bundled Nunito Sans. Use satin gold for difficulty stars and green for read checks and borders. Section headings are 30 px at weight 900, lesson headings are 22 px at weight 800, and passage and problem titles are 19 px. Keep the section icons and labels consistent across the reader. Style tokens and component sizes are defined in [style.css](src/web/styles/style.css) and [lesson-parts.css](src/web/styles/lesson-parts.css).

Lead each chapter page with a short introduction and a Things to know list on the left, with approved landmark art on the right. Group longer lesson openings by topic using their existing wording. Keep prose to about 65 characters per line where layout allows. Size teaching diagrams to their contents. Hashing Meadows uses a compact letter-count table and a mapping collision diagram. Those illustrations animate once on entry, and tree traversal numbers appear in visit order.

A passage pairs a three-fifths reading column with a two-fifths Python editor at equal height. Use a plain header for a single example and text tabs for comparisons. Keep pane height steady between tabs and preserve indentation, line numbers, and wrapped continuations. Put each Why dialog beside its example.

Use a bookmark link for recommended reading. End chapter lessons with a bordered Takeaway callout after the passages.

## Walkthroughs

A walkthrough uses one transport with Back and Next chevrons, a labeled Play, Pause, or Replay button, and passive progress segments. When the transport has focus, the arrow keys step. Playback pauses off-screen or in a hidden tab. Reduced motion shows settled manual steps and offers Restart.

A walkthrough starts before the first item is processed. In the tree and graph walkthroughs, the starting node is already queued and the visit list is empty. Each step updates the stage, caption, live values, and active code line together. Keep the output panel visible, fill it on the final step, and clear it on reset. Static examples show output immediately.

Stage items retain their introduction order. The Hashing Meadows walkthrough shows each string beside its live dictionary and highlights the active string as characters arrive. Hashing live values follow dictionary insertion order, and the Village Counter tab prints `most_common(2)` when complete. Cache shelf readout and final output follow the recency order of the Python examples.

## Practice and read progress

Display problem cards in two columns with white example insets. Fill two stars for Easy, three for Medium, four for Hard, and five for #42 Trapping Rain Water. Keep the LeetCode link and closed nudge at the foot of each problem. Village previews offer one nudge. Course problems reveal the stored nudges in order.

Place the bold, bordered **Mark as read** button at the bottom left of passages, practice prompts, and problems. A completed card folds over 200 ms to a muted title row with a green check, a heavier green top border, and Undo. The row and Undo restore the mounted card and its controls. Persist completion by card ID, including its saved walkthrough step, and migrate earlier Village lesson marks to their passage cards.
