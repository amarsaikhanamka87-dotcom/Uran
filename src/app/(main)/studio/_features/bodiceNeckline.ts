import type { Vector3 } from "three";
import { flattenOutline } from "@/lib/pattern/flattenOutline";
import type { ArmholeShape, TorsoProfile } from "@/types/garment3d";
import type { PatternPiece } from "@/types/pattern";
import { bodiceWrapPoint } from "./bodiceWrapPoint";
import { rowSpan } from "./rowSpan";

/**
 * The panel's neckline edge in 3D, from the centre (front or back) to the neck point, wrapped with the same
 * mapping as the panel itself, so the collar is sewn exactly onto the panel edge.
 */
export function bodiceNeckline(piece: PatternPiece, profile: TorsoProfile, armhole: ArmholeShape, mirror: 1 | -1): Vector3[] {
  const polygon = flattenOutline(piece.start, piece.outline).points;
  const necklineEnd = piece.outline[0].to;
  const endIndex = polygon.findIndex((point) => Math.hypot(point.x - necklineEnd.x, point.y - necklineEnd.y) < 1e-6);
  const neckline = polygon.slice(0, endIndex + 1);
  // A straight V-neck edge is a single segment: subdivide it so the band follows smoothly.
  const dense = neckline.flatMap((point, index) => {
    if (index === 0) return [point];
    const from = neckline[index - 1];
    const steps = Math.max(1, Math.ceil(Math.hypot(point.x - from.x, point.y - from.y) / 0.5));
    return Array.from({ length: steps }, (_, step) => ({
      x: from.x + ((point.x - from.x) * (step + 1)) / steps,
      y: from.y + ((point.y - from.y) * (step + 1)) / steps,
    }));
  });
  return dense.map((point) => bodiceWrapPoint(profile, armhole, piece.id === "back", mirror, point, rowSpan(polygon, point.y).right));
}
