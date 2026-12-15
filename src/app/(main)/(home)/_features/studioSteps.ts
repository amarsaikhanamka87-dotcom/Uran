import type { StudioStage } from "@/types/site";

export type StepState = "done" | "current" | "upcoming";

/** State of the three studio steps (upload, read, download) for the current stage. */
export function studioSteps(stage: StudioStage): StepState[] {
  const current = stage === "empty" ? 0 : stage === "analysing" ? 1 : 2;
  return [0, 1, 2].map((step) => {
    if (step < current || (step === 2 && stage === "ready")) return "done";
    return step === current ? "current" : "upcoming";
  });
}
