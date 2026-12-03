# 01 · Open a landmark at its introduction

## Dependency

Nothing.

## Subtasks

Reproduce the issue by scrolling to Mountains on the full map. Update the existing stop-selection path so it renders the chosen stop, brings its introduction into view, and puts keyboard focus on its heading. Use the stop ID so the fix works for every landmark.

## Acceptance criteria

Clicking the Mountains artwork or its name, or activating its map button by keyboard, opens Mountains. The heading is visible below the fixed profile chip, the introduction is readable, and the ribbon identifies Mountains. Browsing there awards no XP and unlocks no cards.

## Verification

Try the artwork, label, and keyboard separately. Inspect the settled view at 1365 × 900 and 390 × 844. Confirm the heading has keyboard focus. Repeat once with Python Village.

## Definition of done

Deliver the two Mountains captures, the local preview command, and the common handoff checks. Stop for your verdict on the landing behavior. Apply the [common handoff checks](README.md#common-handoff-checks).

## Local preview

From the repository root, serve the source edition.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory source
```

Open [the source preview](http://127.0.0.1:8000/). To test the standalone edition, open the file directly from the repository root.

```sh
open ./the-interview-grind.html
```
