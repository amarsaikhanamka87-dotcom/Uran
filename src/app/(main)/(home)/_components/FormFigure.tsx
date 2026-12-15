import type { GarmentLook } from "@/types/site";
import { CLOTH_COLOURS } from "../_features/clothColours";
import { formClosure } from "../_features/formClosure";
import { formShape } from "../_features/formShape";
import FormCollar from "./FormCollar";
import FormFastening from "./FormFastening";

type FormFigureProps = { id: string; look: GarmentLook; label?: string };

const EDGE = { stroke: "rgba(24,47,58,.45)", strokeWidth: 0.6, strokeLinejoin: "round" as const };
const MIRROR = "translate(200 0) scale(-1 1)";
const TORSO =
  "M 90 47 L 90 56 Q 72 62 56 68 Q 48 72 50 86 Q 54 110 66 132 Q 72 148 68 162 Q 62 180 64 198 L 136 198 Q 138 180 132 162 Q 128 148 134 132 Q 146 110 150 86 Q 152 72 144 68 Q 128 62 110 56 L 110 47 Z";

/** A tailor's dress form on a wooden stand, wearing a garment built from its cut (collar, front, cuffs, sash). */
export default function FormFigure({ id, look, label }: FormFigureProps) {
  const cloth = CLOTH_COLOURS[look.cloth];
  const shape = formShape(look);
  const detail = cloth.dark ? "rgba(255,255,255,.5)" : "rgba(24,47,58,.45)";

  return (
    <svg viewBox="0 -4 200 344" preserveAspectRatio="xMidYMid meet" className="block size-full overflow-visible" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <defs>
        <linearGradient id={`${id}f`} x1={0} x2={1}>
          <stop offset={0} stopColor="#CDBB9C" />
          <stop offset={0.35} stopColor="#F2E9DA" />
          <stop offset={0.7} stopColor="#E4D6BE" />
          <stop offset={1} stopColor="#C6B292" />
        </linearGradient>
        <radialGradient id={`${id}h`} cx={0.38} cy={0.32} r={0.75}>
          <stop offset={0} stopColor="#FBF6EE" />
          <stop offset={0.55} stopColor="#E8DAC5" />
          <stop offset={1} stopColor="#BFA886" />
        </radialGradient>
        <linearGradient id={`${id}s`} x1={0} x2={1}>
          <stop offset={0} stopColor="#000" stopOpacity={0.24} />
          <stop offset={0.26} stopColor="#000" stopOpacity={0} />
          <stop offset={0.52} stopColor="#fff" stopOpacity={0.09} />
          <stop offset={0.78} stopColor="#000" stopOpacity={0} />
          <stop offset={1} stopColor="#000" stopOpacity={0.26} />
        </linearGradient>
        <linearGradient id={`${id}w`} x1={0} x2={1}>
          <stop offset={0} stopColor="#5E4430" />
          <stop offset={0.5} stopColor="#A88462" />
          <stop offset={1} stopColor="#5A412D" />
        </linearGradient>
      </defs>
      <ellipse cx={100} cy={334} rx={50} ry={4} fill="rgba(23,51,61,.10)" />
      <path d="M 100 316 Q 82 320 60 330 M 100 316 Q 118 320 140 330 M 100 316 L 100 333" stroke="#5E4430" strokeWidth={3} fill="none" strokeLinecap="round" />
      <rect x={97.5} y={196} width={5} height={121} fill={`url(#${id}w)`} />
      <path d={TORSO} fill={`url(#${id}f)`} stroke="#B9A584" strokeWidth={0.5} />
      <path d="M 93 50 Q 95 38 93 28 L 107 28 Q 105 38 107 50 Z" fill={`url(#${id}h)`} />
      <ellipse cx={100} cy={14} rx={11.5} ry={15} fill={`url(#${id}h)`} transform="rotate(-6 100 20)" />
      <path d={shape.body} fill={cloth.fill} {...EDGE} />
      <path d={shape.body} fill={`url(#${id}s)`} />
      <FormFastening closure={formClosure(look, shape)} colour={detail} />
      <FormCollar kind={look.collar} cloth={cloth.fill} lapelEnd={shape.lapelEnd} />
      {[undefined, MIRROR].map((transform) => (
        <g key={transform ?? "left"} transform={transform}>
          <path d={shape.sleeve} fill={cloth.fill} {...EDGE} />
          <path d={shape.sleeve} fill={`url(#${id}s)`} />
          {look.cuff === "tuurai" && <path d={shape.tuurai} fill={cloth.fill} {...EDGE} />}
        </g>
      ))}
      {look.sash === "on" && <path d={shape.sash} fill="#C9A86A" {...EDGE} />}
    </svg>
  );
}
