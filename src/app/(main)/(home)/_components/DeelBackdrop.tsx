import { rulerTicks } from "../_features/rulerTicks";

/** The hero's drawing ground: an arch, a sun disc with a thin gold ring, dashed drafting lines and a tape scale. */
export default function DeelBackdrop() {
  return (
    <g>
      <path d="M 14 560 L 14 150 A 136 136 0 0 1 286 150 L 286 560 Z" fill="#EFE3D0" />
      <circle cx={206} cy={168} r={70} fill="#F3DCC0" opacity={0.9} />
      <circle cx={206} cy={168} r={92} fill="none" stroke="#C9A86A" strokeWidth={0.6} opacity={0.6} />
      <path d="M 24 430 Q 150 372 276 430" fill="none" stroke="#176B65" strokeWidth={0.7} strokeDasharray="3 4" opacity={0.55} />
      <path d="M 40 200 Q 52 330 40 470" fill="none" stroke="#176B65" strokeWidth={0.7} strokeDasharray="3 4" opacity={0.45} />
      {rulerTicks().map((tick) => (
        <path key={tick.y} d={`M 262 ${tick.y} l ${tick.length} 0`} stroke="#8A6B4A" strokeWidth={0.6} opacity={0.6} />
      ))}
    </g>
  );
}
