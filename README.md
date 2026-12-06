# The Interview Grind

A desktop Python interview-prep reader with nine landmarks, 41 lessons, 81 course problem cards, and eight walkthroughs.

## Run locally

Run these commands from the repository root.

```sh
npm ci
npm start
```

Open the web URL printed by Expo, usually [localhost:8081](http://localhost:8081/). Reuse that URL when the development server is already running.

## Build both editions

Run `npm run build`. Expo exports the static site to `dist/` and generates the self-contained [offline reader](interview-grind-reader.html). Open the offline file directly in a desktop browser.

## Use the reader

Choose a landmark from the overview. Python Village starts at Foundations → Lists and also has Toolkit, Practice, and Problems pages. The Course index opens sections, lessons, and problems in curriculum order.

Use the walkthrough controls or Left and Right Arrow to step while the controls have focus. Select **Mark as read** to fold a card. Select its title bar or **Undo** to reopen it. The browser saves read cards and their walkthrough steps locally.

## Project references

- Desktop React pages, shared components, styles, and bundled assets are in [src/web/](src/web/). The curriculum, examples, and walkthrough data are in [src/data/](src/data/).
- [Reader design](DESIGN.md) · [Curriculum routes and counts](docs/curriculum-inventory.md) · [Verification and known issues](docs/verification.md)
- [Working agreement](AGENTS.md) · [Open work](PLAN.md)
