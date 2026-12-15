import type { DeelColour } from "@/types/site";
import { deelHemDots } from "../_features/deelHemDots";
import { DEEL_PALETTES } from "../_features/deelPalettes";
import DeelBackdrop from "./DeelBackdrop";
import DeelHead from "./DeelHead";
import DeelSash from "./DeelSash";
import DeelSleeve from "./DeelSleeve";

type DeelArtProps = { id: string; colour: DeelColour; hat?: boolean; backdrop?: boolean; label?: string };

const EDGE = { stroke: "rgba(15,30,38,.35)", strokeWidth: 0.7, strokeLinejoin: "round" as const };
const BODY =
  "M 136 128 Q 112 136 94 150 Q 88 170 102 200 Q 108 240 112 270 Q 104 330 88 420 Q 80 480 72 516 Q 150 530 228 516 Q 220 480 212 420 Q 196 330 188 270 Q 192 240 198 200 Q 212 170 206 150 Q 188 136 164 128 Q 150 136 136 128 Z";
const FOLDS = ["M 130 300 Q 124 400 116 516", "M 172 300 Q 180 400 188 516", "M 152 300 Q 152 410 150 522", "M 110 320 Q 100 420 90 512", "M 192 320 Q 202 420 212 512"];
const LIGHTS = ["M 134 300 Q 129 400 122 517", "M 176 300 Q 184 400 193 516"];
const COLLAR = "M 135 121 Q 150 129 165 121 L 167 137 Q 150 145 133 137 Z";
const KNOTS = [[148, 140], [128, 148], [111, 168], [103, 194], [108, 240]];

/** A dress form in a floor-length deel (zakh collar, enger, knot buttons, hoof cuffs, sash) on a round plinth. */
export default function DeelArt({ id, colour, hat = true, backdrop = true, label }: DeelArtProps) {
  const palette = DEEL_PALETTES[colour];
  const fold = palette.dark ? "rgba(0,0,0,.3)" : "rgba(70,45,20,.16)";
  const light = palette.dark ? "rgba(255,255,255,.07)" : "rgba(255,255,255,.3)";
  const ribbon = palette.sash === "#C9A86A" ? "#A8323A" : palette.sash;
  const sleeve = { id, cloth: palette.cloth, trim: palette.trim, fold };

  return (
    <svg viewBox="0 0 300 560" preserveAspectRatio="xMidYMid meet" className="block size-full overflow-visible" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <defs>
        <radialGradient id={`${id}h`} cx={0.38} cy={0.32} r={0.75}>
          <stop offset={0} stopColor="#FBF6EE" />
          <stop offset={0.55} stopColor="#E8DAC5" />
          <stop offset={1} stopColor="#BFA886" />
        </radialGradient>
        <linearGradient id={`${id}s`} x1={0} x2={1} y1={0} y2={0}>
          <stop offset={0} stopColor="#000" stopOpacity={0.34} />
          <stop offset={0.22} stopColor="#000" stopOpacity={0.04} />
          <stop offset={0.45} stopColor="#fff" stopOpacity={0.12} />
          <stop offset={0.62} stopColor="#000" stopOpacity={0} />
          <stop offset={1} stopColor="#000" stopOpacity={0.36} />
        </linearGradient>
        <linearGradient id={`${id}v`} x1={0} x2={0} y1={0} y2={1}>
          <stop offset={0} stopColor="#fff" stopOpacity={0.06} />
          <stop offset={1} stopColor="#000" stopOpacity={0.18} />
        </linearGradient>
      </defs>
      {backdrop && <DeelBackdrop />}
      <ellipse cx={150} cy={534} rx={96} ry={13} fill="#D9CBB4" />
      <ellipse cx={150} cy={528} rx={96} ry={12} fill="#F6EEE2" stroke="#D8C9AF" strokeWidth={0.6} />
      <ellipse cx={150} cy={520} rx={80} ry={7} fill="rgba(23,51,61,.16)" />
      <DeelHead id={id} hat={hat} cloth={palette.cloth} ribbon={ribbon} />
      <path d={BODY} fill={palette.cloth} {...EDGE} />
      <path d={BODY} fill={`url(#${id}s)`} />
      <path d={BODY} fill={`url(#${id}v)`} />
      {FOLDS.map((d) => (
        <path key={d} d={d} stroke={fold} strokeWidth={1.6} fill="none" strokeLinecap="round" />
      ))}
      {LIGHTS.map((d) => (
        <path key={d} d={d} stroke={light} strokeWidth={2} fill="none" strokeLinecap="round" />
      ))}
      <path d="M 150 140 C 136 146 112 160 102 196 Q 108 236 111 268" fill="none" stroke={palette.trim} strokeWidth={2.6} strokeLinecap="round" />
      <path d="M 150 144 C 137 150 115 163 106 196" fill="none" stroke="rgba(0,0,0,.25)" strokeWidth={0.6} />
      <path d="M 110 294 Q 102 360 92 420 Q 84 476 76 514" fill="none" stroke={palette.trim} strokeWidth={1.4} opacity={0.9} />
      <path d="M 72 516 Q 150 530 228 516" fill="none" stroke={palette.trim} strokeWidth={2.4} />
      {deelHemDots().map((dot) => (
        <circle key={dot.x} cx={dot.x} cy={dot.y} r={1.3} fill={palette.trim} opacity={0.75} />
      ))}
      <path d={COLLAR} fill={palette.cloth} {...EDGE} />
      <path d="M 135 121 Q 150 129 165 121" fill="none" stroke={palette.trim} strokeWidth={1.8} />
      <path d="M 133 137 Q 150 145 167 137" fill="none" stroke={palette.trim} strokeWidth={1} />
      <DeelSleeve {...sleeve} />
      <DeelSleeve {...sleeve} transform="translate(300 0) scale(-1 1)" />
      <DeelSash id={id} colour={palette.sash} />
      {KNOTS.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r={2.4} fill="#C9A86A" stroke="rgba(0,0,0,.3)" strokeWidth={0.4} />
          <path d={`M ${x + 2.4} ${y} l 4 0.5`} stroke="#C9A86A" strokeWidth={1} />
        </g>
      ))}
    </svg>
  );
}
