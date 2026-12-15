import type { GarmentLook } from "@/types/site";
import type { FormShape } from "./formShape";

export type FormClosureShape =
  | { kind: "enger"; curve: string; knots: [number, number][] }
  | { kind: "placket"; top: number; bottom: number; buttons: number[]; radius: number; hollow: boolean };

const SHIRT_BUTTONS = [72, 89, 106, 123, 140, 157, 174, 191];

/** How the garment on the form closes: the deel's curved enger with knots, or a straight placket with buttons. */
export function formClosure(look: GarmentLook, shape: FormShape): FormClosureShape {
  const { chestX, waistX, lapelEnd, hemY } = shape;
  if (look.closure === "enger")
    return {
      kind: "enger",
      curve: `M 100 59 C 90 62 72 70 ${chestX + 2} 94 Q ${waistX + 1} 120 ${waistX + 1} 150`,
      knots: [
        [95, 60.6],
        [80, 66.5],
        [67, 77],
        [chestX + 3.5, 92],
      ],
    };
  const top = look.collar === "notch" ? lapelEnd : 60;
  const isBlazer = look.base === "blazer";
  return {
    kind: "placket",
    top,
    bottom: hemY + 1.5,
    buttons: isBlazer ? [lapelEnd + 8, lapelEnd + 28] : SHIRT_BUTTONS.filter((y) => y > top && y < hemY - 8),
    radius: isBlazer ? 2.2 : 1.3,
    hollow: isBlazer,
  };
}
