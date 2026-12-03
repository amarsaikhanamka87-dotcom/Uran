"use client";

import { useEffect, useMemo } from "react";
import { Quaternion, Vector3 } from "three";
import { MANNEQUIN_ARM } from "@/lib/constants";
import type { BufferGeometry } from "three";
import type { TorsoProfile } from "@/types/garment3d";
import type { DraftedPattern, Measurements } from "@/types/pattern";
import { armFitScale } from "./armFitScale";
import { armPose } from "./armPose";
import { buildArmGeometry } from "./buildArmGeometry";

const ALONG_Y = new Vector3(0, 1, 0);
const rotationTo = (direction: Vector3) => new Quaternion().setFromUnitVectors(ALONG_Y, direction).toArray();

/**
 * Both dress-form arms (upper arm + forearm meshes), posed to hang inside the sewn sleeves (see `armPose`) and
 * slimmed where needed so the sewn garment (`garmentGeometries`, sewn shape in `position`) never shows the arm through it.
 */
export function useArmGeometry(body: TorsoProfile, garment: TorsoProfile, pattern: DraftedPattern, measurements: Measurements, garmentGeometries: BufferGeometry[]) {
  const arms = useMemo(
    () =>
      ([1, -1] as const).map((side) => {
        const posed = armPose(body, garment, pattern, measurements, side);
        const positions = garmentGeometries.map((geometry) => geometry.getAttribute("position").array);
        const pose = { ...posed, radius: posed.radius * armFitScale(posed, positions) };
        return {
          side,
          radius: pose.radius,
          elbow: pose.elbow.toArray(),
          forearmLength: pose.forearmLength,
          upper: {
            position: pose.shoulder.toArray(),
            quaternion: rotationTo(pose.upperDirection),
            geometry: buildArmGeometry(MANNEQUIN_ARM.upperTaper, pose.upperLength, pose.radius),
          },
          forearm: {
            position: pose.elbow.toArray(),
            quaternion: rotationTo(pose.forearmDirection),
            geometry: buildArmGeometry(MANNEQUIN_ARM.forearmTaper, pose.forearmLength, pose.radius),
          },
        };
      }),
    [body, garment, pattern, measurements, garmentGeometries],
  );

  useEffect(
    () => () =>
      arms.forEach((arm) => {
        arm.upper.geometry.dispose();
        arm.forearm.geometry.dispose();
      }),
    [arms],
  );
  return arms;
}
