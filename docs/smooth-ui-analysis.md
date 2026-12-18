# Smooth UI motion audit for The Interview Grind

## 1. What Smooth UI is

**Recommendation — keep the current stack.** Borrow two specific ideas for review, starting with keyboard focus in illustrated problems. I found no case for installing a complete component. No item is approved. No dependency, configuration, source, artwork or reader build changed.

**Installation was deferred under the existing-file rule.** [Smooth UI](https://github.com/educlopez/smoothui#installation) distributes editable React source. Its [CLI](https://github.com/educlopez/smoothui/blob/main/packages/cli/README.md) and [shadcn registry](https://smoothui.dev/docs/guides/installation) install named items. Running the CLI alone would leave the reader without a component. Adding even the CSS-driven Collapsible would introduce missing npm dependencies. There is no single reader runtime to install from the [monorepo root marked private](https://github.com/educlopez/smoothui/blob/main/package.json). The [MIT license](https://github.com/educlopez/smoothui/blob/main/LICENSE) requires retaining the notice in copies or substantial portions.

**Evidence baseline.** The working tree was clean at `aa41909` before this report on 17 December 2026. All reader line references use that revision. Paths beginning with `components/`, `styles/`, `features/` or `app/` are relative to `src/web/`. Upstream links identify the public [catalog](https://smoothui.dev/llms.txt), documentation and registry responses reviewed that day. Registry URLs can change. I inspected manifests without running an installer.

| Question | Finding and consequence |
|---|---|
| React and framework | The [setup guide](https://smoothui.dev/docs/guides/getting-started) targets React 19 and Tailwind CSS 4. React and React DOM 19.2.3 match. Expo 56.0.24 exports web through Metro with local CSS imports and JSX. Next.js is one documented option. Expo is absent from the [framework list](https://smoothui.dev/docs/guides/installation). Compatibility with this export remains untested. See `package.json:5–21`, `src/App.jsx:1–6` and the lockfile version check below. |
| Styling | The reader defines its own colors, sizes, spacing and resets in `styles/style.css:20–84,120–144`. The [Expo web guide](https://docs.expo.dev/guides/tailwind/) shows Tailwind 3. Tailwind 4’s [PostCSS setup](https://tailwindcss.com/docs/installation/using-postcss) uses a different plugin and CSS import. The default import includes [Preflight](https://tailwindcss.com/docs/preflight), which resets margins, borders and headings across the page. A blind import risks changing existing layout even before rendering a new component. |
| Runtime | The reviewed TSX files import `motion/react` and `@/lib/utils`. Some use [Base UI primitives](https://smoothui.dev/docs/primitives), while the [Radix option](https://smoothui.dev/docs/guides/installation) depends on the selected style. Each item has its own manifest. The reader already has Lucide 0.468.0, CSS keyframes, Web Animations and a shared motion preference in `app/motion.js:1–2`. |
| Offline | `src/build/make-offline.mjs:1–44` inlines exported CSS, fonts, scripts and landmark data. Extra imported runtime and generated CSS would also need to work in the standalone file. A component that works on the dev server still needs an offline check. |

**What an installation would touch.** The root directory inspection found no `components.json`, PostCSS config, Tailwind config or JS/TS path configuration. The root package entries in `package-lock.json` resolved Expo 56.0.24 and Lucide 0.468.0, with no top-level installations of Motion, Tailwind, shadcn, clsx or tailwind-merge. The following is the expected npm integration footprint for this project, with conditional changes identified.

| Operation | Files or settings affected |
|---|---|
| Prepare the styling pipeline | Change existing `package.json` and `package-lock.json`, populate `node_modules/`, add `tailwindcss`, `@tailwindcss/postcss` and `postcss` for the [v4 PostCSS route](https://tailwindcss.com/docs/installation/using-postcss). Add a PostCSS config. Import generated utilities in the existing stylesheet or add an entry stylesheet and change the imports in `src/App.jsx`. Confirm Metro processes it before relying on any utilities. |
| Initialize shadcn if using its CLI | [Initialization](https://ui.shadcn.com/docs/cli#init) installs dependencies and sets up configuration, a class helper and CSS variables. Expect a new `components.json`, a helper such as `lib/utils.ts`, and edits to the configured global CSS. Resolve `@/` with project aliases or rewrite copied imports to local paths. The [manual setup](https://github.com/educlopez/smoothui#manual-installation) uses clsx and tailwind-merge. TypeScript source needs resolution in this JSX project. A project-wide conversion is unnecessary. |
| Add one named item | The [Smooth UI CLI](https://github.com/educlopez/smoothui/blob/main/packages/cli/README.md) can install npm dependencies automatically. The alternative is shadcn’s `@smoothui/<name>` namespace. Both copy source. The different targets below come from the default registry. A configured destination may relocate them. No CLI was run. |
| Render or ship later | Wiring a component into the reader would change the call sites in §4. Running `npm run build` would export `dist/` and rewrite tracked `interview-grind-reader.html` per `package.json:6–10` and `src/build/make-offline.mjs:44`. Neither step belongs in this audit. |

Default component paths are `components/smoothui/<name>/index.tsx`. The [shared lib](https://smoothui.dev/r/lib.json) adds `animation.ts`, `springs.ts`, `use-fluid-hover.ts` and `use-hover-capable.ts` under `components/smoothui/lib/`. The [tokens item](https://smoothui.dev/r/tokens.json) supplies light, dark and theme variables plus four global utilities for focus, overlays and transitions.

| Registry item | Direct packages | Additional registry dependencies |
|---|---|---|
| [dialog](https://smoothui.dev/r/dialog.json) | @base-ui/react, lucide-react, motion | Shared lib |
| [collapsible](https://smoothui.dev/r/collapsible.json) | @base-ui/react, lucide-react, motion | None. Motion supplies the reduced-motion hook even though panel movement is CSS. |
| [popover](https://smoothui.dev/r/popover.json) | @base-ui/react, motion | Shared lib and tokens |
| [morph-icon](https://smoothui.dev/r/morph-icon.json) | motion | None |

**Bundle cost.** Measured existing artifacts with Node 25.1.0, byte length and gzip level 9, compressing files separately. The baseline uses existing files on disk. Network transfer was unmeasured.

| Existing artifact | Raw bytes | Gzip bytes |
|---|---:|---:|
| Web entry `dist/_expo/static/js/web/index-0aec6f3ae684890fef1bf2b95161f552.js` | 818,238 | 257,325 |
| All 11 CSS files under `dist/_expo/static/css/` | 84,435 | 22,673 |
| Standalone `interview-grind-reader.html`, including assets | 19,392,030 | 14,106,495 |

[Motion’s published estimates](https://motion.dev/docs/react-reduce-bundle-size) put a small hook around 1 kB and the full motion component around 33 kB minified and gzipped. Lazy loading can reduce the initial payload, with features loaded separately. These figures exclude the other packages, local TSX and generated styles. They cannot establish a Metro delta or be added per component. **Actual reader delta from this audit is zero.** The cost of a future import remains unmeasured.

## 2. Inventory of current motion

The source sweep covered the 28 CSS keyframe definitions, transition declarations and variables, Web Animations calls, frame callbacks, timers, scrolling and state changes in `src/web/`. Times below are **authored milliseconds** unless marked as observed. Eased includes explicit linear interpolation. Stepped means a timed sequence of instant changes. Physics refers to a calculated trajectory. An overshoot drawn with keyframes is classified as eased. The shared reduced-motion signal is `app/motion.js:1–2`. The shared hover timing **H** is 160 ms `ease`, reduced to zero in `styles/style.css:42,691–694`.

**Reading, navigation and controls**

| Surface and trigger | Motion, timing and reduced behaviour | Source |
|---|---|---|
| Masthead on scroll | Scroll-driven smoothstep, p²(3−2p), across 0–120 px. Visible height about 68 → 52 px, with lettering and sticky offsets following. Reduced switches at positive scroll. No fixed duration. | `components/site-header.jsx:24–55`, `components/site-header.css:1–55`, `styles/style.css:74–84` |
| Reset hover or keyboard focus | H for foreground/background. Arrow rotates through +22° and −371° to −360° over 720, cubic-bezier(.5,0,.22,1). Page folds and flips over 570 ease-in-out after 65. Reduced skips both. | `components/site-header.css:89–123` |
| Reset succeeds | Check stroke draws over 360 ease-out. Done label switches instantly and clears after 1,800 or renewed progress. Reduced shows the check immediately. | `components/site-header.jsx:57–83`, `components/site-header.css:99–113` |
| Back hover/focus and leave | One SVG path withdraws B through k over 620, then rethreads over 550 after the 160 background change. Half-cosine easing, duration proportional to remaining distance on reversal. Ripple starts at 85%, ramps for 160, advances one radian per 36 ms with a 56-unit wavelength. Reduced swaps between lettering and still arrow. | `components/back-link.jsx:11–32,59–78,89–146`, `styles/style.css:242–256,319–325` |
| Hash, browser history, sidebar selection | Destination focus and scrolling use immediate browser positioning. Scroll tracking is frame-scheduled. The dark current-lesson pill switches instantly. Noncurrent lesson hover enters with H on background. Other sidebar links use H for background and text. | `app/use-reader-navigation.js:10–50,66–86`, `app/use-course-position.js:1–67`, `styles/style.css:319–356` |
| Chapter and quest branches | Grid rows 0fr ↔ 1fr over 200 ease, opacity 160 ease, chapter border H. Quest chevron turns 180° instantly. Inactive lists become inert. Reduced removes the transition. | `styles/style.css:329–342,457–482,691–694`, `components/course-index.jsx:60–94,102–121` |
| Read progress | Completed lesson inserts the node and check immediately. Eligible nonfinal branch guide scales down from its top over 220 ease-out. Removal drops the matching transition rule. Reduced fills immediately. Lesson and section checks require their underlying marks, including the warm-up. Navigation changes location only. | `app/use-read-cards.js:24–35,69–87,101–105`, `components/course-index.jsx:15–55`, `styles/style.css:380–425` |
| Card hover, overview and reader | H on top inset, shadow, border, background and opacity. Hover lifts 4 px and siblings dim to .9. Reduced keeps a static highlight without lift. Tile focus also activates art and border. | `styles/style.css:191–192,209–232`, `styles/lesson-parts.css:846–849` |
| Sticky section fade | Fixed gradient below the heading, 1.2 rem high. Scroll moves cards through it without a time-based fade or entrance. Measured 19.1875 CSS px at all three widths. Same in reduced mode. | `styles/style.css:71,577–605` |
| Controls | H for shared button foreground/background, Mark background, step-dot shadow, disclosure trigger background/text and close color. Step-dot fill, Undo hover, scene button hover, links and focus outlines switch instantly. | `styles/style.css:667–683`, `styles/lesson-parts.css:27–45,70–87,295–315,520–535,585–601`, `styles/quest-scenes.css:5–20`, `components/chapter-end.css:374–394` |
| Python tabs and Copy | Tab text shifts to gold with H. Underline, active panel, code pointer and output switch instantly. Copy hover and live result are instant after the clipboard attempt, feedback clears after 2,500 or a tab change. | `styles/lesson-parts.css:383–418`, `components/code-example.jsx:65–106`, `components/code-line-pointer.js:1–14` |
| Warm-up | Practice tabs, hint, answer and retry swap immediately. Output uses native details with an H 180° chevron. Explanation rises .25 rem and fades in over 220 ease-out. Count items repeat after 80 + 110 × index. Reduced removes the motion. | `features/first-program/first-program-passage.jsx:17–26,40–97,125–139`, `features/first-program/first-program.css:59–84`, `styles/lesson-parts.css:481–510` |
| Lesson help, nudges, diagrams, quest examples | Disclosure caret flips instantly. Popup visibility and focus change on commit. Next nudge and native quest details reveal immediately. Diagram is fixed and centered. Star tooltip uses browser timing. | `components/disclosure.jsx:5–54`, `components/problems.jsx:19–38,76–89`, `styles/lesson-parts.css:553–581,644–668` |

**Read-card motion and sound**

| Stage | Motion and timing | Source |
|---|---|---|
| Press and release | Eased squash to scale(1.035,.89) over 42 ease-out. Release overlaps burst for 132 ease-out, through (.99,1.045) at 46%. | `components/read-burst.js:1,31–51` |
| Burst | Physics sampled at nine keyframes for 14 particles. Vertical displacement −vt + 745t² with t in seconds, horizontal damping, spin and fading. Random 285–360 with one fixed 360. Fold waits for all particles. | `components/read-burst.js:2–28,48–59` |
| Retraction | Three concurrent 410 effects. Height reaches target −7 px at 69% using cubic-bezier(.46,.04,.2,1), then +5 at 84%, −1 at 94%, then target using ease-out, ease-in-out and ease-out. Body lifts up to 82 px and fades by 58% using ease-in then ease-out. Bar rises 5 px and fades in between 56% and 81% ease-out. | `components/read-card.jsx:9–33` |
| Audio cues | Pop 70 at burst start, filtered whoosh 270 at retraction start, chime on landing with tones of 150 and 190 separated by a 38 onset offset. Linear attacks and exponential decay. Audio unlock requires trusted input. | `components/read-sounds.js:4–37,40–62`, `components/read-card.jsx:48–51,86–87` |
| Commit, cancellation and Undo | Nominal visual path 42 + 360 + 410 = **812**. Undo height expands over 200 ease. Reduced bypasses the burst, sound setup and fold animation. Preference changes cancel motion. Reset cancels pending work. Leaving during a burst retains the mark. | `components/read-card.jsx:75–143`, `components/read-burst.js:41–59` |

**Teaching motion**

| Interaction | Motion and timing | Source |
|---|---|---|
| Shared timeline | Manual fill uses min(820, 320 + 125 × distance) and cubic-bezier(.26,.55,.28,1). A full single step takes 445. Autoplay fills for 1,470 with cubic-bezier(.3,.26,.62,.84), including 850 lead and 620 movement. Interrupted seeking uses the visible fraction. | `features/walkthrough/step-flow.js:1–23`, `features/walkthrough/step-player.js:6–8,267–279,321–340` |
| Source, moving value, list pointer | Adjacent transfers select the source, hide the traveling copy through 22%, show it at 24%, then move with cubic-bezier(.3,.65,.25,1). Direction reverses for backward steps. Skips, cache hits and nonadjacent seeks avoid spurious transfers. | `features/walkthrough/step-player.js:215–276` |
| Cache shelf | Linear keyframes hold through 24%, travel via midpoint at 60%, then settle. Active reordered item lifts .75 tile height. Evictions fade through .4 to zero. Same movement clock. | `features/walkthrough/step-player.js:173–188,228–231` |
| Arrival | Numbers slide up and crossfade, old by .65 em and new from .55 em. Caption rises .3 rem. All 240 ease-out. Stage, step, live values, line highlight and output update on arrival. Off-screen playback pauses. Reduced seeks immediately and uses saved or configured preview state. | `features/walkthrough/step-player.js:78–100,154–170,203–212,285–339,370–389`, `components/code-line-pointer.js:1–14` |
| Tree comparison | Shared seek formula and curves. Autoplay starts at 500 then uses 920 per step. Current node scales to 1.15 at 45% of 320 ease-out. Queue, stack and visit text update discretely. Off-screen playback pauses. Reduced starts completed. | `components/tree-comparison.jsx:42–87,109–154`, `components/tree-comparison.css:17–20` |
| Frequency-map comparison | First intersection starts count color pulses of 420 ease, staggered 180 per column. Arrow strokes draw for 320 ease-out at 760 and 1,080. Target pulses for 420 at 1,350. Reduced stays static. | `components/concept-diagram.jsx:36–51`, `components/concept-diagram.css:59–73` |

Walkthrough Play, Pause, Replay and Restart symbols switch instantly with the action label. The step indicator carries the movement. See `components/walkthrough-parts.jsx:14–43` and `styles/lesson-parts.css:234–240`.

**Overview and quest art**

Hover or keyboard focus repeats the tile border and shadow pulse every 1,800 ease-in-out. Each landmark effect loops with the individual start delays below. Reduced motion keeps the static tile highlight. The source for the delays and artwork mapping is `components/landmark-art.jsx:8–55,68–76`. The adjacent CSS references are lines in `styles/landmark-scenes.css`, with the common trigger at 111–123.

| Landmark | Eased effect and period | Start delays in ms | CSS lines |
|---|---|---|---|
| Village | Fireworks expand and fade, 2,700 ease-out | 0, 220, 650, 1160 | 25, 124–128 |
| Meadows | Leaves drift, rotate and fade, 2,700 ease-in-out | 0, 150, 480, 760, 1120, 1240 | 52, 129–133 |
| Foothills | Lantern glow scales and brightens, 1,800 ease-in-out | 0, 280 | 61, 134–137 |
| Chainwood | Fireflies drift and blink, 2,800 ease-in-out | 0, 160, 490, 680, 900, 1150 | 67, 138–143 |
| Forest | Branch lights grow and fade, 2,600 ease-out | 0, 150, 280, 310, 490, 530, 720 | 74, 144–148 |
| Isles | Rings expand and fade, 2,200 ease-out | 0, 150, 520, 660, 810 | 82, 149–153 |
| Highlands | Mist drifts horizontally, 3,100 ease-in-out | 0, 200, 520 | 90, 154–158 |
| Ridge | Beacon expands and fades, 2,500 ease-out | 0, 280, 570 | 96, 159–163 |
| Mountains | Snow falls diagonally, 2,800 linear | 150, 0, 400, 640, 260, 500, 670, 510, 230, 810, 320, 890, 100 | 104, 164–168 |

Both quests use `styles/quest-scenes.css:28–35,38–91,128–204` and `components/landmark-art.jsx:79–112`.

- **Entrance.** Once ready, hover/focus plays a 2,800 linear approach with opacity, position and scale down to .68. Summon ring expands over 720 ease-out. Idle and step sprites alternate every half-cycle of 360 step-end, six cycles after 520.
- **Inside.** The 16,000 linear patrol holds at the chest, altar and wall. Direction, standing, stride visibility and peeking share the 16,000 step-end clock. Walking sprites loop every 360 step-end. Orb glow uses 16,000 ease-in-out, visible between 43% and 58%. Pause or loss of intersection suspends the loops. Reduced shows a standing traveler and hides the toggle. The pause icon switches instantly.

**Chapter ending**

All times below are milliseconds. The route is computed from rendered artwork. Each row cites `components/chapter-end-motion.js` unless otherwise identified. The measured Python Village route duration was 15,498.6 ms at each tested width, read from the avatar’s Web Animation timing. Actual viewing time depends on pauses.

| Phase | Physical behaviour and timing | Lines |
|---|---|---|
| Desk | Code lines step in at 30 + 260 × index and disappear at 1,000. Three packets start at 1,000 + 115 × index, fade in by 65, hold through 175 and disappear at 215. Letters rise and scale from .65 to 1.15 then 1 between packet offsets 155, 250 and 385. Mac glow peaks 230 after EOF then subsides. Linear except stepped code. | 3–11, 272–304 |
| Stand and approach | Stepped seated → yawn at 1,720 → stretch at 2,440 → stand at 3,290 → bag held at 3,750 → walk at 3,900. Gait changes every 105. Linear walking at 155 px/s with minimum 360. | 3–11, 112–116, 151–161, 175–195 |
| Stow and mount | Open saddle 140 after reaching the scooter. Wait 220. Lift, narrow and clip the bag behind the rim over 920 ease-in-out at offsets 0, 210, 470, 610 and 920. Arm poses step at +330 and +690. Wait 220, close, mount over 285 ease-in-out, hold 205 before departure. | 117–123, 158–163, 185–246 |
| Ride and retrieve | Ride duration is distance at 320 px/s, minimum 710. Ease-in departure, linear middle, ease-out final segment. After arrival wait 90, dismount for 270, move to storage over 240 ease-in-out, wait 100, open, wait 220, reverse bag transfer over 920 with arm changes at +250/+590, close 220 later. Scooter sprites step. | 123–133, 161–169, 188–246 |
| Walk, peek, wave | Wait 130 after closing, move behind the sign at 185 px/s nominal, minimum 480 ease-in-out. Foot switches on. Wait 225, lean out over 330 ease-out. Wave starts 390 after peek, changes pose every 170 for three changes and returns to lean 100 before pointing. Point at wave +850, timeline ends 980 later with pose held. | 133–144, 166–181, 248–260 |
| Dialogue and stone | Hi! fades in and out over 120 each. Click this fades in over 140. Pulse layer appears over 240, all linear. Two ease-out rings repeat every 2,400 separated by 1,200. Stone stays fixed. | 261–271 and `components/chapter-end.css:109–121` |
| Pause, replay and reduction | Half-visible threshold gates playback. Pause freezes effects and rings. Replay resets the timeline. Resize restores elapsed time. Reduced skips travel and holds EOF, pointing, dialogue, foot and steady outline. Pause/Resume and Replay controls change discretely. | 57–75, 100–110, 140–149, 306–336 and `components/chapter-end.jsx:71–97,147–154`, `components/chapter-end.css:179–211,432–437` |

## 3. Gap analysis

**Measurement method.** Headless Chrome 159.0.8154.60, existing local Expo server on port 8081, isolated profile, device scale factor 1. Viewports were 1100 × 900, 1440 × 900 and 1920 × 900 CSS px. After fonts loaded, the trigger was scrolled to center and allowed to settle for 350 ms. One scripted click per case and width was followed by 18 animation-frame samples of rounded rectangles, subtree animations and focus. Median frame intervals were 16.7 ms for the four cases below, maximum 16.8 ms. Reduced motion was repeated at 1440 × 900 for the three available controls. The quest pause control is hidden in that mode. A first-frame change means the first callback already saw the final state. It does not measure display latency or prove dropped frames.

| ID and location | Observed at 1100 / 1440 / 1920 | Interpretation and matching technique |
|---|---|---|
| G1 · Blind 75, #417 Pacific Atlantic Water Flow, Show diagram | Height 0 → 332 px on frame 1 at all widths. Card height stayed 404 / 327 / 305 px. Only the close control’s color transitioned. No backdrop or modal focus boundary. | The centered surface takes over the view while keyboard input can move behind it. [Dialog](https://smoothui.dev/docs/primitives/dialog) couples a backdrop with contained focus and Escape. This is the strongest gap. |
| G2 · Blind 75, #1 Two Sum, Examples | Details height 20 → 114 px on frame 1 with zero subtree animations. Footer top moved 502 → 596, 526 → 596 and 502 → 596 px. Card heights changed 349 → 443, 327 → 398 and 305 → 399 px. | The action row moves 70–94 px with no intermediate position. [Collapsible](https://smoothui.dev/docs/primitives/collapsible) reveals height and opacity together. This could make the movement traceable. It cannot eliminate the space needed by the example. |
| G3 · Python Village, first Lists Why control, `lists-dojo-idea-2-why` | Popup 0 → 132 px on frame 1 at all widths. Parent remained 248 / 245 / 245 px. Close received focus, closing returned it. Only close color transitioned. | [Popover](https://smoothui.dev/docs/primitives/popover) could soften the abrupt appearance with an anchored scale and fade. The help is already anchored and surrounding content stays still. Low payoff. |
| G4 · Blind 75 exploration pause | Pause → Resume on frame 1. Icon wrapper stayed 17 px high at all widths with zero subtree animations. | [Morph Icon](https://smoothui.dev/docs/components/morph-icon) can interpolate Play and Pause geometry. The instantaneous state change tells the reader the scene stopped. No demonstrated usability problem. |

**Keyboard reproduction for G1.** At all three widths, opening `blind-75-problem-417-diagram` focused Close. One Tab moved to `blind-75-nudge-417` behind the open diagram. Escape there left the diagram open. Refocusing Close and pressing Escape dismissed it and returned focus to Show diagram. The handler lives on the disclosure wrapper in `components/disclosure.jsx:30–50`. The centered styling at `styles/lesson-parts.css:658–668` does not change that boundary. This is a specific instance of [audit F07](unslop-pass-1-audit.md#L152-L158).

**Reduced and settled controls.** At 1440 reduced, G1 and G3 reached the same 332 and 132 px heights on the first sample without transitions. G2 retained the 20 → 114 px reveal and 70 px footer displacement. In separate Python Village runs, the first Mark as read showed the burst at 66 / 52 / 52 ms, the three collapse effects at 458 / 452 / 462 ms and the folded card with no active collapse at 876 / 867 / 882 ms. Reduced at 1440 was folded with no effects on the first sample at 27 ms. These are single elapsed observations including scheduling and rendering. The authored 812 ms path is unchanged. Scripted clicks do not unlock audio, so sound timing in §2 is source evidence only.

The [earlier audit’s B6 threshold](unslop-pass-1-audit.md#build-side-checks) of 150 ms would flag both the read sequence and a 445 ms single-step seek. The source selection and arrival phases teach an operation, and the read sequence confirms a deliberate action. Neither is a candidate for shortening. The fixed heading fade and completion-only guide also have no evidenced gap here.

## 4. Proposals, ranked by payoff

**Zero direct adoptions.** The two recommended items are independent decisions. Each keeps the No-Accent Minimal colors, bundled type, compact measurements and existing card structure documented in [the design](../DESIGN.md#review-checklist). Costs below are engineering estimates from the named effects and §1 dependencies. No proposed implementation has been bundled.

**P1 · Illustrated problem focus — adapt-as-inspiration.** The keyboard escape failure makes this worth addressing even with all motion disabled.

- **Where and replacement.** Only the Show diagram branch of `components/problems.jsx:83–86` and its fixed presentation in `styles/lesson-parts.css:658–668`. Replace the centered nonmodal disclosure with a native modal dialog using the existing diagram, title, Close control, dimensions and placement. Keep Why and nudges nonmodal.
- **Interaction.** Take [Smooth UI Dialog’s focus and backdrop behaviour](https://smoothui.dev/docs/primitives/dialog). Move focus to Close immediately, keep Tab and Shift+Tab inside, dismiss on Escape, Close or backdrop click and restore the initiating button without scrolling. Keep the surface still and fully readable. Fade a uniform reader-ink backdrop from clear to 16% over 120 ms ease-out on entry. Clear immediately on close. These values are proposed review settings. No spotlight, blur, panel zoom or change to the underlying scene clock.
- **Cost and risk.** Zero added packages. One temporary viewport backdrop, a small markup and CSS change and focus lifecycle handling. Avoid the [stock Dialog](https://smoothui.dev/r/dialog.json) dependency set and its spring entrance. Medium risk because modality changes keyboard and outside-click behaviour. Check top-layer positioning, scroll restoration, focus after route changes and interaction with the sticky header. Reduced shows the final backdrop immediately with identical controls.

**P2 · Quest example expansion — adapt-as-inspiration.** A short reveal would make the measured footer displacement easier to follow.

- **Where and replacement.** Only `.quest-examples` in both quests, `components/problems.jsx:76–79` and `styles/lesson-parts.css:638–655`. Keep native summary, white example insets, two-column grid and the #20 two-up exception. Replace only the instant opening and closing of this region.
- **Interaction.** Follow the [Collapsible source](https://smoothui.dev/r/collapsible.json) with a clipped height and opacity transition from zero to natural height and back. Use its 200 ms cubic-bezier(.23,1,.32,1) as the preview setting for this previously instant action. Leave the summary in place. Reverse from the current size if toggled again. No scaling or translating text. Reduced and browsers without intrinsic-size transitions keep native immediate disclosure.
- **Cost and risk.** Zero added packages with a CSS enhancement to the native details content. Height changes can require layout each frame across both cards in a row. Medium risk of scroll anchoring, interrupted clipping and interaction with Mark as read. This 200 ms preview exceeds B6’s 150 ms threshold if opening examples enters the five most frequent actions. Reject it if measured tracking or repeat use gets worse.

**P3 · Lists Why popup — reject.** G3 shows stable surrounding geometry and correct focus return, so scaling text offers little benefit.

The [Popover](https://smoothui.dev/r/popover.json) and [shared overlay settings](https://smoothui.dev/r/lib.json) would replace the instant reveal in `components/lesson-passage.jsx:11` and `components/disclosure.jsx:24–54` with opacity and .97 → 1 spring scaling, then a 150 ms exit. Stock cost includes Base UI, Motion, shared helpers and global tokens. Reduced skips movement. Portal positioning and delayed dismissal could interfere with the sticky reading stream. Keeping the current control costs zero.

**P4 · Scene pause icons — reject.** A morph would make the symbol continue moving after the reader requests a stop.

The [Morph Icon Play variant](https://smoothui.dev/r/morph-icon.json) would replace the immediate Lucide swap at `components/landmark-art.jsx:109–111` and `components/chapter-end.jsx:151–153` with an eased SVG geometry change, default 300 ms. It adds Motion and animated SVG attributes, with zero duration in reduced mode. The settled controls already communicate the action on frame 1 in G4. Keep both scene controls and timing intact at zero cost.

## 5. Explicit rejections

These are exclusions for the [Smooth UI catalog](https://smoothui.dev/llms.txt) and related presentation patterns. The row numbers refer to the [main checklist](unslop-pass-1-audit.md#20-main-tells), [supplementary checks](unslop-pass-1-audit.md#five-supplementary-tells) and [build checks](unslop-pass-1-audit.md#build-side-checks).

| Excluded component or pattern | Reason |
|---|---|
| Glow Hover Cards, Border Beam, decorative orbs | Main 11. Extra light around cards would compete with the approved tile pulse and illustrated light sources. |
| Hero or button gradients, Aurora Curtain | Supplementary gradient check. Keep neutral surfaces and meaningful quest colors. The sticky fade and difficulty stars already have specific jobs. |
| Infinite Slider, marquee and auto-advancing carousels | Moving content would undermine the continuous reading order and stable hash destinations required in `DESIGN.md:32–33`. |
| Magnetic Button, Magnetic Field and cursor-follow controls | B7. The pointer target must stay put, particularly the confined Back hit area in `DESIGN.md:43`. |
| Pointer spotlights, moving illumination and hover masks | They compete with the current-location pill and lack an equivalent stationary keyboard reading state. P1 uses a uniform modal backdrop only. |
| Glass Card, holographic foil, liquid metal and shader surfaces | Supplementary glass check. Frost, reflections and animated texture would replace the reader’s solid paper and code surfaces. |
| Scroll Reveal Paragraph, parallax, kinetic headings and staggered section entrances | Main 19. Content needs to be visible immediately on deep links. The heading fade already describes the scroll boundary. |
| Page Preloader, cinematic route wipes and full-screen transitions | B9 and `DESIGN.md:32`. They put another visual operation between navigation and focused reading. |
| File Tree replacement, floating navigation and scroll-progress widgets | `DESIGN.md:32,42`. Scroll location must never stand in for earned completion or displace the pinned index. |
| Smooth Button everywhere, generic confetti or success sparkles | Main 6 and B1. The authored read burst and Reset check already identify the two successful actions. |
| Decorative live dots, rolling counters and animated acceptance statistics | Main 10 and 17. Snapshot data must not imply a live feed. |
| Marketing hero blocks, testimonial rails, pricing cards and promotional badges | Main 14–15. The overview is a curriculum map with eleven destinations. See `docs/curriculum-inventory.md:7–25`. |

## 6. Verification plan

**Approval comes first.** Test one approved item at a time. Capture the current implementation before editing and the candidate afterward. No before/after film, new build or user acceptance is claimed in this report. The comparison procedure follows `DESIGN.md:12–18,32–37,42–48` and `docs/unslop-pass-1-audit.md:331`.

| Item | Matched film and input | Acceptance and affected rows |
|---|---|---|
| P1 | Blind 75 #417 at the G1 scroll position. Record opening, Tab, Shift+Tab, Escape, reopen, Close and backdrop click. Repeat with a chapter diagram, NeetCode 150 and both a grid and graph. | Focus is inside on opening and cannot move to the nudge. Every dismissal restores the trigger. No background activation, scroll jump, card movement or lost focus. Check B5 and B9. Inspect B7 for control reach and B10 without claiming the backdrop alone passes it. Main 11 stays clear. |
| P2 | Blind 75 #1, both quests’ #20 and a long wrapped example. Record mouse, Enter and Space, a reversal halfway, repeated toggles, fold during opening and Undo. | Summary stays fixed. Footer takes intermediate positions and reaches the baseline endpoint within 1 CSS px. No clipping, oscillation, text scaling, wrong read mark or stranded focus. Compare B6, B9, B10, main 19 and supplementary spacing. Preserve #20 wrapping. |

**Measurement and regression gates**

1. Match Chrome version, 100% zoom, scale factor 1, 900 px height and widths 1100, 1440 and 1920. Use identical route, fonts, saved state, pointer position, scroll offset and keyboard sequence. Film at 60 fps or higher. Keep recordings out of tracked project files. Compare ten runs per interaction and mode, reporting median and worst result.
2. Timestamp input, first visible response, final geometry and focus per frame. Inspect computed timing and animation events. Check proposed 120 and 200 ms durations within one display interval in uninterrupted runs. Report intervals exceeding twice the measured frame period. Apply B9’s 400 ms median threshold separately from completion time. Compare against the same interaction before the change.
3. Observe layout-shift entries, including recent-input entries, alongside per-frame rectangles of the trigger, adjacent card, footer, sticky heading and sidebar. Require no new unexpected shift. Report the intended P2 reflow separately. A zero CLS score alone cannot establish stable controls.
4. Repeat with reduced motion enabled before loading and switched during the interaction. Require immediate settled content, no lingering effects, unchanged keyboard paths and correct focus. Verify hash navigation, Back/Forward, saved walkthrough steps and completion-only guide fill. Recheck the Back thread, read sequence with trusted audio input, Undo, Reset, scene pause/replay and sticky fade against §2.
5. After an approved change, build both editions and run the same tests offline. Compare bytes using §1’s method. Review chapter, topic and quest openings and first cards at all three desktop widths. Record failures, checklist changes and any unrun checks. Present the matched evidence for that item and wait for acceptance before moving on.

**Approval status.** P1 and P2 can be approved independently. P3 and P4 are recommendations to leave the current behaviour alone. No package installation is required for either proposed adaptation.
