import type { Dictionary, Locale } from "@/types/i18n";
import SiteButton from "./SiteButton";
import SiteLanguageToggle from "./SiteLanguageToggle";

type SiteHeaderProps = { text: Dictionary["site"]; locale: Locale };

/** Sticky 68px header: section links, the centred wordmark, language, sign-in and the upload action. */
export default function SiteHeader({ text, locale }: SiteHeaderProps) {
  const links = [
    { href: "#studio", label: text.nav.studio },
    { href: "#dress", label: text.nav.dress },
    { href: "#lookbook", label: text.nav.lookbook },
  ];
  return (
    <header className="sticky top-0 z-30 border-b border-sg-line bg-sg-white/97">
      <div className="mx-auto grid h-[68px] max-w-[1240px] grid-cols-[auto_1fr] items-center gap-4 px-5 sm:px-8 lg:grid-cols-[1fr_auto_1fr]">
        <nav aria-label={text.nav.label} className="hidden lg:block">
          <ul className="flex gap-[22px] text-[14px] font-normal whitespace-nowrap">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sg-ink hover:text-sg-teal-deep hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#top" className="pl-2 text-[20px] leading-none font-normal tracking-[8px] text-sg-ink">
          {text.wordmark}
        </a>
        <div className="flex items-center justify-end gap-3 sm:gap-5">
          <SiteLanguageToggle locale={locale} />
          <span className="hidden text-[14px] font-normal sm:inline">{text.signIn}</span>
          <SiteButton href="#studio" size="sm">
            {text.upload}
          </SiteButton>
        </div>
      </div>
    </header>
  );
}
