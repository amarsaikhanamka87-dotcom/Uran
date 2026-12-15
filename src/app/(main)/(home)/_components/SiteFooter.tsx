import type { Dictionary } from "@/types/i18n";

type SiteFooterProps = { text: Dictionary["site"] };

/** Dark slate footer: serif wordmark and tagline, three link columns, and the copyright line. */
export default function SiteFooter({ text }: SiteFooterProps) {
  const { footer } = text;
  const columns = [
    { title: footer.studio, links: [{ label: text.upload, href: "#studio" }, { label: footer.measuring }, { label: footer.printing }] },
    { title: footer.heritage, links: [{ label: footer.theDeel, href: "#dress" }, { label: footer.wardrobe }, { label: text.nav.lookbook, href: "#lookbook" }] },
    { title: footer.atelier, links: [{ label: footer.about }, { label: footer.sewn }, { label: footer.contact }] },
  ];
  return (
    <footer className="bg-sg-dark text-sg-white">
      <div className="mx-auto grid max-w-[1240px] grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-10 px-5 pt-16 pb-10 sm:px-8">
        <div className="flex flex-col gap-3.5">
          <span className="font-editorial text-[56px] leading-[0.9] tracking-[1px]">{text.wordmark}</span>
          <span className="text-[14px] leading-[1.6] text-sg-white/80">{footer.tagline}</span>
        </div>
        {columns.map((column) => (
          <div key={column.title} className="flex flex-col gap-2 text-[14px] leading-[1.8] text-sg-white/85">
            <span className="text-[11px] leading-loose font-normal tracking-[1.6px] text-sg-white/60 uppercase">{column.title}</span>
            {column.links.map((link) =>
              link.href ? (
                <a key={link.label} href={link.href} className="text-sg-white/85 hover:text-sg-white hover:underline">
                  {link.label}
                </a>
              ) : (
                <span key={link.label}>{link.label}</span>
              ),
            )}
          </div>
        ))}
      </div>
      <div className="mx-auto max-w-[1240px] border-t border-sg-white/14 px-5 pt-5 pb-8 text-[12px] text-sg-white/60 sm:px-8">{footer.copyright}</div>
    </footer>
  );
}
