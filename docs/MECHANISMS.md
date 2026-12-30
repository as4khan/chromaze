# Switches and doors — Milestone 3.0

Connections adds Levels 21–25 after the unchanged original campaign. Its lessons introduce one cyan switch, one amber switch linked to two doors, two independent colors, three colors with a return route, and a four-color relay. Their verified optimal move counts are **6, 15, 22, 19, and 26**. Move count is not a complete measure of mechanic difficulty; phone playtesting is still required.

## Rules and data

All mechanism cells remain `.` in the structural grid. `switches` and `doors` are optional, so the first 20 levels retain their original data and rules:

```typescript
switches: [{ id: 'cyan', color: 'cyan', row: 0, col: 2 }],
doors: [{ id: 'first-gate', switchId: 'cyan', orientation: 'vertical', row: 0, col: 4 }],
```

A switch opens every door referencing its ID. Cyan, amber, purple, and coral are connection colors, independent of the player's ball. Each switch group uses a distinct color so its relationship stays legible. A horizontal door spans a vertical corridor; a vertical door spans a horizontal corridor. Place frames in corridors with neighboring walls; the art and its one-cell collision footprint are deliberately separate.

Closed doors block entry from every direction and cannot be painted. The current slide uses the paint snapshot from its start; crossing a switch does **not** open doors halfway through that slide. Committing the slide paints the reached path and activates its switches. A buffered direction then resolves from that new snapshot without any artificial delay. If the initial tile is a switch, it starts active because the initial tile is already painted.

Door state is derived from committed paint instead of stored separately. Undo restores the previous position, paint, move count, and therefore switch/door state together. Restart restores the initial snapshot; leaving a level discards its in-progress mechanism state. Earned stars and personal bests remain separate and are never revoked by Undo. Every door tile stays in the floor-count objective; opening a door adds no paint or moves by itself.

The solver uses the same dynamic collision query as gameplay. Its painted-floor mask also determines all active switches, so no redundant state dimension is necessary. Minimum solutions are replayed through the production rules before publication.

## Assets and rendering

The supplied `assets/m3/README.md` and `manifest.json` define the unmodified PNGs. All 24 main sprites are referenced literally in `src/mechanismAssets.ts`: four colors, two switch states, and closed/open door states in both orientations. No extraction, image regeneration, recoloring, or dependencies were added. Optional cyan-only UI/FX art remains available without being used for other link colors.

Switch sprites preserve the shared 268×216 canvas. Doors preserve 410×216 or 216×410 canvases; their long dimension is 1.4 tiles so the posts sit on neighboring walls. Open sprites contain an opaque stone center. The renderer clips the open artwork to its original colored side posts, leaving a 0.672-tile clear passage around the 0.64-tile ball diameter. State canvases share their centers throughout transitions.

Closed bars follow committed paint immediately. Switch sprites, open posts, and a small color-matched ring settle over 240 ms on the UI thread, respecting system Reduce Motion. Rendering never holds the next input. The ball renders above the mechanisms. Failed/pending image decoding has a visible colored fallback.

Permanent paint keeps the original static floor mask: changing it when a door opened changed antialiased paint edges during commits. Collision-verified paths already prevent paint/wake from entering a closed door. Splatter uses a separate closed-door exclusion clip; no particle contributes to paint counts. Existing ribbon, cosmetic color/gradient, and rolling ball behavior stay intact.

## Authoring and validation

ASCII drafts still describe floor, walls, and the start. Supply an optional JSON mechanism file:

```json
{
  "switches": [{ "id": "a", "color": "cyan", "row": 0, "col": 1 }],
  "doors": [{ "id": "gate", "switchId": "a", "orientation": "vertical", "row": 0, "col": 3 }]
}
```

For an ASCII line `@....`, the following authors a two-move draft after the 25 published levels:

```powershell
npm.cmd run levels:author -- --input level-drafts/maze.txt --mechanisms level-drafts/links.json --id 26 --name "Linked draft" --focus "Stop to open." --output level-drafts/level-026.json
npm.cmd run levels:validate -- --input level-drafts/level-026.json
npm.cmd run levels:report -- --output docs/LEVEL-ANALYSIS.md
```

Validation rejects unsupported/duplicate colors, duplicate IDs, overlaps, non-floor positions, doors at the start, invalid orientations, unused switches, and missing links. The report includes switch/door counts and dynamic optimal moves. Duplicate detection remains a geometry check, regardless of mechanism placement. Only the two pre-existing near-match pairs (10/12 and 12/15) remain flagged; all five new floor layouts pass that check.

## Saves and iPhone checks

The version-3 progression record and its original storage key remain unchanged. Loading a completed 20-level save derives `unlocked: 21`, `finished: false`, and preserves all completed IDs, best moves, and ratings. The campaign now offers **75 stars**. Finishing Level 20 opens Connections; Level 25 returns Home. Legacy three-level saves still continue at Level 4.

Automated checks cover activation at commit, one-to-many and independent links, closed-door paint counts, impossible self-locked puzzles, Undo/Restart, stale callbacks, buffered passage, schema/CLI authoring, all 24 image decodes, sprite geometry, and all 25 shortest-route/paint-commit replays. Software-Skia alignment review is not a native screenshot or performance test.

On iPhone, verify:

- All four colors, both door orientations, sprite alignment, and open-post readability on small/dense boards with each ball design.
- Activation while crossing a switch without stopping on it; rapid buffered traversal after opening; no pause beyond 50 ms/tile.
- Paint/wake/splatters at closed doors and stable paint edges when doors open.
- Undo immediately after activation, Undo/re-finish after completion, Restart, Home during a slide, and background/resume.
- Reduced Motion, large text/screen-reader switch announcements, and frame pacing at 60/120 Hz.
- A real old 20-level save continuing at 21 with the same bests/stars, and new records surviving relaunch.
