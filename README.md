# The Interview Grind

A desktop-only Python interview-prep guide with nine landmark chapters. The Expo project lives at the repository root, with application code in [src/](src/).

## Run from the repository root

```sh
npm ci
npm start
```

Expo starts the desktop web reader.

## Build

`npm run build` exports the static web edition to `dist/` and generates the self-contained [offline reader](interview-grind-reader.html).

## Repository guide

- [src/index.js](src/index.js) starts Expo. [src/web/](src/web/) holds the desktop screens, navigation, and styles.
- [src/data/](src/data/) holds the lesson content, examples, and walkthrough frames shared across editions.
- [src/data/track-content.json](src/data/track-content.json) holds the frozen curriculum and rank ladder. [src/web/public/fonts/](src/web/public/fonts/) holds the locally bundled Nunito Sans web fonts.
- [Reader verification](docs/verification.md) covers build checks and the problem audit. [Curriculum inventory](docs/curriculum-inventory.md) lists the frozen card IDs and XP.
- [DESIGN.md](DESIGN.md) defines the reader design. [PLAN.md](PLAN.md) defines the work queue. [AGENTS.md](AGENTS.md) identifies protected inputs.
- [source/index.html](source/index.html) and [the-interview-grind.html](the-interview-grind.html) preserve the original game-styled track.
