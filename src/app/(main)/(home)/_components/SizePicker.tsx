import type { SizeLabel } from "@/types/site";

type SizePickerProps = { label: string; size: SizeLabel; onChoose: (size: SizeLabel) => void };

const SIZES: SizeLabel[] = ["XS", "S", "M", "L", "XL"];

/** Segmented size control, XS to XL; the chosen size is filled ink. */
export default function SizePicker({ label, size, onChoose }: SizePickerProps) {
  return (
    <div role="radiogroup" aria-label={label} className="flex rounded-full border border-sg-line p-[3px]">
      {SIZES.map((option) => {
        const on = option === size;
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChoose(option)}
            className={`h-8 w-10 rounded-full text-[13px] font-normal transition-colors duration-160 ease-sg ${
              on ? "bg-sg-ink text-sg-white" : "text-sg-ink hover:bg-sg-soft"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
