import type { GarmentAttribute, GarmentCut } from "@/types/site";

/** The correctable attributes, in row order, with their choices in chip order. */
export const GARMENT_OPTIONS: { [K in GarmentAttribute]: { key: K; values: GarmentCut[K][] } }[GarmentAttribute][] = [
  { key: "base", values: ["shirt", "blazer", "deel"] },
  { key: "length", values: ["hip", "knee", "ankle"] },
  { key: "collar", values: ["notch", "point", "zakh"] },
  { key: "closure", values: ["placket", "enger"] },
  { key: "cuff", values: ["straight", "tuurai"] },
  { key: "sash", values: ["off", "on"] },
];
