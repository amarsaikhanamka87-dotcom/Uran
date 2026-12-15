"use client";

import { useRef } from "react";
import type { Dictionary } from "@/types/i18n";
import type { GarmentAttribute, GarmentBase, GarmentCut, GarmentLook, StudioStage } from "@/types/site";
import { GARMENT_SAMPLES } from "../_features/garmentSamples";
import DropZone from "./DropZone";
import FoundOptions from "./FoundOptions";
import GarmentPreview from "./GarmentPreview";

type GarmentCardProps = {
  text: Dictionary["siteStudio"];
  stage: StudioStage;
  image: string | null;
  sample: GarmentBase | null;
  look: GarmentLook;
  step: number;
  dragging: boolean;
  onDragging: (dragging: boolean) => void;
  onFile: (file: File | undefined) => void;
  onSample: (base: GarmentBase) => void;
  onChoose: (key: GarmentAttribute, value: GarmentCut[GarmentAttribute]) => void;
};

/** Left card: drop or pick a garment photo (or a sample), watch it being read, then correct what was found. */
export default function GarmentCard(props: GarmentCardProps) {
  const { text, stage, image, sample, look, step, dragging, onDragging, onFile, onSample, onChoose } = props;
  const input = useRef<HTMLInputElement>(null);
  const choose = () => input.current?.click();

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        if (!dragging) onDragging(true);
      }}
      onDragLeave={() => onDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        onDragging(false);
        onFile(event.dataTransfer.files[0]);
      }}
      className="flex flex-col gap-5 rounded-xl bg-sg-white p-6 shadow-sg-2"
    >
      <input
        ref={input}
        type="file"
        accept="image/*"
        className="hidden"
        aria-label={text.choose}
        onChange={(event) => {
          onFile(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
      <div className="flex items-baseline justify-between">
        <h3 className="m-0 text-[16px] font-normal">{text.yourGarment}</h3>
        {stage !== "empty" && (
          <button type="button" onClick={choose} className="p-0 text-[14px] font-normal text-sg-teal hover:text-sg-teal-deep hover:underline">
            {text.replace}
          </button>
        )}
      </div>
      {stage === "empty" ? (
        <DropZone text={text} dragging={dragging} onChoose={choose} onSample={onSample} />
      ) : (
        <GarmentPreview text={text} stage={stage} image={image} sampleLook={sample ? GARMENT_SAMPLES[sample] : null} look={look} step={step} />
      )}
      {stage === "ready" && <FoundOptions text={text} cut={look} onChoose={onChoose} />}
    </div>
  );
}
