"use client";

import { useState } from "react";
import { ZOOM_LEVELS } from "@/lib/constants";

const DEFAULT_ZOOM_INDEX = ZOOM_LEVELS.indexOf(1);

export function useCanvasView() {
  const [zoomIndex, setZoomIndex] = useState(DEFAULT_ZOOM_INDEX);
  const [showDimensions, setShowDimensions] = useState(true);

  return {
    zoom: ZOOM_LEVELS[zoomIndex],
    showDimensions,
    canZoomIn: zoomIndex < ZOOM_LEVELS.length - 1,
    canZoomOut: zoomIndex > 0,
    zoomIn: () => setZoomIndex((i) => Math.min(ZOOM_LEVELS.length - 1, i + 1)),
    zoomOut: () => setZoomIndex((i) => Math.max(0, i - 1)),
    resetZoom: () => setZoomIndex(DEFAULT_ZOOM_INDEX),
    toggleDimensions: () => setShowDimensions((shown) => !shown),
  };
}
