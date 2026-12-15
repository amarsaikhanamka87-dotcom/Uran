import type { GarmentBase, GarmentLook } from "@/types/site";

/** The three sample garments the studio can read without a photo. */
export const GARMENT_SAMPLES: Record<GarmentBase, GarmentLook> = {
  shirt: { base: "shirt", length: "hip", collar: "point", closure: "placket", cuff: "straight", sash: "off", cloth: "ivory" },
  blazer: { base: "blazer", length: "hip", collar: "notch", closure: "placket", cuff: "straight", sash: "off", cloth: "ink" },
  deel: { base: "deel", length: "ankle", collar: "zakh", closure: "enger", cuff: "tuurai", sash: "on", cloth: "pine" },
};
