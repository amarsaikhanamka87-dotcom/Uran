import type { GarmentBase, GarmentLength, SizeLabel } from "@/types/site";

/** Drafting numbers for the studio's pattern preview (cm): base chest, garment lengths, ease, and size scales. */
export const STUDIO_MEASURES: {
  chest: number;
  length: Record<GarmentLength, number>;
  ease: Record<GarmentBase, number>;
  engerOverlap: number;
  placketOverlap: number;
  sizes: Record<SizeLabel, number>;
} = {
  chest: 96,
  length: { hip: 72, knee: 100, ankle: 134 },
  ease: { shirt: 4, blazer: 6, deel: 10 },
  engerOverlap: 18,
  placketOverlap: 3,
  sizes: { XS: 0.92, S: 0.96, M: 1, L: 1.04, XL: 1.08 },
};
