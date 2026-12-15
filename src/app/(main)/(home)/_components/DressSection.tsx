import type { Dictionary } from "@/types/i18n";
import AnatomyExplorer from "./AnatomyExplorer";
import LookCarousel from "./LookCarousel";

/** Cream band on Mongolian dress: the anatomy of the deel, then the looks on dress forms. */
export default function DressSection({ text, dress }: { text: Dictionary["site"]["dress"]; dress: Dictionary["siteDress"] }) {
  return (
    <section id="dress" className="scroll-mt-[68px] overflow-hidden bg-sg-cream py-24">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-14 px-5 sm:px-8">
        <AnatomyExplorer text={text} parts={dress.parts} />
        <LookCarousel text={text} looks={dress.looks} />
      </div>
    </section>
  );
}
