import type { OutlineSegment, Point } from "@/types/pattern";
import { sampleCubic } from "./sampleCubic";

export type FlatEdgeKind = "seam" | "fold" | "hem";

/** Turns an outline into a closed polygon. edgeKinds[i] describes the edge points[i] -> points[i+1]. */
export function flattenOutline(
  start: Point,
  outline: OutlineSegment[],
): { points: Point[]; edgeKinds: FlatEdgeKind[] } {
  const points: Point[] = [start];
  const edgeKinds: FlatEdgeKind[] = [];
  let current = start;

  for (const segment of outline) {
    const kind: FlatEdgeKind = segment.onFold ? "fold" : segment.isHem ? "hem" : "seam";
    const next =
      segment.kind === "line" ? [segment.to] : sampleCubic(current, segment.c1, segment.c2, segment.to).slice(1);
    for (const point of next) {
      const last = points[points.length - 1];
      if (Math.hypot(point.x - last.x, point.y - last.y) < 1e-4) continue;
      points.push(point);
      edgeKinds.push(kind);
    }
    current = segment.to;
  }

  // The outline ends back at the start: drop the duplicate and let the last edge close the shape.
  const last = points[points.length - 1];
  if (Math.hypot(last.x - start.x, last.y - start.y) < 1e-4) points.pop();
  else edgeKinds.push("seam");

  return { points, edgeKinds };
}
