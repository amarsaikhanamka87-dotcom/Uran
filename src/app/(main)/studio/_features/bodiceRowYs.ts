import type { ArmholeShape, TorsoProfile } from "@/types/garment3d";
import type { Point } from "@/types/pattern";

const BASE_ROWS = 96;
const ARMHOLE_ROWS = 16;
const NECK_ZONE_CM = 26;
const NECK_ROW_STEP_CM = 0.4;

/**
 * Row heights (cm) for meshing a half bodice: an even spread, every outline corner/curve sample
 * (so the silhouette is exact), and extra rows hugging the rounded underarm so the sleeve meets it without a gap.
 */
export function bodiceRowYs(polygon: Point[], profile: TorsoProfile, armhole: ArmholeShape): number[] {
  const top = Math.min(...polygon.map((point) => point.y));
  const bottom = Math.max(...polygon.map((point) => point.y));
  // Outline rows are kept exactly (where the neckline runs flat, its shape lives in tiny steps of y).
  const outlineRows = polygon.map((point) => point.y);
  const extraRows = Array.from({ length: BASE_ROWS + 1 }, (_, i) => top + ((bottom - top) * i) / BASE_ROWS);
  // Denser near the top, where the neckline (a single straight edge for a V-neck) and shoulder are shaped.
  for (let y = top; y < Math.min(bottom, top + NECK_ZONE_CM); y += NECK_ROW_STEP_CM) extraRows.push(y);
  for (let i = 1; i <= ARMHOLE_ROWS; i++) {
    const height = armhole.midY - armhole.halfHeight * Math.cos((Math.PI * i) / (2 * ARMHOLE_ROWS));
    extraRows.push((profile.neckY - height) * 100);
  }
  const isFree = (y: number) => y > top && y < bottom && outlineRows.every((row) => Math.abs(row - y) > 0.05);

  const sorted = [...outlineRows, ...extraRows.filter(isFree)].sort((a, b) => a - b);
  return sorted.filter((y, index) => index === 0 || y - sorted[index - 1] > 1e-4);
}
