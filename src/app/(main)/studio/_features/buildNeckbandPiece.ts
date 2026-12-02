import { Vector3 } from "three";
import type { PatternLine, PieceGrid } from "@/types/garment3d";

const COLUMNS = 180;
const ROWS = 4;
const LINE_LIFT = 0.002;

/** Evenly spaced points (by length) around a closed loop; the first point is repeated at the end. */
const resampleLoop = (loop: Vector3[], count: number) => {
  const closed = [...loop, loop[0]];
  const lengths = [0];
  for (let i = 1; i < closed.length; i++) lengths.push(lengths[i - 1] + closed[i].distanceTo(closed[i - 1]));
  const total = lengths[lengths.length - 1];
  return Array.from({ length: count + 1 }, (_, i) => {
    const target = (i / count) * total;
    const index = Math.max(1, lengths.findIndex((length) => length >= target));
    const span = lengths[index] - lengths[index - 1] || 1;
    return closed[index - 1].clone().lerp(closed[index], (target - lengths[index - 1]) / span);
  });
};

/**
 * Rib neckband. Sewn: a strip of the finished band width standing on the panels' neckline (`seamLoop`,
 * starting at centre back, where the band is joined), leaning in toward the neck. Flat: the folded band
 * as drafted (85% of the neckline, so it is shorter than the edge it is stretched onto), centre front in the middle.
 */
export function buildNeckbandPiece(seamLoop: Vector3[], bandLength: number, width: number, flatCentre: Vector3) {
  const seam = resampleLoop(seamLoop, COLUMNS).map((point) => new Vector3(point.x * 1.004, point.y, point.z * 1.004));
  const toFlat = (share: number, rise: number, lift = 0) =>
    new Vector3(flatCentre.x + bandLength / 2 - share * bandLength, flatCentre.y + rise, flatCentre.z + lift);

  const grid: PieceGrid = { wrapped: [], flat: [], uv: [], flip: true };
  for (let row = 0; row <= ROWS; row++) {
    const t = row / ROWS;
    grid.wrapped.push(
      seam.map((point) => {
        const inward = new Vector3(-point.x, 0, -point.z).normalize();
        const rise = new Vector3(0, 0.94, 0).addScaledVector(inward, 0.35).normalize();
        const roll = Math.sin(t * Math.PI) * 0.0025;
        return point.clone().addScaledVector(rise, width * t).addScaledVector(inward, -roll);
      }),
    );
    grid.flat.push(seam.map((_, column) => toFlat(column / COLUMNS, width * t)));
    grid.uv.push(seam.map((_, column): [number, number] => [(column / COLUMNS) * bandLength, width * t]));
  }

  const corners: [number, number][] = [[0, 0], [1, 0], [1, width], [0, width], [0, 0]];
  const lines: PatternLine[] = [{ points: corners.map(([share, rise]) => toFlat(share, rise, LINE_LIFT)), isCut: false }];
  return { grid, lines };
}
