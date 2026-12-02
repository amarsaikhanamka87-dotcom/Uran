import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Dictionary } from "@/types/i18n";
import type { StylePreset } from "@/types/pattern";
import PatternThumbnail from "./PatternThumbnail";

type ModelCardProps = {
  preset: StylePreset;
  text: { label: string; description: string };
  openLabel: string;
  patternText: Dictionary["pattern"];
};

export default function ModelCard({ preset, text, openLabel, patternText }: ModelCardProps) {
  return (
    <Link
      href={`/studio?model=${preset.slug}`}
      className="group flex flex-col rounded-2xl border border-line bg-surface p-3 transition hover:-translate-y-0.5 hover:border-line-strong"
    >
      <div className="dot-grid aspect-[4/3] rounded-xl p-3">
        <PatternThumbnail spec={preset.spec} label={text.label} labels={patternText} />
      </div>
      <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
        <h3 className="text-[18px] font-semibold text-ink">{text.label}</h3>
        <p className="mt-1 flex-1 text-[15px] leading-relaxed text-ink-2">{text.description}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-lilac">
          {openLabel}
          <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
