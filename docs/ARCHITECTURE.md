# Chromaze architecture

Source-derived baseline for the native iOS/Android prototype. See [README](../README.md) for setup and [PRODUCT](../PRODUCT.md) for scope. The current stack is Expo SDK 58, React Native, React, and strict TypeScript; exact dependency versions live in `package.json` and `package-lock.json`. No web target or backend is configured.

## Ownership and boundaries

| Area | Responsibility |
| --- | --- |
| `index.ts`, `App.tsx` | Entry, fonts, safe areas, local screen navigation, progression lifecycle, and cosmetic preferences. A keyed GameScreen starts a fresh level run. |
| `src/screens/` | Home, campaign selection, ball selection, and gameplay coordination/completion UI. |
| `src/game/engine.ts` | Pure collision/path calculation, painted tiles, immutable snapshots, Undo, and animation timing. |
| `src/game/controls.ts` | Worklet-safe touch recognition and idle/sliding/completing state with one pending direction and unique slide IDs. |
| `src/components/` | Shared controls, campaign/rating presentation, Skia board, paint geometry, and cosmetic splatters. |
| `src/game/stages/`, `levels.ts`, `catalog.ts` | Static authored stage data, ordered manifest, compatibility facade, and synchronous ID lookups. |
| `src/game/progression.ts`, `ratings.ts` | Pure unlock/replay/migration/record rules and move-based star thresholds. |
| `src/storage/` | AsyncStorage I/O, progression merging, and ordered preference writes. |
| `src/theme.ts`, `appearance.ts`, `assets.ts`, `feedback.ts` | Palette, six-ball cosmetic catalog, bundled asset references, and optional haptics. |
| `src/game/solver.ts`, `scripts/level-tools/`, `scripts/levels.ts` | Offline full-paint solving, validation, authoring, and reports; keep solver/Node tooling out of gameplay imports. |
| `tests/` | Node test-runner checks via tsx, including pure rules and mocked native callback/content checks. |

## Mechanics and movement contract

- `.` is floor; walls and missing cells stop travel. A command computes the entire cardinal path to the next obstacle. Blocked commands do not count as moves. The start tile is painted. Connections doors block movement until the linked switch is painted in a committed snapshot. Undo and Restart restore doors from that same snapshot.
- Flicks and continuous dragging coexist. Recognition uses 14-point initial travel, 18-point turns, 22-point reversals, and a 1.25 dominant-axis ratio. Continuing straight updates the touch anchor without another command.
- During movement, the latest direction replaces the single pending command. At completion, the matching slide ID commits one immutable snapshot and attempts that pending command from the stopping tile. Stale/duplicate callbacks cannot commit again.
- Releasing resets touch recognition without cancelling accepted movement or its pending direction. Undo/Restart disable during travel; resets and leaving clear active/pending state. Restart asks for confirmation after a committed move. Undo restores one completed slide's position, paint, and moves. Completion waits for the final commit and discards pending input.

## Rendering and timing contract

GameScreen coordinates committed state and callbacks. MazeBoard animates a complete slide linearly at `MS_PER_TILE = 50` using Reanimated shared values on the UI thread. Skia reads the same clock for ball position and live paint; only deliberate input, reached tile centers, and slide completion bridge to JS.

Permanent paint and the next motion geometry publish atomically. Both active and committed coverage share a floor clip and board-anchored appearance colors; resize scales grid-space geometry without restarting travel. Tile counts reveal reached centers, never the full planned path ahead. Cosmetic wake/droplets do not alter paint coverage and respect Reduced Motion. Optional stop/success haptics never block movement or saving.

## Campaign and persistence contract

The campaign contains 25 levels in five stages, with stable one-based consecutive IDs; UI indices are zero-based. The first three original layouts are retained. Solver-verified minima feed ratings without runtime solving. Three stars allow optimum + max(1, floor(optimum * 0.2)); two allow optimum + max(3, ceil(optimum * 0.5)); every valid finish earns at least one.

Progress uses `@chromaze/progression/v1` with a version-3 payload. Parsing migrates legacy data in memory; completion writes re-read and merge stored achievements. App serializes progression writes and merges late results so replay and delayed saves cannot reduce achievements. Storage read failures prevent overwrite. Cosmetic selection uses the separate `@chromaze/appearance/v1` key. Current position and Undo history are not persisted.

See [CAMPAIGN](CAMPAIGN.md) for migration/record details, [LEVEL-AUTHORING](LEVEL-AUTHORING.md) for catalog validation, and [TESTING](TESTING.md) for dated evidence and device limits. Future validated data loading is a documented boundary, not an implemented service.
