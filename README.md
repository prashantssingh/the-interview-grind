# The Interview Grind

A Python interview-prep guide organized around landmark chapters. The current reader contains Python Village and samples from Hashing Meadows and Two Pointer Foothills.

## Run the reader

From the repository root, use Node.js 20.19+ or 22.12+.

```sh
npm --prefix source/reader ci
npm --prefix source/reader run dev
```

Vite prints the local preview URL. To build both editions, run `npm --prefix source/reader run build`. Serve `source/reader/dist/` on a static host or open [interview-grind-reader.html](interview-grind-reader.html) directly. Both editions use the same generated HTML.

## Repository guide

- [source/reader/](source/reader/) holds the live Vite application.
- [content/track-content.json](content/track-content.json) holds the frozen nine-stop curriculum and rank ladder.
- [source/assets/](source/assets/) holds the original landmark cut-outs and Nunito Sans fonts.
- [DESIGN.md](DESIGN.md) defines the reader's design and motion. [PLAN.md](PLAN.md) defines the work tickets. [AGENTS.md](AGENTS.md) holds working rules and project history.
- [archive/](archive/) holds research and historical verification captures.
- **Frozen original.** [source/index.html](source/index.html) and [the-interview-grind.html](the-interview-grind.html) preserve the finished game-styled track for reference.
