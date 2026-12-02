import type { Notch } from "@/types/pattern";

type NotchMarkProps = { notch: Notch; length: number };

/** Short snip line(s) crossing the seam allowance, perpendicular to the edge. */
export default function NotchMark({ notch, length }: NotchMarkProps) {
  const tangent = { x: Math.cos(notch.angle), y: Math.sin(notch.angle) };
  const normal = { x: tangent.y, y: -tangent.x };
  const shifts = notch.count === 2 ? [-0.3, 0.3] : [0];

  return (
    <g stroke="currentColor" strokeWidth={0.07} strokeLinecap="round">
      {shifts.map((shift) => {
        const x = notch.at.x + tangent.x * shift;
        const y = notch.at.y + tangent.y * shift;
        return (
          <line
            key={shift}
            x1={x - normal.x * 0.15}
            y1={y - normal.y * 0.15}
            x2={x + normal.x * (length + 0.05)}
            y2={y + normal.y * (length + 0.05)}
          />
        );
      })}
    </g>
  );
}
