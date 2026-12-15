"use client";

import type { Dictionary } from "@/types/i18n";
import { studioSteps } from "../_features/studioSteps";
import { usePatternStudio } from "../_features/usePatternStudio";
import GarmentCard from "./GarmentCard";
import PatternCard from "./PatternCard";
import StudioSteps from "./StudioSteps";

/** The photo-to-pattern studio: title and steps, then the garment and pattern cards in a dark product shell. */
export default function PatternStudio({ text }: { text: Dictionary["siteStudio"] }) {
  const studio = usePatternStudio();
  return (
    <div className="mx-auto flex max-w-[1240px] flex-col gap-10 px-5 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div className="flex max-w-[620px] flex-col gap-3.5">
          <span className="text-[12px] leading-none font-normal tracking-[2px] text-sg-teal uppercase">{text.eyebrow}</span>
          <h2 className="m-0 font-editorial text-[clamp(38px,4.4vw,56px)] leading-[1.02] font-normal tracking-[-0.5px] text-balance">
            {text.titleA} <span className="italic">{text.titleB}</span>
          </h2>
        </div>
        <StudioSteps labels={text.steps} states={studioSteps(studio.stage)} />
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))] gap-4 rounded-2xl bg-sg-dark p-3 sm:p-5">
        <GarmentCard
          text={text}
          stage={studio.stage}
          image={studio.image}
          sample={studio.sample}
          look={studio.look}
          step={studio.step}
          dragging={studio.dragging}
          onDragging={studio.setDragging}
          onFile={studio.loadFile}
          onSample={studio.pickSample}
          onChoose={studio.choose}
        />
        <PatternCard
          text={text}
          ready={studio.stage === "ready"}
          look={studio.look}
          size={studio.size}
          toast={studio.toast}
          onSize={studio.chooseSize}
          onDownload={studio.download}
          onSend={studio.send}
        />
      </div>
    </div>
  );
}
