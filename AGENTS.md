# The Interview Grind

## Reader scope

The desktop Python interview-prep reader lives in [src/](src/). Expo builds the static site and the single-file offline edition from the same source. [README.md](README.md) has the build commands, [DESIGN.md](DESIGN.md) defines the reader, and [PLAN.md](PLAN.md) tracks open work. Use [TASK_TEMPLATE.md](TASK_TEMPLATE.md) to scope changes.

## Protected inputs

- Treat [track-content.json](src/data/track-content.json) as frozen. Preserve its order, IDs, copy, examples, hints, takeaways, and legacy scoring metadata unless Prashant requests a content edit.
- Use the bundled [Nunito Sans fonts](src/web/public/fonts/) and approved [landmark art](src/web/public/landmarks/).
- Treat [source/index.html](source/index.html) and [the-interview-grind.html](the-interview-grind.html) as read-only references to the original game.

## Working agreement

- Read the applicable design decisions before editing. Surface concrete conflicts with the current brief before building.
- Change shared reader components for shared behavior. The reader uses No-Accent Minimal, one transport per walkthrough, and per-card read folds for progress. See [DESIGN.md](DESIGN.md) for the visual and interaction details.
- For an open visual direction, show one representative change first. Wait for the build signal during collected review.
- Keep reader design, tests, captures, and release builds desktop-only. Build both editions for reader changes. Verify the affected behavior and inspect representative desktop captures for layout changes.
- Keep captures outside the repository. Review the result with fresh eyes, report what the review caught, and identify required checks that could not run. Respect the task's verification budget and any required checks.
