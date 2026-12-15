import type { CollarKind } from "@/types/site";

type FormCollarProps = { kind: CollarKind; cloth: string; lapelEnd: number };

const EDGE = { stroke: "rgba(24,47,58,.45)", strokeWidth: 0.6, strokeLinejoin: "round" as const };
const MIRROR = "translate(200 0) scale(-1 1)";

/** The collar on the dress form: the deel's standing zakh, a pointed shirt collar, or notch lapels over a shirt. */
export default function FormCollar({ kind, cloth, lapelEnd }: FormCollarProps) {
  if (kind === "zakh") return <path d="M 87.5 49 Q 100 54 112.5 49 L 113 58 Q 100 63 87 58 Z" fill={cloth} {...EDGE} />;
  if (kind === "point")
    return (
      <g>
        <path d="M 89 51 Q 100 55 111 51 L 111.5 56 Q 100 60 88.5 56 Z" fill={cloth} {...EDGE} />
        <path d="M 100 60 L 88.5 55 L 84 69 Z" fill={cloth} {...EDGE} />
        <path d="M 100 60 L 88.5 55 L 84 69 Z" fill={cloth} {...EDGE} transform={MIRROR} />
      </g>
    );
  const lapel = `M 88 54 L 77 67 L 82 71 L 76 77 L 100 ${lapelEnd} L 100 ${lapelEnd - 6} L 92 58 Z`;
  return (
    <g>
      <path d={`M 91 56 L 100 ${lapelEnd - 4} L 109 56 Z`} fill="#FBF9F5" stroke="rgba(24,47,58,.4)" strokeWidth={0.5} />
      <path d={lapel} fill={cloth} {...EDGE} />
      <path d={lapel} fill={cloth} {...EDGE} transform={MIRROR} />
    </g>
  );
}
