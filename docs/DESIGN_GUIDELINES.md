# Chromaze design guidelines

Use [DESIGN.md](../DESIGN.md) for the detailed design system, [PRODUCT.md](../PRODUCT.md) for product constraints, and [VISUAL-KIT.md](VISUAL-KIT.md) for asset/effect integration. This is a working summary, not a replacement or a new visual direction.

## Identity and hierarchy

"Find your flow. Leave your color." Keep the responsive maze primary on a quiet dark field. Use original layouts and supplied Chromaze art; AMAZE!!! is a mechanical reference only, never an asset/layout source.

| Role | Established value |
| --- | --- |
| Background / walls | `#111827` / `#2F3B52` |
| Brand action mint / default ball lavender / accent amber | `#5CD6C0` / `#A78BFA` / `#F5B971` |
| Text / muted text | `#F3F5FA` / `#AEBBD0` |
| Floor / recess | `#1D293D` / `#0B1220` |

Reuse `src/theme.ts`, shared buttons, bundled assets, and Space Grotesk typography. Use weight and spacing to establish hierarchy and tabular numerals for counters. Mint remains the primary-action brand color; equipped appearance controls paint/progress/completion colors. Amethyst is the default; all six cosmetic choices are immediately available. Prismatic uses a board-anchored gradient.

## Interaction and motion

- Keep one uninterrupted, linear slide per command at the shared engine speed. Preserve flicks, continuous steering, latest-only buffering, and precise wall stops.
- Paint must follow the ball, match committed coverage without flashes, and stay inside floor geometry. Cosmetic wet streaks and droplets never count as painted tiles.
- Preserve the existing reduced-motion-aware completion reveal and static star results. Disable cosmetic wake/droplets for Reduced Motion. Haptics are optional, non-blocking feedback after commits.
- Keep Undo/Restart disabled during travel and Home usable for safe cancellation. Completion offers readable run/optimal/best moves and thresholds after the final slide commits.

## Layout and accessibility

- Preserve safe areas, centered responsive columns, rectangular-board aspect ratios, and measured width/height fitting. Keep Home and title from overlapping; selectors and completion content must scroll when needed.
- Reuse the existing labeled buttons (minimum height 54 logical units), decorative glyphs, explicit selected/locked/completed states, progress values, and Android Back handling. Do not communicate status through color alone.
- Check short screens, tablets, larger text, all appearances, and Reduced Motion. Screen-reader labels do not make the spatial swipe puzzle fully accessible; non-swipe alternatives remain open.

## Review standard

Check source-derived rules with automated tests where appropriate, then use [DEVICE-QA.md](DEVICE-QA.md) for native appearance and feel. Bundling, mocked native views, and software rendering do not certify physical-device performance or accessibility. Record unverified areas explicitly; do not redesign or tune established mechanics without approved scope and playtest evidence.
