import { Vector3 } from "three";
import type { ArmholeShape, TorsoProfile } from "@/types/garment3d";
import { armholeHalfAngleAt } from "./armholeHalfAngleAt";
import { torsoPoint } from "./torsoPoint";

/**
 * Wraps a point of a half bodice pattern (cm: x from the centre fold, y down from the neck point) onto the torso.
 * Height is the pattern height (the 3D profile uses the same neck → shoulder → underarm → hem numbers).
 * Across, x is spread proportionally over its row, so the row's outer edge lands exactly on the panel edge:
 * the side seam, the armhole, or the shoulder seam on top of the shoulder, where front and back meet.
 */
export function bodiceWrapPoint(
  profile: TorsoProfile,
  armhole: ArmholeShape,
  isBack: boolean,
  mirror: 1 | -1,
  point: { x: number; y: number },
  rowRight: number,
): Vector3 {
  const height = profile.neckY - point.y / 100;
  const edgeAngle = Math.PI / 2 - armholeHalfAngleAt(armhole, height);
  const across = rowRight > 1e-6 ? (edgeAngle * point.x) / rowRight : 0;
  const theta = mirror * (isBack ? Math.PI - across : across);
  return new Vector3(...torsoPoint(profile, theta, height));
}
