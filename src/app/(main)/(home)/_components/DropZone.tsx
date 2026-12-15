import type { Dictionary } from "@/types/i18n";
import type { GarmentBase } from "@/types/site";
import SiteButton from "./SiteButton";

type DropZoneProps = {
  text: Dictionary["siteStudio"];
  dragging: boolean;
  onChoose: () => void;
  onSample: (base: GarmentBase) => void;
};

const SAMPLES: GarmentBase[] = ["shirt", "blazer", "deel"];

/** Empty state: a dashed drop area with a photo picker, plus sample garments to try without a photo. */
export default function DropZone({ text, dragging, onChoose, onSample }: DropZoneProps) {
  return (
    <>
      <div
        className={`flex h-[380px] flex-col items-center justify-center gap-3.5 rounded-xl border border-dashed p-6 text-center transition-colors duration-160 ease-sg ${
          dragging ? "border-sg-teal bg-sg-teal-soft" : "border-sg-input bg-sg-soft"
        }`}
      >
        <div aria-hidden className="flex size-14 items-center justify-center rounded-full border border-sg-input text-[26px] leading-none text-sg-teal">
          ↑
        </div>
        <span className="font-editorial text-[28px] leading-[1.1]">{text.dropTitle}</span>
        <span className="max-w-[300px] text-[14px] leading-normal text-sg-mute">{text.dropHelp}</span>
        <SiteButton onClick={onChoose}>{text.choose}</SiteButton>
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="text-[14px] text-sg-mute">{text.trySample}</span>
        {SAMPLES.map((base) => (
          <button
            key={base}
            type="button"
            onClick={() => onSample(base)}
            className="min-h-9 rounded-full border border-sg-line bg-sg-white px-4 text-[14px] font-normal text-sg-ink transition-colors duration-160 ease-sg hover:bg-sg-soft"
          >
            {text.options.base[base]}
          </button>
        ))}
      </div>
    </>
  );
}
