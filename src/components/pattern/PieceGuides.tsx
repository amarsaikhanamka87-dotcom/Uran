import type { Point } from "@/types/pattern";

type PieceGuidesProps = { guides: { from: Point; to: Point }[]; label: string };

/** Dash-dot guide lines inside a piece (e.g. the neckband fold line) with a small caption. */
export default function PieceGuides({ guides, label }: PieceGuidesProps) {
  return (
    <g style={{ stroke: "var(--grain, #6a52c7)" }} strokeWidth={0.05} strokeDasharray="0.8 0.25 0.15 0.25">
      {guides.map((guide) => (
        <g key={`${guide.from.x}-${guide.from.y}`}>
          <line x1={guide.from.x} y1={guide.from.y} x2={guide.to.x} y2={guide.to.y} />
          <text x={guide.from.x + 0.6} y={guide.from.y - 0.25} fontSize={0.65} style={{ fill: "var(--grain, #6a52c7)", stroke: "none" }}>
            {label}
          </text>
        </g>
      ))}
    </g>
  );
}
