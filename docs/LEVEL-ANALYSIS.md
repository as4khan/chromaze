# Chromaze level analysis

| ID | Name | Grid | Floor | Switches | Doors | Optimal moves | Estimated difficulty | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | First light | 5 × 5 | 17 | 0 | 0 | 5 | Beginner | valid |
| 2 | Around the bend | 6 × 6 | 25 | 0 | 0 | 11 | Beginner | valid |
| 3 | The quiet labyrinth | 7 × 7 | 33 | 0 | 0 | 11 | Beginner | valid |
| 4 | The switchback | 7 × 7 | 32 | 0 | 0 | 12 | Beginner | valid |
| 5 | Crosscurrent | 7 × 5 | 24 | 0 | 0 | 13 | Beginner | valid |
| 6 | Pocket compass | 7 × 7 | 30 | 0 | 0 | 14 | Intermediate | valid |
| 7 | Courtyard | 7 × 7 | 32 | 0 | 0 | 14 | Intermediate | valid |
| 8 | Inner harbor | 9 × 9 | 50 | 0 | 0 | 15 | Intermediate | valid |
| 9 | Pinwheel | 9 × 9 | 48 | 0 | 0 | 18 | Intermediate | valid |
| 10 | Staggered landings | 9 × 9 | 53 | 0 | 0 | 18 | Intermediate | valid |
| 11 | Sundial | 9 × 9 | 45 | 0 | 0 | 19 | Advanced | valid |
| 12 | Glasshouse | 9 × 9 | 53 | 0 | 0 | 19 | Advanced | valid |
| 13 | Long way home | 11 × 9 | 60 | 0 | 0 | 20 | Advanced | valid |
| 14 | Twin galleries | 9 × 9 | 46 | 0 | 0 | 21 | Advanced | valid |
| 15 | The crossing | 9 × 9 | 51 | 0 | 0 | 22 | Advanced | valid |
| 16 | Braided avenues | 11 × 11 | 75 | 0 | 0 | 26 | Expert | valid |
| 17 | Offset atrium | 11 × 11 | 69 | 0 | 0 | 28 | Expert | valid |
| 18 | Tidal chambers | 11 × 11 | 75 | 0 | 0 | 30 | Expert | valid |
| 19 | Double helix | 11 × 11 | 71 | 0 | 0 | 31 | Expert | valid |
| 20 | Switchyard | 11 × 11 | 76 | 0 | 0 | 33 | Expert | valid |
| 21 | First connection | 7 × 5 | 23 | 1 | 1 | 6 | Beginner | valid |
| 22 | Shared current | 7 × 9 | 41 | 1 | 2 | 15 | Intermediate | valid |
| 23 | Crossed signals | 9 × 9 | 53 | 2 | 2 | 22 | Advanced | valid |
| 24 | Coral passage | 9 × 11 | 63 | 3 | 3 | 19 | Advanced | valid |
| 25 | Four-way relay | 11 × 11 | 75 | 4 | 4 | 26 | Expert | valid |

Difficulty is a move-count estimate: Beginner ≤13, Intermediate ≤18, Advanced ≤22, Expert >22. Playtesting is still required.

## Validation errors

None.

## Layout similarity

- Levels 10 / 12: near, 92.5% floor overlap, 8 changed cells.
- Levels 12 / 15: near, 92.3% floor overlap, 8 changed cells.

Comparison ignores start position and all-wall outer padding, and checks rotations/reflections at equal normalized dimensions. Near matches need design review; scaled or reshaped copies can escape this heuristic.
