"use client";

import { useEffect, useMemo } from "react";
import { Vector3 } from "three";
import type { BufferGeometry } from "three";
import { DRAPE, EXPLODE, NECKBAND_FINISHED_CM } from "@/lib/constants";
import { calcBodiceBlock } from "@/lib/pattern/calcBodiceBlock";
import type { PatternLine } from "@/types/garment3d";
import type { DraftedPattern, GarmentSpec, PieceId } from "@/types/pattern";
import { armholeShape } from "./armholeShape";
import { bodiceNeckline } from "./bodiceNeckline";
import { buildBodicePiece } from "./buildBodicePiece";
import { buildNeckbandPiece } from "./buildNeckbandPiece";
import { buildSleevePiece } from "./buildSleevePiece";
import { drapeGrid } from "./drapeGrid";
import { drapePoint } from "./drapePoint";
import { garmentSeamLines } from "./garmentSeamLines";
import { garmentProfile } from "./garmentProfile";
import { gridGeometry } from "./gridGeometry";
import { hemRingPoints } from "./hemRingPoints";
import { sleeveDims } from "./sleeveDims";
import { sleeveFrame } from "./sleeveFrame";
import { sleeveRing } from "./sleeveRing";

export type GarmentPart = {
  key: string;
  pieceId: PieceId;
  /** Sewn shape in `position`; the flat 2D pattern shape in morph target 0. */
  geometry: BufferGeometry;
  /** Where the part moves to (m) in the exploded view, while it unfolds flat. */
  offset: [number, number, number];
  /** Topstitching (dashed), shown while sewn. */
  stitches: Vector3[][];
  /** Seam lines (thin, solid), shown while sewn. */
  seams: Vector3[][];
  /** Seam and cut lines of the pattern, shown on the flat piece. */
  patternLines: PatternLine[];
  finish: "fabric" | "band";
};

const HALF = Math.PI / 2;
const ringAround = (count: number) => Array.from({ length: count + 1 }, (_, i) => (i / count) * Math.PI * 2);

/**
 * The tee as separate 3D parts (front, back, two sleeves, collar), each meshed from its own 2D pattern piece,
 * so the sewn garment and the flat exploded pieces share the pattern's silhouette, seams and proportions.
 */
export function useGarmentGeometry(spec: GarmentSpec, pattern: DraftedPattern) {
  const garment = useMemo(() => {
    const block = calcBodiceBlock(spec);
    const profile = garmentProfile(block, spec.measurements);
    const armhole = armholeShape(profile, pattern.armholeLength / 100);
    const pieceOf = (id: PieceId) => pattern.pieces.find((piece) => piece.id === id);
    const [frontPiece, backPiece, sleevePiece, bandPiece] = (["front", "back", "sleeve", "neckband"] as const).map(pieceOf);
    if (!frontPiece || !backPiece || !sleevePiece || !bandPiece) return { profile, parts: [] };

    const foldDepth = DRAPE.foldDepth[spec.style.fit];
    const drapeLine = (points: Vector3[]) => points.map((point) => drapePoint(point, profile, foldDepth, 0).point);
    const hemStitches = (from: number, to: number) => [0.014, 0.02].map((above) => drapeLine(hemRingPoints(profile, above, from, to)));
    const bodiceBuilt = ([frontPiece, backPiece] as const).map((piece) => ({ piece, ...buildBodicePiece(piece, profile, armhole) }));

    // Neckline loop from centre back, round the left (+x) side through centre front, back to centre back.
    const neck = (piece: typeof frontPiece, mirror: 1 | -1) => bodiceNeckline(piece, profile, armhole, mirror);
    const seamLoop = [...neck(backPiece, 1), ...neck(frontPiece, 1).reverse(), ...neck(frontPiece, -1), ...neck(backPiece, -1).reverse()];
    const seamLines = garmentSeamLines(profile, armhole, bodiceBuilt[0].geometryGrids, seamLoop, foldDepth);

    const bodice = bodiceBuilt.map(({ piece, geometryGrids, lines }): GarmentPart => {
      const isBack = piece.id === "back";
      return {
        key: piece.id,
        pieceId: piece.id,
        geometry: gridGeometry(geometryGrids.map((grid) => drapeGrid(grid, profile, foldDepth, DRAPE.shade))),
        offset: [0, 0, isBack ? -EXPLODE.back : EXPLODE.front],
        stitches: isBack ? hemStitches(HALF, HALF * 3) : hemStitches(-HALF, HALF),
        seams: isBack ? [] : seamLines.body,
        patternLines: lines,
        finish: "fabric",
      };
    });

    const dims = sleeveDims(pattern);
    const sleeves = ([1, -1] as const).flatMap((side): GarmentPart[] => {
      const frame = sleeveFrame(profile, dims, side);
      const built = buildSleevePiece(sleevePiece, profile, armhole, frame, dims, side);
      if (!built) return [];
      const hem = ringAround(64).map((phi) => sleeveRing(frame, frame.length - 0.018, dims.hemRadius * 1.006, phi));
      const offsetX = side * EXPLODE.sleeveLateral + frame.direction.x * EXPLODE.sleeveAlong;
      const offsetY = frame.direction.y * EXPLODE.sleeveAlong;
      const seams = [seamLines.armholes[side === 1 ? 0 : 1]];
      return [{ key: `sleeve-${side}`, pieceId: "sleeve", geometry: gridGeometry([built.grid]), offset: [offsetX, offsetY, 0], stitches: [hem], seams, patternLines: built.lines, finish: "fabric" }];
    });

    const bandLength = bandPiece.outline[0].to.x / 100;
    const flatCentre = new Vector3(0, profile.neckY + 0.01, profile.neck.b + 0.05);
    const band = buildNeckbandPiece(seamLoop, bandLength, NECKBAND_FINISHED_CM / 100, flatCentre);
    const collar: GarmentPart = { key: "neckband", pieceId: "neckband", geometry: gridGeometry([band.grid]), offset: [0, EXPLODE.collarLift, 0], stitches: [], seams: seamLines.neck, patternLines: band.lines, finish: "band" };

    return { profile, parts: [...bodice, ...sleeves, collar] };
  }, [spec, pattern]);

  useEffect(() => () => garment.parts.forEach((part) => part.geometry.dispose()), [garment]);

  return garment;
}
