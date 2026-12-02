import { Vector3 } from "three";
import type { TorsoProfile } from "@/types/garment3d";
import { torsoPoint } from "./torsoPoint";

/** Stitch line across the hem between two angles, `above` metres over the hem edge. */
export function hemRingPoints(profile: TorsoProfile, above: number, from: number, to: number, count = 60): Vector3[] {
  return Array.from({ length: count + 1 }, (_, i) => {
    const theta = from + ((to - from) * i) / count;
    return new Vector3(...torsoPoint(profile, theta, profile.hemY + above, 1.004));
  });
}
