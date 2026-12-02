import { VIEWER } from "@/lib/constants";
import type { CameraView } from "@/types/garment3d";

/** Camera position for a preset view, looking at the garment centre. Slight angle keeps it three-dimensional. */
export function cameraPosition(view: CameraView, centerY: number): [number, number, number] {
  const distance = VIEWER.cameraDistance;
  const y = centerY + 0.18;
  if (view === "side") return [distance, y, 0.25];
  if (view === "back") return [-0.35, y, -distance];
  return [0.35, y, distance];
}
