type DeelSashProps = { id: string; colour: string };

const EDGE = { stroke: "rgba(15,30,38,.35)", strokeWidth: 0.7, strokeLinejoin: "round" as const };
const BAND = "M 110 265 Q 150 274 190 265 L 191 292 Q 150 301 109 292 Z";
const TAILS = [
  "M 176 289 Q 182 330 175 374 L 187 376 Q 192 330 186 291 Z",
  "M 184 290 Q 195 322 196 360 L 206 356 Q 202 318 193 288 Z",
];

/** The bus sash round the waist, with its knot and two hanging tails. */
export default function DeelSash({ id, colour }: DeelSashProps) {
  return (
    <g>
      <path d={BAND} fill={colour} {...EDGE} />
      <path d={BAND} fill={`url(#${id}s)`} />
      {TAILS.map((tail) => (
        <g key={tail}>
          <path d={tail} fill={colour} {...EDGE} />
          <path d={tail} fill={`url(#${id}v)`} />
        </g>
      ))}
      <ellipse cx={184} cy={285} rx={7} ry={6} fill={colour} {...EDGE} />
    </g>
  );
}
