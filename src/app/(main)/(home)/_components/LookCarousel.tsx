"use client";

import { fillTemplate } from "@/lib/i18n/fillTemplate";
import type { Dictionary } from "@/types/i18n";
import { FORM_LOOKS } from "../_features/formLooks";
import { useLookCarousel } from "../_features/useLookCarousel";
import LookFigure from "./LookFigure";

type LookCarouselProps = { text: Dictionary["site"]["dress"]; looks: Dictionary["siteDress"]["looks"] };

const ARROW = "size-11 rounded-full border border-sg-input bg-transparent text-[18px] leading-none font-light text-sg-ink transition-colors duration-160 ease-sg hover:bg-sg-white";

/** "On the forms": eight looks on dress forms in a snapping, self-advancing carousel with arrows and a dot rule. */
export default function LookCarousel({ text, looks }: LookCarouselProps) {
  const { index: active, setTrack, pause, go, onScroll } = useLookCarousel(FORM_LOOKS.length);
  const current = looks[active];
  const tag = FORM_LOOKS[active].tag;
  const counter = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="flex flex-col gap-2 border-t border-sg-ink/20 pt-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <span className="text-[12px] leading-none font-normal tracking-[2px] text-sg-ink-2 uppercase">{text.onForms}</span>
          <h3 className="m-0 font-editorial text-[40px] leading-[1.05] font-normal">
            {text.slideTitleA} <span className="italic">{text.slideTitleB}</span>
          </h3>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-[14px] font-normal text-sg-ink-2 tabular-nums">
            {counter(active + 1)} / {counter(FORM_LOOKS.length)}
          </span>
          <button type="button" aria-label={text.previous} onClick={() => go(active - 1)} className={ARROW}>
            ←
          </button>
          <button type="button" aria-label={text.next} onClick={() => go(active + 1)} className={ARROW}>
            →
          </button>
        </div>
      </div>
      <div
        ref={setTrack}
        onScroll={onScroll}
        onPointerDown={pause}
        onWheel={pause}
        className="site-track -mx-5 flex snap-x snap-mandatory overflow-x-auto px-[calc(50%-150px)] pt-6 sm:-mx-8"
      >
        {FORM_LOOKS.map((look, index) => (
          <div key={looks[index].sub} className="flex w-[300px] flex-none snap-center flex-col items-center gap-4">
            <div
              className={`h-[470px] w-[260px] origin-bottom transition-[transform,opacity] duration-500 ease-sg ${
                index === active ? "scale-100 opacity-100" : "scale-80 opacity-50"
              }`}
            >
              <LookFigure id={`look-${index}`} look={look} />
            </div>
          </div>
        ))}
      </div>
      <div aria-live="polite" className="flex min-h-[124px] flex-col items-center gap-1.5 pt-3 text-center">
        <span className={`text-[11px] leading-none font-normal tracking-[1.6px] uppercase ${tag === "traditional" ? "text-sg-ink-2" : "text-sg-teal"}`}>
          {text.tags[tag]}
        </span>
        <div className="flex items-baseline gap-2.5">
          <span className="font-editorial text-[34px] leading-[1.1]">{current.name}</span>
          <span className="text-[14px] text-sg-mute">{current.sub}</span>
        </div>
        <p className="m-0 max-w-[440px] text-[14px] leading-[1.55] text-sg-ink-2 text-pretty">{current.desc}</p>
      </div>
      <div className="mx-auto mt-2 grid w-full max-w-[420px] grid-cols-8 gap-1.5">
        {FORM_LOOKS.map((look, index) => (
          <button
            key={looks[index].sub}
            type="button"
            aria-label={fillTemplate(text.showLook, { n: index + 1 })}
            aria-current={index === active ? "true" : undefined}
            onClick={() => go(index)}
            className="flex h-5 cursor-pointer items-center bg-transparent p-0"
          >
            <span className={`block h-px w-full transition-colors duration-160 ease-sg ${index === active ? "bg-sg-teal" : "bg-sg-ink/20"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
