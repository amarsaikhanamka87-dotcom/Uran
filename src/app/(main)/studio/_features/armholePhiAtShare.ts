import type { ArmholeShape, TorsoProfile } from "@/types/garment3d";
import { armholeRingPoint } from "./armholeRingPoint";

const SAMPLES = 96;

/**
 * Builds a lookup from "share of the way along the armhole half" (0 = shoulder tip, 1 = underarm)
 * to the ring angle phi in [0, PI], so the sleeve cap can be eased in evenly by length.
 */
export function armholePhiAtShare(profile: TorsoProfile, armhole: ArmholeShape): (share: number) => number {
  const lengths = [0];
  let previous = armholeRingPoint(profile, armhole, 1, 0);
  for (let i = 1; i <= SAMPLES; i++) {
    const point = armholeRingPoint(profile, armhole, 1, (i / SAMPLES) * Math.PI);
    lengths.push(lengths[i - 1] + point.distanceTo(previous));
    previous = point;
  }
  const total = lengths[SAMPLES];

  return (share: number) => {
    const target = Math.min(1, Math.max(0, share)) * total;
    const index = Math.max(1, lengths.findIndex((length) => length >= target));
    const span = lengths[index] - lengths[index - 1] || 1;
    return ((index - 1 + (target - lengths[index - 1]) / span) / SAMPLES) * Math.PI;
  };
}
