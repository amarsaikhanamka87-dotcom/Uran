import { NECKBAND_FINISHED_CM } from "@/lib/constants";
import type { PieceDraft } from "@/types/pattern";

const FINISHED_WIDTH = NECKBAND_FINISHED_CM;
const RIB_RATIO = 0.85;

/**
 * Rib neckband: a rectangle 85% of the neckline length, twice the finished width (it is folded in half).
 * Quarter notches line up with centre front, shoulders and centre back.
 */
export function draftNeckband(necklineLength: number): PieceDraft {
  const length = necklineLength * RIB_RATIO;
  const height = FINISHED_WIDTH * 2;
  const quarters = [0.25, 0.5, 0.75].map((share) => length * share);

  return {
    id: "neckband",
    cut: "single",
    start: { x: 0, y: 0 },
    outline: [
      { kind: "line", to: { x: length, y: 0 } },
      { kind: "line", to: { x: length, y: height } },
      { kind: "line", to: { x: 0, y: height } },
      { kind: "line", to: { x: 0, y: 0 } },
    ],
    notches: quarters.map((x) => ({ at: { x, y: 0 }, angle: 0, count: 1 as const })),
    guides: [{ from: { x: 0, y: FINISHED_WIDTH }, to: { x: length, y: FINISHED_WIDTH } }],
    // Rib stretches along the band, so the grain runs across it.
    grainline: { from: { x: length * 0.92, y: 0.8 }, to: { x: length * 0.92, y: height - 0.8 } },
    labelAt: { x: length * 0.42, y: FINISHED_WIDTH - 0.6 },
    dimensions: [
      { from: { x: 0, y: height }, to: { x: length, y: height }, kind: "bandLength", value: length, offset: -2 },
      { from: { x: length, y: 0 }, to: { x: length, y: height }, kind: "bandWidth", value: height, offset: 2.2 },
    ],
  };
}
