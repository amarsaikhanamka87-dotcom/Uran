import { LatheGeometry, Vector2 } from "three";

/**
 * One round, tapered arm segment along +y from y = 0 to y = length (m). `taper` lists
 * [share of the length, radius as a share of `radius`].
 */
export function buildArmGeometry(taper: [number, number][], length: number, radius: number) {
  const outline = taper.map(([share, scale]) => new Vector2(radius * scale, share * length));
  return new LatheGeometry(outline, 40);
}
