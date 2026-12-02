import type { Ellipse, TorsoProfile } from "@/types/garment3d";

const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = (from: number, to: number, t: number) => from + (to - from) * t;
const mix = (from: Ellipse, to: Ellipse, t: number): Ellipse => ({ a: lerp(from.a, to.a, t), b: lerp(from.b, to.b, t) });

/** Cross-section ellipse at height y: hem → waist → chest, narrowing to the shoulders, then sloping to the neck. */
export function torsoEllipseAt(p: TorsoProfile, y: number): Ellipse {
  if (y <= p.waistY) return mix(p.hem, p.waist, smooth(clamp01((y - p.hemY) / (p.waistY - p.hemY))));
  if (y <= p.armpitY) return mix(p.waist, p.chest, smooth(clamp01((y - p.waistY) / (p.armpitY - p.waistY))));
  if (y <= p.shoulderY) {
    const t = clamp01((y - p.armpitY) / (p.shoulderY - p.armpitY));
    return { a: lerp(p.chest.a, p.shoulder.a, smooth(t)), b: lerp(p.chest.b, p.shoulder.b, smooth(t)) };
  }
  // Shoulder slope: width shrinks linearly to the neck, depth stays full until close to the neck.
  const s = clamp01((y - p.shoulderY) / (p.neckY - p.shoulderY));
  return { a: lerp(p.shoulder.a, p.neck.a, s), b: lerp(p.shoulder.b, p.neck.b, s ** 2.5) };
}
