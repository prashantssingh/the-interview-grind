# AGENTS.md — The Interview Grind

The complete record of this project: what it is, what was built, every decision that shaped it, and the rules any future work on it must follow. If you are an agent picking this up cold, read this whole file before touching anything.

For the next agent, the [current handoff](tasks/landmark-navigation/README.md#current-handoff) identifies the live prototype, the decisions from Prashant's latest review, the source and build workflow, and the work still awaiting direction. Use it to resolve chronology when an earlier design note describes a retired layout.

## What this is

**The Interview Grind** is a single-page, game-styled study track that walks Prashant through Python LeetCode interview preparation as a journey along a road: nine named stops on a vertical map, each stop teaching its concepts first and then setting its problems, with XP, ranks, a travelling avatar, and a final boss.

- It is one track inside a planned larger page, **The Winter Arc**, which will eventually hold many tracks as territories on one world map. The Winter Arc hub has NOT been built yet; this track is its first territory. (Decided Dec 2, 2026.)
- The track lives as a hosted page (artifact slug `python-level-up-track` — the slug is historical and was never renamed) and as a standalone single-file HTML export.
- It serves the Senior SWE Interview Refresh goal (goal ID `goal_d711b607d063`, workspace `~/workspace/goals/senior-swe-interview-refresh/`).

## Naming history

1. Built Nov 28, 2026 as the **Python Level-Up Track**.
2. Renamed Nov 30–Dec 2 at Prashant's instruction ("I don't like python level up, it's more like interview prep") to **Python Interview Prep — Winter Arc Edition**, packaged as "Track 01 · The Winter Arc".
3. Renamed Dec 2, 2026 to its final name, **The Interview Grind**, chosen by Prashant from a list of LeetCode-flavoured names. "The Winter Arc" was reassigned at the same time: it is the name of the future multi-track umbrella page, not of this track.

## The content (frozen — do not change without his explicit instruction)

The curriculum was frozen on Nov 28, 2026 and has been preserved exactly through every redesign since.

- **Spine:** the must-do list from LeetCode Discuss post 449135 — **28 Easy + 41 Medium**, each problem exactly once — plus labelled 2025–26 "CURRENTLY HOT" additions.
- **Cards:** 81 problem cards (the 80 frozen problems, with #42 Trapping Rain Water standing as its own 81st card — see the reconciliation note below), 25 concept cards, every problem carrying its LeetCode link, its own examples (input → output), three staged hints behind a reveal, and a notebook takeaway.
- **Total XP: exactly 1,460.** XP values: Easy 10, Medium 20, Hard 50, concepts 5 in the prototype scale — the shipped page's per-card XP is whatever `content/track-content.json` says; the 1,460 total and the rank ladder are the invariant.
- **Reconciliation (Nov 30, 2026):** the old page had a standalone 50 XP "Final Gauntlet" card holding the two Hard stretches. In the final form, #42 became the 81st quest card (50 XP, boss treatment, Algorithmic Mountains), and the gauntlet's two Hards survive on a 0-XP concept card in the same stop. Total XP and the ladder were left untouched.
- **The only Hards** are #42 Trapping Rain Water and #4 Median of Two Sorted Arrays, both final stretches.

### The nine stops, in road order

| # | Stop | Level | Quests | Concepts |
|---|------|-------|--------|----------|
| 1 | Python Village | Level 0 · Pre-Training Dojo | 0 | 9 |
| 2 | Hashing Meadows | Level 1 · Strings & Hashing | 13 | 2 |
| 3 | Two Pointer Foothills | Level 2 · Arrays & Two Pointers | 14 | 2 |
| 4 | The Chainwood | Level 3 · Stacks & Linked Lists | 10 | 2 |
| 5 | The Branching Forest | Level 4 · Trees & BST | 12 | 2 |
| 6 | The Flooded Isles | Level 5 · Graphs & Grids | 6 | 1 |
| 7 | Heap Highlands | Level 6 · Heaps, Intervals & Greedy | 9 | 2 |
| 8 | Precision Ridge | Level 7 · Binary Search, Sliding Window & Bits | 9 | 2 |
| 9 | Algorithmic Mountains | Level 8 · Backtracking, DP & Design | 8 | 3 |

### The rank ladder (by total XP)

| Rank | Name | From |
|------|------|------|
| E | Novice | 0 XP |
| D | Apprentice | 220 XP |
| C | Adept | 500 XP |
| B | Specialist | 800 XP |
| A | Expert | 1,050 XP |
| S | Interview-Ready | 1,320 XP |

140 XP sit beyond the top threshold, so Rank S is reached before the road ends.

## How the page works

- **Map:** a vertical road on the artwork's teal terrain, feathering into the page's indigo at its edges. A calm, near-straight dirt track runs door to door (out of each landmark's door/gate to the next), with soft irregular edges, stepping stones and footprints. Stop names sit beneath their landmarks and never touch the track.
- **Current position:** the stop you are on is marked by its landmark hovering — a low bob of a few pixels just above its ground shadow — with the retro traveller standing at its door. No rings, circles, or halos. Clearing a stop's last item advances the position.
- **Ribbon:** when a stop is open, the map collapses to a slim parchment ribbon. The current stop's landmark pops OUT of the ribbon (bare artwork, scaled up, overflowing the strip; a soft glow directly behind the art is the only addition — never a frame, tab, or container). The connector is a dotted line passing behind the landmarks at their bases. Resting icons stay clearly visible. The current stop's XP line leaves the ribbon and appears on the page beside the open stop's description; the other stops keep their XP lines in the ribbon. The miniature traveller stands at the current landmark's bottom left. Ribbon stops are clickable; tapping the ribbon body reopens the full map. There is no "Full map" button. On phone widths the ribbon uses short stop names (Village, Meadows, Foothills…) so every label stays readable.
- **Panels:** one stop open at a time. The page header rewrites itself to describe the opened stop, in that stop's own words. Inside a panel: Concepts first, then Problems, under those plain headers and no others.
- **Cards:** problems are presented LeetCode-style — title, difficulty, the problem's own examples. The approach NEVER appears on a card's face. Hints live behind a staged reveal ("Reveal a hint" → idea → shape), flat inside the card with no pop-out shadow. Every card carries a CONCEPT or PROBLEM tag in its top-right corner. Cleared cards offer "Undo — mark as not done".
- **The chain:** one global prerequisite chain runs concepts-before-problems and stop-by-stop in road order. A locked card shows one short tappable lock note ("First: X →") that jumps to its prerequisite — and that link is the ONLY live element on a locked card; its hint button is disabled too.
- **The boss:** #42 Trapping Rain Water is a boss card, not a recoloured normal card: near-black arena interior, double gold frame with corner rivets, a drawn gold Northstar medallion beside its title, a threat meter (five red pips and a segmented bar, "The steepest wall on this road."), dark example panels, and a hazard-chevron strip along its bottom edge.
- **Profile:** a permanent profile chip (top left) shows the frameless traveller, current rank, and the XP bar (royal blue #5B8CFF, never cyan). Tapping it opens the **Traveller's record**: the large frameless figure, per-stop progress, and a **Traveller: Male / Female** choice that restyles the figure everywhere (chip, record, road, ribbon) and persists with the page state.
- **The dances:** the avatar dances real named steps as pose loops — a different routine per rank (two-step, the Floss, Orange Justice, step-and-Dab on both sides, and combinations at the top ranks), drawn frame by frame for both sexes. Whole-sprite swaying in place is NOT acceptable as a dance; this was corrected on Nov 29 after exactly that failure.
- **Concept animations:** every demo builds its structure FROM EMPTY — items visibly travel into the structure one at a time; nothing is pre-displayed and no future item is revealed (a dictionary starts truly empty; a row is born when its item first arrives). No animation runs before its card is about half on screen; demos pause off-screen and resume on return, with Replay after completion. The cache lesson explicitly teaches capacity ("On the shelf: N of 3"), hit, miss, and eviction, at a slow pace with captions that linger.
- **Utilities:** one 52px indigo-and-gold compass orb (bottom right) expands into the tools menu (Full map / Notebook / Ranks / Start over). No pill stacks.
- **State:** progress (cleared cards, XP, traveller sex) lives in the page's own state; the standalone export behaves identically to the hosted page.

## Design law (the standing specs — every line is a preserve-requirement)

The full sheet lives at `~/workspace/design-samples/standing-specs.md` and travels with every build brief. The essentials:

- **Theme:** the content page is Twilight Summit — deep indigo (#131A30 family), parchment panels (#ECE3CE), ceremonial gold (#E3B341), XP royal blue #5B8CFF. The page hard-sets its own dark colour scheme and is immune to the host app's light theme. The Twilight indigo belongs to the CONTENT PAGE ONLY — the map artwork keeps its original colours and is never graded or recoloured.
- **Artwork:** flat retro pixel style, from the approved iteration-12 panorama (`~/workspace/design-samples/media-generation-iteration-12-hover-current-0-f49f36a9-d500-4485-9d38-437beb5b4a80.webp`). Landmarks are transparent cut-outs extracted from that artwork (Option A), never redrawn, never stock-looking. One landmark per stop, lots of air, legible at phone size.
- **Voice:** everything in full sentences, in a warm human narrator voice (his exemplar: The Coding Gopher's narration). Fragment copy and bullet-speak are banned. Buttons speak in one imperative voice.
- **Typography:** Nunito Sans everywhere; pixel lettering only inside artwork. No duplicated labels.
- **No boundaries:** never wrap an enlarged or highlighted element in a background, border, tab, or container. Scale the thing itself and let it overflow; a soft glow directly behind the art is the only addition allowed.
- **No clutter:** borrow the adventure flow, not the density — one landmark per region, generous air.

## Process rules (learned the hard way — these bind any future work)

- **Spec-sheet rule (Nov 29, 2026):** every build brief carries the whole standing-spec sheet as its preserve-list; the pre-delivery check walks EVERY line against fresh captures, not just the changed area; a fix that breaks another spec fails, however good the fix is. If a new instruction conflicts with the sheet, flag the conflict to Prashant BEFORE building — never trade one of his specs for another in silence. (His words: "You do one task and fucking up other specs. I need you to stop making me repeat myself.")
- **Scope rule (Nov 29, 2026):** change ONLY what he asked to change. A frustrated general remark is not license to rebuild or discard a version he liked. When direction is open, SAMPLE the work and ASK before building the whole thing.
- **Prototype-first (Nov 28, 2026):** "Before making all at one, give me a piece to drive the decision." The 3-stop prototype (artifact slug `level-up-map-interaction-prototype`) drove every design decision for the full build.
- **Verification (Nov 29, 2026):** a review pass alone is not sufficient — the delivering agent must personally view full-size captures of the actual page (initial and opened states, phone width) before delivering. Root cause found that day: his app renders in a LIGHT host theme, so captures must reflect that, or the page must (as shipped) hard-lock its own scheme.
- **Superagent gate (Nov 28, 2026, standing):** every work product passes a fresh, skeptical Superagent review before delivery; the delivery message states what it caught. (Instagram dumps are the sole exception — ask him first.)
- **Collect mode:** when he is dropping review points one by one, take notes silently and build the whole batch only on his signal.
- **No stick figures, no abrupt jumps:** transitions smooth and eased; the traveller is a proper retro sprite.

## Build history

- **Oct 10, 2026:** origin — a @decode_leox "DSA Logic Building" carousel became a 16-page PDF, later filed as a Gate 1 companion.
- **Oct 30 – Nov 2, 2026:** the Python refresher PDF (Gate 0); Lists and Strings chapters completed by him.
- **Nov 28, 2026:** his 7-point review of the refresher (information dump; no working problems; wanted LeetCode order, just-in-time techniques, page + PDF, hot questions, links, verification) → the track was built: 40-page PDF edition + HTML page, 80 problems, verification pass fixed 3 defects (3Sum slug, #567 hot marking, "28 Easy" correction). His design feedback the same day set the voice rule, the problem-presentation rule, and prototype-first.
- **Nov 29, 2026:** the prototype day — ~12 sample iterations settled the cut-out landmarks, Twilight palette, XP blue, label treatment, and current-position rules. Then successive correction rounds on the prototype: the ten-point pass; the six-fix pass (light-theme root cause; dictionary-starts-empty; animation scroll-gating; compass orb); the collected batch R1–R8 (ribbon pop-out, header follows the opened stop, flat hints, locked hints, plain headers, cache lesson rebuilt, boss card); the sticker/boss redesign (no-boundary rule); ribbon round 2 (XP line moves to the page); profile + full-map redirection (frameless dancing avatar with Male/Female choice; the map goes vertical); the dance redo (named pose routines); the map aesthetic pass (terrain, door-to-door dirt track); the ribbon correction (slim banner restored, dotted line back); the spec-walk correction (Hashing Meadows name clear of the track). The standing spec sheet was created at the end of this day.
- **Nov 30, 2026:** the full track built in the prototype's final form — all 9 stops, 81 quests, 25 concepts, 1,460 XP — with his two pre-build adjustments: the hover reduced to a low bob, and the road simplified to a near-straight track. Exported standalone; the first export's broken ribbon icons (runtime file paths) were caught by inspection and fixed by embedding, after which the export verified at zero external references.
- **Dec 1, 2026:** delivered as a single-file zip; he asked for the ranks and the stop list (both recorded above).
- **Dec 2, 2026:** full-package zip assembled (standalone page, source, assets, content JSON). Named "Track 01 · The Winter Arc", then reconceived: The Winter Arc is the future umbrella page. Track renamed to **The Interview Grind** (this file's package).

## Files in this package

- `the-interview-grind.html` — the finished track as one standalone page; everything embedded (images, fonts, avatar, animations, content). The file to use day to day.
- `source/index.html` — the page exactly as built, before the standalone export.
- `source/assets/` — the nine landmark cut-outs (`cut-village.png`, `cut-meadows.png`, `cut-foothills.png`, `cut-chainwood.png`, `cut-forest.png`, `cut-isles.png`, `cut-highlands.png`, `cut-ridge.png`, `cut-mountains.png`) and the two Nunito Sans fonts. In the finished page these travel embedded as data; they are here as separate files for reuse.
- `content/track-content.json` — the whole curriculum as plain data: the six ranks, and per stop its concepts and problems with slugs, examples, hints, and takeaways.
- `README.txt` — the short version of this file.
- `AGENTS.md` — this file.

Note: the avatar and the animations have no image or video files anywhere, because they are not files — the traveller, its outfits, its dances, and every concept animation are drawn and choreographed by the code inside the HTML.

## Verification record

- Content verified in a JS engine against the built page: 9 stops, 81 quest cards, 25 concept cards, 1,460 XP total; every quest carries a statement, at least one of LeetCode's own examples, exactly 3 hint stages, and a takeaway.
- Captures personally viewed by the delivering agent at desktop and phone widths: map top, an opened stop with its ribbon, the phone ribbon, the #42 boss card (header and footer), and the Traveller's record (`~/workspace/design-samples/final-check-full/`).
- Standalone export verified byte-level: 0 references to external asset files; 9 embedded images, 2 embedded fonts; the only external links in the file are the LeetCode problem links, which are meant to be external.
- Retitles verified by grep: after the final rename, the page contains the new title in its title tag and H1.

## Still outstanding

- **The PDF edition's problem-presentation fix** (promised Nov 28): examples on the problem cards, nudges moved to a back appendix. Not yet done.
- **The Winter Arc hub page**: not yet built. When it is, this track becomes a territory inside it; its internal design does not change.
- **The phone cache-card title wrap** ("5 XP" dropping to a second line), disclosed Nov 29 — fold into the next pass that touches the prototype.
- The prototype artifact (`level-up-map-interaction-prototype`) remains the design reference; the rejected "one painted world" redesign (`level-up-world-redesign`) still exists and must not be presented again.

## MVP map navigation — Dec 2, 2026

The [map navigation packet](tasks/map-navigation/README.md) records the approved implementation sequence. Start with Task 01, opening Algorithmic Mountains at its introduction and focusing its heading. Prashant can try the reproduced case and accept the landing before work on the ribbon or prerequisite links begins.

1. Open a landmark at its introduction.
2. Switch stops and return to the map.
3. Make the last navigation action win.
4. Land prerequisite links on the named card.
5. Verify the complete nine-stop journey.

Implement one ticket at a time and wait for Prashant’s acceptance after each delivery. Verify both HTML editions, personally inspect fresh desktop and phone captures, address a fresh independent review, and record each completed change here. Use the standing requirements in this file. The separate standing-spec sheet at `~/workspace/design-samples/standing-specs.md` was unavailable in this checkout.

**Task 01 — Delivered for acceptance on Dec 2, 2026.** Selecting a full-map landmark by artwork, name, or keyboard opens the matching stop, scrolls to the top of its open view, and focuses its introduction heading. The welcome and ribbon stay visible above the introduction. Keyboard focus is marked by a gold underline. The independent review caught the profile chip covering part of the welcome and a focus outline spanning the panel. The final landing resolves both. The review reproduced the tight phone ribbon labels on the original page and confirmed identical label positions in the revised one.

Chrome checks passed for Mountains artwork, name, and keyboard activation, Python Village keyboard activation, and reduced-motion landing. Both HTML editions were tested at 1365 × 900 and 390 × 844 with a light host preference. Browsing preserved XP and card locks. The editions are byte-identical and the embedded curriculum matches the original. The delivering agent inspected the map and opened-state captures at both widths. [Desktop capture](tasks/map-navigation/captures/01-mountains-desktop.png) · [Phone capture](tasks/map-navigation/captures/01-mountains-phone.png)

## Road layering — Dec 2, 2026

The dirt track now renders above the terrain and behind all nine landmark cut-outs and names. Both HTML editions use the original route geometry. Desktop and phone captures were inspected, and selecting Mountains still focused its heading. Independent browser review confirmed that the old layer order obscured pixels in Hashing Meadows and The Branching Forest and that the track remains visible between the stops with the corrected order. The phone route already ends above Precision Ridge.

## Zigzag map and return action — Dec 2, 2026

Prashant asked to use the empty space at the sides of the map and make it clear how to leave an opened landmark. The zigzag supersedes the earlier near-straight layout. The source and standalone now alternate all nine landmarks left and right on desktop and phone. The route stays behind the cut-outs and names. The road, stepping stones, footprints, traveller, and start marker follow the new placement. The revised phone route extends through Precision Ridge to Algorithmic Mountains.

The ribbon now says **Return to the map** and its background acts as a keyboard-accessible return control. The compass's **Full map** action shares the same handler. Returning clears the open panel, focuses the landmark just left, and scrolls it into view after the map expands. The map and ribbon are inert while hidden, and the shared panel timer prevents an old close callback from clearing a newly opened panel.

**Verification pending.** JavaScript syntax, `git diff --check`, and byte-for-byte equality of the HTML editions passed. Automatic approval review declined to run the local browser check because the session had reached its usage limit. The independent reviewer also hit that limit. Next, inspect fresh desktop and phone captures for road continuity and name clearance. In both HTML editions, open Mountains, use the ribbon to return, and verify that the landmark is visible and focused. Repeat with keyboard and the compass. Run `python3 -m http.server 8000 --bind 127.0.0.1 --directory source` from the repository root and visit `http://127.0.0.1:8000/`. Open `./the-interview-grind.html` directly to check the standalone.

The five-ticket MVP packet is still in [tasks/map-navigation](tasks/map-navigation/README.md). Task 01 was delivered for acceptance. This follow-up covers the requested return path. Task 02's ribbon switching and reselecting behavior still need their own implementation and acceptance.

## Learning track and landmark navigation — Dec 2, 2026

Prashant approved a separate three-stop sample inspired by the course index and focused reader in Algo Lab. The full direction replaces the road and ribbon with clickable landmark tiles in curriculum order and removes the travelling avatar, rank dances, and decorative game controls. The tiles may use card surfaces. The reader opens at the selected stop’s introduction and keeps Concepts before Problems. The desktop reader can show a chapter index alongside the content. Phones use a single reading column and a clear return to the track.

The frozen curriculum, examples, hints, takeaways, 1,460 XP, rank thresholds, prerequisite chain, boss treatment, teaching demos, original landmark artwork, Nunito Sans, Twilight Summit palette, and narrator voice carry forward. The finished page must work as a static site and as a single offline HTML file, with both HTML editions synchronized. The [landmark navigation packet](tasks/landmark-navigation/README.md) supersedes the remaining map-navigation tickets for this direction. Build and review only the separate prototype before asking for acceptance of the full rebuild.

**Prototype delivered for acceptance on Dec 2, 2026.** The private preview includes Python Village, Hashing Meadows, and Two Pointer Foothills, with the original introductions and sample learning cards. The prototype has a desktop course index, a phone reading column, and a learner-paced Lists demo. It does not save study progress. The two full HTML editions and curriculum JSON match their pre-prototype hashes. [Private preview](https://interview-grind-landmark-preview.rupal10godbole.chatgpt.site) · [Offline prototype](tasks/landmark-navigation/prototype.html)

Chrome checks passed for the static and offline sample at 1440, 390, and 320 CSS pixels, including tile activation, focused headings, section and prerequisite links, history, return focus, and demo replay. Desktop and phone captures were inspected. Independent review caught a long concept title pushing its tag to the left on phones. The final phone capture shows the tag at the upper right. The full rebuild awaits acceptance. [Desktop](tasks/landmark-navigation/captures/foothills-desktop.png) · [Phone](tasks/landmark-navigation/captures/foothills-phone.png)

## Content and teaching priorities — Dec 2, 2026

Prashant clarified that The Interview Grind is a guide website. The [website build plan](tasks/landmark-navigation/README.md) starts with the existing Python Village lessons and recent interview problems, then brings the remaining chapters and existing teaching animations into the landmark reader. The plan is ready for ticket selection.

**Website Ticket 1 — Ready for review on Dec 2, 2026.** Python Village in the landmark reader now opens all nine stored lessons in order. The course index links to each heading, seven runnable Python examples sit beside their explanations, and the drills remain optional. The existing list walk and dictionary count build from empty, pause when scrolled away, and replay. Readers using reduced motion can advance them one step at a time. The full track and curriculum files retain their pre-ticket hashes.

Desktop Chrome checks covered the static and offline builds, direct links and focus, optional drills, playback, and replay. The independent review caught the sample chapters advertising full chapter totals, so the overview now labels those tiles as chapter previews. The delivering agent inspected fresh desktop captures of the overview, chapter, and both demos. [Open the local preview](tasks/landmark-navigation/prototype.html)

## Desktop reader design direction — Dec 2, 2026

Prashant asked to carry Algo Lab’s teaching layout into the guide. Its Big-O lesson keeps navigation, explanation, visual state, and code easy to locate. Its pseudocode has a dark editor surface, a numbered gutter, monospace indentation, and syntax highlighting. Use those conventions for the guide’s Python panels beside the explanation. Keep every code line and its expected output readable at desktop widths. The guide uses a light-blue canvas, cool white panels, a dark editor, and mint for items and counts in motion. This palette supersedes Twilight Summit for the landmark reader. [Algo Lab Big-O lesson](https://byte-sized-algorithms.vercel.app/#/big-o/1)

Use one-word display titles and group lessons by what the reader will learn. Python Village uses **Foundations** for Lists, Grids, Strings, and Defaults, **Toolkit** for Hashing, Idioms, and Shortcuts, and **Practice** for the optional Fluency and Review drills. Keep stored lesson prose, order, and direct-link IDs. For animations, reserve the stage space, ease items into place one at a time, and update the caption and count when an item lands. Playback starts empty, pauses off-screen, and restarts from empty on replay. Offer animation-free manual steps under reduced motion. Desktop browser review is the target for this pass.

The desktop reader fills the browser with small side gutters. Start each intro column with a complete paragraph that covers one idea. Place the paragraph break at a sentence boundary and keep the paragraphs in reading order when they stack.

Use the left course index as the single control for switching Python Village groups. Show one group at a time under its own heading, **Foundations**, **Toolkit**, or **Practice**, and keep the heading visible as the reader scrolls. Group links and lesson deep links open the matching group. The earlier folder-tab design was retired after review.

Start each lesson with a short explanation of when the technique matters. Break the teaching into one named passage per idea. Set important Python expressions on their own monospace lines in teal, and use bold blue highlights for the few rules a reader should remember. Keep the lesson IDs and order tied to the stored curriculum.

Give every lesson’s example rail the same column width, alignment, and heading treatment. Use short, independently runnable examples with a descriptive name and a separate Output block. Label outputs when the value alone leaves the comparison ambiguous. Keep walkthroughs expandable beneath the examples, so cards without a demo use the same grid. Inside a walkthrough, start the structure at the top of the stage and reserve growth space below it. Pause playback when the walkthrough is collapsed or off-screen.

Use the full height beside the chapter introduction for the original landmark artwork. Give the art a soft background light and a low floating motion, with a still presentation under reduced motion. Before delivery, inspect full-size captures of the introduction, adjacent cards with and without a demo, an expanded example, and the first frame and first arrival of a walkthrough at desktop widths.

## Inline lessons and problem previews — Dec 2, 2026

Python Village pairs each teaching passage with its runnable Python example and output in the same compact panel. The reader should know whether to predict, compare, or trace before looking at the result. The examples and walkthroughs are visible directly on the card. Each walkthrough gives the reader a prompt about what to watch, controls to play or step through the sequence, and an empty stage sized for the values that arrive. This replaces the earlier separate example rail and expandable walkthroughs. The landmark aligns with the introduction paragraphs below the title.

Each Village lesson can be marked read or unread. The card and course index show the mark, and the browser remembers it. The Problems link leads to three previews at the bottom of Python Village. It uses Valid Anagram, Reverse Words in a String III, and Merge Sorted Array from the next two chapters, with the stored examples, staged hints, and LeetCode links. The sample does not award XP. The full track editions and curriculum data were unchanged. Keep capture counts low and use browser assertions for interaction checks where possible.

The revised prototype passed Chrome checks at 320, 390, 1440, and 2200 pixels and was deployed to the existing private preview. Independent review checked the output of all 22 examples. It caught ambiguous wording about reversing a list copy and a walkthrough heading level that incorrectly nested the demo under the previous topic. Both were corrected. [Hashing](https://interview-grind-landmark-preview.rupal10godbole.chatgpt.site/#/village/hashing-dojo) · [Problems](https://interview-grind-landmark-preview.rupal10godbole.chatgpt.site/#/village/problems)

## Aligned reader and step controls — Dec 2, 2026

After reviewing Algo Lab’s Hash Tables lesson, the Village reader uses a bounded reading grid with aligned passage and code columns. The heading and introduction share the lesson inset, and the landmark sits beside the paragraphs in the same grid. Each walkthrough sits beside its related code and shares the code panel’s top and bottom edges on desktop. On phones, the passage, walkthrough, and code stack in reading order.

Hashing traces the same `banana` string that the code counts. A click moves a single character from the input to its dictionary entry. The key or count changes on arrival. Back reverses one step. Play runs the remaining steps and Pause freezes the current token in place. The Lists walkthrough uses the same controls and highlights the values in `values[1:3]`. Both walkthroughs start empty, pause outside the viewport and in hidden tabs, and support still steps with reduced motion.

The private preview passed Chrome checks at 320, 390, 1440, and 2200 pixels. The checks covered the shared alignment, both walkthroughs, read marks, problem hints, and prerequisite links. All 22 Python examples still produced the displayed output. The independent review caught a misleading final slice highlight, a mid-flight Pause issue, and a wide header misalignment. These were resolved before deployment. [Hashing preview](https://interview-grind-landmark-preview.rupal10godbole.chatgpt.site/#/village/hashing-dojo)

## Full-width Village reader — Dec 2, 2026

Prashant rejected the centered width cap. Keep the header and reader on the page gutters across desktop sizes. Apply readable line lengths to prose inside the layout. When there is room, the explanation, walkthrough, and code share a row, and later examples align with the same code column. The intro landmark has room on both sides and stays level with the introduction paragraphs.

The deployed preview passed Chrome layout checks at 320, 390, 1440, 1660, and 2200 pixels, plus repeat checks for read marks, walkthrough playback, and problem navigation. Independent review confirmed the full-width edges and responsive code alignment. [Python Village](https://interview-grind-landmark-preview.rupal10godbole.chatgpt.site/#/village)
