import { fillTemplate } from "@/lib/i18n/fillTemplate";
import type { Dictionary } from "@/types/i18n";
import type { GarmentLook, SizeLabel, StudioToast } from "@/types/site";
import { GARMENT_SAMPLES } from "../_features/garmentSamples";
import { patternPieces } from "../_features/patternPieces";
import PatternSheet from "./PatternSheet";
import PieceTable from "./PieceTable";
import SiteButton from "./SiteButton";
import SizePicker from "./SizePicker";

type PatternCardProps = {
  text: Dictionary["siteStudio"];
  ready: boolean;
  look: GarmentLook;
  size: SizeLabel;
  toast: StudioToast;
  onSize: (size: SizeLabel) => void;
  onDownload: () => void;
  onSend: () => void;
};

/** Right card: meta line, size control, the pattern sheet, the pieces table and the two actions. */
export default function PatternCard({ text, ready, look, size, toast, onSize, onDownload, onSend }: PatternCardProps) {
  const rows = patternPieces(look, size);
  const garment = text.options.base[look.base];
  const meta = ready ? fillTemplate(text.meta, { garment, count: rows.length, size }) : text.waiting;
  const message = toast === "download" ? fillTemplate(text.downloaded, { size }) : toast === "sent" ? text.sent : "";

  return (
    <div className="flex flex-col gap-[18px] rounded-xl bg-sg-white p-6 shadow-sg-2">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h3 className="m-0 text-[16px] font-normal">{text.pattern}</h3>
          <span className="text-[13px] text-sg-mute tabular-nums">{meta}</span>
        </div>
        <SizePicker label={text.sizeLabel} size={size} onChoose={onSize} />
      </div>
      <div className="relative h-[520px] overflow-hidden rounded-lg border border-sg-paper-line bg-sg-cream">
        {ready ? (
          <div className="absolute inset-4">
            <PatternSheet cut={look} text={text.sheet} label={fillTemplate(text.sheetLabel, { garment, size })} />
          </div>
        ) : (
          <>
            <div className="absolute inset-4 opacity-[.18]">
              <PatternSheet cut={GARMENT_SAMPLES.blazer} text={text.sheet} />
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center">
              <span className="font-editorial text-[26px] leading-[1.1]">{text.emptyTitle}</span>
              <span className="max-w-[280px] text-[14px] leading-normal text-sg-ink-2">{text.emptyDesc}</span>
            </div>
          </>
        )}
      </div>
      {ready && (
        <>
          <PieceTable rows={rows} text={text} />
          <div className="flex flex-wrap items-center gap-2.5">
            <SiteButton onClick={onDownload}>{text.download}</SiteButton>
            <SiteButton onClick={onSend} variant="secondary">
              {text.sewn}
            </SiteButton>
            <span role="status" className="text-[13px] text-sg-teal">
              {message}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
