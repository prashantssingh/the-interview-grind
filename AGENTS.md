# The Interview Grind

## Current reader

The desktop Python interview-prep reader covers nine landmarks, 41 lessons, and eight walkthroughs. The Course index expands the active landmark in place and keeps curriculum order. Walkthroughs share a single transport per passage. Progress is saved by card, with a read fold, Undo, and restoration of the saved walkthrough step.

The Expo project is at the repository root. Reuse its running npm development server when available. `npm run build` generates the static site and the single-file offline reader from [src/](src/). See [README.md](README.md) for commands, [DESIGN.md](DESIGN.md) for reader behavior, and [PLAN.md](PLAN.md) for open work.

## Protected inputs

- Treat [track-content.json](src/data/track-content.json) as frozen. Preserve its order, IDs, copy, examples, hints, takeaways, and legacy scoring metadata unless Prashant requests a content edit.
- Use the bundled [Nunito Sans fonts](src/web/public/fonts/) and approved [landmark art](src/web/public/landmarks/).
- Treat [source/index.html](source/index.html) and [the-interview-grind.html](the-interview-grind.html) as read-only references to the original game.

## Working agreement

- Read the relevant design decisions before editing and surface concrete conflicts with the brief. Define the affected routes, expected behavior, and verification in proportion to the task.
- Change shared reader components for shared behavior. For an open visual direction, show one representative preview first. During collected review, wait for the build signal. Apply the approved direction across the requested scope.
- Keep design, tests, captures, and release builds desktop-only. Build both editions for reader changes. Verify affected routes, keyboard controls, reduced motion, and example output as applicable.
- Keep captures outside the repository. Review representative desktop captures for layout changes and report what the review caught and which required checks could not run. See [docs/verification.md](docs/verification.md).
