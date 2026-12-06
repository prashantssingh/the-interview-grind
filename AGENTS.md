# The Interview Grind

## Current reader

The desktop Python interview-prep reader has nine landmarks, 41 lessons, 81 course problem cards, eight walkthroughs, and two ultimate quests, Blind 75 and NeetCode 150.

The Expo project is at the repository root. Reuse its running npm development server when available. `npm run build` generates the static site and the single-file offline reader from [src/](src/).

## Design decisions

- Use the same topic groups in the reader and Course index. Start each chapter with a short introduction, a **Things to know** list, landmark art, and a divider before the lessons.
- Keep Blind 75 above NeetCode 150 in the separate Ultimate quests panel. Show the active quest’s topics under its link. Close them on navigation, a click outside the entry, Escape, or the topic toggle.
- Keep one difficulty rating per LeetCode problem number across all appearances. Every problem has an input/output example. Quest examples open on demand, and diagram popups work in both editions.
- Give each walkthrough one transport. Preserve keyboard stepping, reduced motion, saved card IDs, read folds, Undo, and saved walkthrough steps when reorganizing content.

See [DESIGN.md](DESIGN.md) for layout and interaction details, [the curriculum inventory](docs/curriculum-inventory.md) for routes and data sources, [README.md](README.md) for commands, and [PLAN.md](PLAN.md) for open work.

## Protected inputs

- Treat [track-content.json](src/data/track-content.json) as frozen. Preserve its order, IDs, copy, examples, hints, takeaways, and legacy scoring metadata unless Prashant requests a content edit.
- Store quest membership, supplemental examples, diagrams, and rating snapshots in the separate [data files](src/data/). Key shared problem supplements by LeetCode problem number.
- Use the bundled [Nunito Sans fonts](src/web/public/fonts/) and approved [landmark art](src/web/public/landmarks/).
- Treat [source/index.html](source/index.html) and [the-interview-grind.html](the-interview-grind.html) as read-only references to the original game.

## Working agreement

- Read the relevant design decisions before editing and surface concrete conflicts with the brief. Define the affected routes, expected behavior, and verification in proportion to the task.
- Change shared reader components for shared behavior. For an open visual direction, show one representative preview first. During collected review, wait for the build signal. Apply the approved direction across the requested scope.
- Keep design, tests, captures, and release builds desktop-only. Build both editions for reader changes. Verify affected routes, keyboard controls, reduced motion, and example output as applicable.
- Keep captures outside the repository. Review representative desktop captures for layout changes and report what the review caught and which required checks could not run. See [docs/verification.md](docs/verification.md).
