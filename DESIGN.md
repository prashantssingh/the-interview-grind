# The Interview Grind design

This file records the standing design decisions for the desktop reader. [PLAN.md](PLAN.md) lists work still to do.

## Course and reading flow

The overview presents landmark chapters in curriculum order, with one direct link per chapter. Each card shows the original landmark artwork, chapter name, topic, and lesson and problem counts. Opening a chapter lands at its introduction and selects its first lesson in the course index. Python Village opens with Foundations and Lists selected. Its course index opens Foundations, Toolkit, Practice, and Problems as separate subpages beneath the full Village header. The Problems subpage holds the three Village previews and the next-chapter bridge. The other chapters use one scrolling page with concepts before problems and a bridge at the end.

Use the same course index across all nine stops. Set the index heading and links in 18 px Nunito Sans with a 1.3 line height. Group lesson links beneath their section heading, indent them one level, and use short, recognizable link labels. Mark the current lesson with a rounded outline and filled background. Keep section links in the index so the chapter introduction is a continuous block of title and prose.

The course index and direct hash links reach chapter, group, lesson, problem, and walkthrough step destinations. Browser Back and Forward work. The destination heading receives visible focus. Returning to the overview focuses the landmark link for the chapter the reader just left. The web reader supports a static site and a self-contained offline HTML file.

## Visual identity

Use Nunito Sans, a warm neutral canvas, ivory panels, a charcoal numbered Python editor, and mint for values in motion. Share the palette, outlined index, branch-marked section headings, and inset passage cards across the track. Show the original landmark art beside each chapter introduction. Preserve the art’s natural proportions on chapter cards and headers. The course index uses text, and lesson diagrams illustrate teaching concepts. Use small desktop page gutters and constrain chapter prose to 65 characters per line. The active [Branching Forest lesson](interview-grind-reader.html#/forest/recursion-pitfall) shows the shared layout and the tree traversal diagram.

Start each concept in the scrolling chapters with a divider and an open introduction. Put the title and curriculum prose above the passage cards and group them in the same lesson. Pair the opening with a small visual that illustrates the specific idea. The Python example and any step-by-step teaching demo stay together inside the relevant passage.

Use the accepted Hashing passage pair for desktop examples. Its content card occupies three fifths and its Python panel two fifths, with a 10 px gap and a shared height. A single outlined card encloses each passage pair across the full reading column. The editor sits 10 px inside the outline, and consecutive passage cards have a 10 px gap. Align section headings, concept dividers, and cards on the same left edge. Use 16 px reading copy, 19 px passage and problem titles, and a larger type size for concept and section headings. Keep the site header visible while scrolling with 12 px of clearance above the sticky index and section heading.

## Teaching and practice

Keep the stored curriculum wording, examples, links, hints, takeaways, IDs, and order. Each teaching passage keeps its runnable example, output, and walkthrough together. Keep essential rules and explanations in the passage. Place the anchored Why dialog beside the example it explains. Its 13 px trigger uses a small question mark and quiet styling.

Use an 11.5 px monospace face in the Python editor, a separate line-number gutter, restrained syntax color, and clear spacing above output. Preserve Python indentation and indent wrapped continuations so they can be distinguished from new statements. Use a plain strip for a single code example and stable-height tabs for a comparison. Examples give the reader a concrete action to predict, compare, or trace. Put problems in two-column rows with their own statements and examples. Their LeetCode links and nudge controls sit at the bottom of the cards. Village previews expose the first nudge and official problems reveal the stored nudges one by one. Village read marks persist in the browser. Production completion, prerequisites, XP awards, and ranks are future work in PLAN.md.

## Motion and interaction

A walkthrough starts empty and introduces at most one item per forward step. The diagram, caption, live values, relevant Python line, and output settle together. Lists traces `values[1:3]`, and Hashing counts `banana`. Back, Play, Next, and Replay use the same walkthrough state. With reduced motion enabled, stepping shows the settled frame immediately.

The browser edition uses a fixed stage, a pending item, segment progress, and arrow-key controls. Playback pauses off-screen and in a hidden tab. Step explanations use a short fade and slight slide, about 240 ms with ease-out timing. Route changes cross-fade. Hover and press feedback is immediate. The interaction reference is [Algo Lab Hash Tables](https://byte-sized-algorithms.vercel.app/#/hash-tables/1), with this guide's own layout, colours, and content.

## Delivery checks

Build both reader editions and verify the changed flow through the browser. Check direct links, relevant keyboard controls, and reduced motion when motion or navigation changes. Inspect representative desktop views when layout changes. Keep verification captures outside the repository. For a shared chapter change, compare Python Village beside a scrolling chapter, then check the index typography, heading hierarchy, spacing, and intro width across all affected stops. For spacing changes, also inspect the scrolled state with consecutive passages visible. Measure sticky-header clearance, editor inset, and the gap between passage cards. Also inspect a transport close-up and compare the button boxes, icon centers, gaps, and caption fit across demos and playback states. Confirm the offline file embeds its assets. Execute Python examples against displayed outputs when examples or their rendering change. Use an independent review for the work delivered. Avoid repeating broad checks that do not address a concrete risk.
