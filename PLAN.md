# The Interview Grind plan

Use [TASK_TEMPLATE.md](TASK_TEMPLATE.md) to define each change in the root [src/](src/) directory. Review a representative result before applying an open visual direction across the track.

## Current baseline

The desktop reader covers all nine chapters. It has 25 concept cards, 81 official problem cards, six walkthroughs, and persistent Village read marks. The browser edition includes the shared passage-and-editor layout, anchored Why dialogs, and two-column problems. Expo builds the static and offline editions. The finished chapter and Hashing reviews are recorded in [Reader verification](docs/verification.md). The curriculum and original game-styled references remain frozen.

## 3. Add learner progress

**Outcome.** Readers can complete the official curriculum and see their XP and rank.

**Scope.** Add the global concepts-before-problems prerequisite chain, completion and undo, local persistence in the browser, per-stop progress, and the six curriculum rank thresholds. Keep the three Village problem previews at zero XP.

**Acceptance.** Every official card awards its configured XP at most once. A locked card points to its immediate prerequisite and exposes no other active card controls. Reload and undo keep the chain consistent. Completing all official cards yields 1,460 XP, and rank changes at the stored thresholds.

**Evidence.** Verify the chain, rank boundaries, and persistence in both desktop editions.

## 4. Surface recent interview problems

**Outcome.** The overview has a clear entry point to existing recent-season problems and linked side quests, grouped by technique.

**Acceptance.** Each entry links to its source card or stored description, with no duplicate XP. Use “Recent interview problems” when the source does not support a narrower date claim.

**Evidence.** Check provenance against the frozen curriculum and verify the links in both desktop editions.

## Separate projects

The Winter Arc hub and PDF edition have their own scope. Do not fold them into reader tickets.
