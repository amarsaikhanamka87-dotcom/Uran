import { STYLE_PRESETS } from "@/lib/constants";
import type { StylePreset } from "@/types/pattern";

/** Preset for a `?model=` slug, or undefined when the slug is missing or unknown. */
export function findPreset(slug: string | string[] | undefined): StylePreset | undefined {
  if (typeof slug !== "string") return undefined;
  return STYLE_PRESETS.find((preset) => preset.slug === slug);
}
