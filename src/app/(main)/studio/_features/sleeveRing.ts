import { Vector3 } from "three";
import type { SleeveFrame } from "./sleeveFrame";

/**
 * Point on a sleeve ring `along` metres down the axis. phi = 0 is the top (shoulder side),
 * sin(phi) > 0 faces front, matching armholeRingPoint. Slightly flatter front-to-back.
 */
export function sleeveRing(frame: SleeveFrame, along: number, radius: number, phi: number): Vector3 {
  return frame.origin
    .clone()
    .addScaledVector(frame.direction, along)
    .addScaledVector(frame.up, Math.cos(phi) * radius)
    .add(new Vector3(0, 0, Math.sin(phi) * radius * 0.9));
}
