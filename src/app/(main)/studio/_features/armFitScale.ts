import { Vector3 } from "three";
import { MANNEQUIN_ARM } from "@/lib/constants";
import type { ArmPose } from "./armPose";

/** The arm surface stays at most this share of the way to the nearest garment vertex. */
const CLEARANCE = 0.9;
/** Never thinner than this share of the body-sized arm, whatever the garment. */
const MIN_SCALE = 0.35;

const taperAt = (taper: [number, number][], share: number) => {
  const upper = taper.findIndex(([at]) => at >= share);
  if (upper <= 0) return taper[Math.max(0, upper)][1];
  const [fromAt, fromScale] = taper[upper - 1];
  const [toAt, toScale] = taper[upper];
  return fromScale + ((toScale - fromScale) * (share - fromAt)) / (toAt - fromAt);
};

/**
 * How much to slim a posed arm so no sewn garment vertex (sleeve cap, sleeve, bodice near the armhole) lies inside
 * it: for every vertex alongside an arm segment, the arm radius there must stay inside the vertex's distance from
 * that segment's axis. Returns a factor for `pose.radius` (1 = no change).
 */
export function armFitScale(pose: ArmPose, garmentPositions: ArrayLike<number>[]): number {
  const segments = [
    { origin: pose.shoulder, direction: pose.upperDirection, length: pose.upperLength, taper: MANNEQUIN_ARM.upperTaper },
    { origin: pose.elbow, direction: pose.forearmDirection, length: pose.forearmLength, taper: MANNEQUIN_ARM.forearmTaper },
  ];
  const offset = new Vector3();
  let scale = 1;

  for (const positions of garmentPositions) {
    for (let i = 0; i < positions.length; i += 3) {
      for (const segment of segments) {
        offset.set(positions[i], positions[i + 1], positions[i + 2]).sub(segment.origin);
        const along = offset.dot(segment.direction);
        if (along < 0 || along > segment.length) continue;
        const radius = pose.radius * taperAt(segment.taper, along / segment.length);
        const distance = offset.addScaledVector(segment.direction, -along).length();
        scale = Math.min(scale, (distance * CLEARANCE) / radius);
      }
    }
  }
  return Math.max(MIN_SCALE, scale);
}
