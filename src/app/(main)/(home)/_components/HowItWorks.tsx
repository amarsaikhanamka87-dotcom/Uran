import { Printer, Ruler, Sparkles } from "lucide-react";
import type { Dictionary } from "@/types/i18n";

const ICONS = [Sparkles, Ruler, Printer];

export default function HowItWorks({ text }: { text: Dictionary["home"]["how"] }) {
  return (
    <section id="how" className="mx-auto max-w-[1180px] scroll-mt-20 px-4 py-12 sm:px-8">
      <h2 className="text-[30px] font-bold tracking-tight">{text.title}</h2>
      <ol className="mt-6 grid gap-5 md:grid-cols-3">
        {text.steps.map((step, index) => {
          const Icon = ICONS[index] ?? Sparkles;
          return (
            <li key={step.title} className="rounded-2xl border border-line bg-surface p-6">
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-xl bg-lilac-soft text-lilac">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="text-[15px] font-semibold text-ink-3">0{index + 1}</span>
              </div>
              <h3 className="mt-5 text-[19px] font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-[15.5px] leading-relaxed text-ink-2">{step.text}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
