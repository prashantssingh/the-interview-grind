# The Interview Grind design

## Course and reading flow

The desktop overview links directly to the nine chapters in curriculum order. Each card shows the approved landmark artwork, chapter name, topic, and lesson and problem counts. Preserve the artwork’s proportions on overview cards and chapter headers. Keep chapter prose at or below 65 characters per line where layout allows.

Python Village opens on Foundations with Lists selected. Foundations, Toolkit, Practice, and Problems each have a subpage under the Village header. The Problems subpage contains three previews and the next-chapter bridge. The other chapters have a continuous lesson stream with concepts before problems and a bridge at the end. Advance through scrolling and the Course index.

The Course index is one white card with its book icon. The nine stops stay in curriculum order. The active stop has a warm grey row with borders above and below its expanded group. Its branch list expands in place over 200 ms. Section links are branches, lesson links are leaves, and Problems is the last branch. Each level adds a 12 px margin and 16 px padding. The 1.5 px guides end at each group’s last row. The selected lesson has an ink pill with warm off-white text. Use title case and weights of 800 for 16 px stops, 800 for 14 px sections, and 600 for 13 px lessons.

Direct hash links reach chapters, sections, lessons, problems, and walkthrough steps. Browser Back and Forward follow those routes. Focus the destination heading or a folded card’s bar. Returning to the overview focuses the chapter link the reader just left.

## No-Accent Minimal

Use Nunito Sans, one shared palette, and the same card treatment throughout the reader. Difficulty stars use satin gold. The read border and check use green.

| Surface or role | Color |
| --- | --- |
| Page | `#F7F5F2` |
| Cards and panels | `#FFFFFF` |
| Border | `#C9BCA5` |
| Ink and secondary text | `#111110` and `#45423C` |
| Labels and quiet text | `#5A564E` and `#6E6A5F` |
| Highlight, hover, and selected-row wash | `#EFECE6` |
| Walkthrough stage and tree guides | `#FBFAF7` and `#D8CFBB` |
| Read border and check | `#557C46` |

Use 1 px borders for passage cards and panels and 2 px borders for problem cards. Card corners are 18 px, code panels 12 px, stages and example insets 10 px, and small controls 6–8 px at the default root size. Use the shared card shadow `0 1px 2px rgba(20,19,17,.06), 0 8px 22px rgba(20,19,17,.06)`. Highlight key sentences and inline code with the shared wash and ink. Hover and selection transitions run for 160 ms with ease.

Use matching ink icons at the section headings. Foundations gets a sprout, Toolkit a wrench, Practice a target, Concepts a lightbulb, and Problems a flag. Match their stroke and scale when adding a new section.

## Passages and code

Group longer chapter and concept introductions by topic using the existing prose. At the default root size, use 30 px section headings at weight 900, 22 px concept headings at weight 800, 19 px passage and problem titles, and 16 px reading copy. Keep teaching diagrams sized to their contents. The Hashing Meadows opening pairs a compact letter-count table with a mapping collision diagram. These illustrations animate once on entry, and tree traversal numbers appear in visit order. A passage pair uses a 3/5 copy column and a 2/5 Python column at equal height. Keep the 10 px column gap, editor inset, and gap between consecutive cards. The sticky Course index and section heading sit 12 px below the site header.

Size interactive components and their labels in rem on the 16 px root. Use the 0.25rem spacing scale for component spacing and keep hairline rules in pixels. Use 0.75rem for editor monospace and labels. Preserve indentation, the line-number gutter, and indented continuations on wrapped lines.

The editor uses `#101010` with a `#1A1A18` header and a right-aligned language label. Output uses `#171716` with a `#2A2A27` hairline above it. The active line is `#1E1E1C`. Use `#8A867C` for editor labels and `#5A564E` for line numbers. Syntax uses `#EDEDEA` for plain text, white at weight 600 for keywords, `#D8D5CC` for functions and strings, and `#B9B5AA` for numbers and literals.

Use a plain header for one example. For comparisons, put 0.875rem text tabs within the header with 0.5rem vertical padding, quiet gray inactive text, and a 2.5 px `#EDEDEA` underline beneath the active tab. Keep pane height steady through tab switches.

## Walkthroughs

A passage with step data gets a stage and one transport. Back and Next use chevrons around a labeled Play, Pause, or Replay button. The transport drives a single state, with passive step segments and a step label. Arrow keys step when focus is in the transport. A static passage shows its final code output directly.

A walkthrough starts empty, introduces at most one item per forward step, and updates the stage, caption, live values, and active code line together. Keep the OUTPUT label and inset visible throughout. Write the result into the inset on the final step and clear it on reset. Use at least 2.75rem tiles, 0.5rem gaps, and 1rem values. Transport buttons are at least 2.5rem square, icons are at least 1.125rem, captions and step labels use 0.875rem, and other stage labels are at least 0.75rem.

Keep items in introduction order across steps and tabs. Hashing keeps the dictionary order in the stage and live readout. The Counter example’s final console shows the result of `most_common(2)`. The cache tiles also stay in introduction order, while the shelf readout and final console preserve the recency order produced by the Python examples. The existing captions describe that recency behavior.

Playback pauses off-screen and in a hidden tab. Captions linger between steps. With reduced motion, manual steps show the settled state immediately.

## Reading and practice

Keep curriculum copy, IDs, examples, links, hints, takeaways, and order. Put anchored Why dialogs next to the examples they explain. Use a quiet 13 px trigger with a question mark.

Use two columns for problem cards. Each card preserves its own statement and examples, with white example insets. Put five 17 px stars on the Problem tag row with a 1 px gap. Fill two for Easy, three for Medium, four for Hard, and five for #42 Trapping Rain Water. Filled stars use the satin-gold gradient from `#F2DFA6` through `#D9B84A` at 45% to `#A37E1D`, with a `#8A6D1F` outline. Empty stars use `#E0D7BE` with a `#C9BCA5` outline. Both outlines are 1.1 px. Keep the LeetCode link and closed-by-default nudge at the card foot. Village previews reveal one nudge. Official problems reveal stored nudges one at a time.

Place a bold Mark as read button with a 2 px border at the bottom left of passage, practice-prompt, and problem cards. A read card folds to a one-line title, check, and Undo control with a 200 ms ease transition. Use a slightly muted surface and title, a green check, and a 3 px green top border to show completion. Clicking the bar or Undo restores the mounted card and its local controls. Keep read marks by card ID across navigation and reload, including the step saved when a demo is folded. Migrate old Village lesson marks to their passage cards. Use these read marks as the reader’s progress state. Keep legacy XP, levels, and ranks in the frozen source and game references.

## Delivery checks

Use the desktop-only working agreement in [AGENTS.md](AGENTS.md) and the check record in [docs/verification.md](docs/verification.md). Verify affected routes and keyboard controls when behavior changes. Check reduced motion when new motion is introduced. Verify example output when its code or output handling changes.
