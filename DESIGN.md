# Design rules

## Reusable rules

- Build repeated controls as shared components. Keep their appearance and interaction in one place so a fix reaches every use. Use shared tokens for spacing, type, and color. Expose meaningful variants through the component and keep each variant consistent across its uses.
- Match the size, weight, and spacing of a heading to the scope it introduces. Make the card title stronger than headings inside the card. Align headings with the content they introduce, allow long titles to wrap, and use semantic heading levels that follow the document outline.
- Give the task’s primary action the strongest visual treatment. Use quieter controls for secondary actions. Make buttons visibly clickable at rest and give their labels room on every side. Use borders and filled surfaces where they clarify a functional boundary. Let whitespace and typography do the work for plain prose.
- Keep explanations and results beside the content they describe. Reuse the same area for alternate views of one thing. Keep neighboring controls and content steady when a user switches views or opens supporting help. Use a popover for brief contextual help when space is tight. Preserve focus, keep the controls reachable, and support dismissal by keyboard and click outside.
- Review paragraph breaks by meaning. Give a follow-up action or a new idea its own paragraph when the break helps scanning. Keep a short rule with the explanation it needs. Set a comfortable reading measure and let the browser wrap the lines for the available width.
- Animate between states along the path the interface shows. Start a new move from the visible position, including after a second click during movement. Keep the destination, progress, and content in sync. Maintain readable labels throughout the transition. Pause timed motion when hidden and honor reduced motion.

### Review checklist

- Compare the same action in each type of card or screen that uses it. Check its visible shape at rest, room around its label, hit area, and keyboard focus.
- Read the shortest and longest cards at wide and narrow widths. Check the hierarchy, sentence breaks, and alignment with the real copy present.
- Open help and switch views. Compare the positions of the neighboring content and controls. Check what wraps, what remains visible, and where keyboard focus goes on dismissal.
- Play the full sequence. Try a direct jump, a change of direction, and another selection while it moves. Check that labels stay legible, pause holds the visible position, and reduced motion reaches the same result immediately.
- Capture a representative rendered state for layout changes and a short recording for motion changes. Record the surfaces, widths, and modes reviewed, along with any check that could not run.

## Reader implementation

[AGENTS.md](AGENTS.md) records the agreed details for individual routes, scenes, and walkthroughs.

### Typography and card hierarchy

- Use the Compact layout with bundled Nunito Sans, 15 px prose, and 12 px Python editor text at 100% zoom. Keep the warm neutral page, dark teal course sections, and warm umber lesson headings. Carry the Blind 75 oxblood and NeetCode 150 slate violet through their tiles, headings, and controls. Use gold for the active Python editor tab.
- Lesson headings measure 75% of their section heading size. Use `CardHeading` for overview tiles, passages, and problem cards. In **From a list to a loop**, the card title should read first, the selected practice tab next, and **Keep a running count** should introduce the exercise at a smaller size. [Shared heading](src/web/components/ui.jsx) · [Reader styles](src/web/styles/style.css)
- Keep the three masthead words on one baseline. Set “The” in light DM Sans, “Interview” in DM Sans Black Italic, and “Grind” in Fraunces Italic. Reserve the original Back amber for the full stop. Keep the masthead’s layout height steady as its visible height changes from 68 px to 52 px over the first 120 px of desktop scrolling. Reserve title widths as the bundled fonts load. [Site header](src/web/components/site-header.jsx)

### Layout and navigation

- Keep one reading stream per landmark. Python Village opens with Lists selected and the optional warm-up immediately before it. Match the Course index to reader order and highlight the current destination as the reader scrolls. Keep the Back link and index pinned beneath the header, align the Back control to the sidebar’s right edge, and keep inactive branches out of the tab order. Keep Ultimate quests at the bottom with Blind 75 first. Verify hashes, browser Back and Forward, focused destinations below sticky headings, and focus restoration to overview tiles. [Reader navigation](src/web/app/use-reader-navigation.js) · [Course index](src/web/components/course-index.jsx)
- Use `ReaderSection` for chapter sections, problem groups, and quest topics. Let cards fade behind sticky headings and leave lesson breaks free of decorative rules. End chapter lessons with space around the Takeaway. Center the landmark artwork in its allotted area, preserve its proportions, and check the room it has on all sides. Use the whole overview tile as a link. Keep hover and keyboard focus visible with room for the artwork and border motion. [Landmark art](src/web/components/landmark-art.jsx)
- Keep paired passages at a 60/40 reading-to-code split where they fit side by side. Let complete code and output determine editor height, keep the editor height steady between its tabs, and wrap long code without an inner scrollbar. Keep Copy visible and copy the active example’s original source. [Editor](src/web/components/code-example.jsx) · [Lesson styles](src/web/styles/lesson-parts.css)
- Give practice tabs recognizable icons and underline the selected tab. Support arrow keys, Home, End, and Tab with a visible focus indicator and a single tab stop for the choices. Keep one panel visible and use its lower-level title to introduce the task. Give **Check answer** the primary fill and style hint and retry as quieter actions. Keep the Takeaway and explanation in plain text with clear headings.
- Keep the task and the shared Takeaway’s plain variant in the reading column. **Show hint** opens its popover beside the controls, and **Check answer** swaps the solution into the code area. Place output and explanation beneath the active code. In narrow readers, put the code directly after the exercise controls and finish with the Takeaway. Verify both code views after opening the worked output. [Warm-up controls](src/web/features/first-program/first-program-passage.jsx) · [Takeaway](src/web/components/concepts.jsx)
- Keep problem cards in two columns with white example insets, shared difficulty, and the acceptance snapshot. Give every problem an input and output, and keep solving guidance behind the hint reveal. Star tooltips describe difficulty alone. Quest examples open on demand. Only **#20 Valid Parentheses** uses a two-up example layout, which stacks when space is tight. Keep **#155 Min Stack**’s full-width example below its statement. Keep illustrated examples available offline, with Escape and focus restoration. [Problem cards](src/web/components/problems.jsx)

### Motion and progress

- Highlight the source before moving a value. During playback, let the rounded fill travel along the timeline and pause with the stage when off-screen. Update the step, caption, live state, and code pointer together on arrival. Show the output at completion and clear it on reset. [Walkthrough parts](src/web/components/walkthrough-parts.jsx) · [Shared progress animation](src/web/features/walkthrough/step-flow.js) · [Step player](src/web/features/walkthrough/step-player.js)
- Use the shared **Mark as read** button at the lower left of warm-up, lesson, and problem cards. Show the burst before the fold and restore the content with Undo. Derive the guide fill and checks from actual read marks. A section is complete when all its subsections are marked. Reset clears marks while preserving saved walkthrough steps. [Read card](src/web/components/read-card.jsx)
- Keep the Back thread animation inside the button’s hit area. Give quest interiors a visible pause control and honor reduced motion. In chapter endings, check the scale and contact points of the developer, scooter, furniture, and destination at desktop and narrow reader widths. Keep the stone still during the pointing cue and leave chapter navigation to the reader. [Back link](src/web/components/back-link.jsx) · [Chapter ending](src/web/components/chapter-end.jsx)

### Required verification

- In Chrome at 1100, 1440, and 1920 CSS px, inspect the opening and first card in every chapter and topic group, including both quests. Check the title hierarchy, alignment, art proportions, text and code sizing, spacing, controls, tab changes, and expanded examples for clipping, overlap, overflow, and excess empty space. Review affected narrow layouts as well. Keep captures outside the repository.
- Verify keyboard navigation, visible focus, disclosures, and reduced motion for changed interactions. Run new or changed Python examples and compare each result with its declared output. Run `npm run build` for the web and offline editions and report any checks that could not run. [Verification record](docs/verification.md)

Color and contrast references include the [USWDS theme tokens](https://designsystem.digital.gov/design-tokens/color/theme-tokens/) and [WCAG minimum contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
