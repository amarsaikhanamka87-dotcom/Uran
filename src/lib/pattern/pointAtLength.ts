import type { Point } from "@/types/pattern";

/** Walks `distance` cm along a polyline; returns the point and the tangent angle (radians). */
export function pointAtLength(points: Point[], distance: number): { point: Point; angle: number } {
  let walked = 0;
  for (let i = 1; i < points.length; i++) {
    const from = points[i - 1];
    const to = points[i];
    const segment = Math.hypot(to.x - from.x, to.y - from.y);
    const angle = Math.atan2(to.y - from.y, to.x - from.x);
    if (walked + segment >= distance || i === points.length - 1) {
      const t = segment === 0 ? 0 : Math.min(1, (distance - walked) / segment);
      return { point: { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t }, angle };
    }
    walked += segment;
  }
  return { point: points[0], angle: 0 };
}
