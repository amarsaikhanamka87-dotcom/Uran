import type { StepState } from "../_features/studioSteps";

type StudioStepsProps = { labels: string[]; states: StepState[] };

const NUMBER = {
  done: "border-sg-teal bg-sg-teal text-sg-white",
  current: "border-sg-teal bg-sg-white text-sg-teal",
  upcoming: "border-sg-input bg-sg-white text-sg-mute-2",
};

/** The three studio steps; done steps are filled teal, the current one ringed, upcoming ones grey. */
export default function StudioSteps({ labels, states }: StudioStepsProps) {
  return (
    <ol className="m-0 flex list-none flex-wrap gap-7 p-0">
      {labels.map((label, index) => {
        const state = states[index];
        return (
          <li
            key={label}
            aria-current={state === "current" ? "step" : undefined}
            className={`flex items-center gap-2.5 text-[14px] font-normal ${state === "upcoming" ? "text-sg-mute-2" : "text-sg-ink"}`}
          >
            <span className={`flex size-7 items-center justify-center rounded-full border text-[12px] tabular-nums ${NUMBER[state]}`}>
              {index + 1}
            </span>
            {label}
          </li>
        );
      })}
    </ol>
  );
}
