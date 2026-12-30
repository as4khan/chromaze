/** Sprite bounds preserve the manifest's shared canvases; their one-tile collision footprint is independent. */
import { Door, Point } from '../game/engine';
export function mechanismRect(point: Point, cell: number, orientation?: Door['orientation']) {
  const aspect = orientation ? orientation === 'horizontal' ? 410 / 216 : 216 / 410 : 268 / 216;
  // Door posts sit slightly on neighboring walls; the gap still clears the ball's 0.64-tile diameter.
  const scale = orientation ? 1.4 : 0.98;
  const width = cell * scale * Math.min(1, aspect), height = cell * scale * Math.min(1, 1 / aspect);
  return { x: (point.col + 0.5) * cell - width / 2, y: (point.row + 0.5) * cell - height / 2, width, height };
}
/** Open art contains an opaque stone center: retain its posts while revealing a ball-width painted passage. */
export function openDoorPosts(rect: ReturnType<typeof mechanismRect>, orientation: Door['orientation']) {
  return orientation === 'horizontal'
    ? [{ ...rect, width: rect.width * 0.26 }, { ...rect, x: rect.x + rect.width * 0.74, width: rect.width * 0.26 }]
    : [{ ...rect, height: rect.height * 0.26 }, { ...rect, y: rect.y + rect.height * 0.74, height: rect.height * 0.26 }];
}
