# The Interview Grind design

This file records the active reader's standing design decisions. [PLAN.md](PLAN.md) lists work still to do.

## Course and reading flow

The overview presents landmark chapters in curriculum order, with one native link per chapter. The visible chapter name labels the link, and the original cut-out artwork is decorative. Opening a chapter lands at its introduction. Python Village opens with Foundations below the description and landmark, and Lists selected in the course index. The course index opens Foundations, Toolkit, Practice, and Problems as separate subpages beneath the full Village header. A lesson link opens its containing subpage and lands at the lesson. The Village course index uses larger text than the reading copy and marks the current lesson with a rounded outline and filled background. On phones, the Course index disclosure provides the same links. The Problems subpage holds the three Village previews and the next-chapter bridge. The other preview chapters use one scrolling page with concepts before problems and a bridge at the end.

The course index and direct hash links reach chapter, group, lesson, problem, and walkthrough step destinations. Browser Back and Forward work. The destination heading receives visible focus. Returning to the overview focuses the landmark link for the chapter the reader just left. The reader supports a static site and a self-contained offline HTML file.

## Visual identity

Keep Nunito Sans, the original landmark artwork, a light-blue canvas, cool-white panels, a dark numbered Python editor, and mint for values in motion. Use small page gutters across desktop widths and constrain prose within the layout for readability. The introduction artwork sits beside its paragraphs on desktop. At narrower widths, the explanation, stage, and code reflow in reading order. Controls and code stay legible at phone width.

## Teaching and practice

Keep the stored curriculum wording, examples, links, hints, takeaways, IDs, and order. Each teaching passage keeps its explanation, runnable example, output, and walkthrough together. Examples give the reader a concrete action to predict, compare, or trace. A problem shows its own inputs and outputs. Hints reveal in their stored order, and the approach stays behind its reveal. Village read marks persist in the browser. Production completion, prerequisites, XP, and ranks are future work in PLAN.md.

## Motion and interaction

A walkthrough uses one fixed stage. It starts empty and introduces at most one item per forward step. A pending item can appear faintly without revealing its value. The diagram, caption, live values, and relevant Python line settle together. Lists traces `values[1:3]`, and Hashing counts `banana`. Back, Next, labelled timeline controls, arrow keys, Play, Pause, and Replay use the same state. Playback pauses off-screen and in a hidden tab, and reduced motion shows instant settled states.

Step explanations use a short, quiet fade and slight slide, about 240 ms with ease-out timing. Route changes cross-fade. Hover and press feedback is immediate. The interaction reference is [Algo Lab Hash Tables](https://byte-sized-algorithms.vercel.app/#/hash-tables/1), with this guide's own layout, colours, artwork, and content.

## Delivery checks

Build both reader editions and verify the changed flow through the browser. Check direct links, relevant keyboard controls, and reduced motion when motion or navigation changes. Inspect representative desktop and phone captures when layout changes. Confirm the offline file embeds its assets. Execute Python examples against displayed outputs when examples or their rendering change. Use an independent review for the work delivered. Avoid repeating broad checks that do not address a concrete risk.
