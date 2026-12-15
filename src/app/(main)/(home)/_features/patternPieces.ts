import type { GarmentCut, PieceRow, SizeLabel } from "@/types/site";
import { STUDIO_MEASURES } from "./studioMeasures";

/** The pieces table for a cut in a size: name key, how many to cut, and width × height in cm. */
export function patternPieces(cut: GarmentCut, size: SizeLabel): PieceRow[] {
  const scale = STUDIO_MEASURES.sizes[size];
  const cm = (value: number) => Math.round(value * scale);
  const chest = cm(STUDIO_MEASURES.chest);
  const length = cm(STUDIO_MEASURES.length[cut.length]);
  const ease = STUDIO_MEASURES.ease[cut.base];
  const overlap = cut.closure === "enger" ? STUDIO_MEASURES.engerOverlap : STUDIO_MEASURES.placketOverlap;
  const isNotch = cut.collar === "notch";

  const rows: PieceRow[] = [
    { key: "front", qty: 2, width: Math.round(chest / 4 + ease + overlap), height: length },
    { key: "back", qty: 1, width: Math.round(chest / 2 + ease), height: length + 2 },
    { key: "sleeve", qty: 2, width: cm(38), height: cm(cut.base === "deel" ? 70 : 64) },
    isNotch
      ? { key: "lapelFacing", qty: 2, width: 8, height: cm(48) }
      : { key: cut.collar === "zakh" ? "zakhCollar" : "collar", qty: 1, width: cm(42), height: cut.collar === "zakh" ? 4 : 7 },
    cut.cuff === "tuurai"
      ? { key: "tuuraiCuff", qty: 2, width: cm(26), height: 14 }
      : { key: "cuff", qty: 2, width: cm(24), height: 6 },
  ];
  if (cut.sash === "on") rows.push({ key: "sash", qty: 1, width: 320, height: 30 });
  return rows;
}
