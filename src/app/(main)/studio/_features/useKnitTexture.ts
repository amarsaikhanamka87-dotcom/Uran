"use client";

import { useEffect, useState } from "react";
import type { CanvasTexture } from "three";
import { createKnitTexture } from "./createKnitTexture";

/** Jersey bump texture, created once in the browser. */
export function useKnitTexture(): CanvasTexture | null {
  const [texture] = useState(() => (typeof document === "undefined" ? null : createKnitTexture()));
  useEffect(() => () => texture?.dispose(), [texture]);
  return texture;
}
