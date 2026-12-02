import type { Ellipse } from "@/types/garment3d";

/** Torso-shaped ellipse (wider than deep) whose perimeter is roughly `girthCm`. Returns metres. */
export function ellipseFromGirth(girthCm: number, inset = 0): Ellipse {
  const radius = girthCm / (2 * Math.PI) / 100;
  return { a: radius * 1.16 - inset, b: radius * 0.84 - inset };
}
