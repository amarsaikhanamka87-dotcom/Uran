import type { DeelColour } from "@/types/site";

export type DeelPalette = { cloth: string; sash: string; trim: string; dark: boolean };

/** Illustration-only deel fabrics: cloth, sash and trim colours, and whether the cloth reads as dark. */
export const DEEL_PALETTES: Record<DeelColour, DeelPalette> = {
  midnight: { cloth: "#22384A", sash: "#C9A86A", trim: "#C9A86A", dark: true },
  claret: { cloth: "#6B2F36", sash: "#C9A86A", trim: "#C9A86A", dark: true },
  pine: { cloth: "#2F5D58", sash: "#E3D5BD", trim: "#C9A86A", dark: true },
  sand: { cloth: "#D8C6A6", sash: "#6B2F36", trim: "#8A6B4A", dark: false },
};
