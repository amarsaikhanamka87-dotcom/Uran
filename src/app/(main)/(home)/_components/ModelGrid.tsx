import { STYLE_PRESETS } from "@/lib/constants";
import type { Dictionary } from "@/types/i18n";
import ModelCard from "./ModelCard";

type ModelGridProps = {
  text: Dictionary["home"]["models"];
  presets: Dictionary["studio"]["presets"];
  patternText: Dictionary["pattern"];
};

export default function ModelGrid({ text, presets, patternText }: ModelGridProps) {
  return (
    <section id="models" className="mx-auto max-w-[1180px] scroll-mt-20 px-4 py-12 sm:px-8">
      <h2 className="text-[30px] font-bold tracking-tight">{text.title}</h2>
      <p className="mt-2 text-[17px] text-ink-2">{text.lead}</p>
      <div className="mt-6 rounded-2xl bg-surface-2 px-5 py-4">
        <p className="text-[16px] font-semibold text-ink">{text.freeTitle}</p>
        <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{text.freeText}</p>
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {STYLE_PRESETS.map((preset) => (
          <ModelCard key={preset.slug} preset={preset} text={presets[preset.slug]} openLabel={text.open} patternText={patternText} />
        ))}
      </div>
    </section>
  );
}
