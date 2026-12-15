import type { ClothKey } from "@/types/site";

/** Illustration-only cloth colours for garments on the dress form. */
export const CLOTH_COLOURS: Record<ClothKey, { fill: string; dark: boolean }> = {
  ink: { fill: "#23404A", dark: true },
  ivory: { fill: "#F4EFE6", dark: false },
  pine: { fill: "#2F5D58", dark: true },
  sand: { fill: "#E3D5BD", dark: false },
};
