"use client";

import { useRef, useState } from "react";
import type { Dictionary } from "@/types/i18n";
import type { DraftedPattern } from "@/types/pattern";
import { downloadSvg } from "./downloadSvg";
import { exportTiledPdf } from "./exportTiledPdf";

export type ExportMessageKey = keyof Dictionary["studio"]["exportMessages"];

/** Holds the canvas <svg> ref and runs the SVG download / A4 print export. Shows a short status message. */
export function usePatternExport(pattern: DraftedPattern, printText: Dictionary["pattern"]["print"]) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [message, setMessageState] = useState<ExportMessageKey | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const setMessage = (key: ExportMessageKey) => {
    setMessageState(key);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setMessageState(null), 4000);
  };

  const saveSvg = () => {
    if (!svgRef.current) return;
    try {
      downloadSvg(svgRef.current, pattern, "uran-tee-pattern.svg");
      setMessage("svgDone");
    } catch {
      setMessage("svgError");
    }
  };

  const savePdf = () => {
    if (!svgRef.current) return;
    setMessage(exportTiledPdf(svgRef.current, pattern, printText) ? "printOpened" : "printBlocked");
  };

  return { svgRef, message, saveSvg, savePdf };
}
