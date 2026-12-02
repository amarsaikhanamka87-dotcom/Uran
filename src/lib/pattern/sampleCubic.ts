import type { Point } from "@/types/pattern";
import { cubicPoint } from "./cubicPoint";

/** Splits a cubic curve into a polyline (start point included). */
export function sampleCubic(p0: Point, c1: Point, c2: Point, p3: Point, steps = 24): Point[] {
  const points: Point[] = [];
  for (let i = 0; i <= steps; i++) points.push(cubicPoint(p0, c1, c2, p3, i / steps));
  return points;
}
