import type { Dictionary } from "@/types/i18n";
import type { GarmentCut } from "@/types/site";

type SheetKey = keyof Dictionary["siteStudio"]["sheet"];
/** A piece outline placed on the 200 × 320 sheet; (cx, cy) is its centre, `grain` half its grainline (0 = none). */
export type SheetPiece = { d: string; x: number; y: number; scale: number; cx: number; cy: number; grain: number };
export type SheetLabel = { x: number; y: number; key: SheetKey; accent?: boolean };
export type SheetLayout = { pieces: SheetPiece[]; labels: SheetLabel[]; foldY: number; enger: boolean; sash: boolean };

const HEM_Y = { hip: 214, knee: 258, ankle: 296 };
const COLLARS = {
  zakh: "M 0 8 Q 30 0 60 8 L 60 18 Q 30 10 0 18 Z",
  point: "M 0 6 Q 30 0 60 6 L 66 18 Q 30 10 -6 18 Z",
  notch: "M 0 0 L 14 0 L 20 8 L 14 12 L 26 60 L 8 60 Z",
};

/** Lays out the illustrative pattern pieces of a cut (front, back, sleeve, cuff, collar, sash) on one sheet. */
export function patternLayout(cut: GarmentCut): SheetLayout {
  const height = Math.round((HEM_Y[cut.length] - 54) * 0.8);
  const flare = cut.base === "shirt" ? 6 : cut.base === "blazer" ? 3 : { hip: 0, knee: -4, ankle: -8 }[cut.length];
  const side = `Q 12 26 4 36 L ${flare} ${height} L 80 ${height}`;
  const midY = 12 + height / 2;
  const y0 = 12 + height + 16;
  const sleeveLength = cut.base === "deel" ? 80 : 72;
  const isNotch = cut.collar === "notch";
  const isTuurai = cut.cuff === "tuurai";

  const pieces: SheetPiece[] = [
    { d: `M 56 0 L 8 6 ${side} L 80 14 Q 62 12 56 0 Z`, x: 14, y: 12, scale: 1, cx: 44, cy: height / 2, grain: height / 4 },
    { d: `M 58 2 L 8 6 ${side} L 80 4 Q 66 4 58 2 Z`, x: 106, y: 12, scale: 1, cx: 44, cy: height / 2, grain: height / 4 },
    {
      d: `M 0 22 Q 30 -6 60 22 L 52 ${sleeveLength} L 8 ${sleeveLength} Z`,
      x: 12,
      y: y0,
      scale: 0.9,
      cx: 30,
      cy: sleeveLength / 2 + 8,
      grain: sleeveLength / 4,
    },
    isTuurai
      ? { d: "M 0 0 L 30 0 Q 33 22 15 30 Q -3 22 0 0 Z", x: 78, y: y0 + 4, scale: 1, cx: 15, cy: 14, grain: 0 }
      : { d: "M 0 0 L 30 0 L 30 10 L 0 10 Z", x: 78, y: y0 + 4, scale: 1, cx: 15, cy: 5, grain: 0 },
    { d: COLLARS[cut.collar], x: 124, y: y0 + 4, scale: 1, cx: isNotch ? 13 : 30, cy: isNotch ? 30 : 12, grain: 0 },
  ];

  const labels: SheetLabel[] = [
    { x: 62, y: midY + 2, key: "front" },
    { x: 154, y: midY + 2, key: "back" },
    { x: 43, y: y0 + sleeveLength * 0.5, key: "sleeve" },
    { x: 78, y: y0 + (isTuurai ? 42 : 22), key: isTuurai ? "tuuraiCuff" : "cuff" },
    {
      x: 124,
      y: y0 + (isNotch ? 74 : 32),
      key: cut.collar === "zakh" ? "zakhCollar" : isNotch ? "lapelFacing" : "collar",
    },
  ];
  if (cut.closure === "enger") labels.push({ x: 44, y: 30, key: "enger", accent: true });
  if (cut.sash === "on") labels.push({ x: 18, y: 311.5, key: "sash" });

  return { pieces, labels, foldY: midY, enger: cut.closure === "enger", sash: cut.sash === "on" };
}
