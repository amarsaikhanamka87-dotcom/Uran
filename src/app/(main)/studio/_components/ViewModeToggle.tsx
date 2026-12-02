import { Box, Columns2, Shapes } from "lucide-react";
import { useDictionary } from "@/lib/i18n/useDictionary";
import type { ViewMode } from "@/types/garment3d";

type ViewModeToggleProps = { value: ViewMode; onChange: (mode: ViewMode) => void };

export default function ViewModeToggle({ value, onChange }: ViewModeToggleProps) {
  const t = useDictionary().studio.header;
  const modes = [
    { mode: "3d" as const, label: t.view3d, icon: Box },
    { mode: "pattern" as const, label: t.viewPattern, icon: Shapes },
    { mode: "split" as const, label: t.viewSplit, icon: Columns2 },
  ];

  return (
    <div role="radiogroup" aria-label="View" className="flex rounded-full border border-line-strong p-0.5">
      {modes.map(({ mode, label, icon: Icon }) => (
        <button
          key={mode}
          type="button"
          role="radio"
          aria-checked={mode === value}
          onClick={() => onChange(mode)}
          className={`flex h-8 items-center gap-1.5 rounded-full px-3 text-[14px] font-semibold transition ${
            mode === value ? "bg-surface-2 text-ink" : "text-ink-2 hover:text-ink"
          } ${mode === "split" ? "hidden lg:flex" : ""}`}
        >
          <Icon className="size-4" aria-hidden />
          <span className="hidden sm:inline">{label}</span>
        </button>
      ))}
    </div>
  );
}
