# The Interview Grind — Pass 1 unslop audit

This is a report-only audit of the Python interview-prep reader. It includes the rubric, observations, and proposed changes so it can be reviewed as plain text. All changes described below are proposals. The audited revision was `e1a55d1`. The Markdown export contains no external links or required attachments.

## Results

| Assessment | Result | Interpretation |
|---|---:|---|
| Main tells | **3/20** | Three repeated design habits crossed a threshold. |
| Supplementary tells | **1/5** | The spacing check flagged. |
| Build-side checks | **2/10 confirmed passes** | Seven failed and one was inconclusive. All ten applied. |
| Hard fails | **0** | Both hard-fail conditions cleared the audit. |

This is a light polish pass. The landmark illustrations distinguish the curriculum, and the walkthroughs show Python operations using the real inputs, intermediate values and output from the lesson. The most pressing problems are the narrow reading layout and excess space between some problems and their examples.

### Scope and settled design

The audit used the running local Expo reader in Chrome on macOS. It covered the overview, nine chapters, both quests, and 64 reader sections at 1100, 1440, 1920, 640 and 375 CSS px. Evidence includes rendered states, computed styles, expanded quest examples, source inspection and timed interactions with isolated browser storage. The scroll sweep ran with standard and reduced motion. Timings are local, unthrottled measurements. The offline edition and physical-device overscroll were outside the verified coverage. Pass 1 did not run a build.

The user excluded the approved No-Accent Minimal palette (cream page, white cards, ink, brown Back pill and dark green selection), filesystem-tree sidebar, continuous card stream, concept/code pairs, cold problem prompts with hidden hints, gold stars for difficulty only, static weight-contrast masthead treatment, and cursive Back thread. The chapter and quest artwork and documented scene behaviour provide product-specific context. `AGENTS.md` records the approved navigation and animation behaviour. `DESIGN.md` records Compact typography, layout and interaction principles.

### Scoring rules

The December 14, 2026 *Eliminating AI slop, building it right* checklist supplies the thresholds. Each main or supplementary tell scores one point if it meets the flag condition. Main scores of 0–2 are unremarkable, 3–5 suggest pruning the weakest patterns, and 6 or more indicate a pile-up. The supplementary set is independent. B1–B10 count passes out of applicable checks. A false pulsing green live indicator or an untraceable quantitative claim fails the audit regardless of the other scores. The rows marked † require visual judgment.

## 20 main tells

| # | Tell and flag threshold | Audit evidence | Point |
|---|---|---|---:|
| 1 | Arrows on buttons. Flag above half of eligible buttons or more than two in the hero. Exclude Back, Next and external links. | 0 directional arrows across 921 eligible rendered button instances. Disclosure carets mark an expandable state. | 0 |
| 2 | Interpuncts. Flag three or more navigation, metadata or footer lines, or default use as a separator. | 331 rendered separator instances, including 311 rating lines and eight overview count lines. F01 identifies the shared sources. | **1** |
| 3 | Eyebrows. Flag when more than half of sections have an uppercase label or a label tracked at 0.08 em or more above the heading. | 341 of 588 content headings, or 58%, under the audit's counting rule. See F02. | **1** |
| 4 | Cream background. Flag an undocumented ground inside RGB ranges 241–248, 235–243, 221–232. | Page ground is #F7F5F2. Cream is an approved palette decision. | 0 |
| 5 | Single italic word in a headline. Flag the same treatment on two or more headlines. | 0 qualifying content headlines. The approved masthead is excluded. | 0 |
| 6 | Sparkles. Flag any sparkle used on a non-AI feature or more than one decorative sparkle. | 0 sparkle labels or controls. Scene fireworks are part of the approved illustration. | 0 |
| 7 | Everything boxed. Flag 70% boxed or nested cards, subject to the rubric's discrete-object justification. | The approved card stream and paired boxes represent individual lessons and problems with their own actions. Those choices were excluded. The audit did not calculate a percentage for remaining content. | 0 |
| 8 | “Quiet” or “quietly.” Flag any use in a headline or eyebrow unless sound is the subject. | 0 rendered matches. Some older frozen copy contains the words. | 0 |
| 9 | Numbered sections. Flag decorative section numbering without an instruction to proceed in order. | 0 decorative 01/02/03 headings. The passage numbers and walkthrough steps refer to actual sequences. | 0 |
| 10 | Pulsing green live dot. Hard fail if it has no changing source. | 0 unsupported live indicators. Completion reflects saved read marks. | 0 |
| 11 | Blurry hero glow †. Flag a glow behind the headline without an explained light source. | 0 qualifying glows. Scene lighting comes from depicted lamps, windows or objects. | 0 |
| 12 | Instrument Serif. Flag if used as the display face without a recorded decision. | Absent. Nunito Sans, DM Sans and Fraunces are documented choices. | 0 |
| 13 | Coloured left accent bars. Flag three or more outside a severity system, or every card in a set. | 34 Takeaways have a 4 px dark ink accent bar. This score treats the neutral ink rail as an accent. See F03. | **1** |
| 14 | Three generic icon cards †. Flag an exact group of three whose content fits another product after a name swap. | The overview has three columns on desktop. Its covers and labels identify specific chapters and topics. | 0 |
| 15 | Pills above headlines. Flag a badge repeated above hero and section headings, or a pill without a destination, date or version. | 0 qualifying announcement pills. | 0 |
| 16 | “Real.” Flag a headline or eyebrow that uses it without a named contrast or evidence. | 0 qualifying rendered headings or eyebrows. | 0 |
| 17 | Unverifiable statistics. Hard fail if a quantitative claim about users, performance, outcomes or market size cannot be traced. | Acceptance and ranking data have documented snapshot sources. Catalog counts are computed. See the hard-fail review. | 0 |
| 18 | Two-word sentence fragments. Flag two or more instances of promotional headline fragments such as “One gateway. Every agent.” | 0 qualifying pairs of promotional fragments. | 0 |
| 19 | Identical scroll entrances. Flag if all sections or all but one use the same entrance. Report script-free and reduced-motion visibility separately. | 0 of 64 reader sections used a repeated entrance in either motion mode. The sticky heading fades cards passing underneath it as the reader scrolls. It does not serve as a section entrance. | 0 |
| 20 | Dithering †. Flag dither textures without a stated print or retro identity. | The review found no unexplained page-wide dither texture. The pixel-art marks in the landmark artwork belong to its approved illustration style. | 0 |

For row 3, the audit counted independently titled problem and passage cards alongside chapter and topic headings. A reviewer who interprets “sections” as chapter/topic sections only should recalculate this row. For row 13, a reviewer who reads “coloured” as excluding neutral ink could also reach a different score.

## Five supplementary tells

| Tell and flag threshold | Audit evidence | Point |
|---|---|---:|
| Purple gradients fill the hero or primary buttons | 0 qualifying purple gradients. Quest violet is a documented accent. | 0 |
| Emoji labels any interface element | 0 rendered emoji labels. Difficulty stars are drawn icons with a defined meaning. | 0 |
| Shouty copy appears in at least half of headlines | Review of 588 headings stayed below the threshold. Titles such as “Longest Consecutive Sequence” describe the algorithmic task. The audit did not record an exact count of promotional qualifiers. | 0 |
| Three or more unpatterned spacing values fall off the shared scale | Examples, footers and dialogs introduce inconsistent values. Automatic spacing creates a substantially larger reading gap. See F04. | **1** |
| Glass treatment appears on more than half of cards | 0 frosted cards across 396 visible reading cards and 11 overview tiles. | 0 |

## Findings F01–F04

### F01 — Repeated interpuncts · Medium

The rating line in the shared problem card uses the separator 311 times. The overview tile metadata uses it eight times. Another 12 instances appear in rendered material such as recommended reading, traversal tabs and walkthrough labels.

Source evidence. `src/web/components/problems.jsx` renders the difficulty label and LeetCode acceptance side by side with an interpunct. `src/web/pages/overview-page.jsx` joins lesson and problem counts the same way. `src/web/components/concepts.jsx` uses the separator before the recommended lesson title. `src/data/topic-starters.js` uses it in concrete titles such as “DFS · stack.”

Proposed fix. Use “4 lessons, 13 problems” on the overview. Give difficulty and acceptance separate text roles with an 8 px gap. Put the recommended lesson title after the “Recommended reading” label. Keep individual separators that clarify technical meaning.

### F02 — Repeated uppercase labels · High

| Label | Size | Weight | Tracking |
|---|---:|---:|---:|
| Problem, Example and passage labels | 11 px | 850 | 0.99 px |
| Editor output labels | 12 px | 850 | 1.08 px |
| Chapter eyebrows | 12 px | 850 | 0.90 px |
| Editor headings | 12 px | 850 | 0.42 px |

Source evidence. `src/web/styles/lesson-parts.css` uppercases and tracks the shared lesson labels and editor headers. `src/web/components/problems.jsx` places “Problem” or “Boss problem” above the numbered title. `src/web/components/lesson-passage.jsx` places the passage label directly above the card heading.

Proposed fix. Remove redundant “Problem” labels, keep “Boss problem” distinctions, and use sentence case for “Passage 1 of 4.” Preview supporting labels in Nunito Sans at 12 px, roughly 650–700 weight, and normal tracking. Keep useful chapter topic labels. Keep the cold statement and the separate hint reveal.

### F03 — Repeated Takeaway accent bars · Medium

Of 35 rendered Takeaways, 34 use a 4 px left border in #111110, a 1 px surrounding border, a filled background, a 32 × 32 px dark lightbulb container and an 8 px radius. These treatments all emphasize the same callout.

Source evidence. `src/web/components/concepts.jsx` renders the shared Takeaway and its plain warm-up variant. `src/web/styles/lesson-parts.css` defines the accent bar, icon container and plain option.

Proposed fix. Use the warm-up Takeaway as the reference. Keep its heading and paragraph distinct using the existing Nunito Sans hierarchy and room before the next lesson. Remove the heavy rail and filled icon container. Preview a short and a long Takeaway before applying the shared change.

### F04 — Spacing, especially between problem statements and examples · High

| Location | Current | Proposed |
|---|---:|---|
| Paired passage padding and gap | 10 px | Shared Compact spacing token near 10 px |
| Problem grid gap | 10 px | Same shared gap where the roles match |
| Problem content padding | 18 px | Shared card inset |
| Example horizontal padding | 13 px | 12 px |
| Example code top margin | 5 px | 4 px |
| Problem footer top padding | 13 px | 12 px |
| Disclosure padding | 18 px | Shared card inset |

On The Flooded Isles, the gap between #207 Course Schedule's statement and first example is **373.73 px at 1100**, **320.86 px at 1440**, and **332.48 px at 1920**. At 1440 both #200 Number of Islands and #207 are 1106 px tall. The long #200 code sample determines the row height. Its own example starts 12.80 px below its statement. An automatic margin adds 308.06 px above #207's first example.

Source evidence. `src/web/styles/lesson-parts.css` defines the problem grid, card padding and automatic block-start margin on a first example directly after the statement.

Proposed fix. Keep the first example approximately 12–16 px below the statement and let the footer absorb spare row space. Preserve the desktop two-column layout, #20's two-up examples and #155's full-width example below the statement.

## Hard-fail evidence

- **False live indicators.** Completion derives from actual read marks. The green guide can also indicate the current path, and selection does not add a read mark. `src/web/app/use-read-cards.js` reads saved card IDs and derives lesson progress. The scene effects and Back thread are visual feedback with no liveness claim.
- **Acceptance snapshots.** There are 187 distinct records. `src/data/problem-ratings.json` stores the percentages and ratings. `docs/curriculum-inventory.md` identifies the LeetCode acceptance snapshot as December 6, 2026 and describes how LeetCode difficulty, technique and edge cases inform the two- and four-star adjustments. This audit traced the figures to the repository provenance and did not independently download the snapshots. The rating explanation could make the date easier for readers to find.
- **Interview frequency.** The curriculum inventory describes a six-month snapshot dated July 12, 2026 of 208 equally weighted company lists based on LeetCode candidate surveys. Scores sum reported frequency percentages by problem. The recorded company-list snapshot is commit `e095c259cfd036e3ddb6886e84d7075c2faac477` in `snehasishroy/leetcode-companywise-interview-questions`. `src/data/quest-frequency.json` holds the scores and `src/data/ultimate-quests.js` sorts topics by total score and problems by descending score. Six unscored problems follow scored problems in their respective topics.
- **Counts.** The quest catalog yields 75 and 150 entries. Overview lesson and problem counts come from the curriculum. These counts describe the contents of this reader.

## Build-side checks

All ten checks apply. B4 remains inconclusive and contributes zero confirmed passes.

| Check | Pass criterion | Result and evidence |
|---|---|---|
| B1 · Success confirmation | A save or submit shows a drawn check, a single pulse or a change in the acted element's state. | **Pass.** Mark as read folds the actual card into a checked bar with Undo. |
| B2 · Same-element continuity | An item grows or travels into its detail so it stays recognizable in motion. | **Fail.** Overview tiles navigate directly to the chapter composition. F05. |
| B3 · State icon motion | Occasional state icons crossfade with slight scale and blur. Frequent actions may switch instantly under B6. | **Fail.** Quest and chapter Play/Pause icons swap in one frame. F06. |
| B4 · Overscroll | A dragged surface moves less than the drag distance at the boundary and springs back. Native platform motion counts. | **Inconclusive.** A 240 px simulated drag at the top of the reader and index showed 0 px displacement. Check on a physical touch device or trackpad before proposing custom motion. |
| B5 · Focus staging | A modal or spotlight dims surrounding content and gives one action visual priority. | **Fail.** The full diagram appeared over undimmed problems and navigation. F07. |
| B6 · Motion frequency | The five frequent actions, selected from analytics or the core loop, complete their repeated UI motion within 150 ms. | **Fail.** Step seeking and Mark as read exceed the line. F08. |
| B7 · Target size and reach | Primary targets measure at least 44 × 44 px. Evaluate distance where the start is known and separate destructive actions. | **Fail.** Multiple primary targets fell below one or both dimensions. F09. |
| B8 · Choice count | More than seven ungrouped choices need a highlighted default, grouping or search. | **Fail.** Nine equally styled chapter tiles. The intro names Python Village, which the audit did not count as a visually highlighted default. F10. |
| B9 · First visible response | Median tap or click to meaningful visible response is within 400 ms. | **Pass locally.** Every sampled median was below 400 ms. See timings below. |
| B10 · Non-scroll reveals | Use a mask, wipe or shared-element transition instead of a default plain fade. | **Fail.** Multiple panels appeared instantly or used a plain fade and short translation. F11. |

### F05 — Overview tile to reader continuity · Low

Current sequence. The whole tile is clickable. Before activation, hover or focus can animate the landmark art and pulse the border. On activation the picture in the overview is replaced by the destination composition in **0 ms** of shared visual motion. The landmark appears at its chapter opening next to the introduction.

Source evidence. `src/web/pages/overview-page.jsx` renders a full-tile hash link. `src/web/app/use-reader-navigation.js` updates the route, focuses the heading and positions the reader. On return it restores focus to the originating tile.

Proposed motion. Carry only the artwork from its tile position into its existing chapter position over roughly **220–260 ms**. In reduced motion the destination appears immediately. Keep history and focus behaviour, including direct deep links.

### F06 — Play and Pause icons in scenes · Low

Current sequence. The quest and chapter scene controls swap the two-vertical-bar Pause symbol for the triangular Play symbol in one frame, or the reverse when resuming. The scene holds its current position when paused. Quest rooms animate while visible, and reduced motion shows a standing adventurer.

Source evidence. `src/web/components/landmark-art.jsx` and `src/web/components/chapter-end.jsx` select the displayed SVG from the paused state. `src/web/styles/quest-scenes.css` runs the room and traveler animations while playing.

Proposed motion. Crossfade the outgoing and incoming icon over **120 ms** within the same button. Let the incoming icon scale from about 96% to full size and use minimal blur during overlap. Make the change immediate with reduced motion. The more frequently used lesson playback icons already switch immediately, which fits B6.

### F07 — Illustrated diagram focus · High

On Blind 75, #417 Pacific Atlantic Water Flow opens a **576 × 331.64 px** white diagram dialog in the middle of the screen. Surrounding cards, hints and sidebar remain at **100% opacity**. The diagram appears whole in a single frame with **0 entrance animations**. Focus moves to the **26 × 26 px** close button. Escape closes the dialog and returns focus to the trigger.

Source evidence. `src/web/components/disclosure.jsx` switches visibility and moves focus between trigger and close button. `src/web/styles/lesson-parts.css` centers diagram dialogs with fixed positioning. There is no dedicated backdrop.

Proposed fix. Dim the background with an **18–22% ink scrim**, center the diagram within its surface and enlarge the close target. Keep short contextual hints anchored beside their controls with their existing lightweight treatment. F11 covers the possible diagram entrance.

### F08 — Frequent action animation duration · Medium

The five actions came from the reader's study loop because the repository does not record usage analytics.

| Action | Current motion |
|---|---|
| Switch Python example tabs | Selection and code panel switch immediately. |
| Play/pause walkthrough | Control state switches immediately. Playback itself is instructional. |
| Reveal an explanation | Representative disclosure state switches immediately. The warm-up output has a separate animated explanation described in F11. |
| Jump to a step | The timeline fill travels toward the selected step. Where a value transfers, the source highlights and the value moves, then the result, caption, live state and code pointer settle together. Whole-step seek durations observed from the timing formula are **445–820 ms**. |
| Mark as read | The button compresses for **42 ms**, then 14 small particles shoot up and arc under simulated gravity for up to **360 ms**. The content lifts and fades while the card shrinks over **410 ms**. The card briefly overshoots its folded height, rebounds and settles into a checked Undo bar. The pop, whoosh and chime follow the burst, fold and landing. Total sequence is approximately **812 ms**. Undo expands the same card in **200 ms**. Reduced motion folds and reopens it immediately. |

Source evidence. `src/web/features/walkthrough/step-flow.js` uses a seek duration of 320 ms plus 125 ms per step, capped at 820 ms. `src/web/features/walkthrough/step-player.js` coordinates the stage, timeline and output, with off-screen pause. `src/web/components/read-burst.js` handles the press and particle flight. `src/web/components/read-card.jsx` defines the elastic fold and Undo.

Proposed motion. For direct manual selection, move to the requested step in **120–150 ms** and preserve the slower autoplay used to teach the operation. Preview a shorter read confirmation with immediate feedback and a more compact fold. Keep the particles, sounds and completion meaning. The burst and elastic fold are documented, so this proposal depends on approval of F08.

### F09 — Small action targets · High

Dimensions are CSS px at 1440 px. Height is the binding measurement unless both dimensions are small.

| Target | Measured dimensions | Proposed target |
|---|---:|---|
| Mark as read | 111.11 × 40 | 111 × 44 |
| Play | 84 × 36 | 84 × 44 |
| Check answer | 120 × 36 | 120 × 44 |
| Copy | 76 × 28 | 76 × 44 hit area |
| Smallest warm-up practice tab | 107.36 × 40 | 44 high |
| Smallest Python example tab | 36.08 × 39 | At least 44 × 44 |
| Solve on LeetCode | 154.19 × 23.25 | 44 high |
| Quest example reveal | 67.53 × 20.14 | 44 high |
| Smallest measured quest problem hint reveal | 100.03 × 20.14 | 44 high |
| Quest and chapter Pause | 32 × 32 | 44 × 44 |
| Diagram close | 26 × 26 | 44 × 44 |

In the warm-up, the Play and Check answer centres were about **95 px** apart. Reset sits in the site header, apart from the frequent study actions. Physical thumb reach was outside the measured coverage.

Source evidence. `src/web/styles/lesson-parts.css` defines the shared study controls and diagram close. `src/web/features/first-program/first-program.css` sizes the practice tabs and answer controls. `src/web/styles/quest-scenes.css` and `src/web/components/chapter-end.css` size the scene controls.

Proposed fix. Use padding and available space to increase hit areas without overlap. Prioritize coarse-pointer and narrow layouts, with the Compact visual hierarchy and the settled Back hit area preserved.

### F10 — Overview choice hierarchy · Low

The overview presents **nine** chapter tiles with equivalent visual priority. Two quests are grouped separately. The first paragraph recommends Python Village in plain text. Quest topics already have grouping and a current selection.

Source evidence. `src/web/pages/overview-page.jsx` renders the recommendation and maps all chapters through the same tile component.

Proposed fix. Link the recommendation directly to Python Village or give the first destination more visible priority using the existing typography. Keep all nine tiles and their order. A badge or new hue is unnecessary.

### B9 response timings

These are approximate median click-to-first-visible-response observations from local desktop Chrome, generally over three to five samples per action. For Mark as read, the first response is the press or burst, and for Undo it is the opening of the card. The full motion is measured separately in F08.

| Action | Median |
|---|---:|
| Open Python Village | 95 ms |
| Return to overview | 31 ms |
| Switch Python tab | 33 ms |
| Play or pause walkthrough | 6 ms |
| Check answer | 24 ms |
| Open warm-up hint | 31 ms |
| Open explanation | 22 ms |
| Expand quest example | 26 ms |
| Pause or resume quest | 43 ms |
| Mark as read | 15 ms |
| Undo | 58 ms |

### F11 — Non-scroll reveals · Medium

Current sequence. A full diagram appears whole with no entrance. A quest example expands inline using native details, so the inset appears beneath its summary and pushes later content down. In the warm-up, “Check answer” replaces the worked code view with solution code in the code area. When opening the worked explanation, its block starts transparent and **4 px below** its final position, then rises and becomes opaque over **220 ms**. Count-step items in that explanation enter in order with staggered delays. Reduced motion removes this entrance.

Source evidence. `src/web/components/disclosure.jsx` controls dialog visibility and inline disclosures. `src/web/components/problems.jsx` renders quest examples as native details. `src/web/features/first-program/first-program-passage.jsx` switches the worked and solution views. Its companion stylesheet defines the explanation fade and rise.

Proposed motion. For inline help, reveal from the edge beside the trigger using a short directional mask or wipe. Finish frequent reveals within **150 ms**. Allow a slightly longer entrance for the occasional full diagram. Keep content and focus available immediately with reduced motion.

## Additional unslop findings

These findings are outside the scored checklist. They remain available for individual approval.

### F12 — Narrow reading breaks down · Critical

| Measurement | 640 px viewport | 375 px viewport |
|---|---:|---:|
| Sidebar | 200 px | 200 px |
| Available reader width | 395.20 px | 130.20 px |
| Sample problem card | 192.59 px | 60.09 px |
| Sample problem tag row | 152.59 px | 20.09 px |
| Difficulty stars | 89 px | 89 px |
| Document width | 640 px | 478 px |

At 375 px, each chapter and quest overflowed the viewport by **103 px** and titles wrapped almost letter by letter. At 640 px, **70 editor instances** overflowed their assigned boxes. At 375 px the overview retains three columns, leaving roughly 74 px for an individual title. Chrome showed words such as “Python” split into short fragments over several lines.

Source evidence. `src/web/styles/style.css` sets the workspace's 200 px minimum sidebar and the three-column overview. `src/web/styles/lesson-parts.css` uses two problem columns and a 60/40 paired passage grid.

Proposed fix. Retain the filesystem tree in a narrow-screen navigation panel. Use one problem column when two cannot fit, stack prose and code when the reader is too narrow for a usable 60/40 split, and reduce overview columns responsively. Review this separately because it affects navigation and mobile reading flow.

### F13 — Heavy type used across several levels · Medium

Besides the masthead, observed weights were **400, 600, 700, 750, 800, 850 and 900**. One warm-up index style reaches **1000**. Chapter, section and card headings commonly use 900, lesson headings 850, supporting labels 850 and Mark as read 900.

Source evidence. `src/web/styles/style.css` sets the heading hierarchy. `src/web/styles/lesson-parts.css` sets shared label and button weights. `src/web/features/first-program/first-program.css` uses 1000 for the changed list index in the trace.

Proposed fix. Preview fewer Nunito Sans weights. Start at roughly 800 for chapter and section headings, 750 for lesson headings and primary controls, 750–800 for card headings, 650 for supporting labels and 400 for prose. Preserve the 75% lesson-to-section heading ratio, 15 px prose, 12 px code and approved masthead.

### F14 — Code line-number contrast · High

At **12 px**, inactive line numbers use **#5A564E** against **#101010**, a computed **2.61:1** contrast ratio. `src/web/styles/lesson-parts.css` sets line numbers to the light-surface label token even in the dark code editor.

Proposed fix. Use the existing **#8A867C** editor label for inactive line numbers. Its contrast is approximately **5.24:1** on the code surface. Preserve the gold active-line pointer and the gutter's exclusion from selection and copying.

### F15 — Nested corner radii · Low

A reader card has a **14 px** radius. The editor sits about **10 px** in from the card, with a **12 px** radius. Trace stages use **8 px**. The inset editor's corner stays nearly as curved as the enclosing card.

Source evidence. `src/web/styles/lesson-parts.css` defines the card, stage and editor geometry.

Proposed fix. Preview **6–8 px** on the nested editor against the existing 14 px outer card. Keep the shared control geometry elsewhere.

### F16 — Repetitive problem prose · Medium

Across **311** rendered problem placements, **142** statements start with “You are given” and **78** contain an em dash. The frozen course question bank contains **74 of 81** with the same opening. Repeated wording is editorial evidence. An individual em dash or repeated opening does not prove authorship.

| Place | Existing copy | Proposed copy |
|---|---|---|
| Precision Ridge bit lesson | “A bit trick that feels like a magic trick” | “Clear the lowest set bit” |
| #207 Course Schedule hint | “Two honest tools both work” | “Use topological sorting or detect a cycle with DFS” |
| #300 Longest Increasing Subsequence hint | “Then learn the faster shape” | “Use binary search to update the tails list” |

Source evidence. `src/data/track-content.json` holds the frozen curriculum and the quoted wording. The rendered reader augments it with separate lesson and quest files, so the rendered and frozen counts have different populations.

Proposed fix. Start with the task, retain its constraints and name the technique inside the revealed explanation. Keep the original data frozen. Use a separate override for approved copy changes unless the user authorizes edits to the original.

### F17 — Numerical presentation · Low

Of the **187** acceptance values, **15** are whole percentages and the rest show decimals, such as **48%**, **61%** and **58.2%**. The rating notes, overview counts and timeline numbers use normal numeric spacing.

Source evidence. `src/data/problem-ratings.json` supplies numeric percentages. `src/web/components/problems.jsx` interpolates the raw numeric value in the rating line.

Proposed fix. Use tabular figures for numerical metadata. The audit suggested consistent one-decimal display if approved, with stored values preserved. A reviewer should consider whether adding a trailing zero would suggest extra precision in a snapshot.

### F18 — Property used for the card hover lift · Low

On a hover-capable device with motion enabled, the card moves **4 px up over 160 ms** by transitioning its logical top inset. Its shadow deepens, and other cards fall to **90% opacity**. The settled effect uses a steady highlight in reduced motion.

Source evidence. `src/web/styles/style.css` sets the shared reader-card hover transition, surrounding-card dimming, and reduced-motion override.

Proposed motion. Keep the same travel, duration and surrounding-card fade. Test translation as the means of moving the card. Verify that the change preserves sticky headings, focus visibility and fixed-position diagram behaviour, since transforming a parent can change the containing block of a fixed child.

## Layout stability and script-free visibility

### Approved animation in words

These descriptions explain motion referenced by the audit for a reviewer who only has the text. They describe documented design behaviour. The proposed adjustments are listed under their individual findings.

- **Cursive Back thread.** At rest, one continuous stroke forms “Back” within the button. Hover or keyboard focus unravels the stroke from B through k over 620 ms. The arrow stays at the left edge while short ripples run along the thread. Leaving or blurring the control lightens the background, then the stroke rethreads over 550 ms. With reduced motion the lettering switches immediately to a still arrow and back. The link is named “Back to track.” `src/web/components/back-link.jsx` generates the stroke and updates its shape and ripple phase. `AGENTS.md` documents the interaction and fixed hit area.
- **Landmark tiles and quest entrances.** Hover or focus activates the illustration and pulses the tile border. In Python Village, the fireworks appear behind the rooftops. A quest tile shows the adventurer approaching the entrance. Once inside a quest, the adventurer explores the room while it is visible. The pause control holds the motion, and the reduced-motion pose is standing. `src/web/styles/landmark-scenes.css` and `src/web/styles/quest-scenes.css` define the scene effects.
- **Chapter endings.** The seated developer's monitor reaches EOF, three packets appear and the Mac gives a short glow. The developer stretches, picks up the ochre bag, lowers it into the scooter compartment, closes the saddle and rides away. At the destination he takes out the bag and moves behind the stone. A planted shoe and the developer's upper body stay visible as he waves and then points. The scene holds “Click this” beside the pointing pose and pulses a subtle outline around the stationary stone. The scene pauses off-screen and supports pause, resume and replay. Reduced motion shows EOF and the held pointing pose and dialogue with a steady outline. `AGENTS.md` describes this storyboard. `src/web/components/chapter-end.jsx` renders the scene and its controls.
- **Course index progress and sticky headings.** Completing a lesson fills its guide downward in 220 ms and shows a check. Selection can illuminate the guide when no completion check is earned. Reduced motion fills the guide immediately. As the reader scrolls, cards soften visually as they pass under the sticky heading's fade. The section itself has no entrance animation. `src/web/styles/style.css` defines these effects.

| Route | Sampled initial load layout shift |
|---|---:|
| Overview | 0.000341 |
| Python Village | 0.000228 |
| The Flooded Isles | 0 |
| Blind 75 | 0.000268 |

These Chrome observations are sampled initial loads, rather than full-session field measurements. During the scroll sweep all 64 sections stayed visible in normal and reduced motion. With JavaScript disabled, the tested route showed only “Enable JavaScript to read the lessons.” The checklist treats script-free visibility as a separate quality gate. Providing a script-independent reader would require a separate architectural decision.

## Pass 2 review protocol

The original recommendation order was **F04, F02, F14, F01, F03, F07, F09, F12**. F12 is the highest-severity usability issue and was listed last in that sequence because its responsive navigation changes warrant a separate review. The user chooses which findings proceed.

For each approved area, capture the existing state and measurements, apply the approved fix, and film a matched before/after using the same viewport, route, scroll position and interaction. Verify keyboard focus, reduced motion, and layout stability. Compare the original and updated checklist scores using the same counting rules, show any regressions, and wait for the user's acceptance or rejection before moving to the next area. Build both web and offline editions after approved reader changes. Check the chapter and quest openings and affected cards in Chrome at the specified desktop and narrow widths.

Audit methodology incorporates *unslop* by Damir Sokolovsky (@heydamir), CC BY 4.0, and Prashant's supplied scoring instrument.
