import type { Dictionary } from "@/types/i18n";
import { FORM_LOOKS } from "../_features/formLooks";
import LookFigure from "./LookFigure";

/**
 * "European × Mongolian" lookbook: four 3:4 frames in a staggered row. Until the atelier's own photographs exist,
 * each frame shows the matching fusion look drawn on its dress form.
 */
export default function LookbookSection({ text }: { text: Dictionary["site"]["lookbook"] }) {
  const looks = FORM_LOOKS.filter((look) => look.tag === "fusion");
  return (
    <section id="lookbook" className="scroll-mt-[68px] py-24">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-8 px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="m-0 font-editorial text-[clamp(38px,4.4vw,56px)] leading-[1.02] font-normal tracking-[-0.5px]">
            {text.titleA} <span className="italic">{text.titleB}</span>
          </h2>
          <span className="max-w-[380px] text-[15px] leading-normal text-sg-ink-2">{text.description}</span>
        </div>
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4 p-0">
          {looks.map((look, index) => (
            <li key={text.captions[index]} className={`flex flex-col gap-2.5 ${index % 2 === 1 ? "sm:pt-12" : ""}`}>
              <figure className="m-0 flex flex-col gap-2.5">
                <div className="aspect-[3/4] overflow-hidden rounded-xl bg-sg-cream p-6">
                  <LookFigure id={`lookbook-${index}`} look={look} />
                </div>
                <figcaption className="font-editorial text-[18px] italic">{text.captions[index]}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
