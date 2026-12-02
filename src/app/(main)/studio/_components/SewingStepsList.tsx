import type { SewingStep } from "@/types/pattern";

export default function SewingStepsList({ steps }: { steps: SewingStep[] }) {
  return (
    <ol className="space-y-5">
      {steps.map((step, index) => (
        <li key={`${index}-${step.title}`} className="flex gap-3.5">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-lilac text-[13px] font-semibold text-lilac-ink">
            {index + 1}
          </span>
          <div>
            <p className="text-[15px] font-semibold text-ink">{step.title}</p>
            <p className="mt-1 text-[14px] leading-relaxed text-ink-2">{step.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
