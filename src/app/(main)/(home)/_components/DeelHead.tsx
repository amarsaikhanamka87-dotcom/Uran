type DeelHeadProps = { id: string; hat: boolean; cloth: string; ribbon: string };

const TILT = "rotate(-7 150 90)";
const EDGE = { stroke: "rgba(15,30,38,.35)", strokeWidth: 0.7, strokeLinejoin: "round" as const };

/** The dress form's head and long neck, tilted −7°, with an optional Mongolian hat (red knot, ribbons). */
export default function DeelHead({ id, hat, cloth, ribbon }: DeelHeadProps) {
  return (
    <g>
      {hat && (
        <path
          d="M 166 48 Q 182 70 186 110 M 162 50 Q 176 76 178 116"
          transform={TILT}
          fill="none"
          stroke={ribbon}
          strokeWidth={2}
          strokeLinecap="round"
        />
      )}
      <g transform={TILT}>
        <path d="M 141 88 Q 143 106 139 128 L 161 128 Q 157 106 159 88 Z" fill={`url(#${id}h)`} />
        <ellipse cx={150} cy={64} rx={23} ry={29.5} fill={`url(#${id}h)`} />
        <path d="M 131 74 Q 138 92 152 94 Q 164 93 170 82" fill="none" stroke="rgba(140,110,70,.25)" strokeWidth={1} />
        <ellipse cx={142} cy={52} rx={6} ry={10} fill="#fff" opacity={0.35} />
      </g>
      {hat && (
        <g transform={TILT}>
          <path d="M 129 46 Q 134 18 150 8 Q 166 18 171 46 Z" fill={cloth} {...EDGE} />
          <path d="M 129 46 Q 134 18 150 8 Q 166 18 171 46 Z" fill={`url(#${id}s)`} />
          <path d="M 120 48 Q 150 36 180 48 Q 178 58 150 56 Q 122 58 120 48 Z" fill="#3A2A20" />
          <path d="M 120 48 Q 150 36 180 48" fill="none" stroke="#C9A86A" strokeWidth={1} />
          <circle cx={150} cy={8} r={4.5} fill={ribbon} />
        </g>
      )}
    </g>
  );
}
