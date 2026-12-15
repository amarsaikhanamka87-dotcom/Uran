import type { Dictionary } from "@/types/i18n";
import type { GarmentCut } from "@/types/site";
import { patternLayout } from "../_features/patternLayout";
import PatternSheetPiece from "./PatternSheetPiece";

type PatternSheetProps = { cut: GarmentCut; text: Dictionary["siteStudio"]["sheet"]; label?: string };

const LABEL = { fontSize: 5.2, letterSpacing: 0.4, fill: "#687C84", fontFamily: "Inter, sans-serif" };

/** The drafted pieces of a cut laid out on one sheet, labelled, with the fold note and the sash strip. */
export default function PatternSheet({ cut, text, label }: PatternSheetProps) {
  const layout = patternLayout(cut);
  return (
    <svg viewBox="0 0 200 320" preserveAspectRatio="xMidYMid meet" className="block size-full" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {layout.pieces.map((piece) => (
        <PatternSheetPiece key={`${piece.x}-${piece.y}`} piece={piece} />
      ))}
      {layout.enger && <path d="M 80 14 C 64 18 30 24 6 36" transform="translate(14 12)" fill="none" stroke="#176B65" strokeWidth={0.7} />}
      <text transform={`translate(190 ${layout.foldY}) rotate(90)`} textAnchor="middle" {...LABEL} fontSize={4.6} letterSpacing={0.6}>
        {text.fold}
      </text>
      {layout.sash && <rect x={14} y={306} width={172} height={7} fill="#fff" stroke="#182F3A" strokeWidth={0.6} />}
      {layout.labels.map((item) => (
        <text key={item.key} x={item.x} y={item.y} {...LABEL} fill={item.accent ? "#176B65" : LABEL.fill}>
          {text[item.key]}
        </text>
      ))}
    </svg>
  );
}
