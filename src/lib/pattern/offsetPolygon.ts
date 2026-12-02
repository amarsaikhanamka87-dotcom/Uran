import type { Point } from "@/types/pattern";

/**
 * Offsets a clockwise (screen coordinates) polygon outward.
 * offsets[i] is the distance for the edge points[i] -> points[i+1]; 0 keeps the edge (fold).
 */
export function offsetPolygon(points: Point[], offsets: number[]): Point[] {
  const count = points.length;
  const maxOffset = Math.max(...offsets, 0.1);

  const edges = points.map((from, i) => {
    const to = points[(i + 1) % count];
    const length = Math.hypot(to.x - from.x, to.y - from.y) || 1;
    const dir = { x: (to.x - from.x) / length, y: (to.y - from.y) / length };
    const normal = { x: dir.y, y: -dir.x };
    const shift = offsets[i];
    return { base: { x: from.x + normal.x * shift, y: from.y + normal.y * shift }, dir, normal, shift };
  });

  return points.map((point, i) => {
    const prev = edges[(i - 1 + count) % count];
    const next = edges[i];
    const cross = prev.dir.x * next.dir.y - prev.dir.y * next.dir.x;
    const fallback = { x: point.x + next.normal.x * next.shift, y: point.y + next.normal.y * next.shift };
    if (Math.abs(cross) < 1e-6) return fallback;

    // Intersect the two shifted edge lines.
    const dx = next.base.x - prev.base.x;
    const dy = next.base.y - prev.base.y;
    const t = (dx * next.dir.y - dy * next.dir.x) / cross;
    const corner = { x: prev.base.x + prev.dir.x * t, y: prev.base.y + prev.dir.y * t };
    const reach = Math.hypot(corner.x - point.x, corner.y - point.y);
    return reach > maxOffset * 4 ? fallback : corner;
  });
}
