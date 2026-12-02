import type { Dimension } from "@/types/pattern";

const COLOR = "var(--dim, #2f7a52)";

/** Technical dimension: offset line with end ticks, extension lines and a readable label. */
export default function DimensionLine({ dimension, label }: { dimension: Dimension; label: string }) {
  const { from, to, offset } = dimension;
  const length = Math.hypot(to.x - from.x, to.y - from.y) || 1;
  const dir = { x: (to.x - from.x) / length, y: (to.y - from.y) / length };
  const normal = { x: dir.y, y: -dir.x };
  const a = { x: from.x + normal.x * offset, y: from.y + normal.y * offset };
  const b = { x: to.x + normal.x * offset, y: to.y + normal.y * offset };
  const tick = 0.35;

  let angle = (Math.atan2(dir.y, dir.x) * 180) / Math.PI;
  if (angle > 90) angle -= 180;
  if (angle < -90) angle += 180;
  const side = offset < 0 ? -1 : 1;
  const mid = { x: (a.x + b.x) / 2 + normal.x * 0.6 * side, y: (a.y + b.y) / 2 + normal.y * 0.6 * side };

  return (
    <g style={{ stroke: COLOR }} strokeWidth={0.05} fill="none">
      {offset !== 0 && (
        <>
          <line x1={from.x} y1={from.y} x2={a.x} y2={a.y} strokeDasharray="0.15 0.15" />
          <line x1={to.x} y1={to.y} x2={b.x} y2={b.y} strokeDasharray="0.15 0.15" />
        </>
      )}
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
      {[a, b].map((p) => (
        <line key={`${p.x}-${p.y}`} x1={p.x - normal.x * tick} y1={p.y - normal.y * tick} x2={p.x + normal.x * tick} y2={p.y + normal.y * tick} />
      ))}
      <text
        x={mid.x}
        y={mid.y}
        style={{ fill: COLOR, stroke: "none" }}
        fontSize={0.85}
        textAnchor="middle"
        dominantBaseline="middle"
        transform={`rotate(${angle} ${mid.x} ${mid.y})`}
      >
        {label}
      </text>
    </g>
  );
}
