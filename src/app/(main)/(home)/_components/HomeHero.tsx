import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { DEFAULT_SPEC } from "@/lib/constants";
import { fillTemplate } from "@/lib/i18n/fillTemplate";
import { draftPattern } from "@/lib/pattern/draftPattern";
import type { Dictionary } from "@/types/i18n";
import PatternThumbnail from "./PatternThumbnail";

type HomeHeroProps = { text: Dictionary["home"]["hero"]; patternText: Dictionary["pattern"] };

export default function HomeHero({ text, patternText }: HomeHeroProps) {
  const pattern = draftPattern(DEFAULT_SPEC);
  const capEase = pattern.sleeveCapLength - pattern.armholeLength;

  return (
    <section className="mx-auto grid max-w-[1180px] items-center gap-10 px-4 pt-12 pb-14 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:pt-20">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-line-strong px-3.5 py-1.5 text-[14px] font-semibold text-ink-2">
          <span className="size-2 rounded-full bg-lilac" />
          {text.eyebrow}
        </span>
        <h1 className="mt-5 text-[40px] leading-[1.1] font-bold tracking-tight sm:text-[54px]">
          {text.titleStart} <span className="text-lilac">{text.titleAccent}</span>
        </h1>
        <p className="mt-5 max-w-[34rem] text-[18px] leading-relaxed text-ink-2">{text.lead}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/studio"
            className="flex h-12 items-center gap-2 rounded-full bg-lilac px-6 text-[16px] font-semibold text-lilac-ink shadow-[0_10px_40px_-10px_rgba(196,181,248,0.6)] transition hover:brightness-105"
          >
            {text.start}
            <ArrowRight className="size-4" />
          </Link>
          <a href="#models" className="flex h-12 items-center rounded-full border border-line-strong px-6 text-[16px] font-semibold text-ink transition hover:bg-surface">
            {text.browse}
          </a>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[28px] border border-line bg-surface p-3 shadow-2xl shadow-black/30">
        <div className="dot-grid aspect-[4/3] rounded-[20px] p-4 pt-12 sm:p-6 sm:pt-14">
          <PatternThumbnail spec={DEFAULT_SPEC} label={text.start} labels={patternText} />
        </div>
        <p className="absolute top-6 left-6 flex items-center gap-2 rounded-xl border border-line bg-surface/90 px-3 py-1.5 text-[13.5px] text-ink-2 backdrop-blur">
          <Check className="size-4 text-lilac" />
          {fillTemplate(text.capNote, { ease: capEase.toFixed(1) })}
        </p>
      </div>
    </section>
  );
}
