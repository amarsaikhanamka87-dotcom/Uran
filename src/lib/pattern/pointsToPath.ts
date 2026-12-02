import type { Point } from "@/types/pattern";

const round = (value: number) => Math.round(value * 1000) / 1000;

/** Closed SVG path through a list of points. */
export function pointsToPath(points: Point[]): string {
  if (points.length === 0) return "";
  const [first, ...rest] = points;
  return `M${round(first.x)} ${round(first.y)} ${rest.map((p) => `L${round(p.x)} ${round(p.y)}`).join(" ")} Z`;
}
