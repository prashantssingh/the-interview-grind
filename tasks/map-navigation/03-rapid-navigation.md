# 03 · Make the last navigation action win

## Dependency

Acceptance of [Task 02](02-ribbon-and-return.md).

## Subtasks

Identify delayed callbacks for opening, switching, and closing panels. Cancel or invalidate callbacks belonging to an older navigation action. Preserve the existing easing.

## Acceptance criteria

If the final action selects a stop, that stop owns the visible panel, ribbon selection, and focus. If the final action opens the map, it stays open. No sequence leaves an empty panel beneath a collapsed ribbon.

## Verification

Rapidly select three ribbon stops. Then reopen the full map and immediately select a landmark. Check the final state after all transitions settle, with normal and reduced motion.

## Definition of done

Deliver the previously failing sequence and its passing result alongside the common handoff checks. Stop for acceptance. Apply the [common handoff checks](README.md#common-handoff-checks).

## Local preview

From the repository root, serve the source edition.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory source
```

Open [the source preview](http://127.0.0.1:8000/). To test the standalone edition, open the file directly from the repository root.

```sh
open ./the-interview-grind.html
```
