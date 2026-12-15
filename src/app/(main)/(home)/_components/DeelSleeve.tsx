type DeelSleeveProps = { id: string; cloth: string; trim: string; fold: string; transform?: string };

const EDGE = { stroke: "rgba(15,30,38,.35)", strokeWidth: 0.7, strokeLinejoin: "round" as const };
const SLEEVE = "M 94 150 Q 76 160 72 200 L 64 330 Q 78 336 98 332 L 104 212 Q 104 196 100 186 Z";
const CUFF = "M 64 330 Q 78 336 98 332 Q 103 356 86 374 Q 68 370 64 352 Z";

/** One deel sleeve ending in a hoof cuff (tuurai) with a trim line; mirror it with `transform` for the other arm. */
export default function DeelSleeve({ id, cloth, trim, fold, transform }: DeelSleeveProps) {
  return (
    <g transform={transform}>
      <path d={SLEEVE} fill={cloth} {...EDGE} />
      <path d={SLEEVE} fill={`url(#${id}s)`} />
      <path d="M 82 180 Q 76 250 74 320" stroke={fold} strokeWidth={1.2} fill="none" />
      <path d={CUFF} fill={cloth} {...EDGE} />
      <path d={CUFF} fill={`url(#${id}v)`} />
      <path d="M 64 330 Q 78 336 98 332" fill="none" stroke={trim} strokeWidth={1.8} />
    </g>
  );
}
