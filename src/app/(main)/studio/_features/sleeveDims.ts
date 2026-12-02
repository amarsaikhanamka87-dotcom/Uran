import type { SleeveDims } from "@/types/garment3d";
import type { DraftedPattern } from "@/types/pattern";

/** Reads bicep width, hem width, length and cap height (cm) from the drafted sleeve; widths become tube radii (m). */
export function sleeveDims(pattern: DraftedPattern): SleeveDims {
  const sleeve = pattern.pieces.find((piece) => piece.id === "sleeve");
  if (!sleeve || sleeve.outline.length < 4) return { topRadius: 0.06, hemRadius: 0.05, length: 0.2, capHeight: 0.1 };

  const frontUnderarm = sleeve.outline[1].to;
  const frontHem = sleeve.outline[2].to;
  const backHem = sleeve.outline[3].to;
  const toRadius = (girthCm: number) => girthCm / (2 * Math.PI) / 100;

  return {
    topRadius: toRadius(frontUnderarm.x - sleeve.start.x),
    hemRadius: toRadius(frontHem.x - backHem.x),
    length: frontHem.y / 100,
    capHeight: sleeve.start.y / 100,
  };
}
