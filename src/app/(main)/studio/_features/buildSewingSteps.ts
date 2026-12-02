import { fillTemplate } from "@/lib/i18n/fillTemplate";
import type { Dictionary } from "@/types/i18n";
import type { GarmentSpec, SewingStep } from "@/types/pattern";

/** Step-by-step instructions for the current style, in the chosen language. */
export function buildSewingSteps({ measurements, style }: GarmentSpec, text: Dictionary["sewing"]["steps"]): SewingStep[] {
  const sa = `${style.seamAllowance} cm`;
  const withSa = (step: SewingStep): SewingStep => ({ title: step.title, detail: fillTemplate(step.detail, { sa }) });

  return [
    text.prepare,
    text.shoulders,
    style.neckline === "vneck" ? text.vneck : text.crew,
    text.sleeves,
    text.sides,
    measurements.sleeve >= 40 ? text.sleeveHemLong : text.sleeveHemShort,
    text.bodyHem,
  ].map(withSa);
}
