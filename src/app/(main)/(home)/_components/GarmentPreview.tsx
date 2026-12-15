import type { Dictionary } from "@/types/i18n";
import type { GarmentLook, StudioStage } from "@/types/site";
import { garmentMarks } from "../_features/garmentMarks";
import FormFigure from "./FormFigure";

type GarmentPreviewProps = {
  text: Dictionary["siteStudio"];
  stage: StudioStage;
  image: string | null;
  sampleLook: GarmentLook | null;
  look: GarmentLook;
  step: number;
};

/** The photo (or sample figure) with landmark pins once read, or a progress overlay while it is being read. */
export default function GarmentPreview({ text, stage, image, sampleLook, look, step }: GarmentPreviewProps) {
  return (
    <div className="relative h-[380px] overflow-hidden rounded-xl bg-sg-soft">
      {image && (
        // eslint-disable-next-line @next/next/no-img-element -- a local object URL, not an optimisable asset
        <img src={image} alt={text.uploadedAlt} className="block size-full object-contain" />
      )}
      {sampleLook && (
        <div className="absolute inset-4">
          <FormFigure id="studio-sample" look={sampleLook} label={text.options.base[sampleLook.base]} />
        </div>
      )}
      {stage === "ready" &&
        garmentMarks(look, text).map((mark) => (
          <div
            key={mark.label}
            className="pointer-events-none absolute flex -translate-x-[7px] -translate-y-[7px] items-center gap-1.5"
            style={{ left: `${mark.x}%`, top: `${mark.y}%` }}
          >
            <span className="size-3 rounded-full border-2 border-sg-white bg-sg-teal shadow-[rgba(23,51,61,.2)_0_1px_3px]" />
            <span className="rounded bg-sg-white/95 px-2 py-[3px] text-[11px] leading-[1.2] font-normal tracking-[0.6px] text-sg-ink uppercase shadow-sg-1">
              {mark.label}
            </span>
          </div>
        ))}
      {stage === "analysing" && (
        <div role="status" className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-sg-white/82">
          <span className="font-editorial text-[26px] leading-[1.1]">{text.analysing[step]}</span>
          <div className="h-0.5 w-[220px] overflow-hidden bg-sg-line">
            <div key={image ?? sampleLook?.base} className="site-progress h-full bg-sg-teal" />
          </div>
          <span className="text-[13px] text-sg-mute">{text.analysingSub}</span>
        </div>
      )}
    </div>
  );
}
