import { Vector3 } from "three";
import { flattenOutline } from "@/lib/pattern/flattenOutline";
import type { ArmholeShape, PatternLine, PieceGrid, TorsoProfile } from "@/types/garment3d";
import type { PatternPiece, Point } from "@/types/pattern";
import { bodiceRowYs } from "./bodiceRowYs";
import { bodiceWrapPoint } from "./bodiceWrapPoint";
import { rowSpan } from "./rowSpan";

const COLUMNS = 36;
/** Flat lines sit this far off the fabric so they never z-fight with it. */
const LINE_LIFT = 0.002;

/**
 * Front or back panel meshed straight from its 2D pattern piece (a half cut on the fold, mirrored to a
 * full panel). Every vertex is a pattern point: wrapped onto the torso for the sewn garment, and at its
 * true flat position for the exploded view, so the flat piece is exactly the 2D silhouette.
 */
export function buildBodicePiece(piece: PatternPiece, profile: TorsoProfile, armhole: ArmholeShape) {
  const isBack = piece.id === "back";
  const polygon = flattenOutline(piece.start, piece.outline).points;
  const rows = bodiceRowYs(polygon, profile, armhole).map((y) => ({ y, ...rowSpan(polygon, y) }));
  const patternRows = rows.map((row) =>
    Array.from({ length: COLUMNS + 1 }, (_, column) => ({ x: row.left + ((row.right - row.left) * column) / COLUMNS, y: row.y })),
  );

  const halves = ([1, -1] as const).map((mirror) => ({
    mirror,
    wrapped: patternRows.map((row, index) =>
      row.map((point) => bodiceWrapPoint(profile, armhole, isBack, mirror, point, rows[index].right)),
    ),
  }));

  // The flat piece stands just in front of (or behind) the sewn panel's fullest point.
  const depth = Math.max(...halves.flatMap((half) => half.wrapped.flat().map((point) => Math.abs(point.z)))) + 0.004;
  const facing = isBack ? -1 : 1;
  const toFlat = (point: Point, mirror: 1 | -1, lift = 0) =>
    new Vector3((mirror * point.x) / 100, profile.neckY - point.y / 100, facing * (depth + lift));

  const grids: PieceGrid[] = halves.map(({ mirror, wrapped }) => ({
    wrapped,
    flat: patternRows.map((row) => row.map((point) => toFlat(point, mirror))),
    uv: patternRows.map((row) => row.map((point): [number, number] => [(mirror * point.x) / 100, -point.y / 100])),
    flip: isBack ? mirror === -1 : mirror === 1,
  }));

  // The seam outline runs from centre neck round to centre hem; the fold edge closes it and is not a seam.
  const lines: PatternLine[] = ([1, -1] as const).flatMap((mirror) => [
    { points: polygon.map((point) => toFlat(point, mirror, LINE_LIFT)), isCut: false },
    { points: piece.cutPoints.map((point) => toFlat(point, mirror, LINE_LIFT)), isCut: true },
  ]);

  return { geometryGrids: grids, lines };
}
