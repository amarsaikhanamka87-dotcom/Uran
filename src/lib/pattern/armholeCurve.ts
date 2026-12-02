import type { BodiceBlock, Point } from "@/types/pattern";

/** Shoulder tip, underarm and the two control points of the armhole for one bodice side. */
export function armholeCurve(block: BodiceBlock, side: "front" | "back") {
  const run = Math.sqrt(block.shoulderLength ** 2 - block.shoulderDrop ** 2);
  const tip: Point = { x: block.neckWidth + run, y: block.shoulderDrop };
  const underarm: Point = { x: block.chestHalf, y: block.armholeDepth };
  const depth = underarm.y - tip.y;
  const reach = underarm.x - tip.x;

  // The front armhole scoops deeper toward the chest; the back stays fuller.
  const scoop = side === "front" ? { in: 0.7, drop: 0.45, out: 0.22 } : { in: 0.25, drop: 0.5, out: 0.42 };
  const c1: Point = { x: tip.x - scoop.in, y: tip.y + depth * scoop.drop };
  const c2: Point = { x: tip.x + reach * scoop.out, y: underarm.y };

  return { tip, underarm, c1, c2 };
}
