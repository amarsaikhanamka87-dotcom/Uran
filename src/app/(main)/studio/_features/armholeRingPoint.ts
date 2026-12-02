import { Vector3 } from "three";
import type { ArmholeShape, TorsoProfile } from "@/types/garment3d";
import { torsoPoint } from "./torsoPoint";

/**
 * Point on the armhole edge. phi = 0 is the shoulder tip, PI is the underarm;
 * sin(phi) > 0 is toward the front on both sides.
 */
export function armholeRingPoint(profile: TorsoProfile, shape: ArmholeShape, side: 1 | -1, phi: number, grow = 1): Vector3 {
  const theta = side * (Math.PI / 2 - shape.halfAngle * Math.sin(phi));
  return new Vector3(...torsoPoint(profile, theta, shape.midY + shape.halfHeight * Math.cos(phi), grow));
}
