import type { Dictionary } from "@/types/i18n";
import type { DeelColour } from "@/types/site";
import DeelArt from "./DeelArt";
import SiteButton from "./SiteButton";

type HeroSectionProps = { text: Dictionary["site"]; colour?: DeelColour; hat?: boolean };

/** Cream hero: headline, two actions and stats on the left; the deel study on its dress form on the right. */
export default function HeroSection({ text, colour = "midnight", hat = true }: HeroSectionProps) {
  const { hero } = text;
  return (
    <section id="top" className="bg-sg-cream">
      <div className="mx-auto grid max-w-[1240px] grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] items-end gap-12 px-5 pt-14 sm:px-8">
        <div className="flex flex-col gap-6 pb-[72px]">
          <span className="text-[12px] leading-none font-normal tracking-[2px] text-sg-ink-2 uppercase">{hero.eyebrow}</span>
          <h1 className="m-0 font-editorial text-[clamp(48px,6.2vw,84px)] leading-[0.98] font-normal tracking-[-1px] text-balance">
            {hero.titleA} <span className="italic">{hero.titleB}</span>
          </h1>
          <p className="m-0 max-w-[460px] text-[17px] leading-[1.6] text-sg-ink-2 text-pretty">{hero.body}</p>
          <div className="flex flex-wrap gap-3">
            <SiteButton href="#studio" size="lg">
              {text.upload}
            </SiteButton>
            <SiteButton href="#dress" size="lg" variant="secondary" className="bg-transparent">
              {hero.exploreDress}
            </SiteButton>
          </div>
          <dl className="flex max-w-[460px] gap-8 border-t border-sg-ink/14 pt-3">
            {[
              { value: "6–9", label: hero.statPieces },
              { value: "XS–XL", label: hero.statSizes },
            ].map((stat) => (
              <div key={stat.value} className="flex flex-col-reverse gap-1 pt-4">
                <dt className="text-[13px] text-sg-mute">{stat.label}</dt>
                <dd className="m-0 font-editorial text-[28px] leading-none">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative flex justify-center">
          <div className="relative aspect-[300/560] w-full max-w-[480px]">
            <DeelArt id="hero-deel" colour={colour} hat={hat} label={hero.artLabel} />
          </div>
          <div className="absolute top-10 right-0 flex flex-col items-end gap-0.5">
            <span className="font-editorial text-[18px] leading-[1.1] text-sg-ink-2 italic">{hero.study}</span>
            <span className="text-[11px] leading-[1.4] font-normal tracking-[1.4px] text-sg-mute uppercase">{hero.captions[colour]}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
