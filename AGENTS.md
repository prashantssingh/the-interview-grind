# The Interview Grind

## Active product

The Interview Grind is a Python interview-prep guide. The reader in the root [src/](src/) directory covers all nine chapters and targets desktop browsers only. Expo builds the static website and single-file offline edition. [README.md](README.md) has the run and build commands. [DESIGN.md](DESIGN.md) records the active design decisions. [PLAN.md](PLAN.md) is the current work queue. Use [TASK_TEMPLATE.md](TASK_TEMPLATE.md) to define a bounded change.

## Protected inputs

- [src/data/track-content.json](src/data/track-content.json) is the frozen curriculum. Preserve its lesson and problem order, IDs, wording, examples, hints, takeaways, XP values, and rank thresholds unless Prashant explicitly requests a content edit.
- [src/web/public/fonts](src/web/public/fonts/) contains the approved Nunito Sans fonts.
- [src/web/public/landmarks](src/web/public/landmarks/) contains the approved artwork for the overview and chapter headers.
- [source/index.html](source/index.html) and [the-interview-grind.html](the-interview-grind.html) are frozen references to the original game-styled page. Do not edit them as part of reader work.
- The curriculum covers nine stops in road order, 25 concept cards, 81 problem cards, and 1,460 total XP. The six rank thresholds are defined in the curriculum JSON.

## Working agreement

- Work on the named task and preserve nearby behavior. Check the applicable parts of DESIGN.md before editing. If an instruction conflicts with a standing requirement, surface the concrete conflict before building.
- For an open visual or interaction direction, make one representative change and show it before applying the pattern widely. During collected review, wait for the build signal.
- The desktop-only scope applies to design, implementation, optimization, testing, captures, and release builds.
- Build the static and single-file offline reader editions together. Verify the behavior affected by the task and inspect representative desktop captures when layout changes. Use a fresh skeptical review before delivery and report what it caught. Keep verification proportional to the risk and the task brief.
- Respect the task's explicit verification budget where it does not conflict with a required check. Report any check that could not be performed.
