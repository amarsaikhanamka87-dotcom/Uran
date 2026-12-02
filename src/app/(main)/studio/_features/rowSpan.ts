import type { Point } from "@/types/pattern";

/** Leftmost and rightmost x (cm) where the horizontal line at `y` crosses a closed pattern polygon. */
export function rowSpan(polygon: Point[], y: number): { left: number; right: number } {
  let left = Infinity;
  let right = -Infinity;
  polygon.forEach((from, index) => {
    const to = polygon[(index + 1) % polygon.length];
    const low = Math.min(from.y, to.y);
    const high = Math.max(from.y, to.y);
    if (y < low - 1e-9 || y > high + 1e-9) return;
    const crossings = high - low < 1e-9 ? [from.x, to.x] : [from.x + ((to.x - from.x) * (y - from.y)) / (to.y - from.y)];
    for (const x of crossings) {
      left = Math.min(left, x);
      right = Math.max(right, x);
    }
  });
  return { left, right };
}
