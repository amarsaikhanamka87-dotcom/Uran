import type { FormClosureShape } from "../_features/formClosure";

type FormFasteningProps = { closure: FormClosureShape; colour: string };

/** How the garment on the form fastens: the enger curve with knots, or a centre placket with buttons. */
export default function FormFastening({ closure, colour }: FormFasteningProps) {
  if (closure.kind === "enger")
    return (
      <g>
        <path d={closure.curve} fill="none" stroke={colour} strokeWidth={0.9} />
        {closure.knots.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={1.5} fill={colour} />
        ))}
      </g>
    );
  return (
    <g>
      <path d={`M 100 ${closure.top} L 100 ${closure.bottom}`} stroke={colour} strokeWidth={0.6} />
      {closure.buttons.map((y) => (
        <circle key={y} cx={100} cy={y} r={closure.radius} fill={closure.hollow ? "none" : colour} stroke={colour} strokeWidth={0.6} />
      ))}
    </g>
  );
}
