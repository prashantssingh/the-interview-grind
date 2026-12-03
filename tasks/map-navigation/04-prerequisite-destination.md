# 04 · Land prerequisite links on the named card

## Dependency

Acceptance of [Task 03](03-rapid-navigation.md).

## Subtasks

Let the shared navigation path accept an optional card destination. Route the existing “First…” link through it. Remove the independent delayed jump that can scroll the learner away after a newer click.

## Acceptance criteria

A prerequisite link brings the exact named card into view and gives it focus, within the same stop or across stops. A subsequent landmark click takes precedence. Following a link preserves completion, hints, locks, and XP.

## Verification

Try a locked Village card pointing to the first Village lesson, then a locked Mountains card pointing back to Village. Repeat the second case and select another stop before the jump settles.

## Definition of done

Deliver passing results for all three cases and stop for acceptance. Apply the [common handoff checks](README.md#common-handoff-checks).

## Local preview

From the repository root, serve the source edition.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory source
```

Open [the source preview](http://127.0.0.1:8000/). To test the standalone edition, open the file directly from the repository root.

```sh
open ./the-interview-grind.html
```
