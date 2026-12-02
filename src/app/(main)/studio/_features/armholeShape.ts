import type { ArmholeShape, TorsoProfile } from "@/types/garment3d";
import { armholeRingPoint } from "./armholeRingPoint";

const SAMPLES = 96;

const ringLength = (profile: TorsoProfile, shape: ArmholeShape) => {
  let total = 0;
  let previous = armholeRingPoint(profile, shape, 1, 0);
  for (let i = 1; i <= SAMPLES; i++) {
    const point = armholeRingPoint(profile, shape, 1, (i / SAMPLES) * Math.PI * 2);
    total += point.distanceTo(previous);
    previous = point;
  }
  return total;
};

/**
 * Armhole from shoulder tip down to the underarm, widened (by bisection) until its length on the
 * torso equals the drafted 2D armhole (front + back), so the 3D sleeve seam matches the pattern.
 */
export function armholeShape(profile: TorsoProfile, targetLength: number): ArmholeShape {
  const midY = (profile.shoulderY + profile.armpitY) / 2;
  const halfHeight = (profile.shoulderY - profile.armpitY) / 2;
  let narrow = 0.01;
  let wide = 1.3;
  for (let i = 0; i < 40; i++) {
    const halfAngle = (narrow + wide) / 2;
    if (ringLength(profile, { midY, halfHeight, halfAngle }) < targetLength) narrow = halfAngle;
    else wide = halfAngle;
  }
  return { midY, halfHeight, halfAngle: (narrow + wide) / 2 };
}
