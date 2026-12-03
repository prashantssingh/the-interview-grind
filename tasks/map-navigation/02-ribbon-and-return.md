# 02 · Switch stops and return to the map

## Dependency

Acceptance of [Task 01](01-open-landmark.md).

## Subtasks

Apply the same landing behavior to ribbon buttons. Handle reselecting the open stop after scrolling down. When the full map reopens, restore keyboard focus to the landmark for the stop the learner just left.

## Acceptance criteria

Mountains → Village updates the ribbon selection, header, and single open panel together. Selecting Village again brings its heading back into view. Tapping the ribbon background or using the compass’s Full map action returns to a usable map.

## Verification

Complete Mountains → Village → full map by touch and keyboard. Check focus after each step, including after the ribbon buttons are rebuilt.

## Definition of done

Deliver the complete sample journey for desktop and phone, then wait for acceptance. Apply the [common handoff checks](README.md#common-handoff-checks).

## Local preview

From the repository root, serve the source edition.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory source
```

Open [the source preview](http://127.0.0.1:8000/). To test the standalone edition, open the file directly from the repository root.

```sh
open ./the-interview-grind.html
```
