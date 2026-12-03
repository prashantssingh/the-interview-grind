# The Interview Grind plan

The Interview Grind is a landmark-based Python interview-prep reader with a static build and a single-file offline edition. The game-styled track is frozen reference material. The Winter Arc and the PDF are separate projects.

## 1. Promote the reader and consolidate the specification

**Goal** — Make the Vite landmark reader the sole active product in the repository.

**Scope** — Root documentation, reader paths and commands, the retired navigation packet, historical captures, and research.

**Exclude** — The two frozen HTML editions, curriculum and lesson data, original artwork and fonts, and changes to the reader experience.

**Acceptance**

- A safety commit captures the starting files before removals. The cleanup has its own commit.
- The Vite source is in `source/reader/`. The only README is the root README, and its documented commands produce and identify both reader editions.
- DESIGN.md contains the current design and motion decisions. AGENTS.md marks history and preserves its curriculum freeze, stop table, and rank ladder verbatim. Active links point to existing files.
- The competing instructions and task packet are retired. Map and landmark captures and intact research are under `archive/`.
- Both original HTML files, the curriculum, and artwork and fonts match the safety commit byte for byte.

**Done** — Review the removed and relocated files, verify the preserved bytes, and run the documented build. Match the static and offline output hashes.

## 2. Put each sample stop on one scrolling page

**Goal** — Make every existing card reachable in the natural reading order and end the page with a next-lesson bridge.

**Scope** — Python Village first, then the existing Hashing Meadows and Two Pointer Foothills samples, their reader markup, index links, and layout.

**Exclude** — Additional curriculum cards for the samples, all other stops, rewritten lesson copy, changed problem examples, and production progress.

**Acceptance**

- Python Village displays all nine lesson cards in Foundations, Toolkit, and Practice order, followed by its three problem previews. Hashing Meadows and Two Pointer Foothills each display their existing concept and problem cards in that order.
- Chapter, group, and original lesson hashes land at the right headings. Moving by index keeps all cards on the page.
- At 390, 1440, and 2200 CSS pixels, each stop ends at a working next-lesson bridge. The space after it is at most half the viewport. At the end of the available samples the bridge returns to the track.
- A walkthrough player lives inside its concept card. Each step has a short purpose label. Problem examples show both the input and output on the card. Available hints reveal in order, and the approach stays behind its reveal. Existing locked preview controls stay disabled.
- Desktop uses the page gutters, and phone content fits and reflows in one column. Reduced motion keeps the same content order, links, and controls.

**Done** — Check all three stops at the specified widths, including reduced motion. Inspect the Village and a sample at each width in fresh captures.

## 3. Coordinate step motion and navigation

**Goal** — Make the Lists and Hashing walkthroughs teach each step through one synchronized stage.

**Scope** — The shared step player, route transitions, two Village walkthroughs, shared preview interactions, and Python line highlighting.

**Exclude** — New walkthrough lessons, changes to runnable examples or their expected outputs, and curriculum expansion.

**Acceptance**

- The diagram holds its position. Each forward step introduces at most one item from an empty start. The pending object is translucent, future items and values stay concealed, and values, caption, and code highlight settle together. Changing numeric values visibly transition.
- Step explanations enter with a short fade and slide of about 240 ms, ease-out. Route changes cross-fade. Interactive elements show immediate hover and press feedback.
- Back, Next, labelled timeline buttons, and left and right arrow keys use the same step state. A cold or refreshed step URL restores its named step. Existing lesson links and history work.
- Playback pauses in a hidden tab and with the stage off-screen, resumes on return, and lingers on each caption. Pause freezes an in-flight item. Replay starts from empty.
- With reduced motion, navigation and settled frames work without travel or fading.
- Before, mid-transition, and settled frames show at least three consecutive steps per demo. The step log accounts for the stage, explanation, code highlight, and live values of every step.

**Done** — Test both demos in the browser, including cold step links and reduced motion. Review motion evidence and resolve major defects.

## 4. Apply the shared reader design system

**Goal** — Apply the same visual vocabulary to the overview and all three existing chapter pages.

**Scope** — Shared CSS tokens and styles, Python editor theme, cards, navigation, stage, controls, typography, spacing, and artwork placement.

**Exclude** — New assets, curriculum and examples, production progress, and changes to the frozen game-styled editions.

**Acceptance**

- Shared CSS defines the light-blue canvas, cool-white surfaces, dark editor, mint live values, type scale, spacing scale, and card treatment. Chapter and lesson markup use these rules without local palette, type, or spacing overrides.
- The work retains Nunito Sans and original landmark art. Intro artwork sits beside its paragraphs on desktop. Adjacent lessons have consistent headings, spacing, example alignment, and treatment.
- The numbered Python editor and distinct Output block are readable, including at 390 CSS pixels. Controls and focus states remain usable without motion.
- All 22 Village examples execute and match the outputs displayed in the reader. Static and offline HTML have the same hash, and the offline page embeds fonts, artwork, and code with no external asset dependencies.

**Done** — Verify screenshots, execute and diff examples, check both outputs, and apply the independent review findings.

## 5. Deliver each reader chapter

### 5.1. Python Village

**Goal** — Deliver the complete Python Village chapter in the landmark reader.

**Scope** — The `#/village` route, its overview and course-index entry, the chapter’s original introduction and artwork, its stored cards, and its reader bridge.

**Exclude** — Other chapters’ contents, progress implementation, frozen curriculum data, and the two frozen original editions.

**Acceptance**

- This stop has exactly **9 concepts and 0 official problems**, matching `content/track-content.json` in order, with Concepts before Problems.
- The chapter preserves saved IDs, original teaching and problem copy, and all supplied examples, staged hints, links, and takeaways.
- Keep the three existing problem previews after the concepts and outside the chapter’s official problem count. Preserve all 22 runnable examples and both walkthroughs.
- The overview tile, course index, direct links, and final bridge reach the intended destinations on desktop and phone. Walkthroughs and navigation remain usable under reduced motion.

**Done** — Check card IDs and counts against the frozen data, verify the chapter and applicable demos in both reader outputs, and review desktop and phone captures independently.

### 5.2. Hashing Meadows

**Goal** — Deliver the complete Hashing Meadows chapter in the landmark reader.

**Scope** — The `#/meadows` route, its overview and course-index entry, the chapter’s original introduction and artwork, its stored cards, and its reader bridge.

**Exclude** — Other chapters’ contents, progress implementation, frozen curriculum data, and the two frozen original editions.

**Acceptance**

- This stop has exactly **2 concepts and 13 official problems**, matching `content/track-content.json` in order, with Concepts before Problems.
- The chapter preserves saved IDs, original teaching and problem copy, and all supplied examples, staged hints, links, and takeaways.
- Connect this stop’s existing teaching demos to the shared player where the curriculum provides them.
- The overview tile, course index, direct links, and final bridge reach the intended destinations on desktop and phone. Walkthroughs and navigation remain usable under reduced motion.

**Done** — Check card IDs and counts against the frozen data, verify the chapter and applicable demos in both reader outputs, and review desktop and phone captures independently.

### 5.3. Two Pointer Foothills

**Goal** — Deliver the complete Two Pointer Foothills chapter in the landmark reader.

**Scope** — The `#/foothills` route, its overview and course-index entry, the chapter’s original introduction and artwork, its stored cards, and its reader bridge.

**Exclude** — Other chapters’ contents, progress implementation, frozen curriculum data, and the two frozen original editions.

**Acceptance**

- This stop has exactly **2 concepts and 14 official problems**, matching `content/track-content.json` in order, with Concepts before Problems.
- The chapter preserves saved IDs, original teaching and problem copy, and all supplied examples, staged hints, links, and takeaways.
- Connect this stop’s existing teaching demos to the shared player where the curriculum provides them.
- The overview tile, course index, direct links, and final bridge reach the intended destinations on desktop and phone. Walkthroughs and navigation remain usable under reduced motion.

**Done** — Check card IDs and counts against the frozen data, verify the chapter and applicable demos in both reader outputs, and review desktop and phone captures independently.

### 5.4. The Chainwood

**Goal** — Deliver the complete The Chainwood chapter in the landmark reader.

**Scope** — The `#/chainwood` route, its overview and course-index entry, the chapter’s original introduction and artwork, its stored cards, and its reader bridge.

**Exclude** — Other chapters’ contents, progress implementation, frozen curriculum data, and the two frozen original editions.

**Acceptance**

- This stop has exactly **2 concepts and 10 official problems**, matching `content/track-content.json` in order, with Concepts before Problems.
- The chapter preserves saved IDs, original teaching and problem copy, and all supplied examples, staged hints, links, and takeaways.
- Connect this stop’s existing teaching demos to the shared player where the curriculum provides them.
- The overview tile, course index, direct links, and final bridge reach the intended destinations on desktop and phone. Walkthroughs and navigation remain usable under reduced motion.

**Done** — Check card IDs and counts against the frozen data, verify the chapter and applicable demos in both reader outputs, and review desktop and phone captures independently.

### 5.5. The Branching Forest

**Goal** — Deliver the complete The Branching Forest chapter in the landmark reader.

**Scope** — The `#/forest` route, its overview and course-index entry, the chapter’s original introduction and artwork, its stored cards, and its reader bridge.

**Exclude** — Other chapters’ contents, progress implementation, frozen curriculum data, and the two frozen original editions.

**Acceptance**

- This stop has exactly **2 concepts and 12 official problems**, matching `content/track-content.json` in order, with Concepts before Problems.
- The chapter preserves saved IDs, original teaching and problem copy, and all supplied examples, staged hints, links, and takeaways.
- Connect this stop’s existing teaching demos to the shared player where the curriculum provides them.
- The overview tile, course index, direct links, and final bridge reach the intended destinations on desktop and phone. Walkthroughs and navigation remain usable under reduced motion.

**Done** — Check card IDs and counts against the frozen data, verify the chapter and applicable demos in both reader outputs, and review desktop and phone captures independently.

### 5.6. The Flooded Isles

**Goal** — Deliver the complete The Flooded Isles chapter in the landmark reader.

**Scope** — The `#/isles` route, its overview and course-index entry, the chapter’s original introduction and artwork, its stored cards, and its reader bridge.

**Exclude** — Other chapters’ contents, progress implementation, frozen curriculum data, and the two frozen original editions.

**Acceptance**

- This stop has exactly **1 concept and 6 official problems**, matching `content/track-content.json` in order, with Concepts before Problems.
- The chapter preserves saved IDs, original teaching and problem copy, and all supplied examples, staged hints, links, and takeaways.
- Connect this stop’s existing teaching demos to the shared player where the curriculum provides them.
- The overview tile, course index, direct links, and final bridge reach the intended destinations on desktop and phone. Walkthroughs and navigation remain usable under reduced motion.

**Done** — Check card IDs and counts against the frozen data, verify the chapter and applicable demos in both reader outputs, and review desktop and phone captures independently.

### 5.7. Heap Highlands

**Goal** — Deliver the complete Heap Highlands chapter in the landmark reader.

**Scope** — The `#/highlands` route, its overview and course-index entry, the chapter’s original introduction and artwork, its stored cards, and its reader bridge.

**Exclude** — Other chapters’ contents, progress implementation, frozen curriculum data, and the two frozen original editions.

**Acceptance**

- This stop has exactly **2 concepts and 9 official problems**, matching `content/track-content.json` in order, with Concepts before Problems.
- The chapter preserves saved IDs, original teaching and problem copy, and all supplied examples, staged hints, links, and takeaways.
- Connect this stop’s existing teaching demos to the shared player where the curriculum provides them.
- The overview tile, course index, direct links, and final bridge reach the intended destinations on desktop and phone. Walkthroughs and navigation remain usable under reduced motion.

**Done** — Check card IDs and counts against the frozen data, verify the chapter and applicable demos in both reader outputs, and review desktop and phone captures independently.

### 5.8. Precision Ridge

**Goal** — Deliver the complete Precision Ridge chapter in the landmark reader.

**Scope** — The `#/ridge` route, its overview and course-index entry, the chapter’s original introduction and artwork, its stored cards, and its reader bridge.

**Exclude** — Other chapters’ contents, progress implementation, frozen curriculum data, and the two frozen original editions.

**Acceptance**

- This stop has exactly **2 concepts and 9 official problems**, matching `content/track-content.json` in order, with Concepts before Problems.
- The chapter preserves saved IDs, original teaching and problem copy, and all supplied examples, staged hints, links, and takeaways.
- Connect this stop’s existing teaching demos to the shared player where the curriculum provides them.
- The overview tile, course index, direct links, and final bridge reach the intended destinations on desktop and phone. Walkthroughs and navigation remain usable under reduced motion.

**Done** — Check card IDs and counts against the frozen data, verify the chapter and applicable demos in both reader outputs, and review desktop and phone captures independently.

### 5.9. Algorithmic Mountains

**Goal** — Deliver the complete Algorithmic Mountains chapter in the landmark reader.

**Scope** — The `#/mountains` route, its overview and course-index entry, the chapter’s original introduction and artwork, its stored cards, and its reader bridge.

**Exclude** — Other chapters’ contents, progress implementation, frozen curriculum data, and the two frozen original editions.

**Acceptance**

- This stop has exactly **3 concepts and 8 official problems**, matching `content/track-content.json` in order, with Concepts before Problems.
- The chapter preserves saved IDs, original teaching and problem copy, and all supplied examples, staged hints, links, and takeaways.
- Give #42 Trapping Rain Water the original boss treatment. Keep the 0-XP stretch concept and its two Hard references.
- The overview tile, course index, direct links, and final bridge reach the intended destinations on desktop and phone. Walkthroughs and navigation remain usable under reduced motion.

**Done** — Check card IDs and counts against the frozen data, verify the chapter and applicable demos in both reader outputs, and review desktop and phone captures independently.

## 6. Show and persist learner progress

**Goal** — Carry the frozen prerequisite chain, XP, and ranks into the full reader and show them where the learner reads.

**Scope** — The reader’s persistent header and progress detail, course index, concept and problem completion actions, chapter routing for prerequisite links, and browser-local progress state.

**Exclude** — Travellers, ranks as dances, game controls, curriculum changes, hosted accounts, and the frozen editions.

**Acceptance**

- Maintain one ordered chain through all nine stops, with concepts before problems in each stop. The first card is actionable. An uncleared prerequisite locks the next card. Its only live control jumps to the named immediate prerequisite, opens the correct chapter, and focuses the card. Problem hints and outbound links respect locks.
- Existing read marks in cards and the course index are retained and carried into local progress. Completing and undoing a card is explicit and idempotent. Undo keeps later saved completions but disables further progression through a gap until the prerequisite is restored. Only official curriculum IDs award their exact configured XP once. Previews award zero.
- The persistent reader header shows current rank and name, earned XP out of **1,460 XP**, and completed cards out of **106** on the overview and all chapter pages at phone and desktop widths. Its progress detail lists completed cards and earned XP by stop. The course index mirrors per-card state.
- Rank thresholds are **E Novice 0**, **D Apprentice 220**, **C Adept 500**, **B Specialist 800**, **A Expert 1,050**, and **S Interview-Ready 1,320**. Rank changes immediately when a completion or undo crosses a threshold. The final state earns exactly 1,460 XP.
- Reload and offline use preserve local progress within the browser’s available storage. Reduced motion retains the same feedback and state.

**Done** — Verify the chain through all 106 cards, each rank boundary, locks and focus across chapters, undo at an earlier prerequisite, and progress persistence in both reader outputs.

## 7. Surface recent interview problems

**Goal** — Make the previously requested recent interview problems discoverable from the landmark overview.

**Scope** — One overview entry and a technique-grouped reader index of existing recent-season cards and linked side quests, after chapter and progress delivery.

**Exclude** — New problems, duplicated XP awards, changed curriculum tags, unsupported recency claims, and the frozen editions.

**Acceptance**

- The entry is available from the track overview and reaches each source problem by chapter and technique. It uses the existing stored problem cards, metadata, or links as appropriate.
- Dates or seasons displayed are supported by the stored source. The entry uses “Recent interview problems” wherever a narrower date window lacks evidence.
- The index and links work on desktop, on phone, and with reduced motion.

**Done** — Check the entries and sources against the frozen curriculum and verify navigation in both reader editions.

## Parked

- The Winter Arc hub.
- The PDF edition’s problem-presentation fix.
