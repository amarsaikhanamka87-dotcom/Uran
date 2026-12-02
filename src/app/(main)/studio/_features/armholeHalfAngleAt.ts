import type { ArmholeShape } from "@/types/garment3d";

/** How far (radians) the armhole opening reaches from the side seam at height y; 0 outside the armhole. */
export function armholeHalfAngleAt(shape: ArmholeShape, y: number): number {
  const across = (y - shape.midY) / shape.halfHeight;
  if (Math.abs(across) >= 1) return 0;
  return shape.halfAngle * Math.sqrt(1 - across * across);
}
