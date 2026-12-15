import type { Metadata } from "next";
import { atelierFontClass } from "@/lib/fonts/atelierFonts";
import { siteFontClass } from "@/lib/fonts/siteFonts";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { getLocale } from "@/lib/i18n/getLocale";
import DressSection from "./_components/DressSection";
import HeroSection from "./_components/HeroSection";
import LookbookSection from "./_components/LookbookSection";
import PatternStudio from "./_components/PatternStudio";
import SiteFooter from "./_components/SiteFooter";
import SiteHeader from "./_components/SiteHeader";

export async function generateMetadata(): Promise<Metadata> {
  const { title, description, ogLocale } = getDictionary(await getLocale()).site.meta;
  return {
    title,
    description,
    openGraph: { title, description, type: "website", siteName: "Uran", locale: ogLocale },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** Landing: photo-to-pattern studio, the anatomy of the deel with looks on dress forms, and a lookbook. */
export default async function HomePage() {
  const locale = await getLocale();
  const t = getDictionary(locale);

  return (
    <div className={`site ${siteFontClass} ${atelierFontClass} min-h-screen min-w-0 font-sans font-light text-sg-ink antialiased`}>
      <SiteHeader text={t.site} locale={locale} />
      <main>
        <HeroSection text={t.site} />
        <section id="studio" aria-label={t.siteStudio.eyebrow} className="scroll-mt-[68px] pt-24 pb-[104px]">
          <PatternStudio text={t.siteStudio} />
        </section>
        <DressSection text={t.site.dress} dress={t.siteDress} />
        <LookbookSection text={t.site.lookbook} />
      </main>
      <SiteFooter text={t.site} />
    </div>
  );
}
