import { VIEWER } from "@/lib/constants";
import { calcBodiceBlock } from "@/lib/pattern/calcBodiceBlock";
import type { TorsoProfile } from "@/types/garment3d";
import type { Measurements } from "@/types/pattern";
import { ellipseFromGirth } from "./ellipseFromGirth";

const CLEARANCE = 0.006;

/**
 * Dress-form torso from body measurements only (never from the chosen fit), so changing
 * Slim / Regular / Oversized changes the garment and not the mannequin. Uses the no-ease block for
 * natural shoulder, armpit and waist heights; `bottomY` lets the form extend below the hem.
 */
export function bodyProfile(measurements: Measurements, bottomY: number): TorsoProfile {
  const natural = calcBodiceBlock({ measurements, style: { fit: "slim", neckline: "crew", seamAllowance: 1 } });
  const neckY = VIEWER.neckY;
  const chest = ellipseFromGirth(measurements.chest, CLEARANCE);
  const shoulderRun = Math.sqrt(natural.shoulderLength ** 2 - natural.shoulderDrop ** 2);
  const armpitY = neckY - natural.armholeDepth / 100;
  const waistY = armpitY - (measurements.chest * 0.2) / 100;

  return {
    hemY: Math.min(bottomY, waistY - 0.12),
    waistY,
    armpitY,
    shoulderY: neckY - natural.shoulderDrop / 100,
    neckY,
    hem: ellipseFromGirth(measurements.hip, CLEARANCE),
    waist: ellipseFromGirth(measurements.waist, CLEARANCE),
    chest,
    shoulder: { a: (natural.neckWidth + shoulderRun) / 100 - 0.014, b: chest.b * 0.8 - 0.004 },
    // Form neck scales with the body so the collar never cuts into it on small sizes.
    neck: { a: (natural.neckWidth / 100) * 0.76, b: (natural.neckWidth / 100) * 0.72 },
  };
}
