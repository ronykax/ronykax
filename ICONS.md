# Icons

## Origin

Pixel duotone, asked for by name. The icons sit beside text set in Geist Pixel, so they use square cells with no anti-aliasing to match it. Each icon has its own color.

## Rules

- Canvas: 12 × 12 cells, `viewBox="0 0 12 12"`, `shape-rendering="crispEdges"`.
- Live area: cells 1–10. Wide objects can use the free outer cells (the robot's ears).
- Construction: filled cells only. Each horizontal run of cells is one subpath. No strokes.
- Weight: walls are 1 cell thick.
- Corners: an outer corner is rounded by leaving out its corner cell.
- Diagonals: 1-cell steps.
- Tones: duotone. The outline and identifying details (eyes, mouth, flap, breather hole, slit) are the primary tone (`#` in the ASCII art). The body is the secondary tone (`o`), the same color at 0.4 opacity. The two never overlap.
- Color: `currentColor` in the standalone files. In the README images, each icon has its own hue (`COLORS` in `scripts/build.mjs`): a 600 shade on light backgrounds, a 400 shade on dark.
- Details: holes 1 cell wide (window title-bar dots), gaps of 1 cell between parts.
- Signature: rounded-rectangle body (window, robot, envelope) with corner cells left out.

## Sizes

| Where                    | Cell | Shown at |
| ------------------------ | ---- | -------- |
| README header and email  | 6 px | 72 px    |
| Standalone files `icons/`| 4 px | 48 px    |

The README shows the images at 0.75×, so cells are 9 device pixels on a 2× screen.

## Decisions

- Design is a pen nib, not a pencil. A 45° pencil looked too thin, because its walls are made of cells that touch only at corners.
- The nib stands upright. 45° versions were tried and dropped: on a 12-cell grid the taper, breather hole and slit merge into noise.
- The nib is 9 cells wide (columns 1–9), so it has a center column for a 1-cell slit and breather hole. It sits half a cell left of the canvas center.
- The nib uses the top free cells for a solid grip band. Without it, the nib read as a shield.
- The breather hole is left empty (background), not drawn in the primary tone, so it reads as a hole.
- Icon cells are 6 px, and Geist Pixel label cells are 2 px. The name uses 4 px cells. All are multiples of 2 px.
- The source of truth for each icon is its ASCII art in `scripts/icons.mjs`. `npm run build` writes `icons/` and `assets/`.


## Neighbors

Render new icons beside `window` and `robot`.
