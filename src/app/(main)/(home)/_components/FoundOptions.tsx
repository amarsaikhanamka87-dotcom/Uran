import type { Dictionary } from "@/types/i18n";
import type { GarmentAttribute, GarmentCut } from "@/types/site";
import { GARMENT_OPTIONS } from "../_features/garmentOptions";

type FoundOptionsProps = {
  text: Dictionary["siteStudio"];
  cut: GarmentCut;
  onChoose: (key: GarmentAttribute, value: GarmentCut[GarmentAttribute]) => void;
};

/** "What we found": one row of chips per attribute; tapping a chip corrects what was read. */
export default function FoundOptions({ text, cut, onChoose }: FoundOptionsProps) {
  return (
    <div className="flex flex-col">
      <div className="flex items-baseline justify-between pb-1">
        <span className="text-[12px] leading-none font-normal tracking-[1.4px] text-sg-mute uppercase">{text.found}</span>
        <span className="text-[13px] text-sg-mute">{text.tapCorrect}</span>
      </div>
      {GARMENT_OPTIONS.map((option) => {
        const labels: Record<string, string> = text.options[option.key];
        return (
          <div key={option.key} role="radiogroup" aria-label={text.rows[option.key]} className="grid grid-cols-[90px_minmax(0,1fr)] items-center gap-3 border-t border-sg-line py-2.5">
            <span className="text-[14px] text-sg-ink-2">{text.rows[option.key]}</span>
            <div className="flex flex-wrap gap-1.5">
              {option.values.map((value) => {
                const on = cut[option.key] === value;
                return (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => onChoose(option.key, value)}
                    className={`min-h-8 rounded-full border px-3.5 text-[13px] font-normal transition-colors duration-160 ease-sg ${
                      on ? "border-sg-teal bg-sg-teal-soft text-sg-teal" : "border-sg-line bg-sg-white text-sg-ink hover:bg-sg-soft"
                    }`}
                  >
                    {labels[value]}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
