# Reader design implementation

[AGENTS.md](AGENTS.md) is the source of truth for agreed design decisions.

| Area | Implementation |
| --- | --- |
| Typography, spacing, colors, and dividers | [Reader styles](src/web/styles/style.css) and [shared headings](src/web/components/ui.jsx) |
| Cards, editors, and read progress | [Lesson styles](src/web/styles/lesson-parts.css) and [read cards](src/web/components/read-card.jsx) |
| Anchors and sidebar highlighting | [Reader navigation](src/web/app/use-reader-navigation.js) and [Course index](src/web/components/course-index.jsx) |
| Landmark and quest motion | [Landmark art](src/web/components/landmark-art.jsx) |
| EOF animation | [Chapter page](src/web/pages/chapter-page.jsx) |
| Lesson animation | [Walkthrough stage](src/web/features/walkthrough/walkthrough.jsx) and [player](src/web/features/walkthrough/step-player.js) |

Color and contrast references are the [USWDS theme tokens](https://designsystem.digital.gov/design-tokens/color/theme-tokens/) and [WCAG minimum contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). See the [verification record](docs/verification.md) for measured contrast.
