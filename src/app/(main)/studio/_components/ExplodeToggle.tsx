import { Expand, Shrink } from "lucide-react";
import { useDictionary } from "@/lib/i18n/useDictionary";

type ExplodeToggleProps = { isExploded: boolean; onToggle: () => void };

/** Keyboard-friendly alternative to clicking the garment. */
export default function ExplodeToggle({ isExploded, onToggle }: ExplodeToggleProps) {
  const t = useDictionary().studio.viewer;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isExploded}
      className={`absolute right-3 bottom-3 z-10 flex h-11 items-center gap-2 rounded-xl border px-4 text-[14px] font-semibold backdrop-blur transition ${
        isExploded ? "border-lilac bg-lilac text-lilac-ink" : "border-line bg-surface/90 text-ink hover:bg-surface-2"
      }`}
    >
      {isExploded ? <Shrink className="size-4" /> : <Expand className="size-4" />}
      {isExploded ? t.assemble : t.explode}
    </button>
  );
}
