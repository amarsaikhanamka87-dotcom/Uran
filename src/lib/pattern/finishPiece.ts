import type { PatternPiece, PieceDraft } from "@/types/pattern";
import { flattenOutline } from "./flattenOutline";
import { offsetPolygon } from "./offsetPolygon";
import { outlineToPath } from "./outlineToPath";
import { pointsToPath } from "./pointsToPath";

const HEM_ALLOWANCE = 2.5;

/** Adds the seam line, the cut line (seam allowance, fold edges kept, deeper hem) and bounds. */
export function finishPiece(draft: PieceDraft, allowance: number): PatternPiece {
  const { points, edgeKinds } = flattenOutline(draft.start, draft.outline);
  const offsets = edgeKinds.map((kind) => (kind === "fold" ? 0 : kind === "hem" ? HEM_ALLOWANCE : allowance));
  const cutPoints = offsetPolygon(points, offsets);

  const xs = cutPoints.map((p) => p.x);
  const ys = cutPoints.map((p) => p.y);

  return {
    ...draft,
    seamPath: outlineToPath(draft.start, draft.outline),
    cutPath: pointsToPath(cutPoints),
    cutPoints,
    allowance,
    bounds: { minX: Math.min(...xs), minY: Math.min(...ys), maxX: Math.max(...xs), maxY: Math.max(...ys) },
    origin: { x: 0, y: 0 },
  };
}
