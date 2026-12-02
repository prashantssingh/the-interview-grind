# AGENTS.md — The Interview Grind

The complete record of this project: what it is, what was built, every decision that shaped it, and the rules any future work on it must follow. If you are an agent picking this up cold, read this whole file before touching anything.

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
