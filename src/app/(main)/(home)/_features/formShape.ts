import type { GarmentLook } from "@/types/site";

const HEM_Y = { hip: 214, knee: 258, ankle: 298 };
const SIDES = {
  shirt: { chest: 55, waist: 60, hem: { hip: 58, knee: 56, ankle: 54 } },
  blazer: { chest: 52, waist: 58, hem: { hip: 55, knee: 52, ankle: 48 } },
  deel: { chest: 53, waist: 57, hem: { hip: 52, knee: 44, ankle: 36 } },
};
const LAPEL_END = { blazer: 118, shirt: 104, deel: 112 };

export type FormShape = {
  hemY: number;
  chestX: number;
  waistX: number;
  lapelEnd: number;
  body: string;
  sleeve: string;
  tuurai: string;
  sash: string;
};

/** Outline of a garment on the 200-wide dress form: body, one sleeve (mirror it for the other), hoof cuff and sash. */
export function formShape(look: GarmentLook): FormShape {
  const hemY = HEM_Y[look.length];
  const side = SIDES[look.base];
  const s1 = side.chest;
  const s2 = side.waist;
  const hx = side.hem[look.length];
  const end = look.base === "deel" ? 176 : 168;
  const body = `M 88 54 Q 68 60 48 66 Q 50 80 ${s1} 92 Q ${s2} 120 ${s2} 150 Q ${s2} 178 ${hx} ${hemY} Q 100 ${hemY + 3} ${200 - hx} ${hemY} Q ${200 - s2} 178 ${200 - s2} 150 Q ${200 - s2} 120 ${200 - s1} 92 Q 150 80 152 66 Q 132 60 112 54 Q 100 58 88 54 Z`;

  return {
    hemY,
    chestX: s1,
    waistX: s2,
    lapelEnd: LAPEL_END[look.base],
    body,
    sleeve: `M 48 66 Q 38 70 36 86 L 28 ${end} L 46 ${end + 2} L 53 98 Z`,
    tuurai: `M 28 ${end} L 46 ${end + 2} Q 48 ${end + 20} 37 ${end + 26} Q 25 ${end + 20} 28 ${end} Z`,
    sash: `M ${s2 - 1} 143 L ${201 - s2} 143 L ${201 - s2} 156 L ${s2 - 1} 156 Z`,
  };
}
