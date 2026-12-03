# Motion in The Interview Grind

I stepped through Hash Tables, Collision Handling, and Arrays in Chrome with Next, Back, and the arrow keys. The diagram stayed in place while the explanation, diagram values, and numbered timeline changed. Arrays also moved the pseudocode highlight and cost emphasis, and used translucent pieces to signal pending changes. The explanation entered with a short fade and slide. The reference stores its step in the URL. [Algo Lab](https://byte-sized-algorithms.vercel.app/#/hash-tables/1)

- In `main.js`, `render` replaces the reader on chapter changes and jumps to anchors. `selectVillageGroup` switches groups immediately. `courseIndex` has a static branch rail that can carry the selection between existing stops.
- In `main.js`, `villageCopy` shows every passage and finished example together. `problemCard` shows all example inputs and outputs together. `python-editor.js` highlights Python syntax and has no step highlight.
- In `village-demos.js`, Lists and Hashing already update their diagrams and counts with a Web Animations API token flight. Their controls do not advance the surrounding example. In `style.css`, several links and buttons already have hover styles, with no shared press treatment.

## Motion system

Reuse the browser-native approach already in `village-demos.js` and `style.css`. Use Web Animations for 240 ms ease-out step cross-fades and a 700 ms ease-in-out stroke along the existing Village index rail. Use the native View Transition API for route cross-fades, with a Web Animations fallback. Keep the index and landmarks in place during Village selection, and use the existing read and prerequisite states for study progress. Add immediate hover and press feedback and turn off fades and travel under reduced motion.

Show the existing passages, example lines, walkthrough frames, and drill prompts in order. Use Back, Next, a numbered timeline, and arrow keys within each card. Update the visible values, caption, and applicable code highlight together. Use faint empty slots to preview upcoming values without exposing answers. Existing problem previews share a page and each has its own timeline. Prose-only passages and drills retain their existing text. Step position stays local to the card.
