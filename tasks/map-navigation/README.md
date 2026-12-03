# MVP map navigation

Work through the tickets in order. Stop after each delivery and wait for Prashant’s acceptance before implementing the next ticket. The tickets share navigation code, so implement them one at a time. A second agent can independently verify the active ticket.

Start with Task 01. Scrolling to Algorithmic Mountains and opening it gives Prashant a concrete landing behavior to try before any work on the ribbon or prerequisite links.

## Tickets

- [01 · Open a landmark at its introduction](01-open-landmark.md)
- [02 · Switch stops and return to the map](02-ribbon-and-return.md)
- [03 · Make the last navigation action win](03-rapid-navigation.md)
- [04 · Land prerequisite links on the named card](04-prerequisite-destination.md)
- [05 · Verify the complete nine-stop journey](05-navigation-signoff.md)

## Common handoff checks

- Verify the ticket’s acceptance criteria in both HTML editions. Personally inspect fresh desktop and phone captures of the actual page, including the initial map and the opened stop, in a light host setting.
- Preserve the existing stop IDs, artwork, transitions, and frozen curriculum. Keep the source usable as a static site and the standalone HTML usable as a local file. Use the standing requirements in AGENTS.md during review. The separate standing-spec sheet was unavailable at its recorded path in this checkout. Flag that limitation before claiming a full review.
- Obtain a fresh, skeptical Superagent review and address its findings. Record the completed change in AGENTS.md and summarize what the review caught in the delivery.
- Include the local preview commands and the exact actions to try. Wait for acceptance before implementing the next ticket.

## Local preview

From the repository root, serve the source edition.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory source
```

Open [the source preview](http://127.0.0.1:8000/). To test the standalone edition, open the file directly from the repository root.

```sh
open ./the-interview-grind.html
```
