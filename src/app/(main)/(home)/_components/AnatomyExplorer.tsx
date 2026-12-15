"use client";

import { useState } from "react";
import type { Dictionary } from "@/types/i18n";
import { ANATOMY_POINTS } from "../_features/anatomyPoints";
import DeelArt from "./DeelArt";

type AnatomyExplorerProps = { text: Dictionary["site"]["dress"]; parts: Dictionary["siteDress"]["parts"] };

/** "Anatomy of the deel": hovering or pressing a part in the list highlights its numbered dot on the figure. */
export default function AnatomyExplorer({ text, parts }: AnatomyExplorerProps) {
  const [active, setActive] = useState(0);
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-center gap-12">
      <div className="flex flex-col gap-[18px]">
        <span className="text-[12px] leading-none font-normal tracking-[2px] text-sg-ink-2 uppercase">{text.eyebrow}</span>
        <h2 className="m-0 font-editorial text-[clamp(38px,4.4vw,56px)] leading-[1.02] font-normal tracking-[-0.5px] text-balance">
          {text.titleA} <span className="italic">{text.titleB}</span>
        </h2>
        <p className="m-0 max-w-[480px] text-[16px] leading-[1.6] text-sg-ink-2 text-pretty">{text.body}</p>
        <ol className="m-0 flex list-none flex-col p-0 pt-2">
          {parts.map((part, index) => (
            <li key={part.name}>
              <button
                type="button"
                aria-pressed={index === active}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                className="grid w-full cursor-pointer grid-cols-[36px_minmax(0,150px)_minmax(0,1fr)] items-baseline gap-3 border-t border-sg-ink/14 bg-transparent py-3.5 text-left text-sg-ink"
              >
                <span className={`text-[12px] font-normal tabular-nums ${index === active ? "text-sg-teal" : "text-sg-mute-2"}`}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="font-editorial text-[24px] leading-none">{part.name}</span>
                  <span className="text-[12px] text-sg-mute">{part.sub}</span>
                </span>
                <span className="text-[14px] leading-normal text-sg-ink-2 text-pretty">{part.desc}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="flex justify-center">
        <div className="relative aspect-[300/560] w-full max-w-[420px]">
          <div className="absolute inset-0">
            <DeelArt id="anatomy-deel" colour="midnight" hat={false} label={text.artLabel} />
          </div>
          {ANATOMY_POINTS.map((point, index) => (
            <div
              key={`${point.x}-${point.y}`}
              aria-hidden
              className={`absolute -mt-[13px] -ml-[13px] flex size-[26px] items-center justify-center rounded-full border border-sg-white text-[11px] leading-none font-normal tabular-nums shadow-[rgba(23,51,61,.18)_0_2px_6px] transition-colors duration-160 ease-sg ${
                index === active ? "bg-sg-teal text-sg-white" : "bg-sg-white/92 text-sg-ink"
              }`}
              style={{ left: `${point.x}%`, top: `${point.y}%` }}
            >
              {String(index + 1).padStart(2, "0")}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
