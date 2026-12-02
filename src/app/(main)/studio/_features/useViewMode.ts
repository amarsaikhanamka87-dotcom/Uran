"use client";

import { useState } from "react";
import type { ViewMode } from "@/types/garment3d";

export function useViewMode() {
  const [viewMode, setViewMode] = useState<ViewMode>("split");
  return { viewMode, setViewMode };
}
