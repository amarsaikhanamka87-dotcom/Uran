import Link from "next/link";
import { ArrowLeft, Download, Moon, Printer, Sun } from "lucide-react";
import LanguageSwitch from "@/components/i18n/LanguageSwitch";
import { useDictionary } from "@/lib/i18n/useDictionary";
import type { ViewMode } from "@/types/garment3d";
import type { Locale } from "@/types/i18n";
import ViewModeToggle from "./ViewModeToggle";

type StudioHeaderProps = {
  title: string;
  locale: Locale;
  isDark: boolean;
  viewMode: ViewMode;
  onViewMode: (mode: ViewMode) => void;
  onToggleTheme: () => void;
  onDownloadSvg: () => void;
  onPrint: () => void;
};

const outlineButton =
  "flex h-9 items-center gap-1.5 rounded-full border border-line-strong px-3 text-[14px] font-semibold text-ink transition hover:bg-surface-2";

export default function StudioHeader(props: StudioHeaderProps) {
  const t = useDictionary().studio.header;

  return (
    <header className="flex shrink-0 flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-line bg-app px-3 py-2 sm:px-4">
      <div className="flex min-w-0 items-center gap-3">
        <Link href="/" className="flex items-center gap-1.5 rounded-full px-2 py-1 text-[14px] font-semibold text-ink-2 hover:text-ink">
          <ArrowLeft className="size-4" />
          <span className="hidden sm:inline">{t.back}</span>
        </Link>
        <h1 className="truncate text-[18px] font-semibold text-ink">{props.title}</h1>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <ViewModeToggle value={props.viewMode} onChange={props.onViewMode} />
        <LanguageSwitch locale={props.locale} />
        <button
          type="button"
          onClick={props.onToggleTheme}
          className={outlineButton}
          aria-label={props.isDark ? t.light : t.dark}
          title={props.isDark ? t.light : t.dark}
        >
          {props.isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </button>
        <button type="button" onClick={props.onDownloadSvg} className={outlineButton}>
          <Download className="size-4" />
          {t.svg}
        </button>
        <button
          type="button"
          onClick={props.onPrint}
          className="flex h-9 items-center gap-1.5 rounded-full bg-lilac px-4 text-[14px] font-semibold text-lilac-ink transition hover:brightness-105"
        >
          <Printer className="size-4" />
          {t.print}
        </button>
      </div>
    </header>
  );
}
