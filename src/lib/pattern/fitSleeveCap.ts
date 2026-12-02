import { polylineLength } from "./polylineLength";
import { sampleCubic } from "./sampleCubic";
import { sleeveCapHalf } from "./sleeveCapHalf";

/**
 * Finds the half-bicep width whose cap curve is exactly `targetLength` long for the given cap height,
 * so the sleeve cap matches the armhole it is sewn into. Cap length grows with width: bisection.
 */
export function fitSleeveCap(targetLength: number, capHeight: number, side: "front" | "back"): number {
  const capLength = (width: number) => {
    const half = sleeveCapHalf(width, capHeight, side);
    return polylineLength(sampleCubic(half.underarm, half.lowControl, half.highControl, half.top, 48));
  };

  let low = 1;
  let high = 60;
  for (let i = 0; i < 40; i++) {
    const mid = (low + high) / 2;
    if (capLength(mid) < targetLength) low = mid;
    else high = mid;
  }
  return (low + high) / 2;
}
