import type { Dictionary } from "@/types/i18n";
import type { GarmentCut, GarmentMark } from "@/types/site";

const HEM_Y = { hip: 64, knee: 76, ankle: 87 };

/** Landmark pins (collar, front, cuff, hem) over the garment preview, labelled from what was read. */
export function garmentMarks(cut: GarmentCut, text: Dictionary["siteStudio"]): GarmentMark[] {
  const { options, marks, pieces } = text;
  return [
    { label: cut.collar === "zakh" ? options.collar.zakh : marks.collar, x: 50, y: 15 },
    { label: options.closure[cut.closure], x: 42, y: 28 },
    { label: cut.cuff === "tuurai" ? options.cuff.tuurai : pieces.cuff, x: 22, y: cut.base === "deel" ? 56 : 52 },
    { label: `${marks.hem} · ${options.length[cut.length]}`, x: 58, y: HEM_Y[cut.length] },
  ];
}
