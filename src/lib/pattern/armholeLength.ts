import type { BodiceBlock } from "@/types/pattern";
import { armholeCurve } from "./armholeCurve";
import { polylineLength } from "./polylineLength";
import { sampleCubic } from "./sampleCubic";

export function armholeLength(block: BodiceBlock, side: "front" | "back"): number {
  const { tip, underarm, c1, c2 } = armholeCurve(block, side);
  return polylineLength(sampleCubic(tip, c1, c2, underarm, 48));
}
