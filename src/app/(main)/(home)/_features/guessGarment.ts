import type { GarmentBase } from "@/types/site";

/** Placeholder for the vision step: guesses the garment from the file name until a real analysis API exists. */
export function guessGarment(fileName: string): GarmentBase {
  const name = fileName.toLowerCase();
  if (/shirt|цамц/.test(name)) return "shirt";
  if (/blazer|jacket|coat|пиджак/.test(name)) return "blazer";
  return "deel";
}
