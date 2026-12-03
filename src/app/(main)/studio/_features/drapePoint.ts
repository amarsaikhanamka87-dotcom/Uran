import { Vector3 } from "three";
import type { TorsoProfile } from "@/types/garment3d";

const smoothstep = (t: number) => {
  const clamped = Math.min(1, Math.max(0, t));
  return clamped * clamped * (3 - 2 * clamped);
};

/**
 * A point of the sewn tee body moved outward into soft vertical drape folds (display only).
 * The folds are a function of the 3D position, so front and back panels stay joined at the side seams; they fade
 * out above the underarm, so the armhole, shoulders and neckline (where sleeves and band are sewn) never move.
 * Returns the moved point and its brightness (fold valleys slightly darker, like soft self-shadowing).
 */
export function drapePoint(point: Vector3, profile: TorsoProfile, depth: number, shadeStrength: number) {
  const top = profile.armpitY - 0.04;
  const weight = smoothstep((top - point.y) / (top - profile.hemY));
  if (weight === 0 || depth === 0) return { point: point.clone(), shade: 1 };

  const theta = Math.atan2(point.x, point.z);
  const drop = top - point.y;
  // Two overlapping ripples with whole-number frequencies around the body (seamless), drifting slightly with height.
  const ripple = 0.6 * Math.sin(5 * theta + 0.8 + drop * 3) + 0.4 * Math.sin(9 * theta - 1.3 + drop * 6);
  const crest = 0.5 + 0.5 * ripple;
  const outward = new Vector3(point.x, 0, point.z).normalize();

  return {
    point: point.clone().addScaledVector(outward, depth * weight * crest),
    shade: 1 - shadeStrength * weight * (1 - crest),
  };
}
