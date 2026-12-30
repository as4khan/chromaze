# Chromaze M3 — Individual PNG Assets

Extracted from the supplied `chromaze_m3_transparent_asset_sheet.png`. Each file is a standalone RGBA image retaining the original transparent alpha and artwork. No generative image recreation or recoloring was performed.

## Contents

- `mechanisms/`: 16 base sprites — 4 colors × 4 states (inactive switch, active switch, closed gate, open gate).
- `mechanisms/`: 8 optional vertically rotated gate sprites (closed/open × 4 colors). This is a simple 90-degree transformation of the original artwork.
- `ui_fx/`: 4 small cyan state icons, a cyan switch-to-door tutorial illustration, a cyan activation halo, and a cyan unlock burst.
- `manifest.json`: filenames, sizes, and nontransparent content extents.

## Important integration details

- Switch states for each color share a **268 × 216 px** transparent canvas. Door states share a **410 × 216 px** canvas, so animations won't jump because of inconsistent bounds. The vertical gate variants are **216 × 410 px**.
- These artwork sprites are not square: preserve their aspect ratios when sizing with React Native or Skia. Their physical grid collision footprint must be specified separately in level data. Never use sprite pixels for collision detection.
- Both open and closed doors contain the illustrated frame; an open door is not fully transparent. Open state should be truly traversable according to the game engine, regardless of its appearance.
- The asset sheet provides only cyan variants for miniature icons and effects. The 4-color **main** sprite set is complete; colored FX variants would require tinting/generation.
- Cosmetic ball color should remain distinct from switch/door connection color.
- Avoid placing the entire UI sprite artwork on top of tile artwork without testing alignment; the supplied art already includes its own stone borders and highlights. Consider consistent positioning and clipping for tight grid slots.
- The original composite sheet is not included in this archive to avoid duplicating source artwork. Keep the original kit separately as your source-of-truth asset.
