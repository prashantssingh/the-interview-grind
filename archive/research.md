# Research for landmark navigation

Reviewed on December 2, 2026.

## What Algo Lab uses

The Two Pointers lesson puts the course index on the left, the visualization and step navigation in the center, and the explanation and pseudocode on the right. The stylesheet moves the index out of the desktop grid at narrower widths and stacks the main lesson panels on phones. The `#/two-pointers/6` URL identifies both the lesson and its current step. [Two Pointers lesson](https://byte-sized-algorithms.vercel.app/#/two-pointers/6) · [Deployed stylesheet](https://byte-sized-algorithms.vercel.app/assets/index-DJl4KaEG.css)

The main bundle contains Vite preload helpers and a Rolldown runtime reference. The inspected code renders directly to the DOM, uses SVG for the diagrams, and updates them with `requestAnimationFrame`. The stylesheet uses custom CSS Grid and ships Inter Variable and JetBrains Mono Variable. The public assets support a vanilla JavaScript and custom CSS reading of the app. Its package manifest was unavailable, so exact source dependencies could not be established. [Deployed JavaScript](https://byte-sized-algorithms.vercel.app/assets/index-CIekwtG8.js) · [Vite tooling](https://vite.dev/guide/)

## Decisions for The Interview Grind

- Use one native link per landmark tile. Put the landmark name in the link’s accessible name and use the cut-out as decorative artwork alongside that name. Keep the visual order, document order, and keyboard order aligned. [Scottish Government navigation cards](https://designsystem.gov.scot/components/card) · [WCAG focus order](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html)
- Use a three-column overview at wide widths and compact, full-width tiles on phones. Give the opened stop a desktop course index and a single reading column on phones. Keep focus visible and verify that the layout reflows at 320 CSS pixels. [MDN card layouts](https://developer.mozilla.org/en-US/docs/Web/CSS/How_to/Layout_cookbook/Card) · [WCAG reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) · [WCAG focus visibility](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)
- Use hash links for stop and section destinations so browser history and direct links work on static hosting and when opening the standalone file. Move focus to the destination heading and restore it to the landmark tile when returning to the track. [MDN URI fragments](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Fragment)
- Use Vite with plain JavaScript and CSS, and use a few Lucide SVGs for controls. Inline JavaScript and CSS with `vite-plugin-singlefile` and explicitly embed Nunito Sans and the landmark cut-outs. Keep the existing palette and use the reference’s course structure with the track’s own teaching material and artwork. [Vite production build](https://vite.dev/guide/build) · [Lucide static icons](https://lucide.dev/guide/packages/lucide-static) · [Single-file Vite plugin](https://github.com/richardtallent/vite-plugin-singlefile)
