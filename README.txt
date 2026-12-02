THE INTERVIEW GRIND — FULL PACKAGE
==================================

the-interview-grind.html
    The finished track as one standalone page. Everything is embedded in
    this single file (landmark images, fonts, avatar, animations, all
    concepts and problems), so it opens in any browser with no other
    files needed. This is the file to use day to day.

source/index.html
    The page exactly as it was built, before the standalone export.
    Same content as the file above.

source/assets/
    The nine landmark cut-out images used by the map and ribbon
    (village, meadows, foothills, chainwood, forest, isles, highlands,
    ridge, mountains) plus the two Nunito Sans font files. In the
    finished page these travel embedded as data, so the page never
    loads them from this folder; they are here as separate files
    for reuse.

content/track-content.json
    Every rank, stop, concept and problem on the track as plain data:
    the six ranks with their XP thresholds, and for each of the nine
    stops its concepts (each naming the animation that teaches it) and
    its problems (with LeetCode slugs, the problems' own examples,
    hint stages and takeaways).

AGENTS.md
    The complete record of this project: what was built, every design
    decision and correction, the rules any future work must follow,
    the build history, and what is still outstanding. Read it first.

A note on the avatar and the animations: there are no separate image
or video files for them anywhere, because they are not files — the
traveller, its rank-by-rank outfits and its dances (the Floss, Orange
Justice, the Dab and the rest), and every concept animation, are drawn
and choreographed by the code inside the HTML itself.
