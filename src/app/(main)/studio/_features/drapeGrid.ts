import type { PieceGrid, TorsoProfile } from "@/types/garment3d";
import { drapePoint } from "./drapePoint";

/** A bodice grid with soft drape folds on its sewn shape; the flat (pattern) shape is left exactly as drafted. */
export function drapeGrid(grid: PieceGrid, profile: TorsoProfile, depth: number, shadeStrength: number): PieceGrid {
  const draped = grid.wrapped.map((row) => row.map((point) => drapePoint(point, profile, depth, shadeStrength)));
  return {
    ...grid,
    wrapped: draped.map((row) => row.map((entry) => entry.point)),
    shade: draped.map((row) => row.map((entry) => entry.shade)),
  };
}
