type FoldMarkerProps = { top: number; bottom: number; label: string };

/** "Place on fold" bracket with arrows pointing at the fold edge (x = 0). */
export default function FoldMarker({ top, bottom, label }: FoldMarkerProps) {
  const inset = 1.4;
  const middle = (top + bottom) / 2;
  return (
    <g stroke="currentColor" strokeWidth={0.05} fill="none" opacity={0.75}>
      <polyline points={`0.15,${top} ${inset},${top} ${inset},${bottom} 0.15,${bottom}`} />
      <polyline points={`0.6,${top - 0.35} 0.15,${top} 0.6,${top + 0.35}`} />
      <polyline points={`0.6,${bottom - 0.35} 0.15,${bottom} 0.6,${bottom + 0.35}`} />
      <text
        x={inset + 0.7}
        y={middle}
        fill="currentColor"
        stroke="none"
        fontSize={0.75}
        letterSpacing={0.1}
        textAnchor="middle"
        transform={`rotate(-90 ${inset + 0.7} ${middle})`}
      >
        {label}
      </text>
    </g>
  );
}
