import type { SheetPiece } from "../_features/patternLayout";

/** One pattern piece: cut line, dashed stitch line inset 10%, and a teal grainline with arrowheads. */
export default function PatternSheetPiece({ piece }: { piece: SheetPiece }) {
  const { d, x, y, scale, cx, cy, grain } = piece;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d={d} fill="#fff" stroke="#182F3A" strokeWidth={0.7 / scale} strokeLinejoin="round" />
      <path
        d={d}
        fill="none"
        stroke="#7B8D94"
        strokeWidth={0.4 / scale}
        strokeDasharray="1.5 1.5"
        transform={`translate(${cx} ${cy}) scale(.9) translate(${-cx} ${-cy})`}
      />
      {grain > 0 && (
        <path
          d={`M ${cx} ${cy - grain} L ${cx} ${cy + grain} M ${cx - 2} ${cy - grain + 3} L ${cx} ${cy - grain} L ${cx + 2} ${cy - grain + 3} M ${cx - 2} ${cy + grain - 3} L ${cx} ${cy + grain} L ${cx + 2} ${cy + grain - 3}`}
          fill="none"
          stroke="#176B65"
          strokeWidth={0.5 / scale}
        />
      )}
    </g>
  );
}
