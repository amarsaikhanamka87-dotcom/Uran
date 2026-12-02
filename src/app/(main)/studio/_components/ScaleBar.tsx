type ScaleBarProps = { x: number; y: number };

/** 10 cm reference bar drawn in pattern units, for checking print scale. */
export default function ScaleBar({ x, y }: ScaleBarProps) {
  return (
    <g stroke="currentColor" strokeWidth={0.05} fill="currentColor">
      {Array.from({ length: 10 }, (_, cm) => (
        <rect key={cm} x={x + cm} y={y} width={1} height={0.4} fillOpacity={cm % 2 === 0 ? 0.8 : 0} />
      ))}
      <text x={x} y={y - 0.4} fontSize={0.6} stroke="none">
        0
      </text>
      <text x={x + 10} y={y - 0.4} fontSize={0.6} stroke="none" textAnchor="end">
        10 cm
      </text>
    </g>
  );
}
