type PanelSectionProps = { title: string; hint?: string; children: React.ReactNode };

export default function PanelSection({ title, hint, children }: PanelSectionProps) {
  return (
    <section className="border-b border-line px-5 py-5 last:border-b-0">
      <h2 className="text-[15px] font-semibold text-ink">{title}</h2>
      {hint && <p className="mt-1 text-[13.5px] leading-relaxed text-ink-3">{hint}</p>}
      <div className="mt-4 space-y-5">{children}</div>
    </section>
  );
}
