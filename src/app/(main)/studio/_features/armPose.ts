import { Vector3 } from "three";
import { MANNEQUIN_ARM } from "@/lib/constants";
import type { TorsoProfile } from "@/types/garment3d";
import type { DraftedPattern, Measurements } from "@/types/pattern";
import { sleeveDims } from "./sleeveDims";
import { sleeveFrame } from "./sleeveFrame";

export type ArmPose = {
  shoulder: Vector3;
  upperDirection: Vector3;
  upperLength: number;
  elbow: Vector3;
  forearmDirection: Vector3;
  forearmLength: number;
  /** Upper-arm radius (m) from the body; both tapers scale from it. */
  radius: number;
};

/**
 * One dress-form arm. Its size comes from the body (upper-arm girth from the chest, socket under the body's
 * shoulder). The upper arm is aimed through the centre of the sewn sleeve's hem so the sleeve hangs on it; when the
 * sleeve ends before the elbow, the bare forearm bends down to hang near vertical, otherwise it stays straight inside
 * the sleeve. `radius` is the body-sized arm; `armFitScale` slims it to sit inside the actual sewn garment.
 */
export function armPose(body: TorsoProfile, garment: TorsoProfile, pattern: DraftedPattern, measurements: Measurements, side: 1 | -1): ArmPose {
  const upperRadius = (measurements.chest * MANNEQUIN_ARM.girthShare) / (2 * Math.PI) / 100;
  const shoulder = new Vector3(side * (body.shoulder.a - upperRadius - 0.005), body.shoulderY - upperRadius - 0.005, 0);

  const dims = sleeveDims(pattern);
  const frame = sleeveFrame(garment, dims, side);
  const toHem = frame.origin.clone().addScaledVector(frame.direction, frame.length).sub(shoulder);
  const hemDistance = toHem.length();
  const upperDirection = hemDistance > 0.01 ? toHem.normalize() : frame.direction.clone();
  const upperLength = MANNEQUIN_ARM.upperLength;
  const elbow = shoulder.clone().addScaledVector(upperDirection, upperLength);

  const isElbowCovered = hemDistance > upperLength - 0.02;
  const hang = (MANNEQUIN_ARM.forearmHangDeg * Math.PI) / 180;
  const forearmDirection = isElbowCovered ? upperDirection.clone() : new Vector3(side * Math.sin(hang), -Math.cos(hang), 0);
  const forearmLength = isElbowCovered ? Math.max(MANNEQUIN_ARM.forearmLength, hemDistance - upperLength + 0.015) : MANNEQUIN_ARM.forearmLength;

  return { shoulder, upperDirection, upperLength, elbow, forearmDirection, forearmLength, radius: upperRadius };
}
