type PillGroupProps<T extends string | number> = {
  label?: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
};

export default function PillGroup<T extends string | number>({ label, value, options, onChange }: PillGroupProps<T>) {
  return (
    <div>
      {label && <p className="mb-2 text-[14px] text-ink-2">{label}</p>}
      <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isActive = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isActive}
              onClick={() => onChange(option.value)}
              className={`h-10 rounded-full border px-4 text-[14.5px] font-semibold transition ${
                isActive ? "border-lilac bg-lilac text-lilac-ink" : "border-line-strong text-ink hover:border-ink-3"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
