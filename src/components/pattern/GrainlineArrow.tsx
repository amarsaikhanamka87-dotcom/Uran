import type { Point } from "@/types/pattern";

type GrainlineArrowProps = { from: Point; to: Point; label: string };

const COLOR = "var(--grain, #6a52c7)";

export default function GrainlineArrow({ from, to, label }: GrainlineArrowProps) {
  const head = 0.7;
  return (
    <g style={{ stroke: COLOR }} strokeWidth={0.06} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <line x1={from.x} y1={from.y} x2={to.x} y2={to.y} />
      <polyline points={`${from.x - head / 2},${from.y + head} ${from.x},${from.y} ${from.x + head / 2},${from.y + head}`} />
      <polyline points={`${to.x - head / 2},${to.y - head} ${to.x},${to.y} ${to.x + head / 2},${to.y - head}`} />
      <text
        x={from.x - 0.45}
        y={(from.y + to.y) / 2}
        style={{ fill: COLOR, stroke: "none" }}
        fontSize={0.75}
        letterSpacing={0.08}
        textAnchor="middle"
        transform={`rotate(-90 ${from.x - 0.45} ${(from.y + to.y) / 2})`}
      >
        {label}
      </text>
    </g>
  );
}
