import type { OutlineSegment, Point } from "@/types/pattern";

const round = (value: number) => Math.round(value * 1000) / 1000;
const xy = (p: Point) => `${round(p.x)} ${round(p.y)}`;

/** Exact SVG path (with real curves) for the seam line. */
export function outlineToPath(start: Point, outline: OutlineSegment[]): string {
  const parts = outline.map((segment) =>
    segment.kind === "line" ? `L${xy(segment.to)}` : `C${xy(segment.c1)} ${xy(segment.c2)} ${xy(segment.to)}`,
  );
  return `M${xy(start)} ${parts.join(" ")} Z`;
}
