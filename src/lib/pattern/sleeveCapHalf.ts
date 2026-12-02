import type { Point } from "@/types/pattern";

/**
 * One half of the sleeve cap as a cubic, from the underarm to the cap top (0, 0).
 * The back half starts at x = -width, the front half at x = +width (front is scooped slightly more).
 */
export function sleeveCapHalf(width: number, capHeight: number, side: "front" | "back") {
  const sign = side === "front" ? 1 : -1;
  const shape = side === "front" ? { low: 0.62, high: 0.36 } : { low: 0.55, high: 0.4 };
  const underarm: Point = { x: sign * width, y: capHeight };
  const lowControl: Point = { x: sign * width * shape.low, y: capHeight * 0.97 };
  const highControl: Point = { x: sign * width * shape.high, y: 0 };
  return { underarm, lowControl, highControl, top: { x: 0, y: 0 } as Point };
}
