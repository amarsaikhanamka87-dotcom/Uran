import Link from "next/link";
import type { Dictionary } from "@/types/i18n";

export default function HomeFooter({ text }: { text: Dictionary["home"]["footer"] }) {
  return (
    <footer className="mx-auto mt-10 max-w-[1180px] px-4 pb-10 sm:px-8">
      <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] bg-lilac px-7 py-8 text-lilac-ink sm:flex-row sm:items-center">
        <div>
          <p className="text-[24px] font-bold tracking-tight">{text.title}</p>
          <p className="mt-1 text-[16px] opacity-80">{text.text}</p>
        </div>
        <Link href="/studio" className="rounded-full bg-lilac-ink px-6 py-3 text-[16px] font-semibold text-white">
          {text.cta}
        </Link>
      </div>
      <p className="mt-6 text-[14px] text-ink-3">{text.note}</p>
    </footer>
  );
}
