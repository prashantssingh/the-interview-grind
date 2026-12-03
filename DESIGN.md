# The Interview Grind design

## Course and navigation

The landmark overview shows the available chapters in curriculum order, with one native link per landmark. Each link names its chapter. The original cut-outs illustrate the links and are decorative for assistive technology. The overview uses three columns when space allows and one column on phones.

Opening a stop lands at its introduction. The desktop course index links to stops, sections, and lessons. On phones the reader uses one reading column and offers a clear return to the track. Hash links support the static site, offline file, and browser history. Focus follows the destination heading and returns to the originating tile on the overview. Focus is visible for keyboard navigation.

Each stop is one scrolling page. Concept cards appear before problem cards, in curriculum order. In Python Village, Foundations contains Lists, Grids, Strings, and Defaults. Toolkit contains Hashing, Idioms, and Shortcuts. Practice contains Fluency and Review. These sections are anchors in the same page, and the index jumps to them. The next-lesson bridge is the final element on each stop page. Its bottom sits within half a viewport of the document end.

## Layout and visual system

The header and desktop reader fill the browser width with shared page gutters. Prose has a readable line length within the grid. The introduction uses complete paragraphs ordered by idea, with the untouched landmark beside them beneath the title. A soft light sits behind the landmark. Any floating motion is low and stops under reduced motion.

Nunito Sans is the reader typeface. CSS owns the shared palette, type scale, spacing scale, and card treatment. Use a light-blue canvas, cool-white surfaces, dark Python editor panels, and mint for live values. Python panels use a numbered monospace gutter, indentation, syntax highlighting, and a named Output block. Keep every line and its output legible. On wide screens, explanation, stage, and code can share a row. At narrower widths they reflow in reading order. Align nearby example panels to the same code column when the grid has space.

## Teaching and practice

Keep the original curriculum, examples, hints, takeaways, and lesson IDs. The narrator speaks in full sentences and gives the learner a concrete task to predict, compare, or trace. Give each idea a short name. Keep the explanation, runnable example, output, and any walkthrough together in the card. Use teal for important inline Python expressions and bold blue for the few rules worth remembering. Existing sample read marks work from the card and course index and persist in the browser.

A problem shows its own inputs and outputs on its face. Show the stored hints only on request in their original stages and keep the approach off the face. Python Village keeps the three existing previews for Valid Anagram, Reverse Words in a String III, and Merge Sorted Array. Those previews are outside Village’s official problem count. Full chapter coverage and production progress follow PLAN.md, including the global prerequisite chain, XP, ranks, and original boss treatment for Trapping Rain Water.

## Motion

A walkthrough lives in its concept card. One fixed stage coordinates the diagram, explanation, code highlight, and live values on each step. Upcoming pieces are translucent placeholders without future values. Items travel one by one into the initially empty structure. Values and the code line update with the arrival, and changed numbers visibly transition. Lists traces exactly `values[1:3]`. Hashing counts the same `banana` input as its Python example. Captions linger during playback.

Back, Next, short labelled timeline buttons, and the arrow keys share a step player. A step address extends the lesson hash, for example `#/village/hashing-dojo/step/3`. Opening or refreshing that address restores the named step. Earlier chapter, section, and lesson hashes remain valid. Playback pauses when the stage leaves the viewport or the document is hidden and resumes on return. Pause freezes pending motion. Replay starts empty.

Step explanations enter with a roughly 240 ms ease-out fade and slight slide. Route changes cross-fade, navigation responds immediately to hover and press, and reduced motion presents still steps without travel or fades. Hash Tables and Arrays in Algo Lab supply the mechanical reference for these interactions. [Algo Lab Hash Tables](https://byte-sized-algorithms.vercel.app/#/hash-tables/1)

## Deliverables and verification

The Vite build supplies a static page and the same self-contained offline file, with local fonts, original artwork, code, and teaching content embedded. Check both editions, preserve the frozen files byte-for-byte, and verify the offline file has no external asset dependencies. Verify representative desktop, wide desktop, and phone states, direct links, keyboard interaction, reduced motion, and representative motion frames. Execute Python examples against their displayed output and favor browser assertions for repeat checks.
