# The Interview Grind plan

The active product is the landmark reader in `source/reader/`. Define each change with [TASK_TEMPLATE.md](TASK_TEMPLATE.md). Complete one bounded ticket at a time and expand a visual pattern after its representative result has been reviewed.

## Current baseline

Python Village has nine lessons, 22 runnable Python examples, Lists and Hashing walkthroughs, persistent read marks, and three problem previews. Hashing Meadows and Two Pointer Foothills have sample concept and problem cards. The reader has a static build and a single-file offline edition. It does not yet contain the complete nine-stop curriculum or production XP and prerequisite progress. The original game-styled HTML files remain frozen.

## 1. Open Python Village sections from the course index

**Goal.** Let the learner choose a single Python Village section from the course index.

**Target.** The Python Village introduction, course index, and section routes. Limit the change to Python Village.

**Sequence.** Opening Python Village shows its introduction and Foundations, with Lists selected in the course index. Selecting Foundations, Toolkit, Practice, or Problems opens just that subpage. The Village link returns to Foundations. Browser Back and Forward revisit the selected destinations.

**Preserve.** Keep the content and order, lesson and walkthrough links, read marks, hints, and next-chapter bridge. The bridge stays after the problem previews.

**Acceptance.** Section links appear in the course index. Each subpage keeps the Village description and landmark above the selected section. Existing deep links reach the right lesson or walkthrough step. The course index has larger text and a rounded highlight around the current lesson on desktop and phone.

**Verification budget.** Build both editions, check the affected routes and controls in the browser, and inspect a representative desktop and phone capture.

## 2. Complete the remaining chapters

**Outcome.** All nine landmarks lead to complete chapters using the frozen curriculum.

**Order.** Finish Hashing Meadows and Two Pointer Foothills first, then The Chainwood, The Branching Forest, The Flooded Isles, Heap Highlands, Precision Ridge, and Algorithmic Mountains. Treat one chapter as one ticket.

**Acceptance for each chapter.** Render its stored introduction, concepts, and problems once and in order. Preserve each card's examples, links, hints, and takeaway. Connect stored teaching demos to the accepted player pattern. The course index, direct links, prerequisite destinations, and next-chapter bridge work. Give #42 Trapping Rain Water its approved boss treatment in Algorithmic Mountains.

**Evidence for each chapter.** Compare IDs and counts with the curriculum, inspect a representative capture, verify its key interactions in both reader editions, and address the independent review.

## 3. Add learner progress

**Outcome.** Readers can complete the official curriculum and see their XP and rank.

**Scope.** Add the global concepts-before-problems prerequisite chain, completion and undo, browser-local persistence, per-stop progress, and the six curriculum rank thresholds. Keep the three Village problem previews at zero XP.

**Acceptance.** Every official card awards its configured XP at most once. A locked card points to its immediate prerequisite and exposes no other active card controls. Reload and undo keep the chain consistent. Completing all official cards yields 1,460 XP, and rank changes at the stored thresholds.

**Evidence.** Verify the chain, rank boundaries, persistence, and both reader editions.

## 4. Surface recent interview problems

**Outcome.** The overview has a clear entry point to existing recent-season problems and linked side quests, grouped by technique.

**Acceptance.** Each entry links to its source card or stored description, with no duplicate XP. Use “Recent interview problems” when the source does not support a narrower date claim.

**Evidence.** Check provenance against the frozen curriculum and verify the links in both reader editions.

## Separate projects

The Winter Arc hub and PDF edition have their own scope. Do not fold them into reader tickets.
