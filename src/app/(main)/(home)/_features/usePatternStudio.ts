"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { GarmentAttribute, GarmentBase, GarmentCut, GarmentLook, SizeLabel, StudioStage, StudioToast } from "@/types/site";
import { GARMENT_SAMPLES } from "./garmentSamples";
import { guessGarment } from "./guessGarment";

const STEP_MS = 600;

/**
 * State of the photo-to-pattern studio: empty → analysing (three 600 ms steps) → ready. The analysis is a stand-in
 * until a vision API exists: it reads the garment from the file name. Object URLs are revoked when replaced.
 */
export function usePatternStudio() {
  const [stage, setStage] = useState<StudioStage>("empty");
  const [image, setImage] = useState<string | null>(null);
  const [sample, setSample] = useState<GarmentBase | null>(null);
  const [look, setLook] = useState<GarmentLook>(GARMENT_SAMPLES.deel);
  const [size, setSize] = useState<SizeLabel>("M");
  const [step, setStep] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [toast, setToast] = useState<StudioToast>(null);
  const timers = useRef<number[]>([]);
  const imageUrl = useRef<string | null>(null);

  const clearTimers = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };

  const analyse = useCallback((next: GarmentLook) => {
    clearTimers();
    setLook(next);
    setStage("analysing");
    setStep(0);
    setToast(null);
    timers.current = [1, 2, 3].map((n) =>
      window.setTimeout(() => (n < 3 ? setStep(n) : setStage("ready")), n * STEP_MS),
    );
  }, []);

  const replaceImage = (url: string | null) => {
    if (imageUrl.current) URL.revokeObjectURL(imageUrl.current);
    imageUrl.current = url;
    setImage(url);
  };

  const loadFile = (file: File | undefined) => {
    if (!file || !file.type.startsWith("image/")) return;
    replaceImage(URL.createObjectURL(file));
    setSample(null);
    analyse(GARMENT_SAMPLES[guessGarment(file.name)]);
  };

  const pickSample = (base: GarmentBase) => {
    replaceImage(null);
    setSample(base);
    analyse(GARMENT_SAMPLES[base]);
  };

  const choose = (key: GarmentAttribute, value: GarmentCut[GarmentAttribute]) => {
    setLook((current) => ({ ...current, [key]: value }));
    setToast(null);
  };

  const chooseSize = (next: SizeLabel) => {
    setSize(next);
    setToast(null);
  };

  useEffect(
    () => () => {
      clearTimers();
      if (imageUrl.current) URL.revokeObjectURL(imageUrl.current);
    },
    [],
  );

  return {
    stage,
    image,
    sample,
    look,
    size,
    step,
    dragging,
    toast,
    setDragging,
    loadFile,
    pickSample,
    choose,
    chooseSize,
    download: () => setToast("download"),
    send: () => setToast("sent"),
  };
}
