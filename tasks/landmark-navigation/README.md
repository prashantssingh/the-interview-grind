# The Interview Grind website build plan

Build the guide in the existing landmark reader. Use the repository’s Python lessons, problem cards and teaching animations. The order below starts with the pages you’ll read first. [Current reader sample](prototype.html) · [Curriculum](../../content/track-content.json) · [Existing page and animation code](../../source/index.html)

## Current handoff

**Dec 2, 2026.** The latest private preview is the full-width landmark prototype. It contains all nine Python Village lessons and sample chapters for Hashing Meadows and Two Pointer Foothills. The full nine-stop reader rebuild still awaits Prashant’s acceptance of the prototype and direction to proceed. Start review with Hashing, then check the Village introduction and sample Problems. [Python Village](https://interview-grind-landmark-preview.rupal10godbole.chatgpt.site/#/village) · [Hashing](https://interview-grind-landmark-preview.rupal10godbole.chatgpt.site/#/village/hashing-dojo) · [Problems](https://interview-grind-landmark-preview.rupal10godbole.chatgpt.site/#/village/problems)

The next planned website ticket is the Recent interview problems entry point in section 2 below. The Village problem previews let Prashant review the card format while that entry point awaits its own work.

### Design decisions to carry forward

- Use the browser width with small gutters. Prashant explicitly rejected the centered page-width cap and the earlier staggered collection of example panels. Limit prose line length within the grid. Keep the header, course index, chapter introduction, and lesson panels on shared edges. On very wide screens, the explanation, walkthrough, and code can share a row. On narrower desktops, the explanation sits above the paired walkthrough and code. Phones use one reading column.
- Keep the original landmark next to the introduction paragraphs, at their level beneath the title, with room on either side. Preserve Nunito Sans, the light-blue canvas, cool-white surfaces, dark syntax-highlighted Python, and mint for values in motion. The approved cut-out artwork is already in `source/assets/`.
- Teach one idea at a time. State when to use a technique and what to trace, compare, or predict. Put the runnable example and its output beside that explanation. Examples and walkthroughs stay visible on the card without disclosure widgets. The course index remains the group switcher for Foundations, Toolkit, and Practice. Preserve lesson order, direct links, and explicit read or unread marks in the card and index.
- Give each animation a stable stage beside the code it explains. Hashing uses the same `banana` input as the example. A step moves one character, then updates its dictionary entry and the caption on arrival. The stage starts empty, and future values stay hidden. Back, Pause, Resume, and Replay have distinct behavior. Playback pauses off-screen and in hidden tabs. Reduced motion offers still steps. Lists highlights precisely the values in `values[1:3]`. Use Algo Lab’s coordination of stage, steps, and code as the reference. [Algo Lab Hash Tables](https://byte-sized-algorithms.vercel.app/#/hash-tables/1)
- Preserve the three Village problem previews, their inputs, outputs, staged hints, and LeetCode links. They are Valid Anagram, Reverse Words in a String III, and Merge Sorted Array from the following two chapters. The prototype saves browser-local read marks. Quest completion and XP awards belong to the production practice flow. See the production curriculum, XP, ranks, prerequisite chain, and boss treatment in [AGENTS.md](../../AGENTS.md).

### Source and verification

- Edit [the prototype source](prototype/) and build from the repository root with `npm --prefix tasks/landmark-navigation/prototype run build`. If the dependencies are missing, run `npm --prefix tasks/landmark-navigation/prototype ci` first. The build produces `prototype/dist/index.html` and refreshes [the identical offline preview](prototype.html). The building blocks are [lesson markup and navigation](prototype/main.js), [layout and visual styles](prototype/style.css), [teaching copy](prototype/village-lessons.js), [Python samples](prototype/python-examples.js), and [walkthrough playback](prototype/village-demos.js).
- The deployed full-width pass was checked in Chrome at 320, 390, 1440, 1660, and 2200 CSS pixels. Checks covered shared gutters, code alignment, animation pause and replay, read-mark persistence, problem hints, and prerequisite navigation. All 22 Python examples were executed against their displayed outputs during the step-control pass. A fresh independent reviewer verified the wide layout.
- Prashant asked to spend fewer credits on screenshots. Use browser assertions for repeat checks and capture only representative states needed for visual review. Small fixes should preserve adjacent lesson layouts, the intro art alignment, code readability, and animation controls. Review the relevant states together before delivery and report what the independent review caught.
- Keep prototype work in this packet. `source/index.html` and `the-interview-grind.html` are the existing full game-styled track. The current prototype work used the frozen curriculum as an input. Confirm the scope of a future build before touching the full track or broadening the design to the remaining chapters.

## 1. Finish the Python lessons page

Make **Python Village** the first chapter in the existing reader. Render all nine entries in their existing order, including lists, shared grid rows, strings, mutable defaults, hashing and useful Python idioms. Give each lesson a direct link, keep its Python examples beside the explanation, and bring over the existing list and dictionary animations. Keep the existing drills available as optional practice. The result is a complete Python refresher you can open and read from the course index.

## 2. Put the recent interview problems one click away

Add **Recent interview problems** next to **Python Village** in the guide’s entry points. Use the repository’s existing recent additions and linked side quests. Group them by technique and link each one to the relevant lesson. Reuse the full cards where they exist, including the examples, staged hints and takeaways. Show the existing description and LeetCode link for linked side quests. The current curriculum has recent-season references in its copy, including Product of Array Except Self, Meeting Rooms II, Time Based Key-Value Store and LRU Cache. Check the provenance of those entries before applying a **Last six months** label. Where the source gives only a season or year range, use **Recent interview problems**.

## 3. Bring the remaining chapters into the reader

Extend the existing reader to all nine stops with the introductions, concepts and problem cards already in the curriculum. Keep concepts above their related problems and make it easy to jump to a technique, return to the index, or open a linked problem directly. Flag confusing Python explanations or ambiguous problem wording for a focused editorial pass. Keep guide material browseable and carry existing progress, XP and prerequisite behavior into the practice flow. Propose further lessons or problems where the integrated guide reveals a concrete coverage gap. Apply approved content edits and additions to the curriculum.

## 4. Carry over and smooth the existing motion

Reuse the list, counting, anagram and cache players from the full page. Carry each transition through the reader without jumping the text or losing the caption. Items enter one by one, playback pauses off-screen, and replay begins from empty. Keep chapter transitions brief and respect the reader’s reduced-motion preference. Ship the same guide as a static site and a self-contained offline HTML file. Check chapter links, examples, hints and playback on desktop and phone. Defer artwork sizing and any other visual polish until the guide is assembled.
