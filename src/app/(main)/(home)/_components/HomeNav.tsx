import Link from "next/link";
import { Plus, Scissors } from "lucide-react";
import LanguageSwitch from "@/components/i18n/LanguageSwitch";
import type { Dictionary, Locale } from "@/types/i18n";

type HomeNavProps = { text: Dictionary["home"]["nav"]; locale: Locale };

export default function HomeNav({ text, locale }: HomeNavProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-app/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-3 px-4 sm:px-8">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl bg-lilac text-lilac-ink">
              <Scissors className="size-[18px]" aria-hidden />
            </span>
            <span className="text-[20px] font-bold tracking-tight">Uran</span>
          </Link>
          <nav className="hidden items-center gap-1 text-[15px] font-semibold text-ink-2 md:flex">
            <a href="#models" className="rounded-lg px-3 py-2 hover:bg-surface hover:text-ink">
              {text.models}
            </a>
            <a href="#how" className="rounded-lg px-3 py-2 hover:bg-surface hover:text-ink">
              {text.how}
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <LanguageSwitch locale={locale} />
          <Link
            href="/studio"
            className="flex h-10 items-center gap-1.5 rounded-full bg-lilac px-4 text-[15px] font-semibold text-lilac-ink transition hover:brightness-105"
          >
            <Plus className="size-4" />
            <span className="hidden sm:inline">{text.newPattern}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
