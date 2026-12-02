"use client";

import { useState } from "react";
import type { CameraView } from "@/types/garment3d";

/** Requested camera view. `request` changes on every click, so pressing "Front" twice re-centres. */
export function useCameraView() {
  const [state, setState] = useState<{ view: CameraView; request: number }>({ view: "front", request: 0 });
  const showView = (view: CameraView) => setState((prev) => ({ view, request: prev.request + 1 }));
  return { ...state, showView };
}
