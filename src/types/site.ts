/** Types for the home page: the photo-to-pattern studio, the deel illustrations and the look carousel. */

export type GarmentBase = "shirt" | "blazer" | "deel";
export type GarmentLength = "hip" | "knee" | "ankle";
export type CollarKind = "notch" | "point" | "zakh";
export type ClosureKind = "placket" | "enger";
export type CuffKind = "straight" | "tuurai";
export type SashKind = "off" | "on";

/** What the studio reads from a garment photo; each attribute can be corrected with a chip. */
export type GarmentCut = {
  base: GarmentBase;
  length: GarmentLength;
  collar: CollarKind;
  closure: ClosureKind;
  cuff: CuffKind;
  sash: SashKind;
};
export type GarmentAttribute = keyof GarmentCut;

export type ClothKey = "ink" | "ivory" | "pine" | "sand";
/** A cut dressed in a cloth colour, as drawn on the dress form. */
export type GarmentLook = GarmentCut & { cloth: ClothKey };

export type DeelColour = "midnight" | "claret" | "pine" | "sand";
export type SizeLabel = "XS" | "S" | "M" | "L" | "XL";
export type StudioStage = "empty" | "analysing" | "ready";
export type StudioToast = "download" | "sent" | null;

export type PieceKey =
  | "front"
  | "back"
  | "sleeve"
  | "collar"
  | "zakhCollar"
  | "lapelFacing"
  | "cuff"
  | "tuuraiCuff"
  | "sash";

/** One row of the pieces table, in cm. */
export type PieceRow = { key: PieceKey; qty: number; width: number; height: number };

/** A landmark pin over the garment photo, in % of the preview box. */
export type GarmentMark = { label: string; x: number; y: number };

/** One look in the "on the forms" carousel: a deel illustration or a European cut on the dress form. */
export type FormLook =
  | { tag: "traditional"; colour: DeelColour; hat: boolean }
  | { tag: "fusion"; look: GarmentLook };
