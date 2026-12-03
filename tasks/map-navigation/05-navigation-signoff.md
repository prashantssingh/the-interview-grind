# 05 · Verify the complete nine-stop journey

## Dependency

Acceptance of [Task 04](04-prerequisite-destination.md).

## Subtasks

Exercise all nine landmarks and ribbon destinations. Compare the source page served locally with the standalone file opened directly. Record any failure against the ticket that owns it.

## Acceptance criteria

All nine stops show the correct heading, introduction, ribbon selection, and single panel. Every navigation path preserves curriculum order and progress. The final HTML copies match.

## Verification

Check all nine destinations at desktop and phone widths. Repeat the full sample journey by keyboard, run the rapid-switch and prerequisite cases, and personally inspect the captures in a light host setting.

## Definition of done

Deliver a nine-stop results table, preview commands, and independent review findings. Mark navigation complete only after the checks pass and you accept the result. Apply the [common handoff checks](README.md#common-handoff-checks).

## Local preview

From the repository root, serve the source edition.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory source
```

Open [the source preview](http://127.0.0.1:8000/). To test the standalone edition, open the file directly from the repository root.

```sh
open ./the-interview-grind.html
```
