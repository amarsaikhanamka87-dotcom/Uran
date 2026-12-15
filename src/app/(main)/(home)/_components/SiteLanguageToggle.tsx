"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { setLocale } from "@/lib/i18n/setLocale";
import type { Locale } from "@/types/i18n";

const LANGUAGES: { value: Locale; label: string; name: string }[] = [
  { value: "en", label: "EN", name: "English" },
  { value: "mn", label: "МН", name: "Монгол" },
];

/** EN | МН pill: saves the choice in the `locale` cookie and re-renders the page in that language. */
export default function SiteLanguageToggle({ locale }: { locale: Locale }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const choose = (next: Locale) => {
    if (next === locale) return;
    startTransition(async () => {
      const result = await setLocale(next);
      if (!result.error) router.refresh();
    });
  };

  return (
    <div
      role="radiogroup"
      aria-label="Language / Хэл"
      className={`flex rounded-full border border-sg-line p-0.5 ${isPending ? "opacity-60" : ""}`}
    >
      {LANGUAGES.map((language) => {
        const active = language.value === locale;
        return (
          <button
            key={language.value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={language.name}
            onClick={() => choose(language.value)}
            className={`h-7 min-w-10 rounded-full px-2.5 text-[12px] font-normal tracking-[0.6px] transition-colors duration-160 ease-sg ${
              active ? "bg-sg-ink text-sg-white" : "text-sg-ink hover:bg-sg-soft"
            }`}
          >
            {language.label}
          </button>
        );
      })}
    </div>
  );
}
