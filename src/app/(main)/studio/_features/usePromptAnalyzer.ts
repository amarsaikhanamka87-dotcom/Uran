"use client";

import { useRef, useState } from "react";
import type { GarmentSpec, PromptTag } from "@/types/pattern";
import { parsePrompt } from "./parsePrompt";

/** Prompt box state. "Apply" runs the keyword parser and hands the new spec to `onApply`. */
export function usePromptAnalyzer(spec: GarmentSpec, onApply: (next: GarmentSpec) => void, initialPrompt = "") {
  const [prompt, setPrompt] = useState(initialPrompt);
  const [tags, setTags] = useState<PromptTag[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const analyze = () => {
    if (!prompt.trim()) return;
    if (timer.current) clearTimeout(timer.current);
    setIsAnalyzing(true);
    timer.current = setTimeout(() => {
      const result = parsePrompt(prompt, spec);
      onApply(result.spec);
      setTags(result.tags);
      setIsAnalyzing(false);
    }, 350);
  };

  const applyPreset = (presetSpec: GarmentSpec, presetPrompt: string) => {
    setPrompt(presetPrompt);
    onApply(presetSpec);
    setTags(parsePrompt(presetPrompt, presetSpec).tags);
  };

  return { prompt, setPrompt, tags, isAnalyzing, analyze, applyPreset };
}
